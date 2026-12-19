import { mkdirSync, writeFileSync } from "node:fs";

// Final pass: three betrayals, one line, length-guarded.
type Entry = { text: string; limit: number };

function buildEntry(): Entry {
  const betrayals = [
    "my snooze button filed for overtime",
    "my bus ghosted me",
    "my left shoe is still dating the couch",
  ];
  return { text: `Sorry I'm late—${betrayals.join(", and ")}.`, limit: 180 };
}

function validate(entry: Entry): string {
  const clean = entry.text.trim().replace(/\s+/g, " ");
  if (!clean || clean.length > entry.limit) {
    throw new Error(`entry length ${clean.length} outside 1-${entry.limit}`);
  }
  if (clean.includes("\n")) throw new Error("entry must be one line");
  return clean;
}

const finalText = validate(buildEntry());
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", finalText + "\n", "utf8");
console.log(finalText);
