import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";
import solve from "./solve.ts";

const expect = <Expected>(expected: Expected) => ({ name: input }: TestContext) => {
  assert.equal(solve(input), expected);
};

test("ihgpwlah", expect(370));
test("kglvqrro", expect(492));
test("ulqzkmiv", expect(830));
