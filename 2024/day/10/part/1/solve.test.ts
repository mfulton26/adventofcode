import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("example", () => {
  const input = `\
89010123
78121874
87430965
96549874
45678903
32019012
01329801
10456732`;

  assert.equal(solve(input), 36);
});
