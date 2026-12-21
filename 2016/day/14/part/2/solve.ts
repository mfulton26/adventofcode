import md5 from "#lib/md5.ts";

export default function solve(input: string) {
  const cache = new Map<string, string>();
  let keyCount = 0;
  const md5Stretch = (s: string) => md5.stretch(s, 2016);
  for (let index = 0; ; index++) {
    const hash = cache.getOrInsertComputed(`${input}${index}`, md5Stretch);
    const char = /(.)\1\1/.exec(hash)?.[1];
    if (!char) continue;
    const quintuplet = char.repeat(5);
    for (let offset = 1; offset <= 1_000; offset++) {
      const nextHash = cache.getOrInsertComputed(`${input}${index + offset}`, md5Stretch);
      if (!nextHash.includes(quintuplet)) continue;
      keyCount++;
      if (keyCount !== 64) break;
      return index;
    }
  }
}
