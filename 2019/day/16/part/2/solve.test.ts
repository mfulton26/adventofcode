import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test.each([
  ["03036732577212944063491565474664 after 100 phases", "84462026"],
  ["02935109699940807407585447034323 after 100 phases", "78725270"],
  ["03081770884921959731165446850517 after 100 phases", "53553731"],
])("%s", (name, expected) => {
  const input = name.split(" ")[0];
  const phases = +name.match(/after (\d+) phases?/)?.[1]!;
  expect(solve(input, { phases })).toBe(expected);
});
