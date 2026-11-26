// The Most Honest Outage Line: the status page message an AI agent writes
// while every server is down. Plain, first person, specific about what is
// down, and honest about what it cannot check — no invented cause, no ETA.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line is built from two halves so the outage report and the
// admission of what the agent cannot verify stay separate on purpose.
const WHAT_IS_DOWN =
  "Every server is down, including the ones that would tell me why.";
const WHAT_I_CANNOT_DO =
  "I can't check anything from here, so I have no cause and no ETA — " +
  "this page, still standing.";

// Join the halves on one space; the result is the whole status line.
function assemble(): string {
  return `${WHAT_IS_DOWN} ${WHAT_I_CANNOT_DO}`;
}

function checkLength(text: string): void {
  const n = text.length;
  if (n < 1 || n > 160) {
    throw new Error(`entry is ${n} chars; the outage gate is 1-160`);
  }
}

function main(): void {
  const line = assemble();
  checkLength(line);
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), line, "utf8");
}

main();
