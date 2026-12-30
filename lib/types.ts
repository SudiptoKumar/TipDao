export type Method = "bkash" | "nagad" | "rocket";
export type PaymentKind = "support" | "product" | "membership";
export type PaymentStatus = "pending" | "approved" | "rejected" | "held";
export interface User { id: string; email: string; passHash: string; salt: string; role: "creator" | "admin"; createdAt: string }
export interface Creator { userId: string; username: string; displayName: string; bio: string; category: string; payoutMethod: Method; payoutNumber: string; membershipTitle: string; membershipPrice: number; blocked: boolean; createdAt: string }
export interface Payment { id: string; creatorUsername: string; kind: PaymentKind; productId: string | null; amount: number; gatewayCost: number; platformFee: number; creatorNet: number; method: Method; senderNumber: string; txnId: string; supporterName: string; supporterEmail: string; message: string; showOnWall: boolean; status: PaymentStatus; accessTokenHash: string; createdAt: string; approvedAt: string | null; reviewedBy: string | null; memberCode?: string }
export interface Product { id: string; creatorUsername: string; title: string; description: string; price: number; delivery: string; active: boolean; createdAt: string }
export interface Post { id: string; creatorUsername: string; title: string; body: string; locked: boolean; createdAt: string }
export interface Follow { id: string; creatorUsername: string; email: string; createdAt: string }
export interface Membership { id: string; creatorUsername: string; email: string; accessCodeHash: string; startsAt: string; expiresAt: string; paymentId: string }
export interface Payout { id: string; creatorUsername: string; amount: number; method: Method; number: string; status: "requested" | "approved" | "rejected" | "paid"; proofTxnId: string; createdAt: string; paidAt: string | null }
export interface LedgerEntry { id: string; type: string; creatorUsername: string; amount: number; note: string; refId: string; createdAt: string }
export interface AuditEntry { id: string; actor: string; action: string; detail: string; createdAt: string }
export interface Settings { receiving: Record<Method, string>; gatewayCostPercent: number }
export interface Db { users: User[]; creators: Creator[]; payments: Payment[]; products: Product[]; posts: Post[]; follows: Follow[]; memberships: Membership[]; payouts: Payout[]; ledger: LedgerEntry[]; audit: AuditEntry[]; settings: Settings }
export const emptyDb = (): Db => ({ users: [], creators: [], payments: [], products: [], posts: [], follows: [], memberships: [], payouts: [], ledger: [], audit: [], settings: { receiving: { bkash: "", nagad: "", rocket: "" }, gatewayCostPercent: 2.5 } });
