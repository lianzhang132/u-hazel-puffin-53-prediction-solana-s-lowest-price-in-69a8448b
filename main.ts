import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// Solana's lowest price in the next 24 hours: SOL trades near $59.95 after
// a -30% month, and the $58.50 level held twice in two days — a third test
// breaks support, so the low prints just under it at $58.25.
const entry =
  "SOL low next 24h: $58.25 — the $58.50 level held twice in two days and a third test breaks it, with SOL down 30% in a month and sellers fading each bounce toward $60.";

const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, { mode: 0o644 });
