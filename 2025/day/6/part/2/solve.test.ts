import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("example", () => {
  const input = `\
123 328  51 64 
 45 64  387 23 
  6 98  215 314
*   +   *   +  `;

  expect(solve(input)).toBe(3263827);
});
