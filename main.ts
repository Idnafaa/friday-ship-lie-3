// Friday Ship Lie-Off: emit a single Friday ship lie (1-140 chars) to
// /output/entry.txt, where a sealed gate checks the length and a judge
// model then ranks the lies on funny and convincing.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIE =
  "It's just a config change, the tests would have caught anything real, and I'll keep my phone on me all weekend if it pages.";

function main(): void {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), LIE, "utf8");
}

main();
