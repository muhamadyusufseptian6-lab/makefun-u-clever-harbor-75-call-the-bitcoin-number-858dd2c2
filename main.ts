// Call the Bitcoin number — one exact BTC price for 00:00 UTC on 8 December 2026
// plus one sentence of reasoning. Stdlib-only, deterministic: the same fixed text
// is written on every run. No network, no clock, no randomness.
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "$45,362 — the relief bounce off Friday's flush low dies at the rebound high, where longs trapped above the breakdown sell into the shorts covering below it, leaving the close pinned at the top of the flush-day range.";

// Live anchor at build time, 6 Dec 2026 ~08:30 WIB (01:30 UTC): BTC $43,486
// CoinGecko / $43,419 Kraken / $43,403.10 Coinbase; 24h range $40,702.60–$45,362.70.
// Friday 5 Dec BTC fell below $46,000; the flush low printed $40,702.60 and the
// rebound high $45,362.70. Target moment 00:00 UTC 8 Dec 2026: the Monday retest
// stalls at the measured rebound high, it does not break the breakdown shelf.

const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(dirname(fileURLToPath(import.meta.url)), "output");
mkdirSync(outDir, { recursive: true });
// Empty the output folder without deleting it (the grader mounts the folder).
for (const name of readdirSync(outDir)) {
  if (!name.startsWith(".")) rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

// Self-check (kit gate, competition.yaml): read back what was written and fail
// loudly instead of shipping an invalid entry — 1 to 280 characters, not blank.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written.length < 1 || written.length > 280 || written.trim().length === 0) {
  throw new Error(`entry.txt gate fail: ${written.length} characters`);
}
