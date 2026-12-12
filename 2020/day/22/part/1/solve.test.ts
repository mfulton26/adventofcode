import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("example", () => {
  const input = `\
Player 1:
9
2
6
3
1

Player 2:
5
8
4
7
10`;

  assert.equal(solve(input), 306);
});
