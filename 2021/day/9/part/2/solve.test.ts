import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("example", () => {
  const input = `\
2199943210
3987894921
9856789892
8767896789
9899965678`;

  assert.equal(solve(input), 1134);
});
