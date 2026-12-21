import { parse, type Instruction } from "../../instructions.ts";

export default function solve(input: string) {
  const instructions = parse(input);
  const instructionByLocation = new Map(
    instructions.map((instruction) => [instruction.a, instruction]),
  );
  const resolved = new Map();
  const handlers: Record<string, (instruction: Instruction) => [number, number]> = {
    at: ({ x, y }) => [x, y],
    from: ({ dx, dy, b }) => {
      const [originX, originY] = getCoordinates(b);
      return [originX + dx, originY + dy];
    },
    between: ({ b, c }) => {
      const [[x1, y1], [x2, y2]] = [getCoordinates(b), getCoordinates(c)];
      return [(x1 + x2) / 2, (y1 + y2) / 2];
    },
  };
  const getCoordinates = (location: string) =>
    resolved.getOrInsertComputed(location, () => {
      const instruction = instructionByLocation.get(location)!;
      return handlers[instruction.type](instruction);
    });
  return getCoordinates("SHOVEL").join(",");
}
