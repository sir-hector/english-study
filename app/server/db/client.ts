import Database from "better-sqlite3";
import { drizzle, type BetterSQLite3Database } from "drizzle-orm/better-sqlite3";
import { migrate } from "drizzle-orm/better-sqlite3/migrator";
import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import * as schema from "./schema.ts";

export const APP_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
export const DEFAULT_DB_FILE = resolve(APP_ROOT, "data/english.db");
const MIGRATIONS = resolve(APP_ROOT, "drizzle");

export type DB = BetterSQLite3Database<typeof schema> & { $client: Database.Database };

/** Open (and migrate) a SQLite database. Pass ":memory:" for tests. */
export function openDb(file: string = process.env.DB_FILE ?? DEFAULT_DB_FILE): DB {
  if (file !== ":memory:") mkdirSync(dirname(file), { recursive: true });
  const sqlite = new Database(file);
  sqlite.pragma("journal_mode = WAL");
  sqlite.pragma("foreign_keys = ON");
  const db = drizzle({ client: sqlite, schema });
  migrate(db, { migrationsFolder: MIGRATIONS });
  return db;
}
