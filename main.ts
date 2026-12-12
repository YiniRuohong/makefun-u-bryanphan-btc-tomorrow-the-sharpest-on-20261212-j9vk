/**
 * make.fun bounty: "BTC Tomorrow: The Sharpest One-Line Call"
 *
 * Emits a single sentence holding an exact BTC/USD close for tomorrow, the one
 * macro or on-chain catalyst that gets it there, and an unhedged direction.
 *
 * Usage: MAKEFUN_OUTPUT=$PWD/out/entry.txt node main.ts
 * The artifact path defaults to /output/entry.txt.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

/** The call. One sentence, ASCII punctuation only. */
const SENTENCE =
  "BTC closes Sunday at $108,240, up 3.2%: perp funding flipped negative into a thin weekend book, so every short left pays for the privilege of being wrong.";

const MIN_CHARS = 1;
const MAX_CHARS = 199; // artifact contract
const BRIEF_CHARS = 160; // bounty brief hard cap
const PRICE_LEVEL = /\$\d{1,3}(?:,\d{3})+(?:\.\d+)?/;
const ASCII_PRINTABLE = /^[\x20-\x7e]+$/;

/** Count Unicode code points, not UTF-16 units. */
function charCount(text: string): number {
  return [...text].length;
}

function buildEntry(): string {
  const text = SENTENCE.trim().replace(/\s+/g, " ");
  const chars = charCount(text);

  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(`entry is ${chars} chars, expected ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (chars > BRIEF_CHARS) {
    throw new Error(`entry is ${chars} chars, the brief caps a call at ${BRIEF_CHARS}`);
  }
  if (!ASCII_PRINTABLE.test(text)) {
    throw new Error("entry must use ASCII printable characters only");
  }
  if (!PRICE_LEVEL.test(text)) {
    throw new Error("entry must state an exact dollar price level");
  }

  return text;
}

function main(): void {
  const outPath = resolve(process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt");
  const text = buildEntry();

  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, `${text}\n`, "utf8");

  console.log(text);
  console.log(`length: ${charCount(text)}`);
}

main();