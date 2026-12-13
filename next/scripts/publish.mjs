import { execSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const app = resolve(here, "..");
const root = resolve(app, "..");
const out = join(app, "out");

console.log("building app...");
execSync("npm run build", { cwd: app, stdio: "inherit" });

// Root is the GitHub Pages publish target. Everything not in this keep list
// is generated output from an older publish and must be removed first.
const keep = new Set([
  ".git",
  ".gitignore",
  ".nojekyll",
  ".superpowers",
  ".taste-skill",
  ".playwright-cli",
  "next",
  "app",
  "docs",
  "README.md",
  "DESIGN.md",
]);

for (const entry of readdirSync(root)) {
  if (keep.has(entry)) continue;
  rmSync(join(root, entry), { recursive: true, force: true });
}

mkdirSync(root, { recursive: true });
for (const entry of readdirSync(out)) {
  cpSync(join(out, entry), join(root, entry), { recursive: true });
}

console.log("published to", root);
