import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("example", () => {
  const input = `\
10
`;

  expect(solve(input, { x: 7, y: 4 })).toBe(11);
});
