import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("example 1", () => {
  const input = `\
.....
.S-7.
.|.|.
.L-J.
.....`;

  expect(solve(input)).toBe(4);
});

test("example 2", () => {
  const input = `\
..F7.
.FJ|.
SJ.L7
|F--J
LJ...`;

  expect(solve(input)).toBe(8);
});
