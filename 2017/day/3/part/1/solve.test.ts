import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test.each([
  ["1", 0],
  ["12", 3],
  ["23", 2],
  ["1024", 31],
])("%s", (input, expected) => {
  expect(solve(input)).toBe(expected);
});
