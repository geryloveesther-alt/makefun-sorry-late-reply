// The joke: a reply composed entirely in your head feels sent —
// so you end up waiting, slightly annoyed, for an answer to a
// message that never left your brain.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry, I replied in my head three days ago and have been waiting, slightly annoyed, for you to reply back.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE);
