import { expect, test } from "vite-plus/test";

import { exec } from "./solve.ts";

test("example", () => {
  const input = `\
inc a
jio a, +2
tpl a
inc a`;

  expect(exec(input)).toStrictEqual({ a: 2, b: 0 });
});
