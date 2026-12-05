function* solve(input, { onNewObtainable } = {}) {
  const regExp = /\[(?<lhs>\d+)??(?<operator>|\*|\/|->|oct|bksp)(?<rhs>\d+)?\]/g;
  const handlers = {
    "": (display, { rhs }) => +`${display}${rhs}`,
    "*": (display, { rhs }) => display * +rhs,
    "/": (display, { rhs }) => Math.trunc(display / +rhs),
    "->": (display, { lhs, rhs }) => +display.toString().replaceAll(lhs, rhs),
    "oct": (display) => +display.toString(8),
    "bksp": (display) => Math.trunc(display / 10),
  }
  const buttons = input.matchAll(regExp)
    .map(({ 0: name, groups: { lhs, operator, rhs } }) =>
      ({ [name]: display => handlers[operator](display, { lhs, rhs }) }[name]))
    .toArray();
  for (const [part, { maxPresses = Infinity, displayLimit = Infinity }] of [
    [1, { maxPresses: 3 }],
    [2, { displayLimit: 1e4 }]
  ]) {
    const obtainables = new Map([[0, 0]]);
    for (const [prevDisplay, prevPresses] of obtainables) {
      if (prevPresses >= maxPresses) continue;
      for (const button of buttons) {
        const display = button(prevDisplay);
        const presses = prevPresses + 1;
        if (display === prevDisplay) continue;
        if (display >= displayLimit) continue;
        if (obtainables.has(display)) continue;
        obtainables.set(display, presses);
        onNewObtainable?.({ display, prevDisplay, button, presses, part });
      }
    }
    yield obtainables.keys().reduce((a, b) => a + b, 0);
  }
}

example: {
  const input = document.querySelector("pre").innerText;
  const obtainables = new Map([[0, []]]);
  const solver = solve(input, {
    onNewObtainable({ display, prevDisplay, button, part }) {
      if (part !== 1) return;
      obtainables.set(display, [...obtainables.get(prevDisplay), button]);
    }
  });
  for (const [expected, actual] of Iterator.zip([[4268, 35332647], solver])) {
    console.assert(actual === expected);
    console.debug((actual === expected ? "✅" : "❌"), { actual, expected });
  }
  const table = obtainables.entries().toArray().sort(([a], [b]) => a - b)
    .map(([value, buttons]) =>
      `${value}: ${buttons.map(({ name }) => name).join("")
      || "(no buttons pushed)"}`)
    .join("\n")
  console.debug(table);
}

const response = await fetch(`${location.origin}${location.pathname}/input`);
const input = await response.text();
const expectedIterator = document.body.innerText
  .matchAll(/Your puzzle answer was (?<answer>.*?)\./g)
  .map(({ groups: { answer } }) => answer);
const iterator = solve(input);
console.time("solve");
while (true) {
  const start = performance.now();
  const { value, done } = iterator.next();
  const duration = performance.now() - start;
  if (done) break;
  const expected = expectedIterator.next().value;
  console.log("⭐", value, `(${duration.toFixed(3)}ms)`,
    ...(expected && value != expected ? [`(expected: ${expected})`] : []));
}
console.timeEnd("solve");
