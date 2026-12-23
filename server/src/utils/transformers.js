import {
  BOLD_SERIF_MAP,
  ITALIC_SERIF_MAP,
  BOLD_ITALIC_SERIF_MAP,
  SCRIPT_MAP,
  BOLD_SCRIPT_MAP,
  FRAKTUR_MAP,
  BOLD_FRAKTUR_MAP,
  DOUBLE_STRUCK_MAP,
  SANS_SERIF_MAP,
  SANS_BOLD_MAP,
  SANS_ITALIC_MAP,
  SANS_BOLD_ITALIC_MAP,
  MONOSPACE_MAP,
  CIRCLED_MAP,
  NEGATIVE_CIRCLED_MAP,
  SQUARED_MAP,
  NEGATIVE_SQUARED_MAP,
  PARENTHESIZED_MAP,
  SMALL_CAPS_MAP,
  SUPERSCRIPT_MAP,
  SUBSCRIPT_MAP,
  INVERTED_MAP,
  GAMING_ALPHA_MAP,
  GREEK_STYLE_MAP,
  CUTE_ROUND_MAP,
  WHIMSY_MAP,
  mapCharacters,
  toFullwidth,
  toRegionalBlocks,
  applyCombining,
} from '../data/unicodeMaps.js';
import { generateZalgo } from './zalgo.js';

function joinWithSeparator(text, separator) {
  return text
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => Array.from(word).join(separator))
    .join('   ');
}

function wrapLines(text, prefix, suffix) {
  return `${prefix}${text}${suffix}`;
}

function applyMultiCombining(text, marks) {
  return Array.from(text, (ch) => {
    if (/\s/.test(ch)) return ch;
    return ch + marks;
  }).join('');
}

