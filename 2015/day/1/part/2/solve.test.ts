import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test.each([
  [")", 1],
  ["()())", 5],
])("%s", (input, expected) => {
  expect(solve(input)).toBe(expected);
});
