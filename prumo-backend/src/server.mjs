import app from './app.mjs';
import sequelize from './config/database.mjs';

const port = Number(process.env.PORT) || 3000;
try {
  await sequelize.authenticate();
  console.log('PostgreSQL (Neon) conectado.');
  app.listen(port, () => console.log(`Prumo API disponível em http://localhost:${port}`));
} catch (error) {
  console.error('Falha ao conectar ao banco:', error.message);
  process.exit(1);
}
