function* solve(input) {
  function minInstructions(barcode) {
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
  const barcodes = input.trimEnd().split("\n");
  part1: yield barcodes.reduce((sum, barcode) => sum + minInstructions(barcode), 0);
  const oneBarcode = barcodes.join("");
  part2: yield minInstructions(oneBarcode);
}

part1example: {
  const input = document.querySelector("pre").innerText;
  const expected = 16;
  const [actual] = solve(input)
  console.assert(actual === expected);
  console.debug((actual === expected ? "✅" : "❌"), { actual, expected });
}
part2example: {
  const input = document.querySelector("#part2 ~ pre").innerText;
  const expected = 16;
  const [, actual] = solve(input)
  console.assert(actual === expected);
  console.debug((actual === expected ? "✅" : "❌"), { actual, expected });
}

fetch(`${location.origin}${location.pathname}/input`)
  .then(response => response.text())
  .then(input => solve(input).forEach(answer => console.log('⭐', answer)));
