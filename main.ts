import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join } from "node:path";

const ENTRY = "60s Shorts: HOOK 0-2s alarm 06:00 wallet moved: 'AI farmed overnight—how much?' loop=$. CAP word-by-word Anton Bold, yellow $/nums, low. RET 2s hook, 02:00/03:30/05:00 1 line ea, 22s FAIL, 27s PAYOFF $+Q>next hook. TOOLS GPT, ElevenLabs Adam .7, CapCut, 9:16 1080p30, cut 1.2x.";

const chars = [...ENTRY].length;
if (chars < 1 || chars > 280) {
  throw new Error("entry length out of range (allowed 1-280): " + chars);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
// Only write inside an absolute output dir; refuse a relative path outright.
if (!isAbsolute(outDir)) {
  throw new Error("output dir must be absolute: " + outDir);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
process.stdout.write(ENTRY + String.fromCharCode(10));
