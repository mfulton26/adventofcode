import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";
import solve from "./solve.ts";

const expect = <Expected>(expected: Expected) => ({ name: input }: TestContext) => {
  assert.equal(solve(input), expected);
};

test("turn on 0,0 through 0,0", expect(1));
test("toggle 0,0 through 999,999", expect(2000000));
