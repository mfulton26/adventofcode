export default function minimumCutEdges(
  inputEdges: Iterable<readonly [string, string]>,
) {
  const edges = [...inputEdges];
  const vertexIndices = new Map<string, number>();
  for (const [a, b] of edges) {
    if (!vertexIndices.has(a)) vertexIndices.set(a, vertexIndices.size);
    if (!vertexIndices.has(b)) vertexIndices.set(b, vertexIndices.size);
  }

  const vertexCount = vertexIndices.size;
  if (vertexCount < 2) return [];

  const weights = Array.from(
    { length: vertexCount },
    () => Array<number>(vertexCount).fill(0),
  );
  const uniqueEdges = new Set<string>();
  for (const [a, b] of edges) {
    const ai = vertexIndices.get(a)!;
    const bi = vertexIndices.get(b)!;
    if (ai === bi) continue;
    const key = ai < bi ? `${ai},${bi}` : `${bi},${ai}`;
    if (uniqueEdges.has(key)) continue;
    uniqueEdges.add(key);
    weights[ai][bi]++;
    weights[bi][ai]++;
  }

  let active = Array.from({ length: vertexCount }, (_, index) => index);
  const groups = Array.from(
    { length: vertexCount },
    (_, index) => new Set([index]),
  );
  let minimumWeight = Infinity;
  let minimumPartition = new Set<number>();

  while (active.length > 1) {
    const added = new Set<number>();
    const connectionWeights = Array<number>(vertexCount).fill(0);
    let previous = -1;

    for (let phaseIndex = 0; phaseIndex < active.length; phaseIndex++) {
      let selected = -1;
      for (const vertex of active) {
        if (
          !added.has(vertex) &&
          (selected === -1 ||
            connectionWeights[vertex] > connectionWeights[selected])
        ) {
          selected = vertex;
        }
      }

      if (phaseIndex === active.length - 1) {
        if (connectionWeights[selected] < minimumWeight) {
          minimumWeight = connectionWeights[selected];
          minimumPartition = new Set(groups[selected]);
        }

        for (const vertex of active) {
          if (vertex === previous || vertex === selected) continue;
          weights[previous][vertex] += weights[selected][vertex];
          weights[vertex][previous] = weights[previous][vertex];
        }
        for (const vertex of groups[selected]) groups[previous].add(vertex);
        active = active.filter((vertex) => vertex !== selected);
        break;
      }

      added.add(selected);
      previous = selected;
      for (const vertex of active) {
        if (!added.has(vertex)) {
          connectionWeights[vertex] += weights[selected][vertex];
        }
      }
    }
  }

  return edges.filter(([a, b]) =>
    minimumPartition.has(vertexIndices.get(a)!) !==
      minimumPartition.has(vertexIndices.get(b)!)
  );
}
