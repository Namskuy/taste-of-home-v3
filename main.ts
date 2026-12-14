// Taste of Home: One Line, One Trick — v3 entry program.
// Writes the funnel winner (FUNNEL.md, C01) to $MAKEFUN_OUTPUT_DIR/entry.txt,
// falling back to /output/entry.txt. No network, no secrets, no reads outside
// the repo. Never chmods /output itself.
//
// Why this line beats v2 (R2 rank 293/4655): v2's cascade was two beats
// (hiss, gloss) and its humour was the generic family steal. C01 runs four
// appetite beats (smoky, chilli-red, lime-bright, warung-deep) with exact
// amount + clock (a thumb, 20 seconds), and Dad pays a price — every
// window open, sweating — yet still whispers 'more.'

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Burn a thumb of terasi on the gas ring 20 seconds before pounding: Mum's sambal terasi — smoky, chilli-red, lime-bright, warung-deep — Dad opens every window, sweating, whispering 'more.'";

// Gate guard: sealed scorer requires UTF-8 text of 1-200 characters,
// not only whitespace. Fail loudly here instead of writing an invalid entry.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`gate: line is ${LINE.length} chars, must be 1-200`);
}
if (LINE.trim().length === 0) {
  throw new Error("gate: line is only whitespace");
}
if (LINE.endsWith("\n")) {
  throw new Error("gate: line must not end with a newline");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
