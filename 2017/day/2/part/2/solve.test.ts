import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("example", () => {
  const input = `\
5 9 2 8
9 4 7 3
3 8 6 5`;

  assert.equal(solve(input), 9);
});
