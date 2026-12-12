import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";
import solve from "./solve.ts";

const expect = <Expected>(expected: Expected) => ({ name: input }: TestContext) => {
  assert.equal(solve(input), expected);
};

test("3,9,8,9,10,9,4,9,99,-1,8", expect(0));
test("3,9,7,9,10,9,4,9,99,-1,8", expect(1));
test("3,3,1108,-1,8,3,4,3,99", expect(0));
test("3,3,1107,-1,8,3,4,3,99", expect(1));
test("3,12,6,12,15,1,13,14,13,4,13,99,-1,0,1,9", expect(1));
test("3,3,1105,-1,9,1101,0,0,12,4,12,99,1", expect(1));
