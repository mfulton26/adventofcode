import { minInstructions } from "../barcodes.ts";

export default function solve(input: string) {
  const barcode = input.trimEnd().replaceAll("\n", "");
  return minInstructions(barcode);
}
