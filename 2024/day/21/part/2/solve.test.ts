import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("example", () => {
  const input = `\
029A
980A
179A
456A
379A`;

  expect(solve(input, { depth: 2 })).toBe(126384);
});
