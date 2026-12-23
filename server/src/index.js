import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { PORT } from './config/constants.js';
import apiRoutes from './routes/api.js';
import contactRoutes from './routes/contact.js';
import seoRoutes from './routes/seo.js';
import { initAnalyticsStore } from './utils/analyticsStore.js';

const app = express();

const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      // Allow same-origin / non-browser requests (curl, server-to-server)
      if (!origin || allowedOrigins.includes('*') || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      // Also allow any localhost / 127.0.0.1 origin in local development
      if (/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) {
        return callback(null, true);
      }
      return callback(new Error(`Origin ${origin} not allowed by CORS`));
    },
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type'],
  })
);

app.use(express.json({ limit: '64kb' }));

app.use('/api', apiRoutes);
app.use('/api', contactRoutes);
app.use('/', seoRoutes);

app.use((req, res) => {
  res.status(404).json({ error: `Route not found: ${req.method} ${req.originalUrl}` });
});

app.use((err, _req, res, _next) => {
  if (err?.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Malformed JSON payload.' });
  }
  console.error('Unhandled server error:', err.message);
  const status = err.message?.includes('CORS') ? 403 : 500;
  return res.status(status).json({ error: err.message || 'Internal server error' });
});

async function startServer() {
  await initAnalyticsStore();
  app.listen(PORT, () => {
    console.log(`StylizeText API listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start StylizeText API:', err);
  process.exit(1);
});
