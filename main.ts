import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "A pickle in a milkshake is just a dare the dairy accepts: the brine cuts the sweet, the crunch answers the cream, and cold salt makes the whole thing taste like it meant to happen.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Post-write read-back verification: re-read /output/entry.txt and assert it is exactly the entry line.
{
  const { readFileSync } = await import("node:fs");
  const back = readFileSync("/output/entry.txt", "utf8");
  const bytes = Buffer.byteLength(back, "utf8");
  if (back !== ENTRY) throw new Error("read-back mismatch");
  if (back.length !== 180 || bytes !== 180) {
    throw new Error(`read-back length mismatch: ${back.length} chars, ${bytes} bytes`);
  }
  if (back.endsWith("\n")) throw new Error("trailing newline present");
  console.log("verify: read-back OK — 180 chars, 180 bytes, no trailing newline");
}
