import { expect, test } from "vite-plus/test";

import { paintPanels } from "./solve.ts";

test("example", () => {
  expect(
    paintPanels(function* instructions() {
      yield* [1, 0];
      yield* [0, 0];
      yield* [1, 0];
      yield* [1, 0];
      yield* [0, 1];
      yield* [1, 0];
      yield* [1, 0];
    }).size,
  ).toBe(6);
});
