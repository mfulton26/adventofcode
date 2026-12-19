import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test.each([
  ["+1, -2, +3, +1", 2],
  ["+1, -1", 0],
  ["+3, +3, +4, -2, -4", 10],
  ["-6, +3, +8, +5, -6", 5],
  ["+7, +7, -2, -7, -4", 14],
])("%s", (input, expected) => {
  expect(solve(input.replaceAll(", ", "\n"))).toBe(expected);
});
