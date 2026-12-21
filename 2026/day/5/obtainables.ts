import type { Button } from "./buttons.ts";

export interface Obtainable {
  display: number;
  prevDisplay: number;
  button: Button;
  presses: number;
}
