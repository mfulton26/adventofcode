import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";
import solve from "./solve.ts";

const expect = (expected: string) => ({ name }: TestContext) => {
  const input = name.split(" ")[0];
  const phases = +name.match(/after (\d+) phases?/)?.[1]!;
  assert.equal(solve(input, { phases }), expected);
};

test("03036732577212944063491565474664 after 100 phases", expect("84462026"));
test("02935109699940807407585447034323 after 100 phases", expect("78725270"));
test("03081770884921959731165446850517 after 100 phases", expect("53553731"));
