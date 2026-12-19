import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test.each([
  ["R2, L3", 5],
  ["R2, R2, R2", 2],
  ["R5, L5, R5, R3", 12],
])("%s", (input, expected) => {
  expect(solve(input)).toBe(expected);
});
