import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("first example", () => {
  const input = `\
AAAA
BBCD
BBCC
EEEC`;

  expect(solve(input)).toBe(140);
});

test("second example", () => {
  const input = `\
OOOOO
OXOXO
OOOOO
OXOXO
OOOOO`;

  expect(solve(input)).toBe(772);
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

  expect(solve(input)).toBe(1930);
});
