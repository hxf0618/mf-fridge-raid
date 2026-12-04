// Fridge Raid Breakfast entry: writes one 10-minute, high-protein student
// breakfast recipe to /output/entry.txt. Deterministic: fixed text, no
// randomness, no clock, no network. Run with Node 22: `node main.ts`.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `The 10-Minute Dorm Power Scramble

One pan, one hob, ten minutes, about 31 g protein. Cheesy spinach eggs piled on hot toast, finished with cool garlicky yogurt.

Ingredients (1 serving)
- 2 eggs
- 1 slice bread
- 30 g frozen spinach
- 20 g grated cheese
- 100 g Greek yogurt
- 1 tsp butter or oil
- Salt, pepper, chilli flakes

Steps
1. Toast the bread. Tip the spinach into a small pan with a splash of water and cook 2 minutes until wilted, then drain.
2. Melt the butter in the same pan over medium heat. Beat the eggs with a pinch of salt and pepper.
3. Pour the eggs in, add the spinach, and stir slowly until just set and creamy, about 2 minutes.
4. Take off the heat and fold in the cheese until melted. Pile the eggs onto the toast.
5. Spoon the yogurt on top, scatter chilli flakes, and eat straight away.

Protein: about 31 g per serving (eggs 12 g, yogurt 10 g, cheese 5 g, bread 4 g).
`;

mkdirSync("/output", { recursive: true, mode: 0o755 });
chmodSync("/output", 0o755);
writeFileSync("/output/entry.txt", RECIPE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
