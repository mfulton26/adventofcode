import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test.each([
  ["+1, -2, +3, +1", 3],
  ["+1, +1, +1", 3],
  ["+1, +1, -2", 0],
  ["-1, -2, -3", -6],
])("%s", (input, expected) => {
  expect(solve(input.replaceAll(", ", "\n"))).toBe(expected);
});
