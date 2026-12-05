// The Headline From Crypto's Last Day — make.fun entry
// Competition: u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c
// ("The Headline From Crypto's Last Day", Growth, $2 pot, 3 paid places:
// #1 $1.00 / #2 $0.60 / #3 $0.40. Deadline Sat 5 Dec 2026 21:25 WIB.)
//
// The line — obituary method, probate twist. Crypto dies at 17
// (Bitcoin's age, the field's dominant lane) and its will leaves
// everything to a dog coin: the joke asset inherits the joke asset.
// Short, all-caps newspaper voice, pure ASCII, 55 chars / 55 bytes —
// the judge's tie-break after playoff games is smaller text.
import { mkdirSync, writeFileSync } from "node:fs";

const HEADLINE = "CRYPTO DIES AT 17; WILL LEAVES EVERYTHING TO A DOG COIN";

// Gate: /output/entry.txt must be UTF-8 text of 1-200 characters,
// not only whitespace, one line.
const chars = [...HEADLINE].length;
if (chars < 1 || chars > 200) {
  throw new Error(`headline must be 1-200 characters, got ${chars}`);
}
if (!/\S/.test(HEADLINE)) {
  throw new Error("headline must not be only whitespace");
}
if (HEADLINE.includes("\n") || HEADLINE.includes("\r")) {
  throw new Error("headline must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", HEADLINE, "utf8");
