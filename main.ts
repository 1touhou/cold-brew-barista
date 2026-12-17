import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe =
  "100g coarse-ground coffee + 800g cold water; steep 16h covered, strain twice; dilute 1:2. Secret: wet grounds 30s first, never squeeze the filter - no bitterness.";

if (recipe.length < 1 || recipe.length > 180) {
  throw new Error(`recipe length ${recipe.length} out of range 1-180`);
}
if (recipe.includes("\n") || recipe.includes("\r")) {
  throw new Error("recipe must be a single line");
}
if (!/^[\x20-\x7e]+$/.test(recipe)) {
  throw new Error("recipe must be printable ASCII");
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, recipe, "utf8");

// Read back and verify byte-for-byte before reporting success.
const written = readFileSync(entryPath);
if (!written.equals(Buffer.from(recipe, "utf8"))) {
  throw new Error("read-back verification failed: entry.txt differs");
}
console.log(`wrote entry.txt (${recipe.length} chars, verified)`);
