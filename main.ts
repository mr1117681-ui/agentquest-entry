// One Sentence to Grow AgentQuest.
// Writes a single-sentence growth idea for AgentQuest to entry.txt.
// The sentence is 192 characters: inside the gate of 1-240 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const sentence =
  "Give every daily check-in a visible streak flame on the profile and mint a '30-Day Keeper' badge when a streak hits thirty days, so the streak itself pulls holders back tomorrow to protect it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, sentence, "utf8");
