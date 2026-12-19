import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("example", () => {
  const input = `\
1000
2000
3000

4000

5000
6000

7000
8000
9000

10000`;

  expect(solve(input)).toBe(24000);
});
