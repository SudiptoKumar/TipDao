import Link from "next/link";
import { Heart, MessageSquareHeart, ShoppingBag, Lock, Wallet, ShieldCheck, BadgeCheck, Clock3, Download } from "lucide-react";
import { readDb } from "@/lib/db";
import CreatorCard from "@/components/CreatorCard";
export const dynamic = "force-dynamic";
function ClaimForm() {
  return <form className="claimForm" action="/signup" method="get">
    <label className="claimField"><span className="small">tipdao.vercel.app/</span>
      <input name="username" placeholder="yourname" pattern="[a-z0-9_]{3,30}" aria-label="Choose your username" autoComplete="username" />
    </label>
    <button className="button" type="submit">Claim</button>
  </form>;
}
export default async function Home() {
  const db = await readDb();
  const creators = db.creators.filter((c) => !c.blocked).slice(0, 3);
  return <>
    <section className="hero">
      <div className="container">
        <div className="proofRow"><span className="eyebrowPill">For Bangladeshi creators</span></div>
        <h1>Get supported in <span className="accentText">taka</span>, not dollars.</h1>
        <p className="sub">Tipdao gives Bangladeshi creators one simple page for featured-message support, digital products and 30-day memberships. <span lang="bn">আপনার প্রিয় স্রষ্টাকে সহজে সাপোর্ট করুন।</span></p>
        <ClaimForm />
        <div className="payBadges" aria-label="Supported payment methods">
          <span className="payBadge"><span className="payDot bkashDot" aria-hidden="true" /> bKash</span>
          <span className="payBadge"><span className="payDot nagadDot" aria-hidden="true" /> Nagad</span>
          <span className="payBadge"><span className="payDot rocketDot" aria-hidden="true" /> Rocket</span>
          <span className="payBadge"><ShieldCheck size={16} aria-hidden="true" /> Admin verified</span>
        </div>
        <div className="statRow" aria-label="Tipdao money rules"><div><strong>5%</strong><span>platform fee</span></div><div><strong>72h</strong><span>payout hold</span></div><div><strong>৳500</strong><span>minimum payout</span></div></div>
        <div className="mockWrap">
          <div className="mockCard">
            <div className="mockCover" aria-hidden="true" />
            <div className="mockBody">
              <div className="mockHead">
                <div className="mockAvatar" aria-hidden="true">D</div>
                <div><h2>Demo Creator <span className="verified" aria-label="Verified demo"><BadgeCheck size={16} aria-hidden="true" /></span></h2>
                <p>@demo · Teaching · Study notes and videos</p></div>
                <span className="badge demo demoTag">Demo preview</span>
              </div>
              <div className="mockGrid">
                <div className="supportMini">
                  <strong><Heart size={16} aria-hidden="true" /> Send support</strong>
                  <div className="amountTiles" aria-hidden="true"><span className="amountTile">৳50</span><span className="amountTile selected">৳100</span><span className="amountTile">৳200</span></div>
                  <p className="messageBubble">Your notes helped me pass. Keep going, vaiya.</p>
                  <Link className="button full" href="/demo">Open demo page</Link>
                </div>
                <div className="statusStrip">
                  <div className="statusRow"><span className="statusIcon"><MessageSquareHeart size={20} aria-hidden="true" /></span><span>Recent supporter<br /><span className="small muted">Approved message on wall</span></span><strong>৳100</strong></div>
                  <div className="statusRow"><span className="statusIcon"><Clock3 size={20} aria-hidden="true" /></span><span>Balance hold<br /><span className="small muted">Available after 72 hours</span></span><strong>72 hours</strong></div>
                  <div className="statusRow"><span className="statusIcon"><Wallet size={20} aria-hidden="true" /></span><span>Payout request<br /><span className="small muted">bKash, Nagad or Rocket</span></span><strong>From ৳500</strong></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="section container">
      <div className="sectionHead"><p className="eyebrow">Everything in one page</p><h2>Support, sell and share from one link</h2><p>Real product surfaces, not empty promises. Every payment is verified before it reaches your balance.</p></div>
      <div className="bento">
        <article className="bentoCard wide">
          <div className="iconBadge"><MessageSquareHeart size={24} aria-hidden="true" /></div>
          <h3>Featured message support</h3><p>Supporters choose an amount, write a message and submit mobile banking proof. Approved messages appear on your supporter wall.</p>
          <div className="miniSurface"><div className="amountTiles" aria-hidden="true"><span className="amountTile">৳50</span><span className="amountTile selected">৳100</span><span className="amountTile">৳200</span></div><p className="messageBubble">Great class today. This is for your next video.</p></div>
        </article>
        <article className="bentoCard">
          <div className="iconBadge"><ShoppingBag size={24} aria-hidden="true" /></div>
          <h3>Digital shop</h3><p>Sell notes, presets, ebooks and files. Delivery opens only after payment approval.</p>
          <div className="miniSurface productRow"><span className="productThumb"><Download size={24} aria-hidden="true" /></span><span><strong>Exam Notes Pack</strong><br /><span className="small muted">PDF notes and practice questions</span></span><strong style={{marginLeft:"auto"}}>৳200</strong></div>
        </article>
        <article className="bentoCard">
          <div className="iconBadge"><Lock size={24} aria-hidden="true" /></div>
          <h3>Membership and locked posts</h3><p>Offer a simple 30-day membership pass. Members unlock posts with their access code.</p>
          <div className="miniSurface"><strong>Members masterclass</strong><div className="lockedLines" aria-hidden="true"><span /><span /><span /></div></div>
        </article>
      </div>
    </section>

    <section className="section sectionEspresso"><div className="container">
      <div className="sectionHead"><p className="eyebrow">Honest money rule</p><h2>See every taka before you request payout</h2><p>No hidden cut. Gateway cost is recovered from the creator, Tipdao keeps a clear 5%.</p></div>
      <div className="moneyGrid">
        <div className="receipt" aria-label="Example fee breakdown">
          <div className="feeRow"><span>Supporter pays</span><strong>৳1,000</strong></div>
          <div className="feeRow"><span>Gateway cost, recovered from creator</span><span>- ৳25</span></div>
          <div className="feeRow"><span>Tipdao platform fee 5%</span><span>- ৳50</span></div>
          <div className="feeRow"><span>Creator balance</span><span>৳925</span></div>
          <p className="muted small">Example only. Actual gateway cost is shown on every transaction in your dashboard.</p>
        </div>
        <div className="steps" style={{gridTemplateColumns:"1fr"}}>
          <div className="stepCard"><span className="stepNum">1</span><div><h3>Supporter sends money</h3><p>Money goes to the Tipdao receiving account. Supporter submits transaction proof.</p></div></div>
          <div className="stepCard"><span className="stepNum">2</span><div><h3>Admin verifies, 72-hour hold</h3><p>Approved balance stays in hold for 72 hours, then becomes available.</p></div></div>
          <div className="stepCard"><span className="stepNum">3</span><div><h3>Request payout from ৳500</h3><p>Admin sends money to your bKash, Nagad or Rocket and saves the proof.</p></div></div>
        </div>
      </div></div>
    </section>

    <section className="section sectionPaper"><div className="container">
      <p className="eyebrow">A cup of cha for the work you love</p>
      <p className="storyQuote">Tipdao is the adda table for Bangladeshi creators. Fans send support, a message, and a little encouragement.</p>
      <p className="muted">Teachers, musicians, writers and makers keep one link. Supporters pay with mobile banking they already use.</p>
    </div></section>

    {creators.length > 0 && <section className="section container">
      <div className="sectionHead"><p className="eyebrow">Explore</p><h2>Creator pages on Tipdao</h2><p>{creators.some((c) => c.username === "demo") ? "Demo preview pages are labelled in the product. " : ""}Open a page and send support with a featured message.</p></div>
      <div className="creatorGrid">{creators.map((c, i) => <CreatorCard key={c.username} creator={c} index={i} followers={db.follows.filter((f) => f.creatorUsername === c.username).length} products={db.products.filter((p) => p.creatorUsername === c.username && p.active).length} />)}</div>
      <p style={{textAlign:"center",marginTop:24}}><Link className="button secondary" href="/explore">Explore all creators</Link></p>
    </section>}

    <section className="section container">
      <div className="sectionHead"><p className="eyebrow">Questions</p><h2>Clear answers, no fine print games</h2></div>
      <div className="faq">
        <details><summary>How does a supporter pay?</summary><p>They send money with bKash, Nagad or Rocket to the receiving account shown on the creator page, then submit sender number and transaction ID. Payment stays pending until admin verifies it.</p></details>
        <details><summary>When can a creator request payout?</summary><p>After the 72-hour hold, when available balance reaches ৳500. Payout goes to the creator saved bKash, Nagad or Rocket number.</p></details>
        <details><summary>What does Tipdao charge?</summary><p>Tipdao keeps 5%. Gateway cost is recovered from the creator separately and shown on every transaction. Example: ৳1,000 support, ৳25 gateway, ৳50 Tipdao, ৳925 creator.</p></details>
        <details><summary>Can I sell digital products?</summary><p>Yes. Add a product in your dashboard. Buyer delivery opens after admin approves the payment.</p></details>
      </div>
    </section>

    <section className="section container">
      <div className="finalCta">
        <h2>Claim your Tipdao page</h2>
        <p>Pick your username, share one link, and let your supporters pay in taka.</p>
        <ClaimForm />
      </div>
    </section>
  </>;
}
