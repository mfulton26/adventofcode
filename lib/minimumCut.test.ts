import { expect, test } from "vite-plus/test";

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
  expect(minimumCutEdges(edges)).toStrictEqual([
    ["c", "d"],
    ["d", "c"],
  ]);
});
