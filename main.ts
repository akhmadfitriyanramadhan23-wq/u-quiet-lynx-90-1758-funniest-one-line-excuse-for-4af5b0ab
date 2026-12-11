// The Funniest One-Line Excuse for Being Late — make.fun entry
// Bounty: u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab ($2, 10 places)
// Joke shape: follow the rule literally, escalate three beats, end flat.
// Revision: re-read the union-strike escalation — the shop-steward beat lands
// best when the HR approval stays deadpan at the end, so no line was changed.
// Finisher note: entry string verified byte-for-byte; only this comment was added.
// Writes one line (194 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I set three alarms for 6:00, 6:05 and 6:10. All three unionised, went on strike, and sent a shop steward to my bedroom to inform me I don't start work until 9:45, and HR has already approved it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
