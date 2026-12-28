import { join } from 'node:path';
import type { DataSourceOptions } from 'typeorm';

/** Shared by the app and the TypeORM CLI, so both see the same schema settings. */
export function databaseOptions(url: string, ssl: boolean) {
  return {
    type: 'postgres',
    url,
    ssl: ssl ? { rejectUnauthorized: false } : false,
    // uuid columns use the built-in gen_random_uuid() (Postgres 13+), no uuid-ossp extension needed.
    uuidExtension: 'pgcrypto',
    // The schema changes only through migrations.
    synchronize: false,
    migrations: [join(__dirname, 'migrations', '*{.js,.ts}')],
  } satisfies DataSourceOptions;
}
