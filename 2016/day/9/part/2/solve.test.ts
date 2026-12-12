import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";
import solve from "./solve.ts";

const expect = <Expected>(expected: Expected) => ({ name: input }: TestContext) => {
  assert.equal(solve(input), expected);
};

test("(3x3)XYZ", expect(9));
test("X(8x2)(3x3)ABCY", expect(20));
test("(27x12)(20x12)(13x14)(7x10)(1x12)A", expect(241920));
test("(25x3)(3x3)ABC(2x3)XY(5x2)PQRSTX(18x9)(3x2)TWO(5x7)SEVEN", expect(445));
