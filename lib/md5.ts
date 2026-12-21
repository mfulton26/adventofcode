const buffer = new ArrayBuffer(64);
const bytes = new Uint8Array(buffer);
const words = new Int32Array(buffer);
const pairs = new Uint16Array(buffer);

const stateBuffer = new ArrayBuffer(16);
const state = new Int32Array(stateBuffer);
const stateBytes = new Uint8Array(stateBuffer);

const HEX_PAIRS = new Uint16Array(256);
for (let i = 0; i < 256; i++) {
  const hex = i.toString(16).padStart(2, "0");
  HEX_PAIRS[i] = hex.charCodeAt(0) | (hex.charCodeAt(1) << 8);
}

/** Adapted from https://www.myersdaily.org/joseph/javascript/md5.js */
export default function md5(s: string): string {
  hashAscii(s);
  return stateBytes.toHex();
}

/**
 * Computes `md5(s)` followed by `iterations` rounds of `md5(lowercaseHex)` completely in-place with
 * zero intermediate string allocations.
 */
md5.stretch = function stretch(s: string, iterations: number): string {
  // 1. Initial hash of arbitrary-length `s`
  hashAscii(s);

  // 2. Prepare fixed 32-byte MD5 block padding once for all 2,016 rounds
  words.fill(0, 8, 16);
  bytes[32] = 0x80;
  words[14] = 256; // 32 bytes * 8 bits

  // 3. Stretch in-place inside `pairs[0..15]` (which maps to `bytes[0..31]`)
  for (let iter = 0; iter < iterations; iter++) {
    const s0 = state[0],
      s1 = state[1],
      s2 = state[2],
      s3 = state[3];

    pairs[0] = HEX_PAIRS[s0 & 0xff];
    pairs[1] = HEX_PAIRS[(s0 >>> 8) & 0xff];
    pairs[2] = HEX_PAIRS[(s0 >>> 16) & 0xff];
    pairs[3] = HEX_PAIRS[(s0 >>> 24) & 0xff];
    pairs[4] = HEX_PAIRS[s1 & 0xff];
    pairs[5] = HEX_PAIRS[(s1 >>> 8) & 0xff];
    pairs[6] = HEX_PAIRS[(s1 >>> 16) & 0xff];
    pairs[7] = HEX_PAIRS[(s1 >>> 24) & 0xff];
    pairs[8] = HEX_PAIRS[s2 & 0xff];
    pairs[9] = HEX_PAIRS[(s2 >>> 8) & 0xff];
    pairs[10] = HEX_PAIRS[(s2 >>> 16) & 0xff];
    pairs[11] = HEX_PAIRS[(s2 >>> 24) & 0xff];
    pairs[12] = HEX_PAIRS[s3 & 0xff];
    pairs[13] = HEX_PAIRS[(s3 >>> 8) & 0xff];
    pairs[14] = HEX_PAIRS[(s3 >>> 16) & 0xff];
    pairs[15] = HEX_PAIRS[(s3 >>> 24) & 0xff];

    state[0] = 1732584193;
    state[1] = -271733879;
    state[2] = -1732584194;
    state[3] = 271733878;
    md5cycle(state, words);
  }

  // 4. Native C++ byte-to-hex conversion on the final 16-byte state
  return stateBytes.toHex();
};

function hashAscii(s: string): void {
  const len = s.length;
  state[0] = 1732584193;
  state[1] = -271733879;
  state[2] = -1732584194;
  state[3] = 271733878;

  let offset = 0;
  if (len >= 64) {
    for (; offset + 64 <= len; offset += 64) {
      for (let j = 0; j < 64; j++) {
        bytes[j] = s.charCodeAt(offset + j);
      }
      md5cycle(state, words);
    }
  }

  words.fill(0);
  const rem = len - offset;
  for (let j = 0; j < rem; j++) {
    bytes[j] = s.charCodeAt(offset + j);
  }
  bytes[rem] = 0x80;

  if (rem > 55) {
    md5cycle(state, words);
    words.fill(0);
  }

  words[14] = len << 3;
  words[15] = len >>> 29;
  md5cycle(state, words);
}

