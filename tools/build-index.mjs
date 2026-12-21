#!/usr/bin/env node
import { writeFileSync, mkdirSync, readdirSync, statSync } from "node:fs";
import { join, dirname, relative } from "node:path";
import { root, indexPath, indexSchema, listSkills, readSkill, sha256 } from "./lib.mjs";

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

const llms = [
  "# Seller Starter",
  "",
  "> Open, instruction-only agent skills that help new Shopify merchants get their first sales: store audit, funnel diagnosis, offers, lifecycle emails, first-sales launch, redesign and a weekly review. Shopify's own free tools come first, and every write, spend, send or publish needs the merchant's explicit yes. Made by Partnerz, which also makes Notify Me.",
  "",
  "Start here: fetch the router skill and follow it alongside the merchant's connected Shopify tools. Shopify's own instructions (https://www.shopify.com/SKILL.md) take precedence.",
  "",
  "## Skills",
  "",
  ...skills.map((s) => `- [${s.name}](${s.url}): ${firstSentence(s.description)}`),
  "",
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
