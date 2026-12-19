import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("example", () => {
  const input = `\
3-5
10-14
16-20
12-18

1
5
8
11
17
32`;

  expect(solve(input)).toBe(14);
});
