import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test.each([["R8, R4, R4, R8", 4]])("%s", (input, expected) => {
  expect(solve(input)).toBe(expected);
});
