import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("example", () => {
  const input = `\
1
2
3
4
5
7
8
9
10
11`;

  assert.equal(solve(input), 11 * 4);
});
