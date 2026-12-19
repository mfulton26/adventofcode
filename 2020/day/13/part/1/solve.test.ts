import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("example", () => {
  const input = `\
939
7,13,x,x,59,x,31,19`;

  expect(solve(input)).toBe(295);
});
