import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test("example", () => {
  const input = `\
1=-0-2
12111
2=0=
21
2=01
111
20012
112
1=-1=
1-12
12
1=
122`;

  expect(solve(input)).toBe("2=-1=0");
});
