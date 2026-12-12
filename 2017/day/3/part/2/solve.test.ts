import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";
import solve from "./solve.ts";

const expect = <Expected>(expected: Expected) => ({ name: input }: TestContext) => {
  assert.equal(solve(input), expected);
};

test("1", expect(2));
test("2", expect(4));
test("3", expect(4));
test("4", expect(5));
test("5", expect(10));
