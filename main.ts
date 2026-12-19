import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry I'm late—my snooze button filed for overtime, my bus ghosted me, and my left shoe is still dating the couch.";

if (excuse.length < 1 || excuse.length > 180) throw new Error("entry length out of gate");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
