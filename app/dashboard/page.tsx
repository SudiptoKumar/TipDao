import Link from "next/link";
import { redirect } from "next/navigation";
import { currentUser } from "@/lib/auth";
import { readDb } from "@/lib/db";
import { creatorBalance } from "@/lib/balance";
import { formatBDT } from "@/lib/money";
import { updateProfile, createProduct, createPost, requestPayout } from "@/lib/actions";
export const dynamic = "force-dynamic";
export default async function Dashboard({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  const q = await searchParams;
  const user = await currentUser();
  if (!user) redirect("/login");
  if (user.role === "admin") redirect("/admin");
  const db = await readDb();
  const creator = db.creators.find((c) => c.userId === user.id);
  if (!creator) redirect("/signup");
  const bal = creatorBalance(db, creator.username);
  const payments = db.payments.filter((p) => p.creatorUsername === creator.username);
  const payouts = db.payouts.filter((p) => p.creatorUsername === creator.username);
  const products = db.products.filter((p) => p.creatorUsername === creator.username);
  const posts = db.posts.filter((p) => p.creatorUsername === creator.username);
  const followers = db.follows.filter((f) => f.creatorUsername === creator.username);
  return <div className="container"><div className="appShell"><nav className="appNav" aria-label="Dashboard"><a className="active" href="#overview">Overview</a><a href="#profile">Profile</a><a href="#payout">Payout</a><a href="#shop">Shop</a><a href="#posts">Posts</a><a href="#payments">Payments</a></nav><section className="appMain" id="overview">
    <h1>Creator dashboard</h1>
    <p className="lead">Your page: <Link href={"/" + creator.username}>tipdao.vercel.app/{creator.username}</Link></p>
    {q.saved && <div className="success" role="status">Saved.</div>}
    {q.error && <div className="error" role="alert">{q.error}</div>}
    <div className="stats">
      <div className="stat"><span>Pending verification</span><strong>{formatBDT(bal.pendingVerification)}</strong></div>
      <div className="stat"><span>72-hour hold</span><strong>{formatBDT(bal.held)}</strong></div>
      <div className="stat heroStat"><span>Available</span><strong>{formatBDT(bal.available)}</strong></div>
      <div className="stat"><span>Paid out</span><strong>{formatBDT(bal.paid)}</strong></div>
    </div>
    <div className="grid two" style={{marginTop:"24px"}}>
      <form className="stack card" id="profile" action={updateProfile}><h2>Profile and payout</h2>
        <label>Display name<input name="displayName" defaultValue={creator.displayName} required /></label>
        <label>Category<input name="category" defaultValue={creator.category} /></label>
        <label>Bio<textarea name="bio" defaultValue={creator.bio} /></label>
        <label>Payout method<select name="payoutMethod" defaultValue={creator.payoutMethod}><option value="bkash">bKash</option><option value="nagad">Nagad</option><option value="rocket">Rocket</option></select></label>
        <label>Payout number<input name="payoutNumber" defaultValue={creator.payoutNumber} inputMode="tel" placeholder="01XXXXXXXXX" /></label>
        <label>Membership title<input name="membershipTitle" defaultValue={creator.membershipTitle} /></label>
        <label>Membership price for 30 days (BDT)<input name="membershipPrice" type="number" min="50" defaultValue={creator.membershipPrice} /></label>
        <button className="button" type="submit">Save profile</button>
      </form>
      <div className="card" id="payout"><h2>Request payout</h2>
        <p>Minimum payout is ৳500 available balance. No bank payout at start. Payout goes to your saved bKash, Nagad or Rocket number.</p>
        <form className="stack" action={requestPayout}>
          <label>Amount in BDT<input name="amount" type="number" min="500" step="1" defaultValue={bal.available >= 500 ? bal.available : 500} required /></label>
          <button className="button" type="submit" disabled={bal.available < 500}>Request payment</button>
          {bal.available < 500 && <p className="muted">Button opens after available balance reaches ৳500.</p>}
        </form>
        <h3>Payout history</h3>
        {payouts.length === 0 ? <p className="muted">No payout request yet.</p> : payouts.map((p) => <div className="feeRow" key={p.id}><span>{formatBDT(p.amount)} · {p.method}</span><span className="badge">{p.status}</span></div>)}
      </div>
    </div>
    <div className="grid two" style={{marginTop:"24px"}}>
      <form className="stack card" id="shop" action={createProduct}><h2>Add digital product</h2>
        <label>Title<input name="title" required /></label>
        <label>Description<textarea name="description" /></label>
        <label>Price in BDT<input name="price" type="number" min="10" defaultValue="200" required /></label>
        <label>Delivery content or private link<textarea name="delivery" required placeholder="Download link, access code or delivery text. Shown only after payment approval." /></label>
        <button className="button" type="submit">Add product</button>
        {products.map((p) => <div className="feeRow" key={p.id}><span>{p.title}</span><strong>{formatBDT(p.price)}</strong></div>)}
      </form>
      <form className="stack card" id="posts" action={createPost}><h2>Add post</h2>
        <label>Title<input name="title" required /></label>
        <label>Body<textarea name="body" required /></label>
        <label className="check"><input type="checkbox" name="locked" /> Members only locked post</label>
        <button className="button" type="submit">Publish post</button>
        {posts.map((p) => <div className="feeRow" key={p.id}><span>{p.title}</span><span className="badge">{p.locked ? "locked" : "public"}</span></div>)}
      </form>
    </div>
    <section className="section" id="payments"><h2>Payments and fee breakdown</h2><div className="tableWrap card">
      {payments.length === 0 ? <p>No payment yet. Share your page link.</p> : <table><thead><tr><th>Supporter</th><th>Type</th><th>Gross</th><th>Gateway</th><th>Tipdao 5%</th><th>Your net</th><th>Status</th></tr></thead>
      <tbody>{payments.map((p) => <tr key={p.id}><td>{p.supporterName}<br /><span className="small muted">{p.message}</span></td><td>{p.kind}</td><td>{formatBDT(p.amount)}</td><td>{formatBDT(p.gatewayCost)}</td><td>{formatBDT(p.platformFee)}</td><td>{formatBDT(p.creatorNet)}</td><td><span className="badge">{p.status}</span></td></tr>)}</tbody></table>}
    </div>
    <p className="muted">Followers: {followers.length}{followers.length ? " · " + followers.map((f) => f.email).join(", ") : ""}</p>
    </section>
  </section></div></div>;
}
