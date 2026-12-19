import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("example", () => {
  const input = `\
5-8
0-2
4-7`;

  expect(solve(input)).toBe(4294967288);
});
