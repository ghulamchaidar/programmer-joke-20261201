// The One-Liner Room: Funniest Programmer Joke — make.fun program/v1 entry.
// Writes the one-line joke to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The punch lands on the last words: the deal is mutual sabotage,
// warnings ignored on one side, first tries doomed on the other.
const ENTRY =
  "My code and I have a deal: I ignore its warnings, and it never works the first time.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
