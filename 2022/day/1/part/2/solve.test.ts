import assert from "node:assert/strict";
import { test } from "node:test";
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

  assert.equal(solve(input), 45000);
});
