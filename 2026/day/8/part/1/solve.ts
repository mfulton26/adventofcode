import { parse } from "../parameters.ts";

export default function solve(input: string) {
  const { seed, start, length } = parse(input);
  const targetLength = start - 1 + length;
  let text = seed;
  for (let step = 1; text.length < targetLength; step++) {
    const slice = text.slice(step - 1, 2 * step - 1);
    text += Array.from(slice).reverse().join("");
  }
  return text.slice(start - 1, targetLength);
}
