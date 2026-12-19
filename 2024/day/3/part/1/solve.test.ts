import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("example", () => {
  const input = "xmul(2,4)%&mul[3,7]!@^do_not_mul(5,5)+mul(32,64]then(mul(11,8)mul(8,5))";

  expect(solve(input)).toBe(161);
});
