import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";
import solve from "./solve.ts";

const expect = <Expected>(expected: Expected) => ({ name: input }: TestContext) => {
  assert.equal(solve(input), expected);
};

test("turn on 0,0 through 999,999", expect(1000000));
test("toggle 0,0 through 999,0", expect(1000));
test("turn off 499,499 through 500,500", expect(0));
