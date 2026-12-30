import fs from "node:fs";
import path from "node:path";
import { Pool } from "pg";
import { emptyDb, type Db } from "./types";
let pool: Pool | null = null;
function getPool() {
  if (!process.env.DATABASE_URL) return null;
  if (!pool) pool = new Pool({ connectionString: process.env.DATABASE_URL, ssl: process.env.DATABASE_URL.includes("localhost") ? undefined : { rejectUnauthorized: false } });
  return pool;
}
const filePath = () => process.env.TIPDAO_DATA_FILE || path.join(process.cwd(), ".data", "db.json");
function readFile(): Db {
  try { return { ...emptyDb(), ...JSON.parse(fs.readFileSync(filePath(), "utf8")) }; } catch { return emptyDb(); }
}
function writeFile(db: Db) {
  fs.mkdirSync(path.dirname(filePath()), { recursive: true });
  fs.writeFileSync(filePath(), JSON.stringify(db, null, 2));
}
export async function readDb(): Promise<Db> {
  const p = getPool();
  if (!p) return readFile();
  await p.query("CREATE TABLE IF NOT EXISTS tipdao_state (id int PRIMARY KEY, data jsonb NOT NULL)");
  const r = await p.query("SELECT data FROM tipdao_state WHERE id=1");
  if (!r.rows[0]) { const db = emptyDb(); await p.query("INSERT INTO tipdao_state(id,data) VALUES(1,$1) ON CONFLICT DO NOTHING", [db]); return db; }
  return { ...emptyDb(), ...r.rows[0].data };
}
export async function mutateDb<T>(fn: (db: Db) => T): Promise<T> {
  const p = getPool();
  if (!p) { const db = readFile(); const out = fn(db); writeFile(db); return out; }
  const client = await p.connect();
  try {
    await client.query("BEGIN");
    await client.query("CREATE TABLE IF NOT EXISTS tipdao_state (id int PRIMARY KEY, data jsonb NOT NULL)");
    await client.query("INSERT INTO tipdao_state(id,data) VALUES(1,$1) ON CONFLICT DO NOTHING", [emptyDb()]);
    const r = await client.query("SELECT data FROM tipdao_state WHERE id=1 FOR UPDATE");
    const db: Db = { ...emptyDb(), ...r.rows[0].data };
    const out = fn(db);
    await client.query("UPDATE tipdao_state SET data=$1 WHERE id=1", [db]);
    await client.query("COMMIT");
    return out;
  } catch (e) { await client.query("ROLLBACK"); throw e; } finally { client.release(); }
}
export const id = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
export const nowIso = () => new Date().toISOString();
