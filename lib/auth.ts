import crypto from "node:crypto";
import { cookies } from "next/headers";
import { readDb, mutateDb, id, nowIso } from "./db";
export function hashPassword(password: string, salt = crypto.randomBytes(16).toString("hex")) {
  return { salt, hash: crypto.scryptSync(password, salt, 64).toString("hex") };
}
export function verifyPassword(password: string, salt: string, hash: string) {
  const got = crypto.scryptSync(password, salt, 64);
  const want = Buffer.from(hash, "hex");
  return got.length === want.length && crypto.timingSafeEqual(got, want);
}
export const sha256 = (s: string) => crypto.createHash("sha256").update(s).digest("hex");
function secret() { if (process.env.AUTH_SECRET) return process.env.AUTH_SECRET; if (process.env.NODE_ENV === "production") throw new Error("AUTH_SECRET is required in production"); return "tipdao-dev-only-secret"; }
export function signSession(userId: string) {
  const payload = Buffer.from(JSON.stringify({ userId, exp: Date.now() + 30 * 86400 * 1000 })).toString("base64url");
  const sig = crypto.createHmac("sha256", secret()).update(payload).digest("base64url");
  return payload + "." + sig;
}
export async function setSession(userId: string) {
  (await cookies()).set("tipdao_session", signSession(userId), { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production" && !(process.env.NEXT_PUBLIC_SITE_URL || "").startsWith("http://localhost"), path: "/", maxAge: 30 * 86400 });
}
export async function clearSession() { (await cookies()).delete("tipdao_session"); }
export async function ensureAdmin() {
  const email = process.env.ADMIN_EMAIL; const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) return;
  const existing = await readDb();
  if (existing.users.some((u) => u.email === email.toLowerCase())) return;
  await mutateDb((db) => {
    if (!db.users.some((u) => u.email === email.toLowerCase())) {
      const { salt, hash } = hashPassword(password);
      db.users.push({ id: id(), email: email.toLowerCase(), passHash: hash, salt, role: "admin", createdAt: nowIso() });
    }
  });
}
export async function currentUser() {
  await ensureAdmin();
  const raw = (await cookies()).get("tipdao_session")?.value;
  if (!raw) return null;
  const [payload, sig] = raw.split(".");
  if (!payload || !sig) return null;
  const want = crypto.createHmac("sha256", secret()).update(payload).digest("base64url");
  if (sig !== want) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString());
    if (data.exp < Date.now()) return null;
    const db = await readDb();
    return db.users.find((u) => u.id === data.userId) || null;
  } catch { return null; }
}
