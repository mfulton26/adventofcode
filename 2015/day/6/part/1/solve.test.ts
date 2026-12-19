import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test.each([
  ["turn on 0,0 through 999,999", 1000000],
  ["toggle 0,0 through 999,0", 1000],
  ["turn off 499,499 through 500,500", 0],
])("%s", (input, expected) => {
  expect(solve(input)).toBe(expected);
});
