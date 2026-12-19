import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("example", () => {
  const input = `\
20
15
10
5
5`;

  expect(solve(input, { target: 25 })).toBe(3);
});
