import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";
import solve from "./solve.ts";

const expect = (expected: number) => ({ name: input }: TestContext) => {
  assert.equal(solve(input), expected);
};

test("(())", expect(0));
test("()()", expect(0));
test("(((", expect(3));
test("(()(()(", expect(3));
test("))(((((", expect(3));
test("())", expect(-1));
test("))(", expect(-1));
test(")))", expect(-3));
test(")())())", expect(-3));
