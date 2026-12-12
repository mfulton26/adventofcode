import assert from "node:assert/strict";
import { test } from "node:test";
import { paintPanels } from "./solve.ts";

test("example", () => {
  assert.equal(
    paintPanels(function* instructions() {
      yield* [1, 0];
      yield* [0, 0];
      yield* [1, 0];
      yield* [1, 0];
      yield* [0, 1];
      yield* [1, 0];
      yield* [1, 0];
    }).size,
    6,
  );
});
