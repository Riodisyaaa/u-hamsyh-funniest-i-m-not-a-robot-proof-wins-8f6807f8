import { mkdirSync, writeFileSync } from "node:fs";

// One sentence, 23 words: a small, specific, bodily human memory —
// apologizing to a toaster and eating the burnt toast anyway —
// the kind of thing no AI agent passing a test can honestly claim.
const ENTRY =
  "I once burned toast, blamed the toaster, apologized to it, and ate the toast anyway because I was too hungry to start over.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
