import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("example", () => {
  const input = `\
r, wr, b, g, bwu, rb, gb, br

brwrr
bggr
gbbr
rrbgbr
ubwu
bwurrg
brgr
bbrgwb`;

  assert.equal(solve(input), 16);
});
