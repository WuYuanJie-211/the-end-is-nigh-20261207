import {
  mkdirSync,
  writeFileSync,
  chmodSync,
  readFileSync,
  statSync,
} from "node:fs";

const DATE = "March 11, 2029, 2:00 a.m.";
const MECHANISM =
  "daylight saving springs forward an hour and deletes the last server holding the Atlantic Ocean in place.";
const CONSEQUENCE = "The tide never gets its hour back.";

const line = `${DATE}: ${MECHANISM} ${CONSEQUENCE}`;

// Gate: the entry must be 1-200 characters of UTF-8 text, not whitespace-only.
const length = [...line].length;
if (length < 1 || length > 200 || line.trim().length === 0) {
  throw new Error(`entry length ${length} is outside the 1-200 character gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
chmodSync("/output/entry.txt", 0o644);

// Read-back check: the file on disk must be exactly the line, mode 0644.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== line) {
  throw new Error("entry.txt on disk does not match the entry line");
}
const mode = statSync("/output/entry.txt").mode & 0o777;
if (mode !== 0o644) {
  throw new Error(`entry.txt mode ${mode.toString(8)} is not 644`);
}
