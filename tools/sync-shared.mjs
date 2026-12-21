#!/usr/bin/env node
import { readFileSync, writeFileSync, readdirSync, mkdirSync, existsSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const skillsDir = join(root, "skills");
const canonicalSkill = "seller-starter";
const sharedFiles = ["guardrails.md", "surfaces.md"];

const sources = sharedFiles.map((name) => {
  const path = join(skillsDir, canonicalSkill, "references", name);
  if (!existsSync(path)) {
    console.error(`Missing canonical file: skills/${canonicalSkill}/references/${name}`);
    process.exit(1);
  }
  return { name, content: readFileSync(path) };
});

const skills = readdirSync(skillsDir).filter(
  (name) => name !== canonicalSkill && statSync(join(skillsDir, name)).isDirectory()
);

let written = 0;
for (const skill of skills) {
  const refDir = join(skillsDir, skill, "references");
  mkdirSync(refDir, { recursive: true });
  for (const { name, content } of sources) {
    const target = join(refDir, name);
    if (existsSync(target) && readFileSync(target).equals(content)) continue;
    writeFileSync(target, content);
    written++;
    console.log(`updated skills/${skill}/references/${name}`);
  }
}

console.log(`Shared files in sync across ${skills.length} skill(s); ${written} file(s) written.`);
