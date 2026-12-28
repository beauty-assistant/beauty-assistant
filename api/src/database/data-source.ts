import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { DataSource } from 'typeorm';
import { databaseOptions } from './database-options';

// Used only by the TypeORM CLI (`npm run migration:*`). The app connects in AppModule.
if (existsSync('.env')) {
  process.loadEnvFile('.env');
}

const url = process.env.DATABASE_URL;
if (!url) {
  throw new Error('DATABASE_URL is not set');
}

export default new DataSource({
  ...databaseOptions(url, process.env.DB_SSL === 'true'),
  entities: [join(__dirname, '..', '**', '*.entity{.js,.ts}')],
});
