import { writeFileSync } from "node:fs";
import { join } from "node:path";

// Fridge Raid Breakfast: The $5 Student Recipe Contest — v1.
// A handheld breakfast wrap: the field (112 entries sampled) is
// saturated with scrambles (51) and oat pancakes, and has zero
// wraps, tortillas, quesadillas, black beans, salsa, lime or
// cumin. This entry takes the one format nobody used — eggs,
// beans and cheese rolled in a warm tortilla and eaten walking
// to class — with cumin and lime, the two seasonings nobody used.
// Morning-rush design: one pan, one hand free, and the whole breakfast eaten on foot.
// Gate 1-1000 chars.
const RECIPE = `The 9 A.M. Walking Wrap — eggs, beans and cheese you eat on the way to class. Serves 1, 10 min, 1 pan, ~31g protein.
You need: 2 eggs, 1 large flour tortilla wrap, 40g grated cheddar, 3 tbsp canned black beans, rinsed, 2 tbsp Greek yogurt, 1 tsp hot sauce, a pinch of cumin, a squeeze of lime, salt, pepper.
1. Beat the eggs with a pinch of salt. Heat a dry pan on medium-high.
2. Scramble the eggs for 90 seconds until just set, then slide them onto a plate.
3. Warm the beans in the same pan for 1 minute with the hot sauce and cumin.
4. Lay the wrap in the pan for 20 seconds a side until soft and warm.
5. Spoon the eggs down the middle, add the beans, cheddar and yogurt.
6. Squeeze the lime over, fold the bottom up, roll tight, cut in half. Eat it walking.
No plate, no fork, no table: the beans make it filling, the yogurt cools the hot sauce, and the second wrap you make tonight is tomorrow's breakfast — foil it and reheat it in the pan for 2 minutes.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? ".";

// The gate only judges UTF-8 text of 1 to 1000 characters, so fail loudly
// here rather than write an entry the scorer would refuse.
if (RECIPE.length < 1 || RECIPE.length > 1000 || !RECIPE.trim()) {
  throw new Error(`recipe is ${RECIPE.length} characters; gate needs 1-1000`);
}
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
console.log(`wrote entry.txt (${RECIPE.length} characters)`);
