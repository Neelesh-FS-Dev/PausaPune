// Re-extracts the legacy IX3 interaction payload from the legacy runtime bundle
// into src/animations/interactions.ts. Kept so the data can be regenerated.
//   node scripts/extract_interactions.js
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const BUNDLE = path.join(ROOT, "legacy/js/pausapune.schunk.64d44934a339d68a.js");

function balancedEnd(src, start) {
  let depth = 0;
  let quote = null;
  for (let i = start; i < src.length; i++) {
    const c = src[i];
    if (quote) {
      if (c === "\\") i++;
      else if (c === quote) quote = null;
      continue;
    }
    if (c === '"' || c === "'" || c === "`") quote = c;
    else if (c === "[" || c === "{" || c === "(") depth++;
    else if (c === "]" || c === "}" || c === ")") {
      depth--;
      if (depth === 0) return i + 1;
    }
  }
  throw new Error("unbalanced literal");
}

function splitArgs(src) {
  const parts = [];
  let depth = 0, quote = null, cur = "";
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (quote) {
      cur += c;
      if (c === "\\") cur += src[++i];
      else if (c === quote) quote = null;
      continue;
    }
    if (c === '"' || c === "'" || c === "`") { quote = c; cur += c; }
    else if ("[{(".includes(c)) { depth++; cur += c; }
    else if ("]})".includes(c)) { depth--; cur += c; }
    else if (c === "," && depth === 0) { parts.push(cur); cur = ""; }
    else cur += c;
  }
  parts.push(cur);
  return parts;
}

const src = fs.readFileSync(BUNDLE, "utf8");
let best = null;
for (const m of src.matchAll(/\.register\(/g)) {
  const open = m.index + m[0].length - 1;
  const args = splitArgs(src.slice(open + 1, balancedEnd(src, open) - 1));
  if (args.length >= 2 && args[0].length > 1000) best = args;
}
if (!best) throw new Error("interaction payload not found in bundle");

const evalLiteral = (lit) => new Function(`return (${lit})`)();
const interactions = evalLiteral(best[0]).filter((i) => !i.deleted);
const timelines = Object.fromEntries(
  evalLiteral(best[1]).filter((t) => !t.deleted).map((t) => [t.id, t]),
);

const out =
  "// Generated from the legacy legacy IX3 payload by scripts/extract_interactions.js.\n" +
  `// ${interactions.length} interactions / ${Object.keys(timelines).length} timelines, ` +
  "replayed by src/animations/engine.ts on GSAP.\n\n" +
  'import type { Interaction, Timeline } from "./types";\n\n' +
  `export const interactions: Interaction[] = ${JSON.stringify(interactions, null, 2)};\n\n` +
  `export const timelines: Record<string, Timeline> = ${JSON.stringify(timelines, null, 2)};\n`;

fs.writeFileSync(path.join(ROOT, "src/animations/interactions.ts"), out);
console.log(`wrote src/animations/interactions.ts (${interactions.length} interactions)`);
