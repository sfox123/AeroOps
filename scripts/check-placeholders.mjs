// Lists every [PLACEHOLDER] left in content and pages. Brief rule: a placeholder
// must never be published. Exit code 1 if any remain, so it can gate a launch.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const ROOT = new URL("../src", import.meta.url).pathname;
const RE = /\[[A-Z][A-Z0-9 ,/'’.+&()\-]*(?:[,:] ?[^\]]{0,80})?\]/g;
const found = new Map();
function walk(dir) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(tsx?|json|md)$/.test(f) && !p.endsWith("map-dots.json")) {
      readFileSync(p, "utf8").split("\n").forEach((line, i) => {
        if (/^\s*(\/\/|\*|\/\*)/.test(line)) return; // skip comments
        for (const m of line.matchAll(RE)) {
          const key = m[0];
          if (!found.has(key)) found.set(key, []);
          found.get(key).push(`${p.replace(ROOT, "src")}:${i + 1}`);
        }
      });
    }
  }
}
walk(ROOT);
if (!found.size) {
  console.log("✓ No placeholders left.");
  process.exit(0);
}
console.log(`✗ ${found.size} distinct placeholders remain:\n`);
for (const [k, locs] of [...found].sort()) console.log(`  ${k}\n      ${locs.slice(0, 3).join("\n      ")}${locs.length > 3 ? `\n      …and ${locs.length - 3} more` : ""}`);
process.exit(1);
