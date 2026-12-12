import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";
import solve from "./solve.ts";

const expect = <Expected>(expected: Expected) => ({ name: input }: TestContext) => {
  assert.equal(solve(input), expected);
};

test("1", expect(0));
test("12", expect(3));
test("23", expect(2));
test("1024", expect(31));
