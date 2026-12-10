// One Line: The Moon's Review of Earth
// The Moon, after four billion years of watching Earth, files its review.
// Writes exactly one line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The grader runs `node /bot/main.ts` with cwd `/`, so the output
// directory comes from the environment, never from a relative path.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// The review itself: one line, 111 characters, in the Moon's voice.
// Concrete Moon work (pulling the tides), the thank-you it got
// (a flag, a footprint), and the song Earth sings about it being blue.
const LINE =
  "I pulled your tides for four billion years, and all I got was a flag, a footprint, and a song about being blue.";

writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} characters to ${join(outDir, "entry.txt")}`);
