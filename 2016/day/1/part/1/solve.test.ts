import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";
import solve from "./solve.ts";

const expect = <Expected>(expected: Expected) => ({ name: input }: TestContext) => {
  assert.equal(solve(input), expected);
};

test("R2, L3", expect(5));
test("R2, R2, R2", expect(2));
test("R5, L5, R5, R3", expect(12));
