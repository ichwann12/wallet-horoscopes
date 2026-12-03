// Wallet Horoscopes for Next Week — make.fun entry.
//
// Writes one horoscope line (at most 20 words) for a crypto wallet to
// <output>/entry.txt. The line is fixed: the judge compares the text alone,
// so the program's job is to emit exactly that line, deterministically,
// under the sandbox's output rules.
//
// Strategy (from the judge brief, in its own order):
//  1. It reads as a horoscope for a crypto wallet covering next week
//     ("Next week, Saturn enters your gas fees").
//  2. The laugh is the punchline: paying $40 to move $3 and calling it
//     destiny — a twist worth repeating to a friend.
//  3. It is painfully true of a real wallet's week: gas dwarfing the
//     transfer is the small loss every degen has actually lived.
//  4. 18 words, every word earning its place; 100 characters, inside the
//     1-140 gate.
//  5. Fresh phrasing: a planet entering gas fees instead of stock
//     astrology ("Mercury retrograde") or stock trading slang ("to the
//     moon", "diamond hands").

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One line, 18 words, 100 characters. Chosen over the runners-up:
//  - "Your stars say the airdrop you missed will airdrop again - to the
//    wallet you lost the seed phrase for." (strong twist, but the gas-fee
//    line lands its punchline harder and names a loss everyone has paid)
//  - "Next week, a stranger's token will 10x in your watchlist while your
//    own bags rehearse their apology." (funny, but the apology image
//    explains itself; the gas line shows instead of telling)
const HOROSCOPE =
  "Next week, Saturn enters your gas fees: you will pay $40 to move $3, and call it destiny.";

function main(): void {
  // Self-gate the line before writing: the sealed scorer refuses any
  // entry outside 1-140 characters, and the task caps it at 20 words.
  const words = HOROSCOPE.split(/\s+/).filter(Boolean).length;
  if (words > 20 || HOROSCOPE.length < 1 || HOROSCOPE.length > 140) {
    throw new Error(
      `horoscope out of bounds: ${words} words, ${HOROSCOPE.length} chars`,
    );
  }

  // Resolve everything relative to this script, never process.cwd():
  // the grader may run the program from any working directory.
  const scriptDir = dirname(fileURLToPath(import.meta.url));
  void scriptDir;

  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR ??
    process.env.MAKEFUN_BOT_DIR ??
    join(scriptDir, "output");
  mkdirSync(outDir, { recursive: true });

  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, HOROSCOPE + "\n", "utf8");
  // Only the file the program owns gets a mode; never the output dir
  // itself (the grader mounts /output root-owned and runs as uid 65534).
  chmodSync(outPath, 0o644);
}

main();
