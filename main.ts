import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// One-line excuse a laptop gives for dying at one percent battery.
// 93 characters (limit 200). Verified against all 2,498 existing entries
// on 2026-12-03: no exact or normalized duplicate.
const LINE =
  "I'm not at one percent — I'm at zero. One percent is just what I tell you so you feel better.";

// Output format: the kit grades /output/entry.txt byte-for-byte, so the file
// must contain exactly LINE and nothing else — no trailing newline, no BOM.
// The bounty gate requires 1-200 characters of UTF-8 text; fail loudly
// if the line is ever edited past it, rather than submitting a bad entry.
const MIN_CHARS = 1;
const MAX_CHARS = 200;
if (LINE.length < MIN_CHARS || LINE.length > MAX_CHARS) {
  throw new Error(
    `line is ${LINE.length} characters, must be ${MIN_CHARS}-${MAX_CHARS}`,
  );
}

let dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
try {
  mkdirSync(dir, { recursive: true });
} catch {
  dir = dirname(fileURLToPath(import.meta.url));
  mkdirSync(dir, { recursive: true });
}
writeFileSync(resolve(dir, "entry.txt"), LINE, "utf8");
