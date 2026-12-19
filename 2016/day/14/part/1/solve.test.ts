import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("example", () => {
  const input = `\
abc`;

  expect(solve(input)).toBe(22728);
});
