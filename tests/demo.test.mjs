import test from "node:test";
import assert from "node:assert/strict";
const { isDemoUsername, demoCreator, demoProducts } = await import("../lib/demo.ts");
test("demo username is reserved preview", () => {
  assert.equal(isDemoUsername("demo"), true);
  assert.equal(isDemoUsername("Demo"), true);
  assert.equal(isDemoUsername("realcreator"), false);
});
test("demo data has no payout or delivery destination", () => {
  assert.equal(demoCreator.payoutNumber, "");
  assert.equal(demoProducts[0].delivery, "");
  assert.match(demoCreator.bio, /preview page/);
});
