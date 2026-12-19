import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("first example", () => {
  const input = `\
AAAA
BBCD
BBCC
EEEC`;

  expect(solve(input)).toBe(80);
});

test("second example", () => {
  const input = `\
OOOOO
OXOXO
OOOOO
OXOXO
OOOOO`;

  expect(solve(input)).toBe(436);
});

test("E-shaped region example", () => {
  const input = `\
EEEEE
EXXXX
EEEEE
EXXXX
EEEEE`;

  expect(solve(input)).toBe(236);
});

test("nested example", () => {
  const input = `\
AAAAAA
AAABBA
AAABBA
ABBAAA
ABBAAA
AAAAAA`;

  expect(solve(input)).toBe(368);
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

  expect(solve(input)).toBe(1206);
});
