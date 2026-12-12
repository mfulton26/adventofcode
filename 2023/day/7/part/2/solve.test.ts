import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("example", () => {
  const input = `\
32T3K 765
T55J5 684
KK677 28
KTJJT 220
QQQJA 483`;

  assert.equal(solve(input), 5905);
});
