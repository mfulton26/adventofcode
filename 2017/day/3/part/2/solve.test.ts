import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test.each([
  ["1", 2],
  ["2", 4],
  ["3", 4],
  ["4", 5],
  ["5", 10],
])("%s", (input, expected) => {
  expect(solve(input)).toBe(expected);
});
