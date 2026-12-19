import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("example", () => {
  const input = `\
1
10
100
2024`;

  expect(solve(input)).toBe(37327623);
});
