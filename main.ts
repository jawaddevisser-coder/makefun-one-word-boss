import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "meetingmagnet";

// Self-check: the sealed gate wants 1-30 chars, one word, not only whitespace.
if (LINE.length === 0 || LINE.length > 30 || LINE.trim() !== LINE || LINE.includes(" ") || LINE.includes("\n")) {
  throw new Error(`line must be one word of 1-30 chars (got ${LINE.length})`);
}

// Thematic guard: the word must be one invented compound about meetings,
// the boss's natural habitat.
if (!/meeting/i.test(LINE)) {
  throw new Error("word must be about meetings");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
