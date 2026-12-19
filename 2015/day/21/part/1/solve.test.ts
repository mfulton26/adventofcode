import { expect, test } from "vite-plus/test";

import { calculateHitsToWin } from "./solve.ts";

test("calculateHitsToWin", () => {
  expect(
    calculateHitsToWin(
      { hitPoints: 8, damage: 5, armor: 5 },
      { hitPoints: 12, damage: 7, armor: 2 },
    ),
  ).toBe(4);
});
