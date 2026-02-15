import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const pkgPath = resolve(root, "package.json");
const pkg = JSON.parse(readFileSync(pkgPath, "utf8"));
const banner = `/*! ${pkg.name} v${pkg.version} */`;

const targets = [
  resolve(root, "dist/index.js"),
  resolve(root, "dist/index.cjs"),
];

for (const target of targets) {
  if (!existsSync(target)) continue;
  const content = readFileSync(target, "utf8");
  if (content.startsWith(banner)) continue;
  const normalized = content.replace(/^\/\*!\s*autographjs\s+v[\d.]+\s*\*\/\s*/i, "");
  writeFileSync(target, `${banner}\n${normalized}`, "utf8");
}
