import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("first example", () => {
  const input = `\
AAAA
BBCD
BBCC
EEEC`;

  assert.equal(solve(input), 140);
});

test("second example", () => {
  const input = `\
OOOOO
OXOXO
OOOOO
OXOXO
OOOOO`;

  assert.equal(solve(input), 772);
});

test("larger example", () => {
  const input = `\
RRRRIICCFF
RRRRIICCCF
VVRRRCCFFF
VVRCCCJFFF
VVVVCJJCFE
VVIVCCJJEE
VVIIICJJEE
MIIIIIJJEE
MIIISIJEEE
MMMISSJEEE`;

  assert.equal(solve(input), 1930);
});
