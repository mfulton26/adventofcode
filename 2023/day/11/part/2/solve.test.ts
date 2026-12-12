import assert from "node:assert/strict";
import { test } from "node:test";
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
  assert.equal(solve(input, { multiplier: 10 }), 1030);
});

test("example 100x", () => {
  assert.equal(solve(input, { multiplier: 100 }), 8410);
});
