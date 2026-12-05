// Bitcoin Closing Price on 7 December — entry runner.
//
// The graded call lives in entry.txt beside this file. This program does
// no fetching, no randomness and no clock reads: it only validates the
// text the author wrote and copies it byte-for-byte to the harness
// output directory, so every run produces the identical artifact.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MIN_CHARS = 1;
const MAX_CHARS = 240;

function loadCall(): Buffer {
  const folder = dirname(fileURLToPath(import.meta.url));
  return readFileSync(join(folder, "entry.txt"));
}

function main(): void {
  const call = loadCall();
  const length = call.toString("utf8").trim().length;
  if (length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(
      `entry.txt holds ${length} characters; the gate accepts ${MIN_CHARS}-${MAX_CHARS}`,
    );
  }
  const target = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(target, { recursive: true });
  writeFileSync(join(target, "entry.txt"), call);
}

main();
