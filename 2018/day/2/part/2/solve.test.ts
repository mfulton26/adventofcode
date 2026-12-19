import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("example", () => {
  const input = `\
abcde
fghij
klmno
pqrst
fguij
axcye
wvxyz `;

  expect(solve(input)).toBe("fgij");
});
