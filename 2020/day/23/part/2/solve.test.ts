import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test.each([["389125467", 149245887792]])("%s", (input, expected) => {
  expect(solve(input)).toBe(expected);
});
