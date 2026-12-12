import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("example", () => {
  const input = `\
30373
25512
65332
33549
35390`;

  assert.equal(solve(input), 21);
});
