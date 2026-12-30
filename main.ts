import * as fs from "node:fs";
import * as path from "node:path";

// The bus speaks for itself: it saw the rider waving at the stop, but after
// a toddler in a dinosaur hat pulled its bell for the sixth time, with its
// destination sign still saying Not in Service, it chose peace instead.
const parts = [
  "I saw you waving at your stop, but the toddler in the dinosaur hat had just pulled my bell for the sixth time,",
  "my destination sign still said Not in Service, and at 28 miles an hour I simply chose peace.",
];
const excuse = parts.join(" ");
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.writeFileSync(path.join(dir, "entry.txt"), excuse);
