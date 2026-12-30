import crypto from "node:crypto";

// Session signing secret resolution, in order:
// 1. AUTH_SECRET when set (recommended for rotation independent of the database).
// 2. Derived from DATABASE_URL with domain separation, so a deploy with only
//    DATABASE_URL set still signs sessions securely. The derived value is never
//    logged and cannot be reversed to the database credential.
// 3. Development-only fallback. Production with neither variable fails closed.
export function sessionSecret(env: NodeJS.ProcessEnv = process.env): string {
  if (env.AUTH_SECRET) return env.AUTH_SECRET;
  if (env.DATABASE_URL) {
    return crypto.createHmac("sha256", env.DATABASE_URL).update("tipdao/session-signing/v1").digest("hex");
  }
  if (env.NODE_ENV === "production") throw new Error("DATABASE_URL or AUTH_SECRET is required in production");
  return "tipdao-dev-only-secret";
}
