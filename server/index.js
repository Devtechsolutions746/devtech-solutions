import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import mongoose from 'mongoose';
import { Application, Enquiry, Estimate, Subscriber } from './models.js';
import { notify, verifyMailer } from './mailer.js';

const CHAT_SYSTEM_PROMPT = `You are the website assistant for DevTech Solutions, a digital transformation and software solutions company in Chhatrapati Sambhajinagar, Maharashtra, India.
Help visitors understand services, suggested price ranges, the development process, and how to contact the team. Be concise, friendly, and honest.
Core services include custom software, ERP and CRM, SaaS/MVP development, WhatsApp and AI automation, cloud/DevOps, software modernization, technical consulting, white-label development, and maintenance/rescue.
Suggested price examples: business starter ₹14,999; business growth ₹39,999; business automation ₹79,999+; enterprise transformation ₹2,00,000+; Excel-to-software ₹15,000–₹75,000; startup MVP ₹75,000–₹4,00,000; digital transformation consulting ₹5,000–₹25,000; WhatsApp automation ₹10,000–₹50,000 plus messaging charges; AI voice assistants ₹25,000–₹1,50,000 plus usage charges. Treat every range as a suggested starting estimate, not a fixed quote or verified market average. Final scope and third-party fees are confirmed in writing.
Do not invent client results, testimonials, guarantees, bookings, or features. Do not provide medical, legal, financial, or security advice. Do not ask for sensitive personal, medical, or financial information. If asked for a quote or consultation, direct the visitor to https://devtechsolution.co.in/contact.`;

const { MONGODB_URI, CLIENT_ORIGIN = 'http://localhost:5173' } = process.env;

let connectionPromise;

export async function connectToDatabase() {
  if (mongoose.connection.readyState === 1) return;
  if (!MONGODB_URI) {
    throw new Error('MONGODB_URI is not set. Copy server/.env.example to server/.env and fill it in.');
  }
  if (!connectionPromise) {
    connectionPromise = mongoose.connect(MONGODB_URI)
      .then(async () => {
        console.log('Connected to MongoDB');
        await verifyMailer();
      })
      .catch((err) => {
        connectionPromise = null;
        throw err;
      });
  }
  return connectionPromise;
}

const app = express();
app.use(helmet());
app.use(cors({ origin: CLIENT_ORIGIN.split(',').map((o) => o.trim()) }));
app.use(express.json({ limit: '20kb' }));
if (process.env.VERCEL === '1') app.set('trust proxy', 1);
app.use('/api', rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
}));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, db: mongoose.connection.readyState === 1 });
});

app.post('/api/chat', async (req, res) => {
  const { GROQ_API_KEY } = process.env;
  if (!GROQ_API_KEY) {
    return res.status(503).json({ error: 'The AI assistant is not configured yet. Please contact DevTech directly.' });
  }

  const { messages } = req.body ?? {};
  if (!Array.isArray(messages) || messages.length === 0 || messages.length > 10) {
    return res.status(400).json({ error: 'Invalid chat messages' });
  }
  let cleaned;
  try {
    cleaned = messages.map((m) => {
      if (!m || !['user', 'assistant'].includes(m.role) || typeof m.content !== 'string') {
        throw new Error('invalid');
      }
      return { role: m.role, content: String(m.content).trim().slice(0, 1200) };
    });
  } catch {
    return res.status(400).json({ error: 'Invalid chat messages' });
  }
  if (cleaned.at(-1)?.role !== 'user') {
    return res.status(400).json({ error: 'Invalid chat messages' });
  }

  try {
    const groqRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        authorization: `Bearer ${GROQ_API_KEY}`,
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama-3.1-8b-instant',
        messages: [{ role: 'system', content: CHAT_SYSTEM_PROMPT }, ...cleaned],
        max_tokens: 400,
        temperature: 0.4,
      }),
      signal: AbortSignal.timeout(25_000),
    });

    if (!groqRes.ok) {
      const errBody = await groqRes.json().catch(() => ({}));
      console.error(`Groq returned HTTP ${groqRes.status}:`, errBody);
      return res.status(502).json({ error: 'The AI assistant is temporarily unavailable. Please try again later.' });
    }

    const data = await groqRes.json();
    const reply = data.choices?.[0]?.message?.content;
    if (typeof reply !== 'string' || !reply.trim()) {
      return res.status(502).json({ error: 'The AI assistant could not answer that. Please try again.' });
    }
    return res.json({ reply: reply.trim().slice(0, 5000) });
  } catch (err) {
    console.error('AI chat request failed:', err.message);
    return res.status(503).json({ error: 'The AI assistant is temporarily unavailable. Please try again later.' });
  }
});

// Routes below this point require a MongoDB connection
app.use('/api', async (_req, res, next) => {
  try {
    await connectToDatabase();
    next();
  } catch (err) {
    console.error('MongoDB connection failed:', err.message);
    res.status(503).json({ error: 'Service unavailable' });
  }
});

const create = (Model, onCreated) => async (req, res) => {
  try {
    const doc = await Model.create(req.body ?? {});
    try {
      await onCreated(doc.toObject());
    } catch (err) {
      console.error(`Email failed (${Model.modelName}):`, err.message);
    }
    res.status(201).json({ id: doc._id });
  } catch (err) {
    if (err.name === 'ValidationError' || err.name === 'CastError') {
      return res.status(400).json({ error: 'Invalid input' });
    }
    if (err.code === 11000) return res.status(201).json({ ok: true });
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};

app.post('/api/enquiries', create(Enquiry, notify.enquiry));
app.post('/api/applications', create(Application, notify.application));
app.post('/api/estimates', create(Estimate, notify.estimate));
app.post('/api/subscribers', create(Subscriber, notify.subscriber));

app.use((_req, res) => res.status(404).json({ error: 'Not found' }));

export default app;
