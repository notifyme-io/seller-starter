#!/usr/bin/env node
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, dirname, relative, resolve } from "node:path";
import {
  root, skillsDir, canonicalSkill, sharedFiles, indexPath, indexSchema,
  listSkills, readSkill, sha256,
} from "./lib.mjs";

const failures = [];
const fail = (where, message) => failures.push(`${where}: ${message}`);
const rel = (path) => relative(root, path).split("\\").join("/");

const allSkills = listSkills();
const requested = process.argv.slice(2);
for (const name of requested) {
  if (!allSkills.includes(name)) fail(`skills/${name}`, "no such skill folder");
}
const scope = requested.length ? requested.filter((n) => allSkills.includes(n)) : allSkills;

const skipDirs = new Set([".git", "node_modules"]);
function walk(dir, out = []) {
  for (const entry of readdirSync(dir)) {
    if (skipDirs.has(entry)) continue;
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) walk(path, out);
    else out.push(path);
  }
  return out;
}

function stripCode(text) {
  return text
    .replace(/^(```|~~~)[^\n]*\n[\s\S]*?^\1[^\n]*$/gm, "")
    .replace(/`[^`\n]*`/g, "");
}

function checkLinks(file) {
  const text = stripCode(readFileSync(file, "utf8"));
  const linkRe = /!?\[[^\]]*\]\(\s*<?([^)\s>]+)>?(?:\s+["'][^)]*["'])?\s*\)/g;
  for (const match of text.matchAll(linkRe)) {
    const target = match[1];
    if (/^[a-z][a-z0-9+.-]*:/i.test(target) || target.startsWith("#")) continue;
    const pathPart = decodeURI(target.split("#")[0].split("?")[0]);
    if (!pathPart) continue;
    const resolved = pathPart.startsWith("/") ? join(root, pathPart) : resolve(dirname(file), pathPart);
    if (!existsSync(resolved)) fail(rel(file), `broken link "${target}"`);
  }
}

const canonical = new Map();
for (const name of sharedFiles) {
  const path = join(skillsDir, canonicalSkill, "references", name);
  if (existsSync(path)) canonical.set(name, readFileSync(path));
  else fail(`skills/${canonicalSkill}/references/${name}`, "canonical shared file is missing");
}

for (const name of scope) {
  const where = `skills/${name}`;
  const skill = readSkill(name);
  if (skill.missing) {
    fail(where, "SKILL.md is missing");
    continue;
  }
  if (skill.error) {
    fail(`${where}/SKILL.md`, skill.error);
  } else {
    const { data, totalLines, yamlProblems = [] } = skill;
    for (const problem of yamlProblems) fail(`${where}/SKILL.md`, `frontmatter ${problem}`);
    if (!data.name) fail(`${where}/SKILL.md`, "frontmatter has no name");
    else {
      if (data.name !== name) fail(`${where}/SKILL.md`, `name "${data.name}" does not match folder "${name}"`);
      if (!/^[a-z0-9-]{1,64}$/.test(data.name)) fail(`${where}/SKILL.md`, `name "${data.name}" must match ^[a-z0-9-]{1,64}$`);
    }
    if (!data.description) fail(`${where}/SKILL.md`, "frontmatter has no description");
    else {
      if (data.description.length > 1024) fail(`${where}/SKILL.md`, `description is ${data.description.length} chars (max 1024)`);
      if (!data.description.includes("Shopify")) fail(`${where}/SKILL.md`, 'description must mention "Shopify"');
    }
    if (totalLines > 500) fail(`${where}/SKILL.md`, `${totalLines} lines (max 500)`);
  }

  for (const file of walk(join(skillsDir, name))) {
    if (file.endsWith(".md")) checkLinks(file);
  }

  if (!existsSync(join(skillsDir, name, "agents", "openai.yaml"))) fail(where, "agents/openai.yaml is missing");

  if (name !== canonicalSkill) {
    for (const [file, content] of canonical) {
      const copy = join(skillsDir, name, "references", file);
      if (!existsSync(copy)) fail(where, `references/${file} is missing (run: node tools/sync-shared.mjs)`);
      else if (!readFileSync(copy).equals(content)) fail(where, `references/${file} differs from the canonical copy (run: node tools/sync-shared.mjs)`);
    }
  }
}

const dashFiles = walk(root).filter((file) => {
  if (!/\.(md|ya?ml|json|html)$/i.test(file)) return false;
  const path = rel(file);
  if (!path.startsWith("skills/")) return true;
  return scope.includes(path.split("/")[1]);
});
for (const file of dashFiles) {
  const lines = readFileSync(file, "utf8").split(/\r?\n/);
  lines.forEach((line, i) => {
    if (/[\u2013\u2014]/.test(line)) fail(`${rel(file)}:${i + 1}`, "contains an en dash or em dash");
  });
}

for (const file of walk(root).filter((f) => f.endsWith(".md") && !rel(f).startsWith("skills/"))) {
  checkLinks(file);
}

if (!existsSync(indexPath)) {
  fail(rel(indexPath), "missing (run: node tools/build-index.mjs)");
} else {
  let index;
  try {
    index = JSON.parse(readFileSync(indexPath, "utf8"));
  } catch (error) {
    fail(rel(indexPath), `not valid JSON: ${error.message}`);
  }
  if (index) {
    if (index.$schema !== indexSchema) fail(rel(indexPath), `$schema should be ${indexSchema}`);
    const entries = new Map((index.skills || []).map((entry) => [entry.name, entry]));
    for (const name of scope) {
      const entry = entries.get(name);
      if (!entry) {
        fail(rel(indexPath), `no entry for skill "${name}" (run: node tools/build-index.mjs)`);
        continue;
      }
      const path = join(skillsDir, name, "SKILL.md");
      if (typeof entry.url !== "string" || !entry.url.startsWith("https://") || !entry.url.endsWith(`/skills/${name}/SKILL.md`)) fail(rel(indexPath), `"${name}" url should be an https URL ending in /skills/${name}/SKILL.md`);
      if (entry.type !== "skill-md") fail(rel(indexPath), `"${name}" type should be skill-md`);
      if (existsSync(path) && entry.digest !== `sha256:${sha256(readFileSync(path))}`) {
        fail(rel(indexPath), `"${name}" digest is stale (run: node tools/build-index.mjs)`);
      }
    }
    for (const name of entries.keys()) {
      if (!allSkills.includes(name)) fail(rel(indexPath), `entry "${name}" has no skill folder`);
    }
  }
}

const label = requested.length ? `skills [${scope.join(", ")}] + root files` : `all ${allSkills.length} skills + root files`;
if (failures.length) {
  console.error(`Validation FAILED for ${label}: ${failures.length} problem(s)\n`);
  for (const line of failures) console.error(`  - ${line}`);
  process.exit(1);
}
console.log(`Validation passed for ${label}.`);
