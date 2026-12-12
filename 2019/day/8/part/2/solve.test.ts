import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";
import solve from "./solve.ts";

const expect = <Expected>(expected: Expected) => ({ name: input }: TestContext) => {
  assert.equal(solve(input, { size: { width: 2, height: 2 } }), expected);
};

test("0222112222120000", expect("01\n10"));