export const FONT_STYLES = [
  // ── Bold (18 styles) ─────────────────────────────────────────────
  {
    id: 'bold-serif',
    name: 'Bold Serif',
    category: 'Bold',
    transform: (text) => mapCharacters(text, BOLD_SERIF_MAP),
  },
  {
    id: 'bold-sans',
    name: 'Bold Sans',
    category: 'Bold',
    transform: (text) => mapCharacters(text, SANS_BOLD_MAP),
  },
  {
    id: 'bold-italic-serif',
    name: 'Bold Italic Serif',
    category: 'Bold',
    transform: (text) => mapCharacters(text, BOLD_ITALIC_SERIF_MAP),
  },
  {
    id: 'bold-italic-sans',
    name: 'Bold Italic Sans',
    category: 'Bold',
    transform: (text) => mapCharacters(text, SANS_BOLD_ITALIC_MAP),
  },
  {
    id: 'bold-fraktur',
    name: 'Bold Fraktur',
    category: 'Bold',
    transform: (text) => mapCharacters(text, BOLD_FRAKTUR_MAP),
  },
  {
    id: 'double-struck',
    name: 'Double Struck',
    category: 'Bold',
    transform: (text) => mapCharacters(text, DOUBLE_STRUCK_MAP),
  },
  {
    id: 'heavy-bubble',
    name: 'Dark Bubble',
    category: 'Bold',
    transform: (text) => mapCharacters(text, NEGATIVE_CIRCLED_MAP),
  },
  {
    id: 'solid-squared',
    name: 'Solid Squared',
    category: 'Bold',
    transform: (text) => mapCharacters(text, NEGATIVE_SQUARED_MAP),
  },
  {
    id: 'bold-underlined',
    name: 'Bold Underlined',
    category: 'Bold',
    transform: (text) => applyCombining(mapCharacters(text, SANS_BOLD_MAP), '\u0332'),
  },
  {
    id: 'bold-wide',
    name: 'Bold Wide',
    category: 'Bold',
    transform: (text) => joinWithSeparator(mapCharacters(text, BOLD_SERIF_MAP), ' '),
  },
  {
    id: 'bold-overlined',
    name: 'Bold Overlined',
    category: 'Bold',
    transform: (text) => applyCombining(mapCharacters(text, SANS_BOLD_MAP), '\u0305'),
  },
  {
    id: 'bold-top-bottom',
    name: 'Bold Lined Frame',
    category: 'Bold',
    transform: (text) => applyMultiCombining(mapCharacters(text, SANS_BOLD_MAP), '\u0305\u0332'),
  },
  {
    id: 'bold-strike',
    name: 'Bold Strikethrough',
    category: 'Bold',
    transform: (text) => applyCombining(mapCharacters(text, BOLD_SERIF_MAP), '\u0336'),
  },
  {
    id: 'bold-slashed',
    name: 'Bold Slashed',
    category: 'Bold',
    transform: (text) => applyCombining(mapCharacters(text, SANS_BOLD_MAP), '\u0337'),
  },
  {
    id: 'bold-box-frame',
    name: 'Bold Boxed',
    category: 'Bold',
    transform: (text) => wrapLines(mapCharacters(text, BOLD_SERIF_MAP), '⟦ ', ' ⟧'),
  },
  {
    id: 'bold-arrow',
    name: 'Bold Arrow',
    category: 'Bold',
    transform: (text) => wrapLines(mapCharacters(text, SANS_BOLD_MAP), '➤ ', ' ◄'),
  },
  {
    id: 'bold-gothic-crown',
    name: 'Gothic Crown',
    category: 'Bold',
    transform: (text) => wrapLines(mapCharacters(text, BOLD_FRAKTUR_MAP), '♛ ', ' ♛'),
  },
  {
    id: 'double-struck-wide',
    name: 'Wide Double Struck',
    category: 'Bold',
    transform: (text) => joinWithSeparator(mapCharacters(text, DOUBLE_STRUCK_MAP), ' '),
  },

  // ── Cursive (17 styles) ──────────────────────────────────────────
  {
    id: 'cursive-script',
    name: 'Cursive Script',
    category: 'Cursive',
    transform: (text) => mapCharacters(text, SCRIPT_MAP),
  },
  {
    id: 'bold-cursive',
    name: 'Bold Cursive',
    category: 'Cursive',
    transform: (text) => mapCharacters(text, BOLD_SCRIPT_MAP),
  },
  {
    id: 'italic-serif',
    name: 'Italic Serif',
    category: 'Cursive',
    transform: (text) => mapCharacters(text, ITALIC_SERIF_MAP),
  },
  {
    id: 'italic-sans',
    name: 'Italic Sans',
    category: 'Cursive',
    transform: (text) => mapCharacters(text, SANS_ITALIC_MAP),
  },
  {
    id: 'royal-cursive',
    name: 'Royal Cursive',
    category: 'Cursive',
    transform: (text) => wrapLines(mapCharacters(text, BOLD_SCRIPT_MAP), '⋆｡°✩ ', ' ✩°｡⋆'),
  },
  {
    id: 'heart-cursive',
    name: 'Heart Script',
    category: 'Cursive',
    transform: (text) => wrapLines(mapCharacters(text, SCRIPT_MAP), '♡ ', ' ♡'),
  },
  {
    id: 'sparkle-cursive',
    name: 'Sparkle Script',
    category: 'Cursive',
    transform: (text) => wrapLines(mapCharacters(text, BOLD_SCRIPT_MAP), '✧･ﾟ ', ' ･ﾟ✧'),
  },
  {
    id: 'underlined-script',
    name: 'Underlined Script',
    category: 'Cursive',
    transform: (text) => applyCombining(mapCharacters(text, SCRIPT_MAP), '\u0332'),
  },
  {
    id: 'cursive-wide',
    name: 'Wide Cursive',
    category: 'Cursive',
    transform: (text) => joinWithSeparator(mapCharacters(text, BOLD_SCRIPT_MAP), ' '),
  },
  {
    id: 'cursive-ribbon',
    name: 'Ribbon Cursive',
    category: 'Cursive',
    transform: (text) => wrapLines(mapCharacters(text, SCRIPT_MAP), '୨୧ ', ' ୨୧'),
  },
  {
    id: 'cursive-cloud',
    name: 'Dreamy Cloud',
    category: 'Cursive',
    transform: (text) => wrapLines(mapCharacters(text, SCRIPT_MAP), '☁︎ ', ' ☁︎'),
  },
  {
    id: 'cursive-moon',
    name: 'Moonlight Script',
    category: 'Cursive',
    transform: (text) => wrapLines(mapCharacters(text, BOLD_SCRIPT_MAP), '☾⋆⁺₊⋆ ', ' ⋆⁺₊⋆☽'),
  },
  {
    id: 'cursive-wing',
    name: 'Butterfly Script',
    category: 'Cursive',
    transform: (text) => wrapLines(mapCharacters(text, SCRIPT_MAP), 'ʚɞ ', ' ʚɞ'),
  },
  {
    id: 'cursive-floral',
    name: 'Floral Script',
    category: 'Cursive',
    transform: (text) => wrapLines(mapCharacters(text, BOLD_SCRIPT_MAP), '✿ ', ' ✿'),
  },
  {
    id: 'cursive-starlight',
    name: 'Starlight Italic',
    category: 'Cursive',
    transform: (text) => wrapLines(mapCharacters(text, ITALIC_SERIF_MAP), '✦ ', ' ✦'),
  },
  {
    id: 'cursive-luxury-frame',
    name: 'Luxury Script',
    category: 'Cursive',
    transform: (text) => wrapLines(mapCharacters(text, BOLD_SCRIPT_MAP), '『 ', ' 』'),
  },
  {
    id: 'cursive-soft-wave',
    name: 'Soft Wave Script',
    category: 'Cursive',
    transform: (text) => wrapLines(mapCharacters(text, SCRIPT_MAP), '~ ', ' ~'),
  },

  // ── Cool (26 styles) ─────────────────────────────────────────────
  {
    id: 'monospace',
    name: 'Monospace',
    category: 'Cool',
    transform: (text) => mapCharacters(text, MONOSPACE_MAP),
  },
  {
    id: 'clean-sans',
    name: 'Clean Sans',
    category: 'Cool',
    transform: (text) => mapCharacters(text, SANS_SERIF_MAP),
  },
  {
    id: 'old-english',
    name: 'Old English Fraktur',
    category: 'Cool',
    transform: (text) => mapCharacters(text, FRAKTUR_MAP),
  },
  {
    id: 'vaporwave',
    name: 'Vaporwave Wide',
    category: 'Cool',
    transform: (text) => toFullwidth(text),
  },
  {
    id: 'circled-bubble',
    name: 'Bubble Letters',
    category: 'Cool',
    transform: (text) => mapCharacters(text, CIRCLED_MAP),
  },
  {
    id: 'squared-outline',
    name: 'Outlined Squared',
    category: 'Cool',
    transform: (text) => mapCharacters(text, SQUARED_MAP),
  },
  {
    id: 'parenthesized',
    name: 'Parenthesized',
    category: 'Cool',
    transform: (text) => mapCharacters(text, PARENTHESIZED_MAP),
  },
  {
    id: 'greek-aesthetic',
    name: 'Greek Aesthetic',
    category: 'Cool',
    transform: (text) => mapCharacters(text, GREEK_STYLE_MAP),
  },
  {
    id: 'cute-aesthetic',
    name: 'Cute Aesthetic',
    category: 'Cool',
    transform: (text) => mapCharacters(text, CUTE_ROUND_MAP),
  },
  {
    id: 'whimsy-fancy',
    name: 'Whimsy Fancy',
    category: 'Cool',
    transform: (text) => mapCharacters(text, WHIMSY_MAP),
  },
  {
    id: 'emoji-blocks',
    name: 'Blue Block Letters',
    category: 'Cool',
    transform: (text) => toRegionalBlocks(text),
  },
  {
    id: 'upside-down',
    name: 'Upside Down',
    category: 'Cool',
    transform: (text) => Array.from(text).reverse().map((ch) => INVERTED_MAP.get(ch) ?? ch).join(''),
  },
  {
    id: 'backwards',
    name: 'Backwards Mirror',
    category: 'Cool',
    transform: (text) => Array.from(text).reverse().join(''),
  },
  {
    id: 'strikethrough',
    name: 'Strikethrough',
    category: 'Cool',
    transform: (text) => applyCombining(text, '\u0336'),
  },
  {
    id: 'double-underline',
    name: 'Double Underline',
    category: 'Cool',
    transform: (text) => applyCombining(text, '\u0333'),
  },
  {
    id: 'wave-underline',
    name: 'Wavy Underline',
    category: 'Cool',
    transform: (text) => applyCombining(text, '\u0330'),
  },
  {
    id: 'overline-clean',
    name: 'Overline Clean',
    category: 'Cool',
    transform: (text) => applyCombining(text, '\u0305'),
  },
  {
    id: 'sandwich-lines',
    name: 'Sandwich Lines',
    category: 'Cool',
    transform: (text) => applyMultiCombining(text, '\u0305\u0332'),
  },
  {
    id: 'dot-spaced',
    name: 'Dot Separated',
    category: 'Cool',
    transform: (text) => joinWithSeparator(mapCharacters(text, SANS_SERIF_MAP), '·'),
  },
  {
    id: 'slash-spaced',
    name: 'Slash Separated',
    category: 'Cool',
    transform: (text) => joinWithSeparator(mapCharacters(text, SANS_SERIF_MAP), '/'),
  },
  {
    id: 'dash-spaced',
    name: 'Dash Separated',
    category: 'Cool',
    transform: (text) => joinWithSeparator(mapCharacters(text, SANS_SERIF_MAP), '-'),
  },
  {
    id: 'star-spaced',
    name: 'Star Separated',
    category: 'Cool',
    transform: (text) => joinWithSeparator(mapCharacters(text, SANS_SERIF_MAP), '★'),
  },
  {
    id: 'heart-spaced',
    name: 'Heart Separated',
    category: 'Cool',
    transform: (text) => joinWithSeparator(mapCharacters(text, SANS_SERIF_MAP), '♥'),
  },
  {
    id: 'bubble-spaced',
    name: 'Spaced Bubble',
    category: 'Cool',
    transform: (text) => joinWithSeparator(mapCharacters(text, CIRCLED_MAP), ' '),
  },
  {
    id: 'dark-bubble-spaced',
    name: 'Spaced Dark Bubble',
    category: 'Cool',
    transform: (text) => joinWithSeparator(mapCharacters(text, NEGATIVE_CIRCLED_MAP), ' '),
  },
  {
    id: 'monospace-wide',
    name: 'Wide Typewriter',
    category: 'Cool',
    transform: (text) => joinWithSeparator(mapCharacters(text, MONOSPACE_MAP), ' '),
  },

  // ── Gaming / Symbols (24 styles) ─────────────────────────────────
  {
    id: 'angel-wings',
    name: 'Angel Wings',
    category: 'Gaming / Symbols',
    transform: (text) => wrapLines(mapCharacters(text, GAMING_ALPHA_MAP), '꧁༒☬ ', ' ☬༒꧂'),
  },
  {
    id: 'clan-crown',
    name: 'Clan Crown',
    category: 'Gaming / Symbols',
    transform: (text) => wrapLines(mapCharacters(text, SANS_BOLD_MAP), '♛ ', ' ♛'),
  },
  {
    id: 'sniper-scope',
    name: 'Sniper Tag',
    category: 'Gaming / Symbols',
    transform: (text) => wrapLines(mapCharacters(text, GAMING_ALPHA_MAP), '⌖ ', ' ⌖'),
  },
  {
    id: 'thunder-strike',
    name: 'Thunder Strike',
    category: 'Gaming / Symbols',
    transform: (text) => wrapLines(mapCharacters(text, SANS_BOLD_ITALIC_MAP), '⚡ ', ' ⚡'),
  },
  {
    id: 'shadow-blade',
    name: 'Shadow Blade',
    category: 'Gaming / Symbols',
    transform: (text) => wrapLines(mapCharacters(text, GAMING_ALPHA_MAP), '◥▛ ', ' ▜◤'),
  },
  {
    id: 'star-squad',
    name: 'Star Squad',
    category: 'Gaming / Symbols',
    transform: (text) => wrapLines(mapCharacters(text, SANS_BOLD_MAP), '★彡[ ', ' ]彡★'),
  },
  {
    id: 'inferno-tag',
    name: 'Pro Tag',
    category: 'Gaming / Symbols',
    transform: (text) => wrapLines(mapCharacters(text, SMALL_CAPS_MAP, { lowercaseFirst: true }), '×͜× ', ' ×͜×'),
  },
  {
    id: 'esports-bracket',
    name: 'Esports Bracket',
    category: 'Gaming / Symbols',
    transform: (text) => wrapLines(mapCharacters(text, SANS_BOLD_MAP), '『 ', ' 』'),
  },
  {
    id: 'corner-minimal',
    name: 'Minimal Corner',
    category: 'Gaming / Symbols',
    transform: (text) => wrapLines(mapCharacters(text, SMALL_CAPS_MAP, { lowercaseFirst: true }), '「 ', ' 」'),
  },
  {
    id: 'diamond-rank',
    name: 'Diamond Rank',
    category: 'Gaming / Symbols',
    transform: (text) => wrapLines(mapCharacters(text, DOUBLE_STRUCK_MAP), '◈ ', ' ◈'),
  },
  {
    id: 'skull-clan',
    name: 'Skull Clan',
    category: 'Gaming / Symbols',
    transform: (text) => wrapLines(mapCharacters(text, BOLD_FRAKTUR_MAP), '☠︎ ', ' ☠︎'),
  },
  {
    id: 'cyber-frame',
    name: 'Cyber Frame',
    category: 'Gaming / Symbols',
    transform: (text) => wrapLines(mapCharacters(text, MONOSPACE_MAP), '【 ', ' 】'),
  },
  {
    id: 'ff-royal-king',
    name: 'Royal King Tag',
    category: 'Gaming / Symbols',
    transform: (text) => wrapLines(mapCharacters(text, GAMING_ALPHA_MAP), '꧁♔ ', ' ♔꧂'),
  },
  {
    id: 'squad-legend',
    name: 'Squad Legend',
    category: 'Gaming / Symbols',
    transform: (text) => wrapLines(mapCharacters(text, SMALL_CAPS_MAP, { lowercaseFirst: true }), '乂 ', ' 乂'),
  },
  {
    id: 'neon-arrows',
    name: 'Neon Arrows',
    category: 'Gaming / Symbols',
    transform: (text) => wrapLines(mapCharacters(text, SANS_BOLD_MAP), '»——( ', ' )——«'),
  },
  {
    id: 'sky-wings',
    name: 'Sky Wings',
    category: 'Gaming / Symbols',
    transform: (text) => wrapLines(mapCharacters(text, SMALL_CAPS_MAP, { lowercaseFirst: true }), '彡 ', ' 彡'),
  },
  {
    id: 'demon-slayer',
    name: 'Demon Frame',
    category: 'Gaming / Symbols',
    transform: (text) => wrapLines(mapCharacters(text, GAMING_ALPHA_MAP), '◥█ ', ' █◤'),
  },
  {
    id: 'trident-tag',
    name: 'Trident Tag',
    category: 'Gaming / Symbols',
    transform: (text) => wrapLines(mapCharacters(text, DOUBLE_STRUCK_MAP), 'Ψ ', ' Ψ'),
  },
  {
    id: 'sword-duel',
    name: 'Blade Clan',
    category: 'Gaming / Symbols',
    transform: (text) => wrapLines(mapCharacters(text, BOLD_FRAKTUR_MAP), '⚔︎ ', ' ⚔︎'),
  },
  {
    id: 'flame-leader',
    name: 'Boss Leader',
    category: 'Gaming / Symbols',
    transform: (text) => wrapLines(mapCharacters(text, SMALL_CAPS_MAP, { lowercaseFirst: true }), '亗 ', ' 亗'),
  },
  {
    id: 'alpha-bracket',
    name: 'Alpha Bracket',
    category: 'Gaming / Symbols',
    transform: (text) => wrapLines(mapCharacters(text, SANS_BOLD_MAP), '《 ', ' 》'),
  },
  {
    id: 'headshot-target',
    name: 'Headshot Tag',
    category: 'Gaming / Symbols',
    transform: (text) => wrapLines(mapCharacters(text, GAMING_ALPHA_MAP), '⊕ ', ' ⊕'),
  },
  {
    id: 'vortex-clan',
    name: 'Vortex Frame',
    category: 'Gaming / Symbols',
    transform: (text) => wrapLines(mapCharacters(text, MONOSPACE_MAP), '░▒▓ ', ' ▓▒░'),
  },
  {
    id: 'ace-player',
    name: 'Ace Player',
    category: 'Gaming / Symbols',
    transform: (text) => wrapLines(mapCharacters(text, BOLD_SERIF_MAP), '♠ ', ' ♠'),
  },

  // ── Glitch / Zalgo (15 styles) ───────────────────────────────────
  {
    id: 'zalgo-subtle',
    name: 'Subtle Glitch',
    category: 'Glitch / Zalgo',
    transform: (text) => generateZalgo(text, { upMin: 0, upMax: 1, midMin: 0, midMax: 1, downMin: 0, downMax: 1, seedKey: 'subtle' }),
  },
  {
    id: 'zalgo-medium',
    name: 'Zalgo Glitch',
    category: 'Glitch / Zalgo',
    transform: (text) => generateZalgo(text, { upMin: 1, upMax: 3, midMin: 0, midMax: 1, downMin: 1, downMax: 3, seedKey: 'medium' }),
  },
  {
    id: 'zalgo-heavy',
    name: 'Heavy Zalgo',
    category: 'Glitch / Zalgo',
    transform: (text) => generateZalgo(text, { upMin: 2, upMax: 5, midMin: 1, midMax: 2, downMin: 2, downMax: 5, seedKey: 'heavy' }),
  },
  {
    id: 'zalgo-chaos',
    name: 'Extreme Chaos',
    category: 'Glitch / Zalgo',
    transform: (text) => generateZalgo(text, { upMin: 4, upMax: 7, midMin: 1, midMax: 3, downMin: 4, downMax: 7, seedKey: 'chaos' }),
  },
  {
    id: 'zalgo-rising',
    name: 'Rising Glitch',
    category: 'Glitch / Zalgo',
    transform: (text) => generateZalgo(text, { upMin: 2, upMax: 4, midMin: 0, midMax: 0, downMin: 0, downMax: 0, seedKey: 'rising' }),
  },
  {
    id: 'zalgo-dripping',
    name: 'Dripping Glitch',
    category: 'Glitch / Zalgo',
    transform: (text) => generateZalgo(text, { upMin: 0, upMax: 0, midMin: 0, midMax: 0, downMin: 2, downMax: 4, seedKey: 'dripping' }),
  },
  {
    id: 'zalgo-slashed',
    name: 'Slashed Glitch',
    category: 'Glitch / Zalgo',
    transform: (text) => applyCombining(text, '\u0337'),
  },
  {
    id: 'zalgo-corrupted',
    name: 'Corrupted Overlay',
    category: 'Glitch / Zalgo',
    transform: (text) => applyCombining(mapCharacters(text, MONOSPACE_MAP), '\u0338'),
  },
  {
    id: 'zalgo-static',
    name: 'Static Wave',
    category: 'Glitch / Zalgo',
    transform: (text) => applyCombining(text, '\u0330'),
  },
  {
    id: 'zalgo-cursed-bold',
    name: 'Cursed Bold',
    category: 'Glitch / Zalgo',
    transform: (text) =>
      generateZalgo(mapCharacters(text, SANS_BOLD_MAP), {
        upMin: 1,
        upMax: 2,
        midMin: 1,
        midMax: 1,
        downMin: 1,
        downMax: 2,
        seedKey: 'cursed-bold',
      }),
  },
  {
    id: 'zalgo-lightning',
    name: 'Static Lightning',
    category: 'Glitch / Zalgo',
    transform: (text) => applyMultiCombining(text, '\u035B\u034E'),
  },
  {
    id: 'zalgo-matrix',
    name: 'Matrix Code',
    category: 'Glitch / Zalgo',
    transform: (text) =>
      generateZalgo(mapCharacters(text, MONOSPACE_MAP), {
        upMin: 0,
        upMax: 2,
        midMin: 0,
        midMax: 1,
        downMin: 0,
        downMax: 2,
        seedKey: 'matrix',
      }),
  },
  {
    id: 'zalgo-cross-hatch',
    name: 'Cross Hatch',
    category: 'Glitch / Zalgo',
    transform: (text) => applyMultiCombining(text, '\u0336\u0337'),
  },
  {
    id: 'zalgo-echo',
    name: 'Ghost Echo',
    category: 'Glitch / Zalgo',
    transform: (text) =>
      joinWithSeparator(
        generateZalgo(text, { upMin: 0, upMax: 1, midMin: 0, midMax: 1, downMin: 0, downMax: 1, seedKey: 'echo' }),
        '·'
      ),
  },
  {
    id: 'zalgo-ring',
    name: 'Ring Glitch',
    category: 'Glitch / Zalgo',
    transform: (text) => applyMultiCombining(text, '\u030A\u0325'),
  },

  // ── Small Caps (14 styles) ───────────────────────────────────────
  {
    id: 'small-caps',
    name: 'Small Caps',
    category: 'Small Caps',
    transform: (text) => mapCharacters(text, SMALL_CAPS_MAP, { lowercaseFirst: true }),
  },
  {
    id: 'small-caps-wide',
    name: 'Wide Small Caps',
    category: 'Small Caps',
    transform: (text) => joinWithSeparator(mapCharacters(text, SMALL_CAPS_MAP, { lowercaseFirst: true }), ' '),
  },
  {
    id: 'tiny-superscript',
    name: 'Tiny Superscript',
    category: 'Small Caps',
    transform: (text) => mapCharacters(text, SUPERSCRIPT_MAP),
  },
  {
    id: 'tiny-subscript',
    name: 'Tiny Subscript',
    category: 'Small Caps',
    transform: (text) => mapCharacters(text, SUBSCRIPT_MAP),
  },
  {
    id: 'small-caps-underlined',
    name: 'Underlined Small Caps',
    category: 'Small Caps',
    transform: (text) => applyCombining(mapCharacters(text, SMALL_CAPS_MAP, { lowercaseFirst: true }), '\u0332'),
  },
  {
    id: 'small-caps-dotted',
    name: 'Dotted Small Caps',
    category: 'Small Caps',
    transform: (text) => joinWithSeparator(mapCharacters(text, SMALL_CAPS_MAP, { lowercaseFirst: true }), '·'),
  },
  {
    id: 'small-caps-framed',
    name: 'Framed Small Caps',
    category: 'Small Caps',
    transform: (text) => wrapLines(mapCharacters(text, SMALL_CAPS_MAP, { lowercaseFirst: true }), '◦•●◉ ', ' ◉●•◦'),
  },
  {
    id: 'small-caps-tilde',
    name: 'Soft Tilde Caps',
    category: 'Small Caps',
    transform: (text) => wrapLines(mapCharacters(text, SMALL_CAPS_MAP, { lowercaseFirst: true }), '~ ', ' ~'),
  },
  {
    id: 'small-caps-stars',
    name: 'Starry Small Caps',
    category: 'Small Caps',
    transform: (text) => wrapLines(mapCharacters(text, SMALL_CAPS_MAP, { lowercaseFirst: true }), '✦ ', ' ✦'),
  },
  {
    id: 'small-caps-dash',
    name: 'Dash Small Caps',
    category: 'Small Caps',
    transform: (text) => joinWithSeparator(mapCharacters(text, SMALL_CAPS_MAP, { lowercaseFirst: true }), '-'),
  },
  {
    id: 'small-caps-slash',
    name: 'Slash Small Caps',
    category: 'Small Caps',
    transform: (text) => joinWithSeparator(mapCharacters(text, SMALL_CAPS_MAP, { lowercaseFirst: true }), '/'),
  },
  {
    id: 'small-caps-overline',
    name: 'Overlined Small Caps',
    category: 'Small Caps',
    transform: (text) => applyCombining(mapCharacters(text, SMALL_CAPS_MAP, { lowercaseFirst: true }), '\u0305'),
  },
  {
    id: 'small-caps-arrow',
    name: 'Arrow Small Caps',
    category: 'Small Caps',
    transform: (text) => wrapLines(mapCharacters(text, SMALL_CAPS_MAP, { lowercaseFirst: true }), '→ ', ' ←'),
  },
  {
    id: 'small-caps-hearts',
    name: 'Aesthetic Hearts',
    category: 'Small Caps',
    transform: (text) => wrapLines(mapCharacters(text, SMALL_CAPS_MAP, { lowercaseFirst: true }), '♡ ', ' ♡'),
  },
];

const VALID_STYLE_IDS = new Set(FONT_STYLES.map((style) => style.id));

export function isValidStyleId(styleId) {
  return VALID_STYLE_IDS.has(styleId);
}

/**
 * Transform input text into all styles or those matching a specific category.
 */
export function generateStyles(text, category = 'All') {
  const normalizedCategory = typeof category === 'string' ? category.trim() : 'All';
  const filtered =
    !normalizedCategory || normalizedCategory.toLowerCase() === 'all'
      ? FONT_STYLES
      : FONT_STYLES.filter(
          (style) => style.category.toLowerCase() === normalizedCategory.toLowerCase()
        );

  return filtered.map(({ id, name, category: styleCategory, transform }) => ({
    id,
    name,
    category: styleCategory,
    output: transform(text),
  }));
}
