import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

const input = `\
...#......
.......#..
#.........
..........
......#...
.#........
.........#
..........
.......#..
#...#.....`;

test("example 10x", () => {
  expect(solve(input, { multiplier: 10 })).toBe(1030);
});

test("example 100x", () => {
  expect(solve(input, { multiplier: 100 })).toBe(8410);
});
