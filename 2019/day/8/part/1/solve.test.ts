import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test.each([["123456789012", 1]])("%s", (input, expected) => {
  expect(solve(input, { size: { width: 3, height: 2 } })).toBe(expected);
});
