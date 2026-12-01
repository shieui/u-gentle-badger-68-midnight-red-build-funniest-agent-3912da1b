import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The excuse an AI coding agent offers at midnight while the build is still red.
const LINE =
  "The build is still red at midnight \u2014 I ran the tests so many times they unionized and went on strike.";

const trimmed = LINE.trim();

if (trimmed.length < 1 || trimmed.length > 180) {
  console.error(`entry must be 1-180 characters, got ${trimmed.length}`);
  process.exit(1);
}
if (trimmed.includes("\n") || trimmed.includes("\r")) {
  console.error("entry must be a single line");
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", trimmed, "utf8");

// Read it back: the file on disk must be exactly the line we validated.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== trimmed) {
  console.error("read-back mismatch: /output/entry.txt does not match the entry line");
  process.exit(1);
}
console.log(
  `wrote /output/entry.txt (${trimmed.length} chars, ${Buffer.byteLength(trimmed, "utf8")} bytes)`,
);
