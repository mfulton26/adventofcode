import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";
import solve from "./solve.ts";

const expect = <Expected>(expected: Expected) => ({ name: input }: TestContext) => {
  assert.equal(solve(input), expected);
};

test("C200B40A82", expect(3));
test("04005AC33890", expect(54));
test("880086C3E88112", expect(7));
test("CE00C43D881120", expect(9));
test("D8005AC2A8F0", expect(1));
test("F600BC2D8F", expect(0));
test("9C005AC2F8F0", expect(0));
test("9C0141080250320F1802104A08", expect(1));
