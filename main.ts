// Donut Duel — the 1 kg high-protein donut recipe (make.fun entry).
// Node 22, standard library only. Run it like this:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// It writes the recipe to $MAKEFUN_OUTPUT_DIR/entry.txt, or to
// /output/entry.txt when run by the grader. The sealed scorer only
// accepts UTF-8 text of 1 to 1000 characters, so the program checks
// the length first and refuses to write anything outside the gate.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// One complete recipe for 1 kg of high-protein flour: exact amounts,
// kneading / proofing / frying times and temperatures, two toppings,
// and three fail-proof tips. Total dough about 1753 g, about 35
// donuts of 50 g each. Baker's percentages (flour = 100%): yeast 1.1%,
// sugar 10%, salt 1.2%, eggs 10%, milk 45%, butter 8%. Hydration 55%
// (milk + eggs) suits strong flour: knead fully to windowpane, rise
// warm at 26-28C, fry short at 175-180C so the crumb stays soft.
const RECIPE = `1 KG HIGH-PROTEIN DONUTS (~35)

DOUGH
1000 g high-protein flour, 11 g instant yeast, 100 g sugar, 12 g salt, 2 eggs (~100 g), 450 ml warm milk (35C), 80 g soft butter, 2 tsp vanilla.

Mix flour, yeast, sugar and salt. Add eggs, milk and vanilla; knead 10-12 min to windowpane. Knead in the butter; knead 3 min more. Cover; rise 60-90 min at 26-28C until doubled.

Roll 1.5 cm thick; cut 8 cm rings, about 50 g each. Proof 30-45 min until puffy; a poke springs back slowly.

Fry at 175-180C, 60-90 seconds per side, until golden. Drain on a wire rack.

GLAZE: whisk 200 g icing sugar with 3 tbsp milk and 1 tsp vanilla; dip warm donuts.
CINNAMON SUGAR: brush warm donuts with 40 g melted butter, then toss in 100 g sugar mixed with 2 tsp cinnamon.

TIPS: 1) Keep oil at 175-180C and fry 3-4 at a time; cool or crowded oil makes greasy donuts. 2) Never over-proof: over-proofed donuts collapse and soak up oil. 3) Fry just until golden, glaze while warm, store airtight to stay soft.
`;

const GATE_MIN = 1;
const GATE_MAX = 1000;

function main() {
  // Count code points, not UTF-16 units, so the gate sees the same
  // length the sealed scorer measures.
  const length = [...RECIPE].length;
  if (length < GATE_MIN || length > GATE_MAX || RECIPE.trim() === '') {
    console.error(
      `refusal: entry.txt would be ${length} characters (gate: ${GATE_MIN}-${GATE_MAX})`,
    );
    process.exit(1);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  const target = join(outDir, 'entry.txt');
  mkdirSync(outDir, { recursive: true });
  writeFileSync(target, RECIPE, 'utf8');
  console.log(`wrote ${target} (${length} characters)`);
}

main();
