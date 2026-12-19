import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test.each([
  ["^v", 3],
  ["^>v<", 3],
  ["^v^v^v^v^v", 11],
])("%s", (input, expected) => {
  expect(solve(input)).toBe(expected);
});
