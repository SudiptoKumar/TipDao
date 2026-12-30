"use server";
import crypto from "node:crypto";
import { redirect } from "next/navigation";
import { mutateDb, id, nowIso } from "./db";
import { hashPassword, verifyPassword, setSession, clearSession, currentUser, sha256, ensureAdmin } from "./auth";
import { isAdminEmail, canSetupFirstAdmin } from "./admin";
import { splitPayment, estimateGatewayCost, canRequestPayout } from "./money";
import { creatorBalance } from "./balance";
import type { Method, PaymentKind } from "./types";
import { isDemoUsername } from "./demo";
const s = (fd: FormData, k: string) => String(fd.get(k) || "").trim();
const n = (fd: FormData, k: string) => { const v = Number(fd.get(k) || 0); return Number.isFinite(v) ? v : 0; };
const method = (v: string): Method => (v === "nagad" || v === "rocket" ? v : "bkash");
function audit(db: Parameters<Parameters<typeof mutateDb>[0]>[0], actor: string, action: string, detail: string) {
  db.audit.unshift({ id: id(), actor, action, detail, createdAt: nowIso() });
}
export async function signup(fd: FormData) {
  const email = s(fd, "email").toLowerCase(); const password = s(fd, "password");
  const username = s(fd, "username").toLowerCase().replace(/[^a-z0-9_]/g, "");
  const displayName = s(fd, "displayName");
  if (!email.includes("@") || password.length < 8 || username.length < 3 || !displayName) redirect("/signup?error=Check+all+fields.+Password+needs+8+characters.");
  const reserved = ["admin","dashboard","login","signup","explore","terms","privacy","api","download","order","setup-admin","demo","rules","refund","security"];
  if (reserved.includes(username)) redirect("/signup?error=That+username+is+reserved.");
  const userId = id();
  const ok = await mutateDb((db) => {
    if (db.users.some((u) => u.email === email) || db.creators.some((c) => c.username === username)) return false;
    const { salt, hash } = hashPassword(password);
    db.users.push({ id: userId, email, passHash: hash, salt, role: isAdminEmail(email) ? "admin" : "creator", createdAt: nowIso() });
    db.creators.push({ userId, username, displayName, bio: s(fd, "bio"), category: s(fd, "category") || "Creator", payoutMethod: "bkash", payoutNumber: "", membershipTitle: "Supporter membership", membershipPrice: 300, blocked: false, createdAt: nowIso() });
    audit(db, email, isAdminEmail(email) ? "admin.signup" : "creator.signup", username);
    return true;
  });
  if (!ok) redirect("/signup?error=Email+or+username+already+used.");
  await setSession(userId); redirect(isAdminEmail(email) ? "/admin" : "/dashboard");
}
export async function login(fd: FormData) {
  await ensureAdmin();
  const email = s(fd, "email").toLowerCase(); const password = s(fd, "password");
  const user = await mutateDb((db) => db.users.find((u) => u.email === email) || null);
  if (!user || !verifyPassword(password, user.salt, user.passHash)) redirect("/login?error=Wrong+email+or+password.");
  let role = user.role;
  if (isAdminEmail(email) && role !== "admin") {
    await mutateDb((db) => { const found = db.users.find((u) => u.id === user.id); if (found) { found.role = "admin"; audit(db, email, "admin.promoted", "ADMIN_EMAIL login"); } });
    role = "admin";
  }
  await setSession(user.id);
  redirect(role === "admin" ? "/admin" : "/dashboard");
}
export async function setupAdmin(fd: FormData) {
  const email = s(fd, "email").toLowerCase(); const password = s(fd, "password");
  if (!email.includes("@") || password.length < 8) redirect("/setup-admin?error=Check+email.+Password+needs+8+characters.");
  const userId = id();
  const ok = await mutateDb((db) => {
    if (!canSetupFirstAdmin(db.users)) return false;
    if (db.users.some((u) => u.email === email)) return false;
    const { salt, hash } = hashPassword(password);
    db.users.push({ id: userId, email, passHash: hash, salt, role: "admin", createdAt: nowIso() });
    audit(db, email, "admin.firstSetup", "first admin created, setup locked");
    return true;
  });
  if (!ok) redirect("/login?error=Admin+setup+is+locked.+Log+in+as+admin.");
  await setSession(userId); redirect("/admin");
}
export async function logout() { await clearSession(); redirect("/"); }
async function requireCreator() {
  const user = await currentUser();
  if (!user) redirect("/login");
  return user;
}
export async function updateProfile(fd: FormData) {
  const user = await requireCreator();
  await mutateDb((db) => {
    const c = db.creators.find((x) => x.userId === user.id); if (!c) return;
    c.displayName = s(fd, "displayName") || c.displayName; c.bio = s(fd, "bio"); c.category = s(fd, "category") || c.category;
    c.payoutMethod = method(s(fd, "payoutMethod")); c.payoutNumber = s(fd, "payoutNumber");
    c.membershipTitle = s(fd, "membershipTitle") || c.membershipTitle; c.membershipPrice = Math.max(50, n(fd, "membershipPrice") || 300);
    audit(db, user.email, "creator.profile", c.username);
  });
  redirect("/dashboard?saved=1");
}
export async function createProduct(fd: FormData) {
  const user = await requireCreator();
  await mutateDb((db) => {
    const c = db.creators.find((x) => x.userId === user.id); if (!c) return;
    db.products.unshift({ id: id(), creatorUsername: c.username, title: s(fd, "title"), description: s(fd, "description"), price: Math.max(10, n(fd, "price")), delivery: s(fd, "delivery"), active: true, createdAt: nowIso() });
    audit(db, user.email, "product.create", s(fd, "title"));
  });
  redirect("/dashboard?saved=1");
}
export async function createPost(fd: FormData) {
  const user = await requireCreator();
  await mutateDb((db) => {
    const c = db.creators.find((x) => x.userId === user.id); if (!c) return;
    db.posts.unshift({ id: id(), creatorUsername: c.username, title: s(fd, "title"), body: s(fd, "body"), locked: fd.get("locked") === "on", createdAt: nowIso() });
    audit(db, user.email, "post.create", s(fd, "title"));
  });
  redirect("/dashboard?saved=1");
}
export async function requestPayout(fd: FormData) {
  const user = await requireCreator(); const amount = Math.round(n(fd, "amount"));
  const result = await mutateDb((db) => {
    const c = db.creators.find((x) => x.userId === user.id); if (!c) return "No creator profile.";
    if (!c.payoutNumber) return "Add payout number first.";
    const bal = creatorBalance(db, c.username);
    if (!canRequestPayout(bal.available)) return "Minimum available balance is 500 BDT.";
    if (amount < 500 || amount > bal.available) return "Amount must be between 500 and your available balance.";
    db.payouts.unshift({ id: id(), creatorUsername: c.username, amount, method: c.payoutMethod, number: c.payoutNumber, status: "requested", proofTxnId: "", createdAt: nowIso(), paidAt: null });
    db.ledger.unshift({ id: id(), type: "payout.requested", creatorUsername: c.username, amount: -amount, note: c.payoutMethod, refId: "", createdAt: nowIso() });
    audit(db, user.email, "payout.request", c.username + " " + amount);
    return "";
  });
  redirect(result ? "/dashboard?error=" + encodeURIComponent(result) : "/dashboard?saved=1");
}
export async function submitPayment(fd: FormData) {
  const username = s(fd, "creatorUsername").toLowerCase();
  if (isDemoUsername(username)) redirect("/demo?error=" + encodeURIComponent("Demo page preview only. Support submission is disabled. Do not send money.")); const kind = (s(fd, "kind") || "support") as PaymentKind;
  const token = crypto.randomBytes(24).toString("hex");
  let paymentId = ""; let error = "";
  await mutateDb((db) => {
    const c = db.creators.find((x) => x.username === username);
    if (!c || c.blocked) { error = "Creator not available."; return; }
    let amount = Math.round(n(fd, "amount")); let productId: string | null = null;
    if (kind === "product") { const p = db.products.find((x) => x.id === s(fd, "productId") && x.active && x.creatorUsername === username); if (!p) { error = "Product not available."; return; } amount = p.price; productId = p.id; }
    if (kind === "membership") amount = c.membershipPrice;
    if (amount < 10) { error = "Minimum amount is 10 BDT."; return; }
    const methodValue = method(s(fd, "method"));
    if (!db.settings.receiving[methodValue]) { error = "Receiving account for this method is not configured yet. Do not send money."; return; }
    const txnId = s(fd, "txnId");
    if (!txnId || !s(fd, "senderNumber")) { error = "Sender number and transaction ID are required."; return; }
    if (db.payments.some((p) => p.txnId.toLowerCase() === txnId.toLowerCase() && p.status !== "rejected")) { error = "This transaction ID was already submitted."; return; }
    const gateway = estimateGatewayCost(amount, db.settings.gatewayCostPercent);
    const split = splitPayment(amount, gateway);
    paymentId = id();
    db.payments.unshift({ id: paymentId, creatorUsername: username, kind, productId, amount, gatewayCost: split.gatewayCost, platformFee: split.platformFee, creatorNet: split.creatorNet, method: methodValue, senderNumber: s(fd, "senderNumber"), txnId, supporterName: s(fd, "supporterName") || "Supporter", supporterEmail: s(fd, "supporterEmail").toLowerCase(), message: s(fd, "message"), showOnWall: fd.get("showOnWall") === "on", status: "pending", accessTokenHash: sha256(token), createdAt: nowIso(), approvedAt: null, reviewedBy: null });
    audit(db, "guest", "payment.submit", username + " " + kind + " " + amount + " " + txnId);
  });
  if (error) redirect("/" + username + "?error=" + encodeURIComponent(error));
  redirect("/order/" + paymentId + "?token=" + token);
}
export async function followCreator(fd: FormData) {
  const username = s(fd, "creatorUsername").toLowerCase();
  if (isDemoUsername(username)) redirect("/demo?error=" + encodeURIComponent("Demo page preview only. Following is disabled.")); const email = s(fd, "email").toLowerCase();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) redirect("/" + username + "?error=" + encodeURIComponent("Enter a valid email to follow."));
  await mutateDb((db) => { if (!db.follows.some((f) => f.creatorUsername === username && f.email === email)) db.follows.unshift({ id: id(), creatorUsername: username, email, createdAt: nowIso() }); });
  redirect("/" + username + "?followed=1");
}
async function requireAdmin() { const user = await currentUser(); if (!user || user.role !== "admin") redirect("/login"); return user; }
export async function adminSettings(fd: FormData) {
  const admin = await requireAdmin();
  await mutateDb((db) => {
    db.settings.receiving = { bkash: s(fd, "bkash"), nagad: s(fd, "nagad"), rocket: s(fd, "rocket") };
    db.settings.gatewayCostPercent = Math.max(0, Math.min(20, n(fd, "gatewayCostPercent")));
    audit(db, admin.email, "admin.settings", "receiving instructions updated");
  });
  redirect("/admin?saved=1");
}
export async function adminReviewPayment(fd: FormData) {
  const admin = await requireAdmin(); const paymentId = s(fd, "paymentId"); const decision = s(fd, "decision");
  await mutateDb((db) => {
    const p = db.payments.find((x) => x.id === paymentId); if (!p) return;
    if (decision === "approve" && (p.status === "pending" || p.status === "held")) {
      const gateway = fd.get("gatewayCost") ? Math.max(0, Math.round(n(fd, "gatewayCost"))) : p.gatewayCost;
      const split = splitPayment(p.amount, gateway);
      p.gatewayCost = split.gatewayCost; p.platformFee = split.platformFee; p.creatorNet = split.creatorNet;
      p.status = "approved"; p.approvedAt = nowIso(); p.reviewedBy = admin.email;
      db.ledger.unshift({ id: id(), type: "payment.approved", creatorUsername: p.creatorUsername, amount: p.creatorNet, note: "gross " + p.amount + " gateway " + p.gatewayCost + " platform " + p.platformFee, refId: p.id, createdAt: nowIso() });
      if (p.kind === "membership" && p.supporterEmail) {
        const code = crypto.randomBytes(6).toString("hex").toUpperCase();
        db.memberships.unshift({ id: id(), creatorUsername: p.creatorUsername, email: p.supporterEmail, accessCodeHash: sha256(code), startsAt: nowIso(), expiresAt: new Date(Date.now() + 30 * 86400 * 1000).toISOString(), paymentId: p.id });
        p.memberCode = code;
      }
    } else if (decision === "reject" && (p.status === "pending" || p.status === "held")) { p.status = "rejected"; p.reviewedBy = admin.email; }
    else if (decision === "hold" && p.status === "pending") { p.status = "held"; p.reviewedBy = admin.email; }
    audit(db, admin.email, "payment." + decision, p.creatorUsername + " " + p.txnId);
  });
  redirect("/admin?saved=1");
}
export async function adminReviewPayout(fd: FormData) {
  const admin = await requireAdmin(); const payoutId = s(fd, "payoutId"); const decision = s(fd, "decision");
  await mutateDb((db) => {
    const p = db.payouts.find((x) => x.id === payoutId); if (!p) return;
    if (decision === "paid" && (p.status === "requested" || p.status === "approved") && s(fd, "proofTxnId")) { p.status = "paid"; p.proofTxnId = s(fd, "proofTxnId"); p.paidAt = nowIso(); db.ledger.unshift({ id: id(), type: "payout.paid", creatorUsername: p.creatorUsername, amount: -p.amount, note: p.method + " " + p.proofTxnId, refId: p.id, createdAt: nowIso() }); }
    else if (decision === "approve" && p.status === "requested") p.status = "approved";
    else if (decision === "reject" && (p.status === "requested" || p.status === "approved")) p.status = "rejected";
    audit(db, admin.email, "payout." + decision, p.creatorUsername + " " + p.amount);
  });
  redirect("/admin?saved=1");
}
export async function adminToggleCreator(fd: FormData) {
  const admin = await requireAdmin();
  await mutateDb((db) => { const c = db.creators.find((x) => x.username === s(fd, "username")); if (c) { c.blocked = !c.blocked; audit(db, admin.email, "creator.blockToggle", c.username); } });
  redirect("/admin?saved=1");
}
