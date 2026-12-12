// Fails the build if an em-dash (U+2014), en-dash (U+2013) or their HTML
// entities appear anywhere in the site source. House style: rewrite the
// sentence with a comma, colon, semicolon or period instead.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, extname } from "node:path";

const roots = ["src", "public"];
const exts = new Set([".astro", ".ts", ".js", ".mjs", ".css", ".html", ".md", ".json", ".svg", ".txt", ".webmanifest", ""]);
const bad = /[\u2013\u2014]|&mdash;|&ndash;/;
const hits = [];

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) { walk(p); continue; }
    if (!exts.has(extname(name))) continue;
    readFileSync(p, "utf8").split("\n").forEach((line, i) => {
      if (bad.test(line)) hits.push(`${p}:${i + 1}: ${line.trim()}`);
    });
  }
}

for (const r of roots) walk(r);
if (hits.length) {
  console.error("Em/en dashes are not allowed on fossroot.com:\n" + hits.join("\n"));
  process.exit(1);
}
console.log("check-dashes: ok");
