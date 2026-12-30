import test from "node:test";
import assert from "node:assert/strict";
const { sessionSecret } = await import("../lib/secret.ts");
test("AUTH_SECRET wins when set", () => {
  assert.equal(sessionSecret({ AUTH_SECRET: "explicit", DATABASE_URL: "postgres://x", NODE_ENV: "production" }), "explicit");
});
test("derives stable secret from DATABASE_URL only in production", () => {
  const a = sessionSecret({ DATABASE_URL: "postgres://user:pass@host/db", NODE_ENV: "production" });
  const b = sessionSecret({ DATABASE_URL: "postgres://user:pass@host/db", NODE_ENV: "production" });
  assert.equal(a, b);
  assert.match(a, /^[0-9a-f]{64}$/);
  assert.ok(!a.includes("pass"));
  assert.notEqual(a, sessionSecret({ DATABASE_URL: "postgres://user:other@host/db", NODE_ENV: "production" }));
});
test("production with neither variable fails closed", () => {
  assert.throws(() => sessionSecret({ NODE_ENV: "production" }));
});
test("development fallback without variables", () => {
  assert.equal(sessionSecret({ NODE_ENV: "development" }), "tipdao-dev-only-secret");
});
