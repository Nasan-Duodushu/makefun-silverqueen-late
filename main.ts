// Locked Out Twice — a late excuse built on one small, believable disaster:
// the keys, the spare, and the narrator's dignity all on the wrong side.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const parts = [
  "I left on time, then remembered my keys were inside,",
  "my spare was inside too,",
  "and my dignity was locked in with them.",
];
const excuse = parts.join(" ");

const encoder = new TextEncoder();
if (encoder.encode(excuse).length > 140) {
  throw new Error(`excuse is ${excuse.length} chars, gate is 140`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
await mkdir(outDir, { recursive: true });
await writeFile(join(outDir, "entry.txt"), excuse + "\n", "utf8");
console.log(`wrote ${excuse.length} chars to entry.txt`);
