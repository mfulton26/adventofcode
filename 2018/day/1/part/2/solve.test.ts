import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";
import solve from "./solve.ts";

const expect = (expected: number) => ({ name: input }: TestContext) => {
  assert.equal(solve(input.replaceAll(", ", "\n")), expected);
};

test("+1, -2, +3, +1", expect(2));
test("+1, -1", expect(0));
test("+3, +3, +4, -2, -4", expect(10));
test("-6, +3, +8, +5, -6", expect(5));
test("+7, +7, -2, -7, -4", expect(14));
