import { minInstructions } from "../barcodes.ts";

export default function solve(input: string) {
  const barcodes = input.trimEnd().split("\n");
  return barcodes.reduce((sum, barcode) => sum + minInstructions(barcode), 0);
}
