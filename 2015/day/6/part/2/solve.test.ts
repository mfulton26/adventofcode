import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test.each([
  ["turn on 0,0 through 0,0", 1],
  ["toggle 0,0 through 999,999", 2000000],
])("%s", (input, expected) => {
  expect(solve(input)).toBe(expected);
});
