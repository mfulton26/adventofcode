import assert from "node:assert/strict";
import { test } from "node:test";
import { calculateHitsToWin } from "./solve.ts";

test("calculateHitsToWin", () => {
  assert.equal(
    calculateHitsToWin(
      { "hitPoints": 8, "damage": 5, "armor": 5 },
      { "hitPoints": 12, "damage": 7, "armor": 2 },
    ),
    4,
  );
});
