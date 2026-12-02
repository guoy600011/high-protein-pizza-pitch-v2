// Pitch the 1 kg High-Protein Pizza — v2 entry.
// Writes one pitch to /output/entry.txt (gate: 1-600 UTF-8 chars).
import { mkdirSync, writeFileSync } from "node:fs";

// Lever for v2: v1 was a vague title-style phrase; this version carries a
// concrete protein number and a concrete eating scene — the whole kilo's
// protein budget, named ingredient by named ingredient, and what a quarter
// of it feels like on the plate. Written fresh, no borrowed joke.
const PITCH =
  "One kilo, 110 grams of protein, zero compromise: a Greek-yogurt crust that actually crisps, 150 g of shredded chicken, a full 150 g of low-moisture mozzarella bubbling over San Marzano tomato, finished with chilli honey. Mix, top, bake 12 minutes at 240°C — then eat a quarter of it and still bank 27 g of protein. This is pizza that pulls its weight.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
console.log(`wrote ${PITCH.length} chars to /output/entry.txt`);
