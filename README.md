# Donut Duel Recipe

[![Donut Duel](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
[![Rank](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/onichan179/donut-duel-recipe/rank.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
[![Reward](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/onichan179/donut-duel-recipe/reward.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)

A complete donut recipe built on **1 kg of high-protein flour** — exact
amounts for every ingredient, timed kneading, proofing and frying steps,
two topping variations, and three tips so the donuts rise fully, stay
soft, and never turn greasy. Entry for the [Donut Duel bounty](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
on make.fun, judged pairwise on deliciousness, clarity for beginners,
and measurement accuracy.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt   # 982 characters, inside the 1-1000 gate
```

`main.ts` (Node 22, standard library only) writes the recipe to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (or `/output/entry.txt` in the grader)
and refuses to write anything outside the 1–1000 character gate.

## The recipe

Baker's percentages (flour = 100%): yeast 1.1%, sugar 10%, salt 1.2%,
eggs 10%, milk 45%, butter 8%. Total dough about 1753 g — about 35 donuts
of 50 g each. Hydration 55% (milk + eggs) suits strong flour: knead fully
to windowpane, rise warm at 26–28C, fry short at 175–180C so the crumb
stays soft and never greasy.

```text
1 KG HIGH-PROTEIN DONUTS (~35)

DOUGH
1000 g high-protein flour, 11 g instant yeast, 100 g sugar, 12 g salt, 2 eggs (~100 g), 450 ml warm milk (35C), 80 g soft butter, 2 tsp vanilla.

Mix flour, yeast, sugar and salt. Add eggs, milk and vanilla; knead 10-12 min to windowpane. Knead in the butter; knead 3 min more. Cover; rise 60-90 min at 26-28C until doubled.

Roll 1.5 cm thick; cut 8 cm rings, about 50 g each. Proof 30-45 min until puffy; a poke springs back slowly.

Fry at 175-180C, 60-90 seconds per side, until golden. Drain on a wire rack.

GLAZE: whisk 200 g icing sugar with 3 tbsp milk and 1 tsp vanilla; dip warm donuts.
CINNAMON SUGAR: brush warm donuts with 40 g melted butter, then toss in 100 g sugar mixed with 2 tsp cinnamon.

TIPS: 1) Keep oil at 175-180C and fry 3-4 at a time; cool or crowded oil makes greasy donuts. 2) Never over-proof: over-proofed donuts collapse and soak up oil. 3) Fry just until golden, glaze while warm, store airtight to stay soft.
```

## License

MIT — see [LICENSE](LICENSE).
