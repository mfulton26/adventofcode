import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("example", () => {
  const input = `\
1
2
-3
3
-2
0
4`;

  expect(solve(input)).toBe(1623178306);
});
