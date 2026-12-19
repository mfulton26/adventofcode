import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("smaller example", () => {
  const input = `\
.....
..##.
..#..
.....
..##.
.....`;

  expect(solve(input)).toBe(25);
});

test("larger example", () => {
  const input = `\
....#..
..###.#
#...#.#
.#...##
#.###..
##.#.##
.#..#..`;

  expect(solve(input)).toBe(110);
});
