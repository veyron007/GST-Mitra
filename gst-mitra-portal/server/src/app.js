import 'dotenv/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import cors from 'cors';
import express from 'express';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import morgan from 'morgan';
import authRoutes from './routes/auth.js';
import chatRoutes from './routes/chat.js';
import faqRoutes from './routes/faq.js';
import moduleRoutes from './routes/modules.js';
import progressRoutes from './routes/progress.js';
import { createRepository } from './services/repository.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();

app.locals.db = createRepository();

app.use(
  helmet({
    contentSecurityPolicy: false
  })
);
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN ? process.env.CLIENT_ORIGIN.split(',') : true,
    credentials: true
  })
);
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));

if (process.env.NODE_ENV !== 'test') {
  app.use(morgan('dev'));
}

app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 300,
    standardHeaders: true,
    legacyHeaders: false
  })
);

app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));

app.get('/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'gst-mitra-portal',
    mode: process.env.USE_MOCK_DB === 'true' || !process.env.DATABASE_URL ? 'memory' : 'postgres'
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/modules', moduleRoutes);
app.use('/api/progress', progressRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/faq', faqRoutes);

app.use((req, res) => {
  res.status(404).json({ error: `Route not found: ${req.method} ${req.originalUrl}` });
});

app.use((error, _req, res, _next) => {
  const status = error.status || 500;

  if (process.env.NODE_ENV !== 'test') {
    console.error(error);
  }

  res.status(status).json({
    error: status === 500 ? 'Internal server error' : error.message,
    ...(process.env.NODE_ENV === 'test' ? { stack: error.stack } : {})
  });
});

const port = Number(process.env.PORT || 4000);

if (process.env.NODE_ENV !== 'test') {
  app.listen(port, () => {
    console.log(`GST Mitra API listening on http://localhost:${port}`);
  });
}

export default app;
