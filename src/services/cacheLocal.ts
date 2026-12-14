import { Capacitor } from '@capacitor/core';
import { CapacitorSQLite, SQLiteConnection, type SQLiteDBConnection } from '@capacitor-community/sqlite';

const databaseName = 'swiftycar_cache';
const sqlite = new SQLiteConnection(CapacitorSQLite);
let connection: Promise<SQLiteDBConnection> | undefined;

async function database(): Promise<SQLiteDBConnection | null> {
  if (!Capacitor.isNativePlatform()) return null;
  connection ??= (async () => {
    const consistency = await sqlite.checkConnectionsConsistency();
    const connected = await sqlite.isConnection(databaseName, false);
    const db =
      consistency.result && connected.result
        ? await sqlite.retrieveConnection(databaseName, false)
        : await sqlite.createConnection(databaseName, false, 'no-encryption', 1, false);
    await db.open();
    await db.execute(`CREATE TABLE IF NOT EXISTS snapshots (
      user_id TEXT NOT NULL,
      scope TEXT NOT NULL,
      item_id TEXT NOT NULL,
      payload TEXT NOT NULL,
      PRIMARY KEY (user_id, scope, item_id)
    )`);
    return db;
  })().catch((error: unknown) => {
    connection = undefined;
    throw error;
  });
  return connection;
}

export async function enregistrerCache<T extends { id: string }>(
  userId: string,
  scope: string,
  items: T[],
): Promise<void> {
  const db = await database();
  if (!db) return;
  await db.run('DELETE FROM snapshots WHERE user_id = ? AND scope = ?', [userId, scope]);
  for (const item of items) {
    await db.run('INSERT OR REPLACE INTO snapshots (user_id, scope, item_id, payload) VALUES (?, ?, ?, ?)', [
      userId,
      scope,
      item.id,
      JSON.stringify(item),
    ]);
  }
}

export async function lireCache<T>(userId: string, scope: string): Promise<T[]> {
  const db = await database();
  if (!db) return [];
  const result = await db.query('SELECT payload FROM snapshots WHERE user_id = ? AND scope = ?', [userId, scope]);
  return (result.values ?? []).flatMap((row) => {
    try {
      return [JSON.parse(String(row.payload)) as T];
    } catch {
      return [];
    }
  });
}
