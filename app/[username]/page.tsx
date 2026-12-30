import { notFound } from "next/navigation";
import { Heart, Lock, ShoppingBag, UserPlus } from "lucide-react";
import { readDb } from "@/lib/db";
import { submitPayment, followCreator } from "@/lib/actions";
import PaymentFields from "@/components/PaymentFields";
import { formatBDT } from "@/lib/money";
import { sha256 } from "@/lib/auth";
export const dynamic = "force-dynamic";
export default async function CreatorPage({ params, searchParams }: { params: Promise<{ username: string }>; searchParams: Promise<{ error?: string; followed?: string; memberEmail?: string; memberCode?: string }> }) {
  const { username } = await params; const q = await searchParams;
  const db = await readDb();
  const creator = db.creators.find((c) => c.username === username.toLowerCase());
  if (!creator || creator.blocked) notFound();
  const products = db.products.filter((p) => p.creatorUsername === creator.username && p.active);
  const posts = db.posts.filter((p) => p.creatorUsername === creator.username);
  const wall = db.payments.filter((p) => p.creatorUsername === creator.username && p.status === "approved" && p.showOnWall && p.kind === "support");
  const followers = db.follows.filter((f) => f.creatorUsername === creator.username).length;
  const member = q.memberEmail && q.memberCode ? db.memberships.some((m) => m.creatorUsername === creator.username && m.email === q.memberEmail!.toLowerCase() && m.accessCodeHash === sha256(q.memberCode!.toUpperCase()) && new Date(m.expiresAt) > new Date()) : false;
  return <div className="container">
    <section className="creatorHead">
      <div className="avatar" aria-hidden="true">{creator.displayName.slice(0,1).toUpperCase()}</div>
      <h1>{creator.displayName}</h1>
      <p className="muted">@{creator.username} · {creator.category} · {followers} followers</p>
      <p className="lead" style={{margin:"0 auto"}}>{creator.bio}</p>
    </section>
    {q.error && <div className="error" role="alert">{q.error}</div>}
    {q.followed && <div className="success" role="status">You are following {creator.displayName}.</div>}
    <div className="grid two">
      <section className="card"><h2><Heart size={20} aria-hidden="true" /> Send support</h2><p>Featured message support. <span lang="bn">মেসেজসহ সাপোর্ট পাঠান।</span></p>
        <form className="stack" action={submitPayment}>
          <input type="hidden" name="creatorUsername" value={creator.username} /><input type="hidden" name="kind" value="support" />
          <label>Amount in BDT<input name="amount" type="number" min="10" step="1" defaultValue="100" required /></label>
          <PaymentFields settings={db.settings} />
          <label>Featured message<textarea name="message" placeholder="Write a kind message for the creator." /></label>
          <label className="check"><input type="checkbox" name="showOnWall" defaultChecked /> Show my name and message on supporter wall after approval</label>
          <button className="button" type="submit">Submit payment proof</button>
        </form></section>
      <section className="card"><h2><Lock size={20} aria-hidden="true" /> {creator.membershipTitle}</h2>
        <p>30-day membership pass for {formatBDT(creator.membershipPrice)}. Manual renewal. After approval, your order page shows a member access code.</p>
        <form className="stack" action={submitPayment}>
          <input type="hidden" name="creatorUsername" value={creator.username} /><input type="hidden" name="kind" value="membership" />
          <PaymentFields settings={db.settings} />
          <button className="button" type="submit">Buy membership pass</button>
        </form>
        <form className="stack" method="get" style={{marginTop:"24px"}}>
          <h3>Already a member?</h3>
          <label>Member email<input name="memberEmail" type="email" /></label>
          <label>Access code<input name="memberCode" /></label>
          <button className="button secondary" type="submit">Unlock posts</button>
        </form>
      </section>
    </div>
    <section className="section"><h2><ShoppingBag size={24} aria-hidden="true" /> Shop</h2>
      {products.length === 0 ? <div className="card"><p>No product yet.</p></div> : <div className="grid">{products.map((p) => <article className="card" key={p.id}><h3>{p.title}</h3><p>{p.description}</p><p><strong>{formatBDT(p.price)}</strong></p>
        <details><summary>Buy this product</summary><form className="stack" action={submitPayment}>
          <input type="hidden" name="creatorUsername" value={creator.username} /><input type="hidden" name="kind" value="product" /><input type="hidden" name="productId" value={p.id} />
          <PaymentFields settings={db.settings} /><button className="button" type="submit">Submit payment proof</button>
        </form></details></article>)}</div>}
    </section>
    <section className="section"><h2>Posts</h2>
      {posts.length === 0 ? <div className="card"><p>No post yet.</p></div> : <div className="grid two">{posts.map((p) => <article className="card" key={p.id}><h3>{p.locked && <Lock size={16} aria-hidden="true" />} {p.title}</h3>
        {p.locked && !member ? <p>Members only. Buy the 30-day pass or unlock with your access code above.</p> : <p>{p.body}</p>}</article>)}</div>}
    </section>
    <section className="section"><h2>Supporter wall</h2>
      {wall.length === 0 ? <div className="card"><p>Approved supporter messages will appear here.</p></div> : <div className="grid">{wall.map((p) => <article className="card" key={p.id}><h3>{p.supporterName}</h3><p>{p.message || "Sent support."}</p><p className="small muted">{formatBDT(p.amount)}</p></article>)}</div>}
    </section>
    <section className="section"><div className="card narrow"><h2><UserPlus size={20} aria-hidden="true" /> Follow {creator.displayName}</h2>
      <form className="stack" action={followCreator}><input type="hidden" name="creatorUsername" value={creator.username} />
      <label>Email<input name="email" type="email" autoComplete="email" required /></label><button className="button" type="submit">Follow</button></form></div>
    </section>
  </div>;
}
