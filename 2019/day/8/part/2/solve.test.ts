import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test.each([["0222112222120000", "01\n10"]])("%s", (input, expected) => {
  expect(solve(input, { size: { width: 2, height: 2 } })).toBe(expected);
});
