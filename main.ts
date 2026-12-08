import { mkdirSync, writeFileSync } from "node:fs";

// One original office-life joke in exactly one sentence.
const JOKE =
  "I finally blocked two hours of focus time on my calendar, and my manager booked right over it with a meeting titled 'Protecting Your Focus Time.'";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
