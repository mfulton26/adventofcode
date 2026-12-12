import assert from "node:assert/strict";
import { test } from "node:test";
import solve from "./solve.ts";

test("example 1", () => {
  const input = `\
.....
.S-7.
.|.|.
.L-J.
.....`;

  assert.equal(solve(input), 4);
});

test("example 2", () => {
  const input = `\
..F7.
.FJ|.
SJ.L7
|F--J
LJ...`;

  assert.equal(solve(input), 8);
});
