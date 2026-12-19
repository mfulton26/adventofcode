import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test.each([
  ["ADVENT", 6],
  ["A(1x5)BC", 7],
  ["(3x3)XYZ", 9],
  ["A(2x2)BCD(2x2)EFG", 11],
  ["(6x1)(1x3)A", 6],
  ["X(8x2)(3x3)ABCY", 18],
])("%s", (input, expected) => {
  expect(solve(input)).toBe(expected);
});
