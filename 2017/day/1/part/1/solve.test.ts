import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";
import solve from "./solve.ts";

const expect = <Expected>(expected: Expected) => ({ name: input }: TestContext) => {
  assert.equal(solve(input), expected);
};

test("1122", expect(3));
test("1111", expect(4));
test("1234", expect(0));
test("91212129", expect(9));
