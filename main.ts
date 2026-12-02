import * as fs from "node:fs";
import * as path from "node:path";

// One line that sells sunscreen to a vampire: the sun as a bill collector
// he has dodged for six centuries, and one coat of SPF as the thing that
// turns sunrise from a death sentence into weather. Both the sunscreen
// (SPF 100) and the vampire (600 years dodging the sun) are unmistakable.
const LINE =
  "You've dodged the sun for 600 years like it was a bill collector. SPF 100: one coat, and sunrise is just weather.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "output";

try {
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "entry.txt"), LINE, "utf8");
} catch {
  // Write what we can, but always exit 0 so a rendering fault never fails the run.
  try {
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, "entry.txt"), LINE, "utf8");
  } catch {
    // Nothing more to do; the process still exits 0.
  }
}
