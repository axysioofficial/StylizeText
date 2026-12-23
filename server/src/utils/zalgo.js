const ZALGO_UP = [
  '\u030d', '\u030e', '\u0304', '\u0305', '\u033f', '\u0311', '\u0306', '\u0310',
  '\u0352', '\u0357', '\u0351', '\u0307', '\u0308', '\u030a', '\u0342', '\u0343',
  '\u0344', '\u034a', '\u034b', '\u034c', '\u0303', '\u0302', '\u030c', '\u0350',
  '\u0300', '\u0301', '\u030b', '\u030f', '\u0312', '\u0313', '\u0314', '\u033d',
  '\u0309', '\u0363', '\u0364', '\u0365', '\u0366', '\u0367', '\u0368', '\u0369',
  '\u036a', '\u036b', '\u036c', '\u036d', '\u036e', '\u036f', '\u033e', '\u035b',
  '\u0346', '\u031a',
];

const ZALGO_MID = [
  '\u0315', '\u031b', '\u0340', '\u0341', '\u0358', '\u0321', '\u0322', '\u0327',
  '\u0328', '\u0334', '\u0335', '\u0336', '\u034f', '\u035c', '\u035d', '\u035e',
  '\u035f', '\u0360', '\u0362', '\u0338', '\u0337', '\u0361', '\u0489',
];

const ZALGO_DOWN = [
  '\u0316', '\u0317', '\u0318', '\u0319', '\u031c', '\u031d', '\u031e', '\u031f',
  '\u0320', '\u0324', '\u0325', '\u0326', '\u0329', '\u032a', '\u032b', '\u032c',
  '\u032d', '\u032e', '\u032f', '\u0330', '\u0331', '\u0332', '\u0333', '\u0339',
  '\u033a', '\u033b', '\u033c', '\u0345', '\u0347', '\u0348', '\u0349', '\u034d',
  '\u034e', '\u0353', '\u0354', '\u0355', '\u0356', '\u0359', '\u035a', '\u0323',
];

/**
 * Simple deterministic PRNG (Mulberry32) so Zalgo output stays visually stable
 * across re-renders while still looking authentically chaotic.
 */
function createSeededRandom(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hashSeed(input) {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/**
 * Generate Zalgo / glitch text with configurable directional intensity.
 */
export function generateZalgo(
  text,
  { upMin = 0, upMax = 2, midMin = 0, midMax = 1, downMin = 0, downMax = 2, seedKey = 'default' } = {}
) {
  const rand = createSeededRandom(hashSeed(`${seedKey}:${text}`));

  const pickCount = (min, max) => {
    if (max <= 0) return 0;
    return min + Math.floor(rand() * (max - min + 1));
  };

  const pickMarks = (pool, count) => {
    let out = '';
    for (let i = 0; i < count; i++) {
      out += pool[Math.floor(rand() * pool.length)];
    }
    return out;
  };

  return Array.from(text, (ch) => {
    if (/\s/.test(ch)) return ch;
    return (
      ch +
      pickMarks(ZALGO_UP, pickCount(upMin, upMax)) +
      pickMarks(ZALGO_MID, pickCount(midMin, midMax)) +
      pickMarks(ZALGO_DOWN, pickCount(downMin, downMax))
    );
  }).join('');
}
