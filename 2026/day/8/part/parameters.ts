export function parse(input: string) {
  const regExp = /Seed: (\w+)\nPassword start: (\d+)\nPassword length: (\d+)/;
  const [, seed, start, length] = input.match(regExp)!;
  return { seed, start: +start, length: +length };
}
