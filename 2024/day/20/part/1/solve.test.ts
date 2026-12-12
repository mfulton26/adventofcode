import assert from "node:assert/strict";
import { test } from "node:test";
import { findSavedTimeCountsByCheating, parseTrack } from "./solve.ts";

test("example", () => {
  const input = `\
###############
#...#...#.....#
#.#.#.#.#.###.#
#S#...#.#.#...#
#######.#.#.###
#######.#.#...#
#######.#.###.#
###..E#...#...#
###.#######.###
#...###...#...#
#.#####.#.###.#
#.#...#.#.#...#
#.#.#.#.#.#.###
#...#...#...###
###############`;

  const track = parseTrack(input);

  assert.deepEqual(
    findSavedTimeCountsByCheating(track),
    new Map([
      [2, 14],
      [4, 14],
      [6, 2],
      [8, 4],
      [10, 2],
      [12, 3],
      [20, 1],
      [36, 1],
      [38, 1],
      [40, 1],
      [64, 1],
    ]),
  );
});
