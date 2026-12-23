import { Router } from 'express';
import { CATEGORIES, MAX_TEXT_LENGTH, POPULAR_LIMIT } from '../config/constants.js';
import { generateStyles, isValidStyleId } from '../utils/transformers.js';
import { getPopularStyleIds, recordCopy } from '../utils/analyticsStore.js';

const router = Router();

router.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

router.get('/categories', (_req, res) => {
  res.json(CATEGORIES);
});

router.post('/generate', (req, res) => {
  const { text, category } = req.body ?? {};

  if (typeof text !== 'string') {
    return res.status(400).json({
      error: 'Invalid request body. "text" must be a string.',
    });
  }

  if (text.length > MAX_TEXT_LENGTH) {
    return res.status(400).json({
      error: `Input text exceeds maximum length of ${MAX_TEXT_LENGTH} characters.`,
    });
  }

  if (category !== undefined && typeof category !== 'string') {
    return res.status(400).json({
      error: '"category" must be a string when provided.',
    });
  }

  if (category && category.trim() !== '') {
    const valid = CATEGORIES.some(
      (cat) => cat.toLowerCase() === category.trim().toLowerCase()
    );
    if (!valid) {
      return res.status(400).json({
        error: `Unknown category "${category}". Valid categories: ${CATEGORIES.join(', ')}`,
      });
    }
  }

  const results = generateStyles(text, category || 'All');
  return res.json(results);
});

router.post('/analytics/copy', (req, res) => {
  const rawId = req.body?.styleId ?? req.body?.id;

  if (typeof rawId !== 'string' || !rawId.trim()) {
    return res.status(400).json({
      error: 'Invalid request body. "styleId" must be a non-empty string.',
    });
  }

  const styleId = rawId.trim();

  if (!isValidStyleId(styleId)) {
    return res.status(404).json({
      error: `Unknown font style ID "${styleId}".`,
    });
  }

  const count = recordCopy(styleId);
  return res.status(200).json({
    ok: true,
    styleId,
    count,
    popular: getPopularStyleIds(POPULAR_LIMIT),
  });
});

router.get('/popular', (_req, res) => {
  res.json(getPopularStyleIds(POPULAR_LIMIT));
});

export default router;
