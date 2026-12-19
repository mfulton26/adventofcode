import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test.each([
  ["112233-112233", 1],
  ["123444-123444", 0],
  ["111122-111122", 1],
])("%s", (input, expected) => {
  expect(solve(input)).toBe(expected);
});
