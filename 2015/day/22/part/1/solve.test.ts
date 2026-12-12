import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";
import solve from "./solve.ts";

const expect = (expected: number) => ({ name }: TestContext) => {
  const player = { hitPoints: 10, manaPoints: 250 };
  assert.equal(solve(`${name}\nDamage: 8`, { player }), expected);
};

test("Hit Points: 13", expect(173 + 53));
test("Hit Points: 14", expect(229 + 113 + 73 + 173 + 53));
