import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";
import solve from "./solve.ts";

const expect = <Expected>(expected: Expected) => ({ name: input }: TestContext) => {
  assert.equal(solve(input), expected);
};

test("0,3,6", expect(436));
test("1,3,2", expect(1));
test("2,1,3", expect(10));
test("1,2,3", expect(27));
test("2,3,1", expect(78));
test("3,2,1", expect(438));
test("3,1,2", expect(1836));
