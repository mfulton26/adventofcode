import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test.each([
  ["2x3x4", 34],
  ["1x1x10", 14],
])("%s", (input, expected) => {
  expect(solve(input)).toBe(expected);
});
