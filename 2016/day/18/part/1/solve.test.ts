import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";
import solve from "./solve.ts";

const expect = (expected: number, { rows }: { rows: number }) => ({ name: input }: TestContext) => {
  assert.equal(solve(input, { rows }), expected);
};

test("..^^.", expect(6, { rows: 3 }));
test(".^^.^.^^^^", expect(38, { rows: 10 }));
