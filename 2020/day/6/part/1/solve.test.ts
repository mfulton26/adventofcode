import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("example", () => {
  const input = `\
abc

a
b
c

ab
ac

a
a
a
a

b`;

  expect(solve(input)).toBe(11);
});
