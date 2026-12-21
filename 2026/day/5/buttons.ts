export interface Button {
  (display: number): number;
}

const handlers: Record<string, (display: number, lhs: string, rhs: string) => number> = {
  "": (display, _lhs, rhs) => +`${display}${rhs}`,
  "*": (display, _lhs, rhs) => display * +rhs,
  "/": (display, _lhs, rhs) => Math.trunc(display / +rhs) + 0,
  "->": (display, lhs, rhs) => +display.toString().replaceAll(lhs, rhs),
  oct: (display) => +display.toString(8),
  bksp: (display) => Math.trunc(display / 10) + 0,
};

export function parse(input: string) {
  const regExp = /\[(?<lhs>\d+)??(?<operator>\*|\/|->|oct|bksp|)(?<rhs>\d+)?\]/g;
  return input
    .matchAll(regExp)
    .map(({ 0: name, groups: { lhs = "", operator, rhs = "" } = {} }) => {
      const handler = handlers[operator];
      return { [name]: (display: number) => handler(display, lhs, rhs) }[name] as Button;
    })
    .toArray();
}
