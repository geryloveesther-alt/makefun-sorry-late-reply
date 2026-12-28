// The joke: a reply composed entirely in your head feels sent,
// so you spend days believing the conversation already happened.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry, I replied in my head so confidently that I spent three days thinking we had already talked.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE);
