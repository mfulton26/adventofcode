import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test.each([
  ["..^^.", 3, 6],
  [".^^.^.^^^^", 10, 38],
])("%s (%i rows)", (input, rows, expected) => {
  expect(solve(input, { rows })).toBe(expected);
});
