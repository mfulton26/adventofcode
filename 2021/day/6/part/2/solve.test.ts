import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("example", () => {
  const input = `3,4,3,1,2`;

  expect(solve(input)).toBe(26984457539);
});
