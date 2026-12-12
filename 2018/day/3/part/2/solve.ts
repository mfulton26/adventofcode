type ClaimSquare = (number | "X")[];
type ClaimRect = { left: number; right: number; top: number; bottom: number };

export default function solve(input: string) {
  const claims = parseClaims(input);
  const squares = transformClaimsToClaimSquares(claims);
  return findClaimWithNoOverlap(claims, squares);
}

function parseClaims(text: string): Map<number, ClaimRect> {
  return new Map(
    text.split("\n").map((line) => {
      const [, id, left, top, width, height] = line.split(/\D+/).map(Number);
      return [id, { left, right: left + width, top, bottom: top + height }];
    }),
  );
}

function transformClaimsToClaimSquares(claims: Map<number, ClaimRect>) {
  const squares: ClaimSquare[] = Array.from(
    { length: 1000 },
    () => Array.from({ length: 1000 }),
  );
  for (const [id, { left, right, top, bottom }] of claims) {
    for (let x = left; x < right; x++) {
      for (let y = top; y < bottom; y++) {
        switch (squares[x][y]) {
          case undefined:
            squares[x][y] = id;
            break;
          case "X":
            break;
          default:
            squares[x][y] = "X";
            break;
        }
      }
    }
  }
  return squares;
}

function findClaimWithNoOverlap(
  claims: Map<number, ClaimRect>,
  squares: ClaimSquare[],
) {
  search:
  for (const [id, { left, right, top, bottom }] of claims) {
    for (let x = left; x <= right; x++) {
      for (let y = top; y <= bottom; y++) {
        if (squares[x][y] === "X") continue search;
      }
    }
    return id;
  }
}
