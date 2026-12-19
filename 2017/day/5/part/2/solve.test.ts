import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("example", () => {
  const input = `\
0
3
0
1
-3`;

  expect(solve(input)).toBe(10);
});
