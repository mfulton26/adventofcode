import { describe, expect, test } from "vite-plus/test";

import solve, { toSeatId } from "./solve.ts";

describe("toSeatId", () => {
  test.each([
    ["FBFBBFFRLR", 357],
    ["BFFFBBFRRR", 567],
    ["FFFBBBFRRR", 119],
    ["BBFFBBFRLL", 820],
  ])("%s", (input, expected) => {
    expect(toSeatId(input)).toBe(expected);
  });
});

test("examples", () => {
  const input = `\
FBFBBFFRLR
BFFFBBFRRR
FFFBBBFRRR
BBFFBBFRLL`;

  expect(solve(input)).toBe(820);
});
