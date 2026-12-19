import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test.each([
  ["1122", 3],
  ["1111", 4],
  ["1234", 0],
  ["91212129", 9],
])("%s", (input, expected) => {
  expect(solve(input)).toBe(expected);
});
