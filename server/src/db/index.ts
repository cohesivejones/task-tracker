import Database from 'better-sqlite3';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import { migrate } from 'drizzle-orm/better-sqlite3/migrator';
import * as schema from './schema';
import path from 'path';

// Use environment variable for database path, fallback to local path
const dbPath = process.env.DATABASE_PATH || path.join(__dirname, '../../tasks.db');

const sqlite = new Database(dbPath);
export const db = drizzle(sqlite, { schema });

// Run migrations
// In production (compiled), __dirname is /app/server/dist/server/src/db
// So we need to go up to /app/server then to drizzle
const migrationsFolder = process.env.NODE_ENV === 'production' 
  ? path.join(__dirname, '../../../../drizzle')
  : path.join(__dirname, '../../drizzle');
migrate(db, { migrationsFolder });
