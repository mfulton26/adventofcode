import { scaffoldIntersections } from "./solve.ts";

import { assertEquals } from "@std/assert";

Deno.test("example", () => {
  const input = `\
..#..........
..#..........
#######...###
#.#...#...#.#
#############
..#...#...#..
..#####...^..
`;

  assertEquals(
    scaffoldIntersections(input).toArray(),
    [[2, 2], [2, 4], [6, 4], [10, 4]],
  );
});
