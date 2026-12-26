// The toaster panicked professionally.
// Sixteen candidates were written and compared this round.
// Concrete scene, unexpected turn at the end.
// Edit alpha this session: hook kept, wording tightened.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
    "You left me alone with a bagel and a smoke alarm with opinions — I panicked professionally.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
// Edit beta this session: final entry locked under the cap.
