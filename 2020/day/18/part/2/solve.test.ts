import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test.each([
  ["1 + 2 * 3 + 4 * 5 + 6", 231],
  ["2 * 3 + (4 * 5)", 46],
  ["5 + (8 * 3 + 9 + 3 * 4 * 3)", 1445],
  ["5 * 9 * (7 * 3 * 3 + 9 * 3 + (8 + 6 * 4))", 669060],
  ["((2 + 4 * 9) * (6 + 9 * 8 + 6) + 6) + 2 + 4 * 2", 23340],
])("%s", (input, expected) => {
  expect(solve(input)).toBe(expected);
});
