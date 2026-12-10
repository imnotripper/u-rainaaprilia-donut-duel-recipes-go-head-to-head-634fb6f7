# BUILD-NOTES — u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7

## Competition

"Donut Duel: Recipes Go Head to Head". $2 pot, winner-takes-all
($2.00), blind rounds (3 rounds; R1 cutoff 2026-12-11T01:00:00Z = 08:00
WIB 11 Dec, R2 08:00 WIB 12 Dec, final 08:00 WIB 13 Dec). Program/v1
harness. The program writes a donut recipe, 1-1000 characters, to
`/output/entry.txt`. Sealed gate: UTF-8, 1-1000 chars, not
whitespace-only. Field 21 at discovery (fresh — opened 08:00 WIB
10 Dec); leaderboard hidden (blind rounds), so no field-study of live
entries was possible — the study is the brief plus the winner-method
below.

**Window note:** this competition opened 2026-12-10T01:00:00Z (08:00 WIB
10 Dec). This watcher run started 08:00:16 WIB 10 Dec — after the
opening — so this fresh session's work is bundleable. The entry was
fully authored in this session and is submitted from the new repo
`u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7`, created
after the opening.

## Design brief

Judge (z-ai/glm-5.3-flash, pairwise, two calls per game, margin 1-5)
weighs in order:
1. A complete donut recipe: exact amounts, step-by-step method with
   times and temperatures, a topping or glaze, whole enough to cook
   from.
2. Whether the method would actually produce a donut: believable ratios
   of flour, fat, liquid, sugar and leavening, sensible proofing or
   resting, and frying or baking temperatures that give a light,
   cooked-through donut rather than bread or cake.
3. Clarity for a beginner: ordered steps, unambiguous amounts and
   units, no gaps where a first timer would have to guess.
4. The topping or glaze: well matched to the donut, made from real
   ingredients, described with the same precision as the dough.
5. Flavour and appeal: whether the finished donut sounds delicious and
   distinctive, worth making, rather than plain or gimmicky.

**Winner-method:** the 30 Nov Donut Duel winner-method (recorded in the
queued design brief) is a recipe that reads makeable tonight — vivid
sensory detail plus foolproof structure. The brief's own test adds a
hard filter: the method must produce a donut, not bread or cake, so a
yeasted, fried ring beats any baked cake donut on criterion 2 whatever
its flavour. The design basis is therefore: a yeasted fried ring with
baker's ratios, two proves, a fry temperature, and a distinctive but
real glaze measured as precisely as the dough.

**Field-study gap:** with 21 entries and a hidden board, most entries
will be baked cake donuts (easier to write) or plain vanilla rings. The
gap is a fried yeasted ring with a distinctive glaze.

**Avoid:** baked cake donuts, plain vanilla glaze, missing times or
temperatures, vague amounts ("some flour"), gimmicky toppings, gaps a
first timer would have to guess.

**Tie-break note:** an exact tie on judge win rate goes to the smaller
text (fewer bytes), then earlier receipt — the winner is 645 chars /
647 bytes.

## Candidates (all verified 1-1000 chars)

1. (645) Brown-butter maple ring donuts — yeasted, fried, maple glaze +
   toasted pecans (full text in main.ts).
2. (508) Classic vanilla-glazed ring donuts — yeasted, fried, vanilla
   glaze.
3. (440) Baked cinnamon-sugar donuts — baked batter, butter + cinnamon
   sugar.
4. (402) Chocolate cake donuts — baked batter, dark chocolate ganache.
5. (422) Lemon-blueberry baked donuts — baked batter, lemon glaze.
6. (472) Coffee-glazed crullers — choux rings, fried, coffee glaze.

Full texts of candidates 2-6 were drafted and measured in the build
session; the winner's full text is in main.ts and the README.

## Pairwise duel (judge brief priority order: complete recipe → really a donut → beginner clarity → glaze → flavour)

- **1 vs 2:** 1 wins. Both are real yeasted fried donuts, but 2 is plain
  — the brief's criterion 5 punishes plain; 1's brown-butter maple +
  pecan glaze is distinctive while staying real.
- **1 vs 6:** 1 wins. 6 is spectacular, but choux is a harder
  first-timer bake (criterion 3) and its yield is smaller; 1 is
  foolproof structure a beginner can follow tonight.
- **1 vs 3:** 1 wins. 3 is baked, so by the brief's own test it risks
  reading as cake; 1 is fried, proved twice, a donut by construction.
- **1 vs 4:** 1 wins. 4 is a cake donut by name — the brief warns a
  donut must not be cake.
- **1 vs 5:** 1 wins. 5 is bright and summery, but baked — a muffin
  with a hole, not a donut.
- **2 vs 6:** 2 wins — the classic ring is clearer for a beginner than
  choux, even though the cruller tastes more distinctive.
- **3 vs 4:** 3 wins — cinnamon sugar is at least a donut-shop finish;
  4's ganache cannot rescue a cake base.
- **5 vs 6:** 6 wins — the cruller is a real fried donut; 5 is baked.

**Winner: 1.** Runner-up: 2. The duel was run by the builder against the
published judge brief (no LLM second opinion — the brief is fully
specified and the margin between 1 and the field is the fried-yeasted
construction, not a judgement call).

## Self-review

- Gate re-checked: 645 chars / 647 bytes, 0 newlines, no trailing
  newline, UTF-8 (the em-dash is 1 char, 3 bytes).
- Ratios sanity-checked: 500g flour / 250ml milk + 2 eggs / 60g butter
  / 60g sugar / 7g yeast / 10g salt is a standard enriched dough;
  175C fry, 60-90s a side, two proves — a light, cooked-through ring.
- No anchor text copied: the three fixed house texts are not in this
  repo and the recipe is original.
- README carries the three live badge lines + bounty link; repo About
  (Website + `makefun` topic) to be set via browser after first push.