function md5cycle(x: Int32Array, k: Int32Array): void {
  let a = x[0],
    b = x[1],
    c = x[2],
    d = x[3];
  let t: number;

  // Round 1
  t = (a + ((b & c) | (~b & d)) + k[0] - 680876936) | 0;
  a = (b + ((t << 7) | (t >>> 25))) | 0;
  t = (d + ((a & b) | (~a & c)) + k[1] - 389564586) | 0;
  d = (a + ((t << 12) | (t >>> 20))) | 0;
  t = (c + ((d & a) | (~d & b)) + k[2] + 606105819) | 0;
  c = (d + ((t << 17) | (t >>> 15))) | 0;
  t = (b + ((c & d) | (~c & a)) + k[3] - 1044525330) | 0;
  b = (c + ((t << 22) | (t >>> 10))) | 0;
  t = (a + ((b & c) | (~b & d)) + k[4] - 176418897) | 0;
  a = (b + ((t << 7) | (t >>> 25))) | 0;
  t = (d + ((a & b) | (~a & c)) + k[5] + 1200080426) | 0;
  d = (a + ((t << 12) | (t >>> 20))) | 0;
  t = (c + ((d & a) | (~d & b)) + k[6] - 1473231341) | 0;
  c = (d + ((t << 17) | (t >>> 15))) | 0;
  t = (b + ((c & d) | (~c & a)) + k[7] - 45705983) | 0;
  b = (c + ((t << 22) | (t >>> 10))) | 0;
  t = (a + ((b & c) | (~b & d)) + k[8] + 1770035416) | 0;
  a = (b + ((t << 7) | (t >>> 25))) | 0;
  t = (d + ((a & b) | (~a & c)) + k[9] - 1958414417) | 0;
  d = (a + ((t << 12) | (t >>> 20))) | 0;
  t = (c + ((d & a) | (~d & b)) + k[10] - 42063) | 0;
  c = (d + ((t << 17) | (t >>> 15))) | 0;
  t = (b + ((c & d) | (~c & a)) + k[11] - 1990404162) | 0;
  b = (c + ((t << 22) | (t >>> 10))) | 0;
  t = (a + ((b & c) | (~b & d)) + k[12] + 1804603682) | 0;
  a = (b + ((t << 7) | (t >>> 25))) | 0;
  t = (d + ((a & b) | (~a & c)) + k[13] - 40341101) | 0;
  d = (a + ((t << 12) | (t >>> 20))) | 0;
  t = (c + ((d & a) | (~d & b)) + k[14] - 1502002290) | 0;
  c = (d + ((t << 17) | (t >>> 15))) | 0;
  t = (b + ((c & d) | (~c & a)) + k[15] + 1236535329) | 0;
  b = (c + ((t << 22) | (t >>> 10))) | 0;

  // Round 2
  t = (a + ((b & d) | (c & ~d)) + k[1] - 165796510) | 0;
  a = (b + ((t << 5) | (t >>> 27))) | 0;
  t = (d + ((a & c) | (b & ~c)) + k[6] - 1069501632) | 0;
  d = (a + ((t << 9) | (t >>> 23))) | 0;
  t = (c + ((d & b) | (a & ~b)) + k[11] + 643717713) | 0;
  c = (d + ((t << 14) | (t >>> 18))) | 0;
  t = (b + ((c & a) | (d & ~a)) + k[0] - 373897302) | 0;
  b = (c + ((t << 20) | (t >>> 12))) | 0;
  t = (a + ((b & d) | (c & ~d)) + k[5] - 701558691) | 0;
  a = (b + ((t << 5) | (t >>> 27))) | 0;
  t = (d + ((a & c) | (b & ~c)) + k[10] + 38016083) | 0;
  d = (a + ((t << 9) | (t >>> 23))) | 0;
  t = (c + ((d & b) | (a & ~b)) + k[15] - 660478335) | 0;
  c = (d + ((t << 14) | (t >>> 18))) | 0;
  t = (b + ((c & a) | (d & ~a)) + k[4] - 405537848) | 0;
  b = (c + ((t << 20) | (t >>> 12))) | 0;
  t = (a + ((b & d) | (c & ~d)) + k[9] + 568446438) | 0;
  a = (b + ((t << 5) | (t >>> 27))) | 0;
  t = (d + ((a & c) | (b & ~c)) + k[14] - 1019803690) | 0;
  d = (a + ((t << 9) | (t >>> 23))) | 0;
  t = (c + ((d & b) | (a & ~b)) + k[3] - 187363961) | 0;
  c = (d + ((t << 14) | (t >>> 18))) | 0;
  t = (b + ((c & a) | (d & ~a)) + k[8] + 1163531501) | 0;
  b = (c + ((t << 20) | (t >>> 12))) | 0;
  t = (a + ((b & d) | (c & ~d)) + k[13] - 1444681467) | 0;
  a = (b + ((t << 5) | (t >>> 27))) | 0;
  t = (d + ((a & c) | (b & ~c)) + k[2] - 51403784) | 0;
  d = (a + ((t << 9) | (t >>> 23))) | 0;
  t = (c + ((d & b) | (a & ~b)) + k[7] + 1735328473) | 0;
  c = (d + ((t << 14) | (t >>> 18))) | 0;
  t = (b + ((c & a) | (d & ~a)) + k[12] - 1926607734) | 0;
  b = (c + ((t << 20) | (t >>> 12))) | 0;

  // Round 3
  t = (a + (b ^ c ^ d) + k[5] - 378558) | 0;
  a = (b + ((t << 4) | (t >>> 28))) | 0;
  t = (d + (a ^ b ^ c) + k[8] - 2022574463) | 0;
  d = (a + ((t << 11) | (t >>> 21))) | 0;
  t = (c + (d ^ a ^ b) + k[11] + 1839030562) | 0;
  c = (d + ((t << 16) | (t >>> 16))) | 0;
  t = (b + (c ^ d ^ a) + k[14] - 35309556) | 0;
  b = (c + ((t << 23) | (t >>> 9))) | 0;
  t = (a + (b ^ c ^ d) + k[1] - 1530992060) | 0;
  a = (b + ((t << 4) | (t >>> 28))) | 0;
  t = (d + (a ^ b ^ c) + k[4] + 1272893353) | 0;
  d = (a + ((t << 11) | (t >>> 21))) | 0;
  t = (c + (d ^ a ^ b) + k[7] - 155497632) | 0;
  c = (d + ((t << 16) | (t >>> 16))) | 0;
  t = (b + (c ^ d ^ a) + k[10] - 1094730640) | 0;
  b = (c + ((t << 23) | (t >>> 9))) | 0;
  t = (a + (b ^ c ^ d) + k[13] + 681279174) | 0;
  a = (b + ((t << 4) | (t >>> 28))) | 0;
  t = (d + (a ^ b ^ c) + k[0] - 358537222) | 0;
  d = (a + ((t << 11) | (t >>> 21))) | 0;
  t = (c + (d ^ a ^ b) + k[3] - 722521979) | 0;
  c = (d + ((t << 16) | (t >>> 16))) | 0;
  t = (b + (c ^ d ^ a) + k[6] + 76029189) | 0;
  b = (c + ((t << 23) | (t >>> 9))) | 0;
  t = (a + (b ^ c ^ d) + k[9] - 640364487) | 0;
  a = (b + ((t << 4) | (t >>> 28))) | 0;
  t = (d + (a ^ b ^ c) + k[12] - 421815835) | 0;
  d = (a + ((t << 11) | (t >>> 21))) | 0;
  t = (c + (d ^ a ^ b) + k[15] + 530742520) | 0;
  c = (d + ((t << 16) | (t >>> 16))) | 0;
  t = (b + (c ^ d ^ a) + k[2] - 995338651) | 0;
  b = (c + ((t << 23) | (t >>> 9))) | 0;

  // Round 4
  t = (a + (c ^ (b | ~d)) + k[0] - 198630844) | 0;
  a = (b + ((t << 6) | (t >>> 26))) | 0;
  t = (d + (b ^ (a | ~c)) + k[7] + 1126891415) | 0;
  d = (a + ((t << 10) | (t >>> 22))) | 0;
  t = (c + (a ^ (d | ~b)) + k[14] - 1416354905) | 0;
  c = (d + ((t << 15) | (t >>> 17))) | 0;
  t = (b + (d ^ (c | ~a)) + k[5] - 57434055) | 0;
  b = (c + ((t << 21) | (t >>> 11))) | 0;
  t = (a + (c ^ (b | ~d)) + k[12] + 1700485571) | 0;
  a = (b + ((t << 6) | (t >>> 26))) | 0;
  t = (d + (b ^ (a | ~c)) + k[3] - 1894986606) | 0;
  d = (a + ((t << 10) | (t >>> 22))) | 0;
  t = (c + (a ^ (d | ~b)) + k[10] - 1051523) | 0;
  c = (d + ((t << 15) | (t >>> 17))) | 0;
  t = (b + (d ^ (c | ~a)) + k[1] - 2054922799) | 0;
  b = (c + ((t << 21) | (t >>> 11))) | 0;
  t = (a + (c ^ (b | ~d)) + k[8] + 1873313359) | 0;
  a = (b + ((t << 6) | (t >>> 26))) | 0;
  t = (d + (b ^ (a | ~c)) + k[15] - 30611744) | 0;
  d = (a + ((t << 10) | (t >>> 22))) | 0;
  t = (c + (a ^ (d | ~b)) + k[6] - 1560198380) | 0;
  c = (d + ((t << 15) | (t >>> 17))) | 0;
  t = (b + (d ^ (c | ~a)) + k[13] + 1309151649) | 0;
  b = (c + ((t << 21) | (t >>> 11))) | 0;
  t = (a + (c ^ (b | ~d)) + k[4] - 145523070) | 0;
  a = (b + ((t << 6) | (t >>> 26))) | 0;
  t = (d + (b ^ (a | ~c)) + k[11] - 1120210379) | 0;
  d = (a + ((t << 10) | (t >>> 22))) | 0;
  t = (c + (a ^ (d | ~b)) + k[2] + 718787259) | 0;
  c = (d + ((t << 15) | (t >>> 17))) | 0;
  t = (b + (d ^ (c | ~a)) + k[9] - 343485551) | 0;
  b = (c + ((t << 21) | (t >>> 11))) | 0;

  x[0] = (a + x[0]) | 0;
  x[1] = (b + x[1]) | 0;
  x[2] = (c + x[2]) | 0;
  x[3] = (d + x[3]) | 0;
}
