import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test.each([
  ["0,3,6", 175594],
  ["1,3,2", 2578],
  ["2,1,3", 3544142],
  ["1,2,3", 261214],
  ["2,3,1", 6895259],
  ["3,2,1", 18],
  ["3,1,2", 362],
])("%s", (input, expected) => {
  expect(solve(input)).toBe(expected);
});
