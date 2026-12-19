import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test.each([
  ["1212", 6],
  ["1221", 0],
  ["123425", 4],
  ["123123", 12],
  ["12131415", 4],
])("%s", (input, expected) => {
  expect(solve(input)).toBe(expected);
});
