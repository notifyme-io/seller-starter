import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";

export const root = join(dirname(fileURLToPath(import.meta.url)), "..");
export const skillsDir = join(root, "skills");
export const canonicalSkill = "seller-starter";
export const sharedFiles = ["guardrails.md", "surfaces.md"];
export const indexPath = join(root, ".well-known", "agent-skills", "index.json");
export const indexSchema = "https://schemas.agentskills.io/discovery/0.2.0/schema.json";

export function listSkills() {
  if (!existsSync(skillsDir)) return [];
  const names = readdirSync(skillsDir).filter((name) => statSync(join(skillsDir, name)).isDirectory());
  return names.sort((a, b) => (a === canonicalSkill ? -1 : b === canonicalSkill ? 1 : a.localeCompare(b)));
}

export function sha256(buffer) {
  return createHash("sha256").update(buffer).digest("hex");
}

function unquote(value) {
  const v = value.trim();
  if (v.length >= 2 && v.startsWith('"') && v.endsWith('"')) {
    return v.slice(1, -1).replace(/\\"/g, '"').replace(/\\n/g, "\n").replace(/\\\\/g, "\\");
  }
  if (v.length >= 2 && v.startsWith("'") && v.endsWith("'")) return v.slice(1, -1).replace(/''/g, "'");
  return v;
}

export function parseFrontmatter(text) {
  const src = text.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
  const lines = src.split("\n");
  if (lines[0].trim() !== "---") return { error: "SKILL.md must start with a '---' frontmatter line" };
  const end = lines.findIndex((line, i) => i > 0 && line.trim() === "---");
  if (end === -1) return { error: "frontmatter is not closed with '---'" };

  const data = {};
  const yamlProblems = [];
  const fm = lines.slice(1, end);
  for (let i = 0; i < fm.length; i++) {
    const line = fm[i];
    const match = /^([A-Za-z0-9_-]+):\s*(.*)$/.exec(line);
    if (!match) continue;
    const [, key, rest] = match;
    const block = /^([>|])([+-]?)\s*$/.exec(rest);
    if (block) {
      const collected = [];
      while (i + 1 < fm.length && (fm[i + 1].trim() === "" || /^\s/.test(fm[i + 1]))) {
        collected.push(fm[++i]);
      }
      const indent = Math.min(
        ...collected.filter((l) => l.trim()).map((l) => l.match(/^\s*/)[0].length),
        Infinity
      );
      const body = collected.map((l) => l.slice(Number.isFinite(indent) ? indent : 0));
      while (body.length && body[body.length - 1].trim() === "") body.pop();
      data[key] = block[1] === "|" ? body.join("\n") : body.join("\n").replace(/([^\n])\n(?=[^\n])/g, "$1 ");
    } else if (rest.trim() === "") {
      const nested = [];
      while (i + 1 < fm.length && /^\s+\S/.test(fm[i + 1])) nested.push(fm[++i]);
      data[key] = nested.length ? nested.map((l) => l.trim()).join("\n") : "";
    } else {
      const v = rest.trim();
      const quoted = /^(".*"|'.*')$/.test(v);
      if (!quoted && (/:\s/.test(v) || /\s#/.test(v))) {
        yamlProblems.push(`"${key}" is an unquoted value containing ": " or " #", which strict YAML parsers reject; wrap it in double quotes`);
      }
      data[key] = unquote(rest);
    }
  }
  return { data, yamlProblems, bodyStart: end + 1, totalLines: lines.length };
}

export function readSkill(name) {
  const path = join(skillsDir, name, "SKILL.md");
  if (!existsSync(path)) return { name, path, missing: true };
  const buffer = readFileSync(path);
  const parsed = parseFrontmatter(buffer.toString("utf8"));
  return { name, path, buffer, ...parsed };
}
