type Coordinates = [x: number, y: number, z: number, w: number];

export default function solve(input: string) {
  let activeCells = parseActiveCells(input);
  for (let n = 0; n < 6; n++) {
    activeCells = cycleActiveCells(activeCells);
  }
  return activeCells.length;
}

function parseActiveCells(text: string) {
  return text.split("\n").flatMap((line, y) =>
    [...line].flatMap((state, x) =>
      state === "#" ? [[x, y, 0, 0] as Coordinates] : []
    )
  );
}

function cycleActiveCells(activeCells: Coordinates[]) {
  const considerations = createConsiderations(activeCells);
  activeCells = [];
  for (const [cell, { active, activeNeighborCount }] of considerations) {
    if ((active && activeNeighborCount === 2) || activeNeighborCount === 3) {
      activeCells.push(cell);
    }
  }
  return activeCells;
}

const neighborDeltas = [-1, 0, 1]
  .flatMap((x, _, array) =>
    array.flatMap((y) => array.flatMap((z) => array.map((w) => [x, y, z, w])))
  )
  .filter((cell) => cell.some((coordinate) => coordinate !== 0));

function createConsiderations(activeCells: Coordinates[]) {
  const hashMap = new Map(
    activeCells.map((cell) => [`${cell}`, { cell, active: true }]),
  );
  for (const [x, y, z, w] of activeCells) {
    for (const [dx, dy, dz, dw] of neighborDeltas) {
      const cell = [x + dx, y + dy, z + dz, w + dw] as Coordinates;
      const hash = `${cell}`;
      if (hashMap.has(hash)) continue;
      hashMap.set(hash, { cell, active: false });
    }
  }
  const result = new Map();
  for (const { cell, active } of hashMap.values()) {
    const [x, y, z, w] = cell;
    let activeNeighborCount = 0;
    for (const [dx, dy, dz, dw] of neighborDeltas) {
      const hash = `${[x + dx, y + dy, z + dz, w + dw]}`;
      if (!hashMap.get(hash)?.active) continue;
      activeNeighborCount++;
    }
    result.set(cell, { active, activeNeighborCount });
  }
  return result;
}
