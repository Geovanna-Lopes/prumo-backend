import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import routes from './routes/index.mjs';
import { errorMiddleware, notFound } from './middlewares/errorMiddleware.mjs';

if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 24) {
  throw new Error('JWT_SECRET deve possuir ao menos 24 caracteres.');
}

const app = express();
app.set('trust proxy', 1); // Vercel fica atrás de proxy (necessário para o rate limit)

const defaultOrigins = process.env.NODE_ENV === 'production' ? '' : 'http://localhost:5500,http://127.0.0.1:5500';
const origins = (process.env.CORS_ORIGIN || defaultOrigins).split(',').map((o) => o.trim().replace(/\/$/, '')).filter(Boolean);
if (!origins.length) throw new Error('CORS_ORIGIN deve ser configurada em produção com a URL do frontend.');
app.use(helmet());
app.use(cors({
  origin: origins,
  methods: ['GET', 'POST', 'PATCH', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json({ limit: '1mb' }));
app.use(rateLimit({ windowMs: 15 * 60 * 1000, limit: 600, standardHeaders: 'draft-7', legacyHeaders: false }));

app.get('/', (req, res) => res.json({ servico: 'prumo-api', versao: '1.2.0', base: '/api/v1', saude: '/health' }));
app.get('/health', async (req, res) => {
  try {
    const { default: sequelize } = await import('./config/database.mjs');
    await sequelize.authenticate();
    return res.json({ status: 'ok', database: 'connected', service: 'prumo-api' });
  } catch (error) {
    console.error('Health check: banco indisponível:', error.message);
    return res.status(503).json({ status: 'error', database: 'unavailable', service: 'prumo-api' });
  }
});
app.use('/api/v1', routes);
app.use(notFound);
app.use(errorMiddleware);

export default app;
