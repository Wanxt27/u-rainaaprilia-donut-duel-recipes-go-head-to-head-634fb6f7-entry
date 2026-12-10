// Donut Duel entry: writes one complete vanilla-bean ring donut recipe
// to /output/entry.txt. Node 22, stdlib only, fully deterministic.
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `Vanilla-Bean Ring Donuts (makes 12)

Dough: 500g bread flour, 7g instant yeast, 60g caster sugar, 10g fine salt, 2 large eggs, 250ml warm milk (40°C/104°F), 60g soft butter, 1 tsp vanilla extract, oil for frying.

1. Whisk flour, yeast, sugar and salt. Beat in eggs, milk and vanilla, then knead in the butter until smooth and elastic, 8-10 minutes.
2. Cover and prove 60 minutes somewhere warm until doubled in size.
3. Roll 1cm thick on a floured surface. Cut 12 rings with an 8cm cutter and a 3cm hole cutter; re-roll scraps once.
4. Place on floured trays, cover loosely, and prove 30-40 minutes until puffy and springy.
5. Heat oil to 175°C (350°F). Fry 3-4 at a time, 60-75 seconds a side, until deep golden. Drain on a rack.
6. Glaze: whisk 150g icing sugar, 30ml milk, seeds of 1 vanilla bean (or 1 tsp extract) and a pinch of salt until smooth.
7. Dip the warm tops in the glaze, let the excess drip off, and set 10 minutes until firm. Eat the same day.
`;

function main(): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", RECIPE, "utf8");
}

main();
