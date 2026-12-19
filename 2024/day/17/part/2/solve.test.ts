import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("example", () => {
  const input = `\
Register A: 2024
Register B: 0
Register C: 0

Program: 0,3,5,4,3,0`;

  expect(solve(input)).toBe("117440");
});
