import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Biscuit, 8:14 p.m., your ankle still smelling of the rain: the mattress sagged, the minibar was empty, and I slept on your face anyway.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const size = Buffer.byteLength(LINE, "utf8");
if (size < 1 || size > 159) {
  throw new Error(`entry must be 1-159 bytes, got ${size}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
