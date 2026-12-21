#!/usr/bin/env node
import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync } from "node:fs";
import { join, dirname, relative } from "node:path";
import { root, skillsDir, canonicalSkill, indexPath, indexSchema, listSkills, readSkill, sha256 } from "./lib.mjs";

const siteUrl = (process.env.SITE_URL || "https://notify-me.io/seller-starter").replace(/\/+$/, "");

const skills = [];
for (const name of listSkills()) {
  const skill = readSkill(name);
  if (skill.missing || skill.error) {
    console.error(`Skipping skills/${name}: ${skill.missing ? "no SKILL.md" : skill.error}`);
    continue;
  }
  skills.push({
    name: skill.data.name || name,
    type: "skill-md",
    description: skill.data.description || "",
    url: `${siteUrl}/skills/${name}/SKILL.md`,
    digest: `sha256:${sha256(skill.buffer)}`,
  });
}

mkdirSync(dirname(indexPath), { recursive: true });
writeFileSync(indexPath, JSON.stringify({ $schema: indexSchema, skills }, null, 2) + "\n");
console.log(`Wrote ${relative(root, indexPath)} with ${skills.length} skill(s).`);

const firstSentence = (text) => {
  const match = /^(.+?[.!?])(\s|$)/.exec(text);
  return (match ? match[1] : text).trim();
};

const stageOf = new Map();
const stages = [];
{
  const routerText = readFileSync(join(skillsDir, canonicalSkill, "SKILL.md"), "utf8").replace(/\r\n/g, "\n");
  let inMap = false;
  let stage = null;
  for (const line of routerText.split("\n")) {
    if (/^## /.test(line)) {
      inMap = line.trim() === "## Skill map";
      continue;
    }
    if (!inMap) continue;
    const heading = /^\*\*(.+)\*\*\s*$/.exec(line);
    if (heading) {
      stage = heading[1].trim();
      if (!stages.includes(stage)) stages.push(stage);
      continue;
    }
    const row = /^\|\s*`([a-z0-9-]+)`\s*\|/.exec(line);
    if (row && stage && !stageOf.has(row[1])) stageOf.set(row[1], stage);
  }
}

const known = new Set(skills.map((s) => s.name));
for (const name of stageOf.keys()) {
  if (!known.has(name)) console.error(`Router skill map lists "${name}", but skills/${name}/SKILL.md was not found.`);
}
const unmapped = skills.filter((s) => !stageOf.has(s.name));
for (const s of unmapped) console.error(`skills/${s.name} is not in the router skill map; listed under "Other".`);

const order = [...stageOf.keys()];
const skillLine = (s) => `- [${s.name}](${s.url}): ${firstSentence(s.description)}`;
const stageSections = [];
for (const stage of [...stages, ...(unmapped.length ? ["Other"] : [])]) {
  const members = stage === "Other"
    ? unmapped
    : skills.filter((s) => stageOf.get(s.name) === stage).sort((a, b) => order.indexOf(a.name) - order.indexOf(b.name));
  if (!members.length) continue;
  stageSections.push(`## ${stage}`, "", ...members.map(skillLine), "");
}
const taskCount = skills.filter((s) => s.name !== canonicalSkill).length;

const llms = [
  "# Seller Starter",
  "",
  `> Open, instruction-only agent skills that take new Shopify merchants from choosing what to sell to steady sales: ${taskCount} task skills in six stages (start right, fix the store, get found, get first sales, keep customers, improve every week) plus a router. Shopify's own free tools come first, and every write, spend, send or publish needs the merchant's explicit yes. Seller Starter is free, MIT-licensed, and made by the Notify Me! team.`,
  "",
  "Start here: fetch the router skill and follow it alongside the merchant's connected Shopify tools. Shopify's own instructions (https://www.shopify.com/SKILL.md) take precedence.",
  "",
  ...stageSections,
  "## Discovery",
  "",
  `- [Agent skills index](${siteUrl}/.well-known/agent-skills/index.json): machine-readable list with SHA-256 digests`,
  "",
];
writeFileSync(join(root, "llms.txt"), llms.join("\n"));
console.log(`Wrote llms.txt (SITE_URL=${siteUrl}).`);

const skip = new Set([".git", "node_modules", "dist"]);
const files = [];
const walk = (dir) => {
  for (const entry of readdirSync(dir)) {
    if (skip.has(entry)) continue;
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) walk(path);
    else files.push(relative(root, path).split("\\").join("/"));
  }
};
walk(root);
files.sort();
mkdirSync(join(root, "dist"), { recursive: true });
writeFileSync(join(root, "dist", "MANIFEST.txt"), files.join("\n") + "\n");
console.log(`Wrote dist/MANIFEST.txt (${files.length} files).`);
