import assert from "node:assert/strict";
import { test } from "node:test";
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

  assert.equal(solve(input), "fgij");
});
