import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test.each([
  ["12", 2],
  ["14", 2],
  ["1969", 654],
  ["100756", 33583],
])("%s", (input, expected) => {
  expect(solve(input)).toBe(expected);
});
