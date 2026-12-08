// One-line houseplant review of its caretaker.
// No network, randomness, clock, or input is used; the line never changes.
// Makes /output, then writes entry.txt as UTF-8.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "He calls this neglect 'tough love': great window light, water only when I start looking like a warning, and I am filing my resignation one yellow leaf at a time.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
