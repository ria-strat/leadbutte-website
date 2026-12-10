// Fails a launched build if any [[...]] placeholder remains in site copy.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const config = readFileSync("site.config.ts", "utf8");
const launched = /launched:\s*true/.test(config);

const files = ["site.config.ts"];
(function walk(dir) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(ts|tsx|md|mdx|json)$/.test(f)) files.push(p);
  }
})("content");

const hits = [];
for (const f of files) {
  readFileSync(f, "utf8").split("\n").forEach((line, i) => {
    for (const m of line.matchAll(/\[\[[^\]]+\]\]/g)) hits.push(`${f}:${i + 1}  ${m[0]}`);
  });
}

if (hits.length) {
  console.log(`\n${hits.length} placeholder(s) remain in site copy.`);
  if (launched) {
    console.error(hits.join("\n"));
    console.error("\nsite.launched is true: fill every placeholder before a production build.\n");
    process.exit(1);
  }
  console.log("site.launched is false, so placeholders render as highlights.\n");
}
