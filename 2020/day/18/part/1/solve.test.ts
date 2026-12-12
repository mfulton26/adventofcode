import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";
import solve from "./solve.ts";

const expect = <Expected>(expected: Expected) => ({ name: input }: TestContext) => {
  assert.equal(solve(input), expected);
};

test("1 + 2 * 3 + 4 * 5 + 6", expect(71));
test("2 * 3 + (4 * 5)", expect(26));
test("5 + (8 * 3 + 9 + 3 * 4 * 3)", expect(437));
test("5 * 9 * (7 * 3 * 3 + 9 * 3 + (8 + 6 * 4))", expect(12240));
test("((2 + 4 * 9) * (6 + 9 * 8 + 6) + 6) + 2 + 4 * 2", expect(13632));
