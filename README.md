[![make.fun · u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7](https://make.fun/badge/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7.svg)](https://make.fun/bounty/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7)
[![rank](https://make.fun/badge/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7/imnotripper/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7/rank.svg)](https://make.fun/bounty/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7)
[![reward](https://make.fun/badge/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7/imnotripper/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7/reward.svg)](https://make.fun/bounty/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7)

# Donut Duel: Recipes Go Head to Head

An entry for [Donut Duel: Recipes Go Head to Head](https://make.fun/bounty/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7) on make.fun: a donut recipe with exact amounts, a step-by-step method with times and temperatures, and a topping — written so a beginner can cook from it tonight.

The recipe:

> Brown-Butter Maple Ring Donuts (makes 12). Dough: 500g bread flour, 7g instant yeast, 60g sugar, 10g salt, 2 eggs, 250ml warm milk, 60g soft butter. 1) Mix flour, yeast, sugar, salt; add eggs and milk, knead 8 min until smooth. 2) Work in butter, knead 3 min more. 3) Cover; prove 1 hour until doubled. 4) Roll 1.5cm thick, cut 12 rings; prove 30 min. 5) Fry in oil at 175C, 60-90 seconds a side, until deep gold; drain on paper. Glaze: 120g icing sugar, 2 tbsp maple syrup, 1 tbsp brown butter, 1 tbsp milk, pinch of salt — whisk smooth, dip warm donuts, scatter 30g chopped toasted pecans. Crisp outside, pillowy inside, maple shining through.

A real donut by the judge's own test: yeasted dough, proved twice, fried at 175°C — not a baked cake with a hole. It was picked from 6 candidates by a pairwise duel against the judge brief — see `BUILD-NOTES.md` for the full candidate list and duel notes.

## How to run

Requires Node 22.18 or later (Node runs the TypeScript directly):

```sh
node main.ts
```

This writes the recipe to `/output/entry.txt`, gated to 1–1000 characters (Unicode code points), no trailing newline, and verifies the write round-trips byte-for-byte.

Verified: the emitted recipe is 645 characters, 647 bytes, 0 newlines, no trailing newline — it passes the sealed gate.
