import { expect, test } from "vite-plus/test";

import solve from "./solve.ts";

test.each([
  ["Hit Points: 13", 173 + 53],
  ["Hit Points: 14", 229 + 113 + 73 + 173 + 53],
])("%s", (name, expected) => {
  const player = { hitPoints: 10, manaPoints: 250 };
  expect(solve(`${name}\nDamage: 8`, { player })).toBe(expected);
});
