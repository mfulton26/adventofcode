import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test.each([["rn=1,cm-,qp=3,cm=2,qp-,pc=4,ot=9,ab=5,pc-,pc=6,ot=7", 145]])(
  "%s",
  (input, expected) => {
    expect(solve(input)).toBe(expected);
  },
);
