import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test.each([
  ["obbvb", 16],
  ["roygbv", 11],
  ["vbgyor", 30],
  ["vvvvvv", 35],
])("%s", (input, expected) => {
  const actual = solve(input);
  expect(actual).toBe(expected);
});
