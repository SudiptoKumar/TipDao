import { redirect } from "next/navigation";
import { currentUser } from "@/lib/auth";
import { readDb } from "@/lib/db";
import { formatBDT } from "@/lib/money";
import { creatorBalance } from "@/lib/balance";
import { adminSettings, adminReviewPayment, adminReviewPayout, adminToggleCreator } from "@/lib/actions";
export const dynamic = "force-dynamic";
export default async function Admin({ searchParams }: { searchParams: Promise<{ saved?: string; q?: string }> }) {
  const q = await searchParams;
  const user = await currentUser();
  if (!user) redirect("/login");
  if (user.role !== "admin") redirect("/dashboard");
  const db = await readDb();
  const query = (q.q || "").toLowerCase();
  const payments = db.payments.filter((p) => !query || [p.creatorUsername, p.txnId, p.senderNumber, p.supporterName, p.supporterEmail].join(" ").toLowerCase().includes(query));
  const approved = db.payments.filter((p) => p.status === "approved");
  const totalReceived = approved.reduce((s, p) => s + p.amount, 0);
  const platformEarning = approved.reduce((s, p) => s + p.platformFee, 0);
  const pending = db.payments.filter((p) => p.status === "pending" || p.status === "held").length;
  const payoutQueue = db.payouts.filter((p) => p.status === "requested" || p.status === "approved");
  return <div className="container"><div className="appShell"><nav className="appNav" aria-label="Admin"><a className="active" href="#overview">Overview</a><a href="#receiving">Receiving</a><a href="#creators">Creators</a><a href="#transactions">Transactions</a><a href="#payouts">Payouts</a><a href="#ledger">Ledger</a></nav><section className="appMain" id="overview">
    <h1>Admin panel</h1>
    <p className="lead">All money is received into the Tipdao admin account first. Verify wallet proof, then approve. Creator balance holds for 72 hours.</p>
    {q.saved && <div className="success" role="status">Saved.</div>}
    <div className="stats">
      <div className="stat"><span>Approved received</span><strong>{formatBDT(totalReceived)}</strong></div>
      <div className="stat heroStat"><span>Tipdao earning 5%</span><strong>{formatBDT(platformEarning)}</strong></div>
      <div className="stat"><span>Pending verification</span><strong>{pending}</strong></div>
      <div className="stat"><span>Payout queue</span><strong>{payoutQueue.length}</strong></div>
    </div>
    <div className="grid two" style={{marginTop:"24px"}}>
      <form className="stack card" id="receiving" action={adminSettings}><h2>Receiving account</h2>
        <p className="muted">These numbers are shown to supporters. Add only the account where you actually receive money.</p>
        <label>bKash receiving number<input name="bkash" defaultValue={db.settings.receiving.bkash} inputMode="tel" /></label>
        <label>Nagad receiving number<input name="nagad" defaultValue={db.settings.receiving.nagad} inputMode="tel" /></label>
        <label>Rocket receiving number<input name="rocket" defaultValue={db.settings.receiving.rocket} inputMode="tel" /></label>
        <label>Estimated gateway cost percent<input name="gatewayCostPercent" type="number" step="0.1" min="0" max="20" defaultValue={db.settings.gatewayCostPercent} /></label>
        <button className="button" type="submit">Save receiving settings</button>
      </form>
      <div className="card" id="creators"><h2>Creators</h2>
        {db.creators.length === 0 ? <p>No creator yet.</p> : db.creators.map((c) => { const b = creatorBalance(db, c.username); return <div className="feeRow" key={c.username}><span><strong>{c.displayName}</strong> @{c.username}<br /><span className="small muted">Available {formatBDT(b.available)} · Hold {formatBDT(b.held)} · Paid {formatBDT(b.paid)} · {c.payoutMethod} {c.payoutNumber || "no number"}</span></span>
          <form action={adminToggleCreator}><input type="hidden" name="username" value={c.username} /><button className="button secondary small" type="submit">{c.blocked ? "Unblock" : "Block"}</button></form></div>; })}
      </div>
    </div>
    <section className="section" id="transactions"><h2>Transactions by creator profile</h2>
      <form method="get" className="stack" style={{marginBottom:"16px"}}><label>Search creator, phone or transaction ID<input name="q" defaultValue={q.q || ""} /></label><button className="button secondary" type="submit">Search</button></form>
      <div className="tableWrap card">{payments.length === 0 ? <p>No transaction found.</p> : <table><thead><tr><th>Creator profile</th><th>Supporter</th><th>Proof</th><th>Money split</th><th>Status</th><th>Action</th></tr></thead>
      <tbody>{payments.map((p) => <tr key={p.id}><td><strong>@{p.creatorUsername}</strong><br />{p.kind}</td>
        <td>{p.supporterName}<br /><span className="small muted">{p.supporterEmail}<br />{p.message}</span></td>
        <td>{p.method}<br />{p.senderNumber}<br />Txn {p.txnId}<br /><span className="small muted">{new Date(p.createdAt).toLocaleString()}</span></td>
        <td>Gross {formatBDT(p.amount)}<br />Gateway {formatBDT(p.gatewayCost)}<br />Tipdao {formatBDT(p.platformFee)}<br /><strong>Creator {formatBDT(p.creatorNet)}</strong></td>
        <td><span className="badge">{p.status}</span></td>
        <td>{p.status !== "approved" && <form className="stack" action={adminReviewPayment}><input type="hidden" name="paymentId" value={p.id} />
          <label>Gateway cost BDT<input name="gatewayCost" type="number" min="0" defaultValue={p.gatewayCost} /></label>
          <button className="button small" name="decision" value="approve" type="submit">Approve</button>
          <button className="button secondary small" name="decision" value="hold" type="submit">Hold</button>
          <button className="button danger small" name="decision" value="reject" type="submit">Reject</button></form>}</td></tr>)}</tbody></table>}
      </div>
    </section>
    <section className="section" id="payouts"><h2>Payout queue</h2><div className="card">
      {db.payouts.length === 0 ? <p>No payout request yet.</p> : db.payouts.map((p) => <div className="feeRow" key={p.id}><span><strong>@{p.creatorUsername}</strong> {formatBDT(p.amount)} to {p.method} {p.number}<br /><span className="small muted">{p.status}{p.proofTxnId ? " · proof " + p.proofTxnId : ""}</span></span>
        {(p.status === "requested" || p.status === "approved") && <form className="stack" action={adminReviewPayout}><input type="hidden" name="payoutId" value={p.id} />
          <label>Sending transaction ID<input name="proofTxnId" required /></label>
          <button className="button small" name="decision" value="paid" type="submit">Mark paid</button>
          <button className="button secondary small" name="decision" value="approve" type="submit">Approve</button>
          <button className="button danger small" name="decision" value="reject" type="submit">Reject</button></form>}</div>)}
    </div></section>
    <div className="grid two">
      <section className="card" id="ledger"><h2>Ledger</h2>{db.ledger.length === 0 ? <p>No ledger entry yet.</p> : db.ledger.slice(0, 30).map((l) => <div className="feeRow" key={l.id}><span>{l.type} @{l.creatorUsername}<br /><span className="small muted">{l.note}</span></span><strong>{formatBDT(l.amount)}</strong></div>)}</section>
      <section className="card"><h2>Audit log</h2>{db.audit.length === 0 ? <p>No audit entry yet.</p> : db.audit.slice(0, 30).map((a) => <div className="feeRow" key={a.id}><span>{a.action}<br /><span className="small muted">{a.actor} · {a.detail}</span></span><span className="small muted">{new Date(a.createdAt).toLocaleDateString()}</span></div>)}</section>
    </div>
  </section></div></div>;
}
