import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("example", () => {
  const input = `\
7-8
6-9,8
1-4,6
5-7,6,2
9-2,4
3-1
8-3`;
  const pins = [
    [11, 20],
    [10, 22],
    [12, 20],
  ] as const;
  expect(solve(input, { pins, target: 7 })).toBe("12,22");
});
