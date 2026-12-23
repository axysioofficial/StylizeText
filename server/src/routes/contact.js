import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Router } from 'express';

const router = Router();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.resolve(__dirname, '../../data');
const MESSAGES_FILE = path.join(DATA_DIR, 'messages.json');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function saveMessage(entry) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  let existing = [];
  try {
    const raw = await fs.readFile(MESSAGES_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) existing = parsed;
  } catch (err) {
    if (err.code !== 'ENOENT') {
      console.warn('Could not read existing messages, recreating:', err.message);
    }
  }
  existing.push(entry);
  await fs.writeFile(MESSAGES_FILE, JSON.stringify(existing, null, 2), 'utf-8');
}

router.post('/contact', async (req, res) => {
  const { name, email, subject, message } = req.body ?? {};

  const cleanName = typeof name === 'string' ? name.trim() : '';
  const cleanEmail = typeof email === 'string' ? email.trim() : '';
  const cleanSubject = typeof subject === 'string' ? subject.trim() : 'General Inquiry';
  const cleanMessage = typeof message === 'string' ? message.trim() : '';

  if (cleanName.length < 2 || cleanName.length > 80) {
    return res.status(400).json({ error: 'Please enter a valid name (2–80 characters).' });
  }
  if (!EMAIL_REGEX.test(cleanEmail) || cleanEmail.length > 160) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }
  if (cleanSubject.length > 120) {
    return res.status(400).json({ error: 'Subject must be 120 characters or fewer.' });
  }
  if (cleanMessage.length < 10 || cleanMessage.length > 2000) {
    return res.status(400).json({ error: 'Message must be between 10 and 2000 characters.' });
  }

  const entry = {
    id: `msg_${Date.now()}`,
    name: cleanName,
    email: cleanEmail,
    subject: cleanSubject || 'General Inquiry',
    message: cleanMessage,
    createdAt: new Date().toISOString(),
  };

  try {
    await saveMessage(entry);
    return res.status(201).json({
      ok: true,
      id: entry.id,
      message: 'Thank you for reaching out! We have received your message.',
    });
  } catch (err) {
    console.error('Failed to persist contact message:', err.message);
    return res.status(500).json({ error: 'Could not save your message right now. Please try again.' });
  }
});

export default router;
