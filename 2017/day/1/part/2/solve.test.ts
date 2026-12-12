import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";
import solve from "./solve.ts";

const expect = <Expected>(expected: Expected) => ({ name: input }: TestContext) => {
  assert.equal(solve(input), expected);
};

test("1212", expect(6));
test("1221", expect(0));
test("123425", expect(4));
test("123123", expect(12));
test("12131415", expect(4));
