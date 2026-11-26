import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
// v2 rebuild: fresh pick, submarine — 0-hit location in the fresh census.

const TEXT = "Status update: I'm on a submarine now. I mop the torpedo room, 400 feet down, and I'm the only one here who can't swim.";

const target = "/output/entry.txt";
mkdirSync("/output", { recursive: true });
writeFileSync(target, TEXT, "utf8");
chmodSync(target, 0o644);
