import Link from "next/link";
import { notFound } from "next/navigation";
import { readDb } from "@/lib/db";
import { sha256 } from "@/lib/auth";
import { formatBDT } from "@/lib/money";
export const dynamic = "force-dynamic";
export default async function OrderPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ token?: string }> }) {
  const { id } = await params; const q = await searchParams;
  const db = await readDb();
  const p = db.payments.find((x) => x.id === id);
  if (!p || !q.token || sha256(q.token) !== p.accessTokenHash) notFound();
  const product = p.productId ? db.products.find((x) => x.id === p.productId) : null;
  return <section className="page container narrow"><h1>Payment status</h1>
    <div className="card">
      <p>Status: <span className="badge">{p.status === "pending" ? "Pending verification" : p.status}</span></p>
      <div className="feeRow"><span>Creator</span><strong>@{p.creatorUsername}</strong></div>
      <div className="feeRow"><span>Type</span><span>{p.kind}</span></div>
      <div className="feeRow"><span>Amount</span><span>{formatBDT(p.amount)}</span></div>
      <div className="feeRow"><span>Transaction ID</span><span>{p.txnId}</span></div>
      {p.status === "pending" && <p>Admin will check the receiving wallet. This page will show approval after verification. Keep this link safe.</p>}
      {p.status === "approved" && p.kind === "product" && product && <p><Link className="button" href={"/download/" + p.id + "?token=" + q.token}>Download {product.title}</Link></p>}
      {p.status === "approved" && p.kind === "membership" && <div className="notice">Your 30-day membership is active. Member access code: <strong>{p.memberCode}</strong>. Use your email and this code on the creator page to unlock posts.</div>}
      {p.status === "rejected" && <p>Payment was rejected. Check the transaction ID and contact the creator or Tipdao admin.</p>}
      <p><Link href={"/" + p.creatorUsername}>Back to creator page</Link></p>
    </div></section>;
}
