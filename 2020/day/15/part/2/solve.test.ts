import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";
import solve from "./solve.ts";

const expect = <Expected>(expected: Expected) => ({ name: input }: TestContext) => {
  assert.equal(solve(input), expected);
};

test("0,3,6", expect(175594));
test("1,3,2", expect(2578));
test("2,1,3", expect(3544142));
test("1,2,3", expect(261214));
test("2,3,1", expect(6895259));
test("3,2,1", expect(18));
test("3,1,2", expect(362));
