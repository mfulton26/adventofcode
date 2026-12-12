import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";
import solve from "./solve.ts";

const expect = (rows: number, expected: number) => ({ name: input }: TestContext) => {
  assert.equal(solve(input, { rows }), expected);
};

test("..^^.", expect(3, 6));
test(".^^.^.^^^^", expect(10, 38));
