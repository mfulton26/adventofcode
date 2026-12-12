import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";
import solve from "./solve.ts";

const expect = (expected: number) => ({ name: input }: TestContext) => {
  assert.equal(solve(input.replaceAll(", ", "\n")), expected);
};

test("+1, -2, +3, +1", expect(3));
test("+1, +1, +1", expect(3));
test("+1, +1, -2", expect(0));
test("-1, -2, -3", expect(-6));
