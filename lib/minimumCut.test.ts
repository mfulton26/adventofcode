import assert from "node:assert/strict";
import { test } from "node:test";
import minimumCutEdges from "#lib/minimumCut.ts";

test("returns both directions of a minimum cut", () => {
  const edges = [
    ["a", "b"],
    ["b", "a"],
    ["a", "c"],
    ["c", "a"],
    ["b", "c"],
    ["c", "b"],
    ["c", "d"],
    ["d", "c"],
  ] as const;
  assert.deepEqual(minimumCutEdges(edges), [["c", "d"], ["d", "c"]]);
});
