import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { POPULAR_LIMIT } from '../config/constants.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.resolve(__dirname, '../../data');
const DATA_FILE = path.join(DATA_DIR, 'analytics.json');

const counts = new Map();
let persistTimer = null;

const SEED_DEFAULTS = {
  'bold-serif': 42,
  'bold-cursive': 38,
  'bold-fraktur': 31,
  'angel-wings': 29,
  'small-caps': 25,
};

async function loadFromDisk() {
  try {
    const raw = await fs.readFile(DATA_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') {
      for (const [id, count] of Object.entries(parsed)) {
        if (typeof count === 'number' && Number.isFinite(count) && count >= 0) {
          counts.set(id, count);
        }
      }
      return;
    }
  } catch (err) {
    if (err.code !== 'ENOENT') {
      console.warn('Could not load analytics store, starting fresh:', err.message);
    }
  }

  for (const [id, count] of Object.entries(SEED_DEFAULTS)) {
    counts.set(id, count);
  }
}

function schedulePersist() {
  if (persistTimer) return;
  persistTimer = setTimeout(async () => {
    persistTimer = null;
    try {
      await fs.mkdir(DATA_DIR, { recursive: true });
      const payload = Object.fromEntries(counts.entries());
      await fs.writeFile(DATA_FILE, JSON.stringify(payload, null, 2), 'utf-8');
    } catch (err) {
      console.error('Failed to persist analytics store:', err.message);
    }
  }, 500);
  persistTimer.unref?.();
}

export async function initAnalyticsStore() {
  await loadFromDisk();
}

export function recordCopy(styleId) {
  const nextCount = (counts.get(styleId) ?? 0) + 1;
  counts.set(styleId, nextCount);
  schedulePersist();
  return nextCount;
}

export function getPopularStyleIds(limit = POPULAR_LIMIT) {
  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, limit)
    .map(([id]) => id);
}
