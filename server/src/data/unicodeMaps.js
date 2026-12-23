/**
 * Build a character-by-character lookup map using Unicode code-point offsets.
 * Correctly handles astral-plane code points (Mathematical Alphanumeric Symbols)
 * and overrides any legacy Letterlike Symbol "holes".
 */
function buildRangeMap({ upperStart, lowerStart, digitStart, overrides = {} }) {
  const map = new Map();

  if (upperStart !== undefined) {
    for (let i = 0; i < 26; i++) {
      const ch = String.fromCharCode(65 + i);
      map.set(ch, overrides[ch] ?? String.fromCodePoint(upperStart + i));
    }
  }

  if (lowerStart !== undefined) {
    for (let i = 0; i < 26; i++) {
      const ch = String.fromCharCode(97 + i);
      map.set(ch, overrides[ch] ?? String.fromCodePoint(lowerStart + i));
    }
  }

  if (digitStart !== undefined) {
    for (let i = 0; i < 10; i++) {
      const ch = String.fromCharCode(48 + i);
      map.set(ch, overrides[ch] ?? String.fromCodePoint(digitStart + i));
    }
  }

  for (const [key, value] of Object.entries(overrides)) {
    map.set(key, value);
  }

  return map;
}

function buildObjectMap(obj) {
  return new Map(Object.entries(obj));
}

export const BOLD_SERIF_MAP = buildRangeMap({
  upperStart: 0x1d400,
  lowerStart: 0x1d41a,
  digitStart: 0x1d7ce,
});

export const ITALIC_SERIF_MAP = buildRangeMap({
  upperStart: 0x1d434,
  lowerStart: 0x1d44e,
  overrides: {
    h: '\u210E', // Planck constant
  },
});

export const BOLD_ITALIC_SERIF_MAP = buildRangeMap({
  upperStart: 0x1d468,
  lowerStart: 0x1d482,
});

export const SCRIPT_MAP = buildRangeMap({
  upperStart: 0x1d49c,
  lowerStart: 0x1d4b6,
  overrides: {
    B: '\u212C',
    E: '\u2130',
    F: '\u2131',
    H: '\u210B',
    I: '\u2110',
    L: '\u2112',
    M: '\u2133',
    R: '\u211B',
    e: '\u212F',
    g: '\u210A',
    o: '\u2134',
  },
});

export const BOLD_SCRIPT_MAP = buildRangeMap({
  upperStart: 0x1d4d0,
  lowerStart: 0x1d4ea,
});

export const FRAKTUR_MAP = buildRangeMap({
  upperStart: 0x1d504,
  lowerStart: 0x1d51e,
  overrides: {
    C: '\u212D',
    H: '\u210C',
    I: '\u2111',
    R: '\u211C',
    Z: '\u2128',
  },
});

export const BOLD_FRAKTUR_MAP = buildRangeMap({
  upperStart: 0x1d56c,
  lowerStart: 0x1d586,
});

export const DOUBLE_STRUCK_MAP = buildRangeMap({
  upperStart: 0x1d538,
  lowerStart: 0x1d552,
  digitStart: 0x1d7d8,
  overrides: {
    C: '\u2102',
    H: '\u210D',
    N: '\u2115',
    P: '\u2119',
    Q: '\u211A',
    R: '\u211D',
    Z: '\u2124',
  },
});

export const SANS_SERIF_MAP = buildRangeMap({
  upperStart: 0x1d5a0,
  lowerStart: 0x1d5ba,
  digitStart: 0x1d7e2,
});

export const SANS_BOLD_MAP = buildRangeMap({
  upperStart: 0x1d5d4,
  lowerStart: 0x1d5ee,
  digitStart: 0x1d7ec,
});

export const SANS_ITALIC_MAP = buildRangeMap({
  upperStart: 0x1d608,
  lowerStart: 0x1d622,
});

export const SANS_BOLD_ITALIC_MAP = buildRangeMap({
  upperStart: 0x1d63c,
  lowerStart: 0x1d656,
});

export const MONOSPACE_MAP = buildRangeMap({
  upperStart: 0x1d670,
  lowerStart: 0x1d68a,
  digitStart: 0x1d7f6,
});

