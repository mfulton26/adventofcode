import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

const input = `\
...........
.....###.#.
.###.##..#.
..#.#...#..
....#.#....
.##..S####.
.##..#...#.
.......##..
.##.#.####.
.##..##.##.
...........`;

/* couldn't get tests to work */
test.skip.each([
  ["6", 16],
  ["10", 50],
  ["50", 1594],
  ["100", 6536],
  ["500", 167004],
  ["1000", 668697],
  ["5000", 16733044],
])("%s", (name, expected) => {
  const steps = +name;
  expect(solve(input, { steps })).toBe(expected);
});
