import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("example", () => {
  const input = `16,1,2,0,4,2,7,1,2,14`;

  expect(solve(input)).toBe(168);
});
