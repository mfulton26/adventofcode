import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";
import solve from "./solve.ts";

const expect = <Expected>(expected: Expected) => ({ name: input }: TestContext) => {
  assert.equal(solve(input), expected);
};

test("ugknbfddgicrmopn", expect(1));
test("aaa", expect(1));
test("jchzalrnumimnmhp", expect(0));
test("haegwjzuvuyypxyu", expect(0));
test("dvszwmarrgswjxmb", expect(0));
