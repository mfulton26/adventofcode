import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("example", () => {
  const input = `\
A Y
B X
C Z`;

  expect(solve(input)).toBe(12);
});
