import type { Db } from "./types";
import { isAvailable } from "./money";
export function creatorBalance(db: Db, username: string) {
  const approved = db.payments.filter((p) => p.creatorUsername === username && p.status === "approved");
  const pendingVerification = db.payments.filter((p) => p.creatorUsername === username && (p.status === "pending" || p.status === "held")).reduce((s, p) => s + p.creatorNet, 0);
  const held = approved.filter((p) => !isAvailable(p.approvedAt)).reduce((s, p) => s + p.creatorNet, 0);
  const availableGross = approved.filter((p) => isAvailable(p.approvedAt)).reduce((s, p) => s + p.creatorNet, 0);
  const reserved = db.payouts.filter((p) => p.creatorUsername === username && (p.status === "requested" || p.status === "approved")).reduce((s, p) => s + p.amount, 0);
  const paid = db.payouts.filter((p) => p.creatorUsername === username && p.status === "paid").reduce((s, p) => s + p.amount, 0);
  return { pendingVerification, held, available: Math.max(0, availableGross - reserved - paid), reserved, paid, totalEarned: approved.reduce((s, p) => s + p.creatorNet, 0) };
}
