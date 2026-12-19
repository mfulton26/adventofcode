import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test.each([
  [">", 2],
  ["^>v<", 4],
  ["^v^v^v^v^v", 2],
])("%s", (input, expected) => {
  expect(solve(input)).toBe(expected);
});
