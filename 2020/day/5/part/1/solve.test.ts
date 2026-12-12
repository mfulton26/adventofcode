import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";
import solve, { toSeatId } from "./solve.ts";

test("toSeatId", async (t) => {
  const expect = (expected: number) => ({ name: input }: TestContext) => {
    assert.equal(toSeatId(input), expected);
  };

  await t.test("FBFBBFFRLR", expect(357));
  await t.test("BFFFBBFRRR", expect(567));
  await t.test("FFFBBBFRRR", expect(119));
  await t.test("BBFFBBFRLL", expect(820));
});

test("examples", () => {
  const input = `\
FBFBBFFRLR
BFFFBBFRRR
FFFBBBFRRR
BBFFBBFRLL`;

  assert.equal(solve(input), 820);
});
