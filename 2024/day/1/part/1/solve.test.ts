import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("example", () => {
  const input = `\
3   4
4   3
2   5
1   3
3   9
3   3`;

  assert.equal(solve(input), 11);
});
