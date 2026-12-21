export function minInstructions(barcode: string) {
  const minLength = new Set(barcode.replaceAll("?", "")).size || 1;
  scan: for (let length = minLength; length < barcode.length; length++) {
    const instructions = Array.from({ length }, (_, k) => barcode[k]);
    for (let i = length; i < barcode.length; i++) {
      const color = barcode[i];
      if (color === "?") continue;
      const index = i % length;
      if (instructions[index] === "?") instructions[index] = color;
      else if (instructions[index] !== color) continue scan;
    }
    return length;
  }
  return barcode.length;
}
