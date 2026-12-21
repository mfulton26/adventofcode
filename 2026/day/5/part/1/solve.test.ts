import { expect, test } from "vite-plus/test";

import type { Button } from "../../buttons.ts";
import solve from "./solve.ts";

test("example", () => {
  const input = `\
0: (no buttons pushed)
1: [9][oct][bksp]
2: [9][/2][/2]
4: [9][/2]
5: [9][oct][/2]
8: [9][*9][bksp]
9: [9]
11: [9][oct]
13: [9][oct][oct]
36: [9][/2][*9]
40: [9][*9][/2]
49: [9][9][/2]
81: [9][*9]
89: [9][*9][1->9]
99: [9][9]
119: [9][oct][9]
121: [9][*9][oct]
143: [9][9][oct]
729: [9][*9][*9]
819: [9][*9][9]
891: [9][9][*9]
999: [9][9][9]`;
  const obtainables = new Map<number, Button[]>([[0, []]]);
  const actual = solve(input, {
    onObtainable: ({ display, prevDisplay, button }) => {
      obtainables.set(display, [...(obtainables.get(prevDisplay) ?? []), button]);
    },
  });
  expect(actual).toBe(4268);
  const table = obtainables
    .entries()
    .toArray()
    .sort(([a], [b]) => a - b)
    .map(
      ([value, buttons]) =>
        `${value}: ${buttons.map(({ name }) => name).join("") || "(no buttons pushed)"}`,
    )
    .join("\n");
  expect.soft(table).toBe(input);
});
