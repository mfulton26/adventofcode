import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test.each([
  ["12", 2],
  ["1969", 966],
  ["100756", 50346],
])("%s", (input, expected) => {
  expect(solve(input)).toBe(expected);
});