export const CIRCLED_MAP = buildRangeMap({
  upperStart: 0x24b6,
  lowerStart: 0x24d0,
  overrides: {
    '0': '\u24EA',
    '1': '\u2460',
    '2': '\u2461',
    '3': '\u2462',
    '4': '\u2463',
    '5': '\u2464',
    '6': '\u2465',
    '7': '\u2466',
    '8': '\u2467',
    '9': '\u2468',
  },
});

export const NEGATIVE_CIRCLED_MAP = buildRangeMap({
  upperStart: 0x1f150,
  lowerStart: 0x1f150,
  overrides: {
    '0': '\u24FF',
    '1': '\u2776',
    '2': '\u2777',
    '3': '\u2778',
    '4': '\u2779',
    '5': '\u277A',
    '6': '\u277B',
    '7': '\u277C',
    '8': '\u277D',
    '9': '\u277E',
  },
});

export const SQUARED_MAP = buildRangeMap({
  upperStart: 0x1f130,
  lowerStart: 0x1f130,
});

export const NEGATIVE_SQUARED_MAP = buildRangeMap({
  upperStart: 0x1f170,
  lowerStart: 0x1f170,
});

export const PARENTHESIZED_MAP = buildRangeMap({
  upperStart: 0x1f110,
  lowerStart: 0x249c,
  overrides: {
    '1': '\u2474',
    '2': '\u2475',
    '3': '\u2476',
    '4': '\u2477',
    '5': '\u2478',
    '6': '\u2479',
    '7': '\u247A',
    '8': '\u247B',
    '9': '\u247C',
  },
});

export const SMALL_CAPS_MAP = buildObjectMap({
  a: 'ᴀ', b: 'ʙ', c: 'ᴄ', d: 'ᴅ', e: 'ᴇ', f: 'ғ', g: 'ɢ', h: 'ʜ', i: 'ɪ',
  j: 'ᴊ', k: 'ᴋ', l: 'ʟ', m: 'ᴍ', n: 'ɴ', o: 'ᴏ', p: 'ᴘ', q: 'ǫ', r: 'ʀ',
  s: 's', t: 'ᴛ', u: 'ᴜ', v: 'ᴠ', w: 'ᴡ', x: 'x', y: 'ʏ', z: 'ᴢ',
});

export const SUPERSCRIPT_MAP = buildObjectMap({
  a: 'ᵃ', b: 'ᵇ', c: 'ᶜ', d: 'ᵈ', e: 'ᵉ', f: 'ᶠ', g: 'ᵍ', h: 'ʰ', i: 'ⁱ',
  j: 'ʲ', k: 'ᵏ', l: 'ˡ', m: 'ᵐ', n: 'ⁿ', o: 'ᵒ', p: 'ᵖ', q: 'ᑫ', r: 'ʳ',
  s: 'ˢ', t: 'ᵗ', u: 'ᵘ', v: 'ᵛ', w: 'ʷ', x: 'ˣ', y: 'ʸ', z: 'ᶻ',
  A: 'ᴬ', B: 'ᴮ', C: 'ᶜ', D: 'ᴰ', E: 'ᴱ', F: 'ᶠ', G: 'ᴳ', H: 'ᴴ', I: 'ᴵ',
  J: 'ᴶ', K: 'ᴷ', L: 'ᴸ', M: 'ᴹ', N: 'ᴺ', O: 'ᴼ', P: 'ᴾ', Q: 'ᑫ', R: 'ᴿ',
  S: 'ˢ', T: 'ᵀ', U: 'ᵁ', V: 'ⱽ', W: 'ᵂ', X: 'ˣ', Y: 'ʸ', Z: 'ᶻ',
  '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶',
  '7': '⁷', '8': '⁸', '9': '⁹', '+': '⁺', '-': '⁻', '=': '⁼', '(': '⁽', ')': '⁾',
});

