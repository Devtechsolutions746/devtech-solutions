import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import mongoose from 'mongoose';
import { Application, Enquiry, Estimate, Subscriber } from './models.js';
import { notify, verifyMailer } from './mailer.js';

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
    // Duplicate newsletter signup: treat as success so emails can't be enumerated.
    if (err.code === 11000) return res.status(201).json({ ok: true });
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, db: mongoose.connection.readyState === 1 });
});
app.post('/api/enquiries', create(Enquiry, notify.enquiry));
app.post('/api/applications', create(Application, notify.application));
app.post('/api/estimates', create(Estimate, notify.estimate));
app.post('/api/subscribers', create(Subscriber, notify.subscriber));

app.use((_req, res) => res.status(404).json({ error: 'Not found' }));

export default app;
