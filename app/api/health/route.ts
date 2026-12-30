import { readDb } from "@/lib/db";
export async function GET() {
  const db = await readDb();
  return Response.json({ ok: true, service: "tipdao", creators: db.creators.length, database: process.env.DATABASE_URL ? "postgres" : "local-file" });
}