export const SUBSCRIPT_MAP = buildObjectMap({
  a: 'ₐ', b: 'b', c: 'c', d: 'd', e: 'ₑ', f: 'f', g: 'g', h: 'ₕ', i: 'ᵢ',
  j: 'ⱼ', k: 'ₖ', l: 'ₗ', m: 'ₘ', n: 'ₙ', o: 'ₒ', p: 'ₚ', q: 'q', r: 'ᵣ',
  s: 'ₛ', t: 'ₜ', u: 'ᵤ', v: 'ᵥ', w: 'w', x: 'ₓ', y: 'y', z: 'z',
  '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆',
  '7': '₇', '8': '₈', '9': '₉', '+': '₊', '-': '₋', '=': '₌', '(': '₍', ')': '₎',
});

export const INVERTED_MAP = buildObjectMap({
  a: 'ɐ', b: 'q', c: 'ɔ', d: 'p', e: 'ǝ', f: 'ɟ', g: 'ƃ', h: 'ɥ', i: 'ᴉ',
  j: 'ɾ', k: 'ʞ', l: 'l', m: 'ɯ', n: 'u', o: 'o', p: 'd', q: 'b', r: 'ɹ',
  s: 's', t: 'ʇ', u: 'n', v: 'ʌ', w: 'ʍ', x: 'x', y: 'ʎ', z: 'z',
  A: '∀', B: '𐐒', C: 'Ɔ', D: 'ᗡ', E: 'Ǝ', F: 'Ⅎ', G: 'פ', H: 'H', I: 'I',
  J: 'ſ', K: 'ʞ', L: '˥', M: 'W', N: 'N', O: 'O', P: 'Ԁ', Q: 'Ό', R: 'ᴚ',
  S: 'S', T: '⊥', U: '∩', V: 'Λ', W: 'M', X: 'X', Y: '⅄', Z: 'Z',
  '0': '0', '1': 'Ɩ', '2': 'ᄅ', '3': 'Ɛ', '4': 'ㄣ', '5': 'ϛ', '6': '9',
  '7': 'ㄥ', '8': '8', '9': '6',
  '.': '˙', ',': "'", "'": ',', '"': '„', '?': '¿', '!': '¡',
  '(': ')', ')': '(', '[': ']', ']': '[', '{': '}', '}': '{', '<': '>', '>': '<',
  '&': '⅋', '_': '‾',
});

export const GAMING_ALPHA_MAP = buildObjectMap({
  a: 'ᴀ', b: 'ʙ', c: 'ᴄ', d: 'ᴅ', e: 'ᴇ', f: 'ғ', g: 'ɢ', h: 'ʜ', i: 'ɪ',
  j: 'ᴊ', k: 'ᴋ', l: 'ʟ', m: 'ᴍ', n: 'ɴ', o: 'ᴏ', p: 'ᴘ', q: 'ǫ', r: 'ʀ',
  s: 's', t: 'ᴛ', u: 'ᴜ', v: 'ᴠ', w: 'ᴡ', x: 'x', y: 'ʏ', z: 'ᴢ',
  A: 'Λ', B: 'Ɓ', C: 'Ƈ', D: 'Ɗ', E: 'Ɛ', F: 'Ƒ', G: 'Ɠ', H: 'Ħ', I: 'Ī',
  J: 'Ĵ', K: 'Ƙ', L: 'Ł', M: 'M', N: 'И', O: 'Ø', P: 'Ƥ', Q: 'Ǫ', R: 'Я',
  S: 'Ƨ', T: 'Ŧ', U: 'Ʉ', V: 'Ѵ', W: 'Ɯ', X: 'Ӿ', Y: 'Ɏ', Z: 'Ƶ',
});

export const GREEK_STYLE_MAP = buildObjectMap({
  a: 'α', b: 'в', c: '¢', d: '∂', e: 'є', f: 'ƒ', g: 'g', h: 'н', i: 'ι',
  j: 'נ', k: 'к', l: 'ℓ', m: 'м', n: 'η', o: 'σ', p: 'ρ', q: 'q', r: 'я',
  s: 'ѕ', t: 'т', u: 'υ', v: 'ν', w: 'ω', x: 'χ', y: 'у', z: 'z',
  A: 'Α', B: 'Β', C: '¢', D: 'Đ', E: 'Σ', F: 'Ғ', G: 'G', H: 'Η', I: 'Ι',
  J: 'J', K: 'Κ', L: 'Ł', M: 'Μ', N: 'Ν', O: 'Θ', P: 'Ρ', Q: 'Q', R: 'Я',
  S: 'Ş', T: 'Τ', U: 'U', V: 'V', W: 'Ш', X: 'Χ', Y: 'Υ', Z: 'Ζ',
});

