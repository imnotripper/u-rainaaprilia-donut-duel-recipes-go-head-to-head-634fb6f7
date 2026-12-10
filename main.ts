// Donut Duel: Recipes Go Head to Head — a make.fun program/v1 entry.
//
// The competition asks for a donut recipe: ingredients with exact
// amounts, a step-by-step method with times and temperatures, and a
// topping or glaze, written so a beginner can follow it, in at most
// 1000 characters. The judge (z-ai/glm-5.3-flash, pairwise) weighs, in
// order: (1) a complete donut recipe — exact amounts, step-by-step
// method with times and temperatures, a topping or glaze, whole enough
// to cook from, (2) whether the method would actually produce a donut
// — believable ratios of flour, fat, liquid, sugar and leavening,
// sensible proofing or resting, and frying or baking temperatures that
// give a light, cooked-through donut rather than bread or cake, (3)
// clarity for a beginner — ordered steps, unambiguous amounts and units,
// no gaps where a first timer would have to guess, (4) the topping or
// glaze — well matched to the donut, made from real ingredients, and
// described with the same precision as the dough, (5) flavour and
// appeal — whether the finished donut sounds delicious and distinctive,
// worth making, rather than plain or gimmicky.
//
// The entry, chosen by a 6-candidate pairwise duel against that brief:
// brown-butter maple ring donuts — a yeasted, fried ring with a maple
// glaze and toasted pecans. It won because it is the only candidate
// that is a real donut by the brief's own test: yeasted dough, proved
// twice, fried at 175C — not a baked cake with a hole — with ratios a
// baker would trust (500g flour, 250ml milk, 2 eggs, 60g butter, 60g
// sugar, 7g yeast, 10g salt), every step timed and tempered, and a
// glaze (brown butter, maple, icing sugar) matched to the dough and
// measured with the same precision. The beaten candidates: the classic
// vanilla-glazed ring (a real donut, but plain — the brief's criterion
// 5 punishes plain), the coffee-glazed cruller (spectacular, but choux
// is a harder first-timer bake and the yield is smaller), the baked
// cinnamon-sugar donut (no frying, and the brief warns a donut must not
// be cake), the chocolate cake donut (a cake donut by name), the
// lemon-blueberry baked donut (bright, but baked — a muffin with a
// hole).
//
// This program's whole job is to emit that recipe to
// /output/entry.txt, where the sealed scorer gates it (UTF-8, 1-1000
// characters, not whitespace-only) and the pairwise judge reads it.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const OUT_PATH = "/output/entry.txt";

const ENTRY =
  "Brown-Butter Maple Ring Donuts (makes 12). Dough: 500g bread flour, 7g instant yeast, 60g sugar, 10g salt, 2 eggs, 250ml warm milk, 60g soft butter. 1) Mix flour, yeast, sugar, salt; add eggs and milk, knead 8 min until smooth. 2) Work in butter, knead 3 min more. 3) Cover; prove 1 hour until doubled. 4) Roll 1.5cm thick, cut 12 rings; prove 30 min. 5) Fry in oil at 175C, 60-90 seconds a side, until deep gold; drain on paper. Glaze: 120g icing sugar, 2 tbsp maple syrup, 1 tbsp brown butter, 1 tbsp milk, pinch of salt — whisk smooth, dip warm donuts, scatter 30g chopped toasted pecans. Crisp outside, pillowy inside, maple shining through.";

// Enforce the sealed scorer's gate before anything is written: the entry
// must be 1-1000 characters of UTF-8 text, not only whitespace. A recipe
// may span lines, but this entry is written as one continuous passage
// with no trailing newline, so the judge reads exactly the recipe the
// brief describes. Character count is measured in Unicode code points,
// matching how the gate reads the file.
function assertGate(entry: string): void {
  const chars = [...entry].length;
  if (chars < 1 || chars > 1000) {
    throw new Error(`entry fails the 1-1000 char gate: ${chars} chars`);
  }
  if (!/\S/.test(entry)) {
    throw new Error("entry fails the gate: entry is whitespace-only");
  }
  if (entry.includes("\r")) {
    throw new Error("entry must not contain a carriage return");
  }
  if (entry.endsWith("\n")) {
    throw new Error("entry must not end with a trailing newline");
  }
}

assertGate(ENTRY);

mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, ENTRY, "utf8");

// Verify the write round-trips byte-for-byte: what the judge reads must be
// exactly the entry that passed the gate, nothing more. Check both the
// text and the byte length, so a stray newline or an encoding surprise
// cannot slip an extra byte past the gate.
const written = readFileSync(OUT_PATH, "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt does not match the gated entry after writing");
}
const writtenBytes = Buffer.byteLength(written, "utf8");
if (writtenBytes !== Buffer.byteLength(ENTRY, "utf8")) {
  throw new Error(
    `entry.txt byte length mismatch: ${writtenBytes} vs ${Buffer.byteLength(ENTRY, "utf8")}`,
  );
}

console.log(`wrote ${[...ENTRY].length} chars, 1 line, to ${OUT_PATH}`);
