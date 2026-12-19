import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test.each([
  ["ugknbfddgicrmopn", 1],
  ["aaa", 1],
  ["jchzalrnumimnmhp", 0],
  ["haegwjzuvuyypxyu", 0],
  ["dvszwmarrgswjxmb", 0],
])("%s", (input, expected) => {
  expect(solve(input)).toBe(expected);
});
