import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("example", () => {
  const input = `\
1-3 a: abcde
1-3 b: cdefg
2-9 c: ccccccccc`;

  expect(solve(input)).toBe(2);
});
