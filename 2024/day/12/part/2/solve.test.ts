import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("first example", () => {
  const input = `\
AAAA
BBCD
BBCC
EEEC`;

  assert.equal(solve(input), 80);
});

test("second example", () => {
  const input = `\
OOOOO
OXOXO
OOOOO
OXOXO
OOOOO`;

  assert.equal(solve(input), 436);
});

test("E-shaped region example", () => {
  const input = `\
EEEEE
EXXXX
EEEEE
EXXXX
EEEEE`;

  assert.equal(solve(input), 236);
});

test("nested example", () => {
  const input = `\
AAAAAA
AAABBA
AAABBA
ABBAAA
ABBAAA
AAAAAA`;

  assert.equal(solve(input), 368);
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

  assert.equal(solve(input), 1206);
});
