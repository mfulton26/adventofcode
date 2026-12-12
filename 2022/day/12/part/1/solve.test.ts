import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("example", () => {
  const input = `\
Sabqponm
abcryxxl
accszExk
acctuvwj
abdefghi`;

  assert.equal(solve(input), 31);
});
