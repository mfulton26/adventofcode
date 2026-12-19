import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test.each([["389125467", "67384529"]])("%s", (input, expected) => {
  expect(solve(input)).toBe(expected);
});
