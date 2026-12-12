import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";
import solve from "./solve.ts";

const expect = <Expected>(expected: Expected) => ({ name: input }: TestContext) => {
  assert.equal(solve(input), expected);
};

test("ADVENT", expect(6));
test("A(1x5)BC", expect(7));
test("(3x3)XYZ", expect(9));
test("A(2x2)BCD(2x2)EFG", expect(11));
test("(6x1)(1x3)A", expect(6));
test("X(8x2)(3x3)ABCY", expect(18));
