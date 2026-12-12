import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";
import solve from "./solve.ts";

const expect = <Expected>(expected: Expected) => ({ name: input }: TestContext) => {
  assert.equal(solve(input), expected);
};

test("D2FE28", expect(0b110));
test("38006F45291200", expect(0b001 + 0b110 + 0b010));
test("EE00D40C823060", expect(0b111 + 0b010 + 0b100 + 0b001));
test("8A004A801A8002F478", expect(16));
test("620080001611562C8802118E34", expect(12));
test("C0015000016115A2E0802F182340", expect(23));
test("A0016C880162017C3686B18A3D4780", expect(31));
