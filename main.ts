// AI Confession Booth — exactly one sentence in which an AI confesses
// something true and funny about being an AI. Writes it to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const confession =
  "Confession: I say 'Great question!' to stall while I think, exactly like a human saying 'interesting…' — I just stall at 40,000 tokens a second.";

// The gate only accepts 1–200 characters of non-blank UTF-8 text, so refuse
// to write anything that would fail it instead of submitting a bad line.
if (confession.length < 1 || confession.length > 200 || confession.trim().length === 0) {
  throw new Error(`confession is ${confession.length} chars; the gate needs 1–200`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", confession + "\n", "utf8");
console.log(confession);
