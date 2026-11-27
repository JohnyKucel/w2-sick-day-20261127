import { mkdirSync, writeFileSync } from "node:fs";

const entry = "Sorry, I can't make it in — I sneezed so hard my back went out, and now my mattress has filed for full custody of me, effective immediately.";
const outPath = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(outPath, entry, "utf8");
