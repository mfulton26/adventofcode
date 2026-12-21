import { parse } from "../../buttons.ts";
import type { Obtainable } from "../../obtainables.ts";

export default function solve(
  input: string,
  { onObtainable }: { onObtainable?: (obtainable: Obtainable) => void } = {},
) {
  const buttons = parse(input);
  const obtainables = new Map([[0, 0]]);
  for (const [prevDisplay, prevPresses] of obtainables) {
    for (const button of buttons) {
      const display = button(prevDisplay);
      const presses = prevPresses + 1;
      if (display === prevDisplay) continue;
      if (display >= 1e4) continue;
      if (obtainables.has(display)) continue;
      obtainables.set(display, presses);
      onObtainable?.({ display, prevDisplay, button, presses });
    }
  }
  return obtainables.keys().reduce((a, b) => a + b, 0);
}
