import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "12:23 a.m.: I ate Ana's labeled cheesecake over the sink, like a raccoon that could read her handwriting.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