export const CUTE_ROUND_MAP = buildObjectMap({
  a: 'ą', b: 'ɓ', c: 'ƈ', d: 'ɗ', e: 'ε', f: 'ƒ', g: 'ɠ', h: 'ɦ', i: 'เ',
  j: 'ʝ', k: 'ƙ', l: 'ℓ', m: 'ɱ', n: 'ɳ', o: 'σ', p: 'ρ', q: 'ǫ', r: 'ɾ',
  s: 'ร', t: 'ƭ', u: 'µ', v: 'ѵ', w: 'ω', x: '×', y: 'ყ', z: 'ƶ',
  A: 'Ą', B: 'Ɓ', C: 'Ƈ', D: 'Ɗ', E: 'Ɛ', F: 'Ƒ', G: 'Ɠ', H: 'Ĥ', I: 'Ĩ',
  J: 'Ĵ', K: 'Ƙ', L: 'Ł', M: 'Ϻ', N: 'Ɲ', O: 'Ø', P: 'Ƥ', Q: 'Ǫ', R: 'Ʀ',
  S: 'Ş', T: 'Ŧ', U: 'Ʉ', V: 'Ѵ', W: 'Ɯ', X: 'Ж', Y: 'Ƴ', Z: 'Ƶ',
});

export const WHIMSY_MAP = buildObjectMap({
  a: 'ค', b: '๒', c: 'ς', d: '๔', e: 'є', f: 'Ŧ', g: 'ﻮ', h: 'ђ', i: 'เ',
  j: 'ן', k: 'к', l: 'ɭ', m: '๓', n: 'ภ', o: '๏', p: 'ק', q: 'ợ', r: 'г',
  s: 'ร', t: 'Շ', u: 'ย', v: 'ש', w: 'ฬ', x: 'א', y: 'ץ', z: 'չ',
  A: 'ค', B: '๒', C: 'ς', D: '๔', E: 'є', F: 'Ŧ', G: 'ﻮ', H: 'ђ', I: 'เ',
  J: 'ן', K: 'к', L: 'ɭ', M: '๓', N: 'ภ', O: '๏', P: 'ק', Q: 'ợ', R: 'г',
  S: 'ร', T: 'Շ', U: 'ย', V: 'ש', W: 'ฬ', X: 'א', Y: 'ץ', Z: 'չ',
});

export const REGIONAL_BLOCK_MAP = buildRangeMap({
  upperStart: 0x1f1e6,
  lowerStart: 0x1f1e6,
});

/**
 * Convert text into spaced Regional Indicator block letters so adjacent
 * letters do not merge into country flag ligatures.
 */
export function toRegionalBlocks(text) {
  return text
    .split(/\s+/)
    .filter(Boolean)
    .map((word) =>
      Array.from(word, (ch) => REGIONAL_BLOCK_MAP.get(ch) ?? ch).join('\u200B ')
    )
    .join('   ');
}

/**
 * Map every Unicode code point in `text` through `charMap`.
 */
export function mapCharacters(text, charMap, { lowercaseFirst = false } = {}) {
  const input = lowercaseFirst ? text.toLowerCase() : text;
  return Array.from(input, (ch) => charMap.get(ch) ?? ch).join('');
}

/**
 * Convert ASCII printable characters (0x21 - 0x7E) to Fullwidth forms.
 */
export function toFullwidth(text) {
  return Array.from(text, (ch) => {
    const code = ch.codePointAt(0);
    if (ch === ' ') return '\u3000';
    if (code >= 0x21 && code <= 0x7e) {
      return String.fromCodePoint(code + 0xfee0);
    }
    return ch;
  }).join('');
}

/**
 * Apply a combining Unicode diacritic after every non-whitespace character.
 */
export function applyCombining(text, combiningChar, { skipSpaces = true } = {}) {
  return Array.from(text, (ch) => {
    if (skipSpaces && /\s/.test(ch)) return ch;
    return ch + combiningChar;
  }).join('');
}
