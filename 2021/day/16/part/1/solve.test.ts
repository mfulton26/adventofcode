import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test.each([
  ["D2FE28", 0b110],
  ["38006F45291200", 0b001 + 0b110 + 0b010],
  ["EE00D40C823060", 0b111 + 0b010 + 0b100 + 0b001],
  ["8A004A801A8002F478", 16],
  ["620080001611562C8802118E34", 12],
  ["C0015000016115A2E0802F182340", 23],
  ["A0016C880162017C3686B18A3D4780", 31],
])("%s", (input, expected) => {
  expect(solve(input)).toBe(expected);
});
