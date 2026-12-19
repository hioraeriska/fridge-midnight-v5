import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "12:23 a.m.: I ate Ana's labeled cheesecake over the sink, like a raccoon that could read her handwriting.";

if (line.length < 1 || line.length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
