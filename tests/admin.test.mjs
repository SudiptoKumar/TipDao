import test from "node:test";
import assert from "node:assert/strict";
process.env.ADMIN_EMAIL = "Owner@Example.com";
const { isAdminEmail, canSetupFirstAdmin } = await import("../lib/admin.ts");
test("ADMIN_EMAIL match is case insensitive", () => {
  assert.equal(isAdminEmail("owner@example.com"), true);
  assert.equal(isAdminEmail("other@example.com"), false);
});
test("first admin setup locked when ADMIN_EMAIL set or admin exists", () => {
  assert.equal(canSetupFirstAdmin([]), false);
  delete process.env.ADMIN_EMAIL;
  assert.equal(canSetupFirstAdmin([]), true);
  assert.equal(canSetupFirstAdmin([{ role: "admin" }]), false);
});
