import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test.each([
  ["1 + 2 * 3 + 4 * 5 + 6", 71],
  ["2 * 3 + (4 * 5)", 26],
  ["5 + (8 * 3 + 9 + 3 * 4 * 3)", 437],
  ["5 * 9 * (7 * 3 * 3 + 9 * 3 + (8 + 6 * 4))", 12240],
  ["((2 + 4 * 9) * (6 + 9 * 8 + 6) + 6) + 2 + 4 * 2", 13632],
])("%s", (input, expected) => {
  expect(solve(input)).toBe(expected);
});
