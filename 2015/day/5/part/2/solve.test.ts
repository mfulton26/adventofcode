import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test.each([
  ["qjhvhtzxzqqjkmpb", 1],
  ["xxyxx", 1],
  ["uurcxstgmygtbstg", 0],
  ["ieodomkazucvgmuy", 0],
])("%s", (input, expected) => {
  expect(solve(input)).toBe(expected);
});
