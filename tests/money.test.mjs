import test from "node:test";
import assert from "node:assert/strict";
import { splitPayment, estimateGatewayCost, isAvailable, canRequestPayout } from "../lib/money.ts";
test("Karn example 1000 gateway 25 platform 50 creator 925", () => {
  assert.deepEqual(splitPayment(1000, 25), { gross: 1000, gatewayCost: 25, platformFee: 50, creatorNet: 925 });
});
test("gateway estimate 2.5 percent", () => assert.equal(estimateGatewayCost(1000, 2.5), 25));
test("72 hour hold", () => {
  const approved = new Date("2026-12-30T00:00:00Z").toISOString();
  assert.equal(isAvailable(approved, new Date("2026-12-31T00:00:00Z")), false);
  assert.equal(isAvailable(approved, new Date("2027-01-02T00:00:01Z")), true);
});
test("minimum payout 500", () => { assert.equal(canRequestPayout(499), false); assert.equal(canRequestPayout(500), true); });
