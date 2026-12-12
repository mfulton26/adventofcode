import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("smaller example", () => {
  const input = `\
.....
..##.
..#..
.....
..##.
.....`;

  assert.equal(solve(input), 25);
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

  assert.equal(solve(input), 110);
});
