import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("example", () => {
  const input = `\
Time:      7  15   30
Distance:  9  40  200`;

  expect(solve(input)).toBe(71503);
});
