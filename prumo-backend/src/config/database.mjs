import 'dotenv/config';
import pg from 'pg';
import { Sequelize } from 'sequelize';

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL não configurada. Copie .env.example para .env (local) ou defina nas variáveis da Vercel.');
}

const isLocal = /@(localhost|127\.0\.0\.1)/.test(process.env.DATABASE_URL);

// Neon exige SSL. O "dialectModule: pg" garante que a Vercel empacote o driver.
const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: 'postgres',
  dialectModule: pg,
  logging: process.env.DB_LOGGING === 'true' ? console.log : false,
  dialectOptions: isLocal ? {} : { ssl: { require: true, rejectUnauthorized: false } },
  // Em ambiente serverless cada instância precisa de poucas conexões (o Neon pooler cuida do resto).
  pool: { max: process.env.VERCEL ? 3 : 10, min: 0, acquire: 30000, idle: 5000 },
  define: { freezeTableName: true }
});

export default sequelize;
