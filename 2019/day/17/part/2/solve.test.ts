import { assertEquals } from "@std/assert";
import { buildProgramInput } from "./solve.ts";

Deno.test("movement routines cover the route and fit the input limits", () => {
  const a = ["R,8", "R,8", "L,6"];
  const b = ["L,6", "R,8", "R,8"];
  const route = [...a, ...b, ...a, ...b];
  const lines = buildProgramInput(route).trimEnd().split("\n");
  const routines = lines.slice(1, 4).map((line) => line.split(","));
  const reconstructed = lines[0].split(",").flatMap((name) => {
    const routine = routines[name.charCodeAt(0) - 65];
    return Array.from(
      { length: routine.length / 2 },
      (_, index) => `${routine[index * 2]},${routine[index * 2 + 1]}`,
    );
  });

  assertEquals(reconstructed, route);
  assertEquals(lines.length, 5);
  assertEquals(lines[0].length <= 20, true);
  assertEquals(
    routines.every((routine) => routine.join(",").length <= 20),
    true,
  );
  assertEquals(lines[4], "n");
});
