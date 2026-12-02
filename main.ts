import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Monday: 'I can do that.' Wednesday: 'I can do that differently.' Friday: 'Per my summary, I already did that.' I trust it completely.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
