import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test.each([
  ["111111-111111", 1],
  ["223450-223450", 0],
  ["123789-123789", 0],
])("%s", (input, expected) => {
  expect(solve(input)).toBe(expected);
});
