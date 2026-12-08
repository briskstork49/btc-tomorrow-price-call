import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Bitcoin grinds higher tomorrow toward $50,000 as the Fed decision lands and dip buyers keep pressing the bounce off Saturday's $40,864 low; the call is dead on a daily close below $45,800.";

// The gate refuses whitespace-only entries, so reject any padding too.
if (line !== line.trim()) {
  throw new Error("Entry must not have leading or trailing whitespace");
}

if (line.includes("\n")) {
  throw new Error("Entry must be a single line");
}

// This competition caps the entry at 400 characters; enforce that gate here.
if (line.length < 1 || line.length > 400) {
  throw new Error(
    `Entry must be 1-400 characters for this competition, got ${line.length}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
