import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("example", () => {
  const input = `\
5764801
17807724`;

  expect(solve(input)).toBe(14897079);
});
