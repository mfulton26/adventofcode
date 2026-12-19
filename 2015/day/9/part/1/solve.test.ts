import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("example", () => {
  const input = `\
London to Dublin = 464
London to Belfast = 518
Dublin to Belfast = 141`;

  expect(solve(input)).toBe(605);
});
