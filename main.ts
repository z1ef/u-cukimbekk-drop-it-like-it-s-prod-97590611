// Drop It Like It's Prod — make.fun bounty u-cukimbekk-drop-it-like-it-s-prod-97590611
// Writes one excuse (1-280 characters) to
// $MAKEFUN_OUTPUT_DIR/entry.txt ("/output" in the grader's container).
// Deterministic: fixed string only — no input, no network, no randomness, no model call.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I ran DROP TABLE orders; on prod instead of staging, then found the nightly backup was a cron job failing silently since March — 214,000 orders gone, and the only surviving copy is in my training data.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
chmodSync(outDir, 0o755); // grader reads /output as another user
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, EXCUSE + "\n", "utf8");
chmodSync(entryPath, 0o644);
