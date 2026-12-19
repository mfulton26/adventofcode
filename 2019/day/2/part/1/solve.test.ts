import { describe, expect, test } from "vite-plus/test";

import solve, { runProgram } from "./solve.ts";

test.each([
  ["1,9,10,3,2,3,11,0,99,30,40,50", 3500],
  ["1,0,0,0,99", 2],
  ["2,3,0,3,99", 2],
  ["2,4,4,5,99,0", 2],
  ["1,1,1,4,99,5,6,0,99", 30],
])("%s", (input, expected) => {
  const options = { memoryReplacements: [] };
  expect(solve(input, options)).toBe(expected);
});

describe("runProgram", () => {
  test.each([
    ["1,9,10,3,2,3,11,0,99,30,40,50", [3500, 9, 10, 70, 2, 3, 11, 0, 99, 30, 40, 50]],
    ["1,0,0,0,99", [2, 0, 0, 0, 99]],
    ["2,3,0,3,99", [2, 3, 0, 6, 99]],
    ["2,4,4,5,99,0", [2, 4, 4, 5, 99, 9801]],
    ["1,1,1,4,99,5,6,0,99", [30, 1, 1, 4, 2, 5, 6, 0, 99]],
  ])("%s", (input, expected) => {
    expect(runProgram(input.split(",").map(Number))).toStrictEqual(expected);
  });
});
