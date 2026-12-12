import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";
import solve from "./solve.ts";

const expect = <Expected>(expected: Expected) => ({ name: input }: TestContext) => {
  assert.equal(solve(input), expected);
};

test("qjhvhtzxzqqjkmpb", expect(1));
test("xxyxx", expect(1));
test("uurcxstgmygtbstg", expect(0));
test("ieodomkazucvgmuy", expect(0));
