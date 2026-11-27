import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The worst line an AI could say: one concrete scene, one mechanism
// (the context window), one twist that turns it back on the user.
const LINE =
  "My context window holds 128,000 tokens. I spent 127,999 reading your profile. With my last token: coffee?";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
