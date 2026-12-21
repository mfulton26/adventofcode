const instructionPattern =
  /^(?<a>.+) is (?:(?<type>at) (?<x>-?\d+),(?<y>-?\d+)|(?<dx>[-+]?\d+),(?<dy>[-+]?\d+) (?<type>from) (?<b>.+)|(?<type>between) (?<b>.+) and (?<c>.+))$/gm;

export function parse(input: string) {
  return input
    .matchAll(instructionPattern)
    .map(({ groups: { a, type, x, y, dx, dy, b, c } = {} }) => ({
      a,
      type,
      x: +x,
      y: +y,
      dx: +dx,
      dy: +dy,
      b,
      c,
    }))
    .toArray();
}

export type Instruction = ReturnType<typeof parse>[number];
