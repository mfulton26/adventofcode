import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("example", () => {
  const input = `\
ULL
RRDDD
LURDL
UUUUD`;

  expect(solve(input)).toBe("5DB3");
});
