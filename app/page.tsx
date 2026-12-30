import Link from "next/link";
import { Heart, MessageSquareHeart, ShoppingBag, Lock, Wallet, ShieldCheck } from "lucide-react";
export default function Home() {
  return <>
    <section className="hero container">
      <h1>Support creators with bKash, Nagad and Rocket.</h1>
      <p>TipDao gives Bangladeshi creators one simple page for featured-message support, digital products, locked posts and 30-day memberships. <span lang="bn">আপনার প্রিয় স্রষ্টাকে সহজে সাপোর্ট করুন।</span></p>
      <div className="actions"><Link className="button" href="/signup"><Heart size={20} aria-hidden="true" /> Create your page</Link><Link className="button secondary" href="/explore">Explore creators</Link></div>
    </section>
    <section className="section container"><h2>Everything in one page</h2><div className="grid">
      {[
        [MessageSquareHeart, "Featured message", "Supporters send money with a message. Approved messages appear on your supporter wall."],
        [ShoppingBag, "Digital shop", "Sell notes, presets, ebooks and files. Delivery opens after payment verification."],
        [Lock, "Membership and locked posts", "Offer a simple 30-day membership pass and members-only posts."],
        [Wallet, "Mobile banking payout", "Request payout to bKash, Nagad or Rocket after the 72-hour hold. Minimum payout is ৳500."],
        [ShieldCheck, "Clear fee breakdown", "Every payment shows gross amount, gateway cost, TipDao 5% fee and creator net. No hidden cut."],
        [Heart, "Followers", "Supporters can follow your page with email and come back for new posts and products."],
      ].map(([Icon, title, text]) => { const I = Icon as typeof Heart; return <article className="card" key={title as string}><div className="iconBadge"><I size={24} aria-hidden="true" /></div><h3>{title as string}</h3><p>{text as string}</p></article>; })}
    </div></section>
    <section className="section container"><h2 style={{textAlign:"center"}}>Honest money rule</h2>
      <div className="card feeBox">
        <div className="feeRow"><span>Supporter pays</span><strong>৳1,000</strong></div>
        <div className="feeRow"><span>Gateway cost recovered from creator (example)</span><span>- ৳25</span></div>
        <div className="feeRow"><span>TipDao platform fee 5%</span><span>- ৳50</span></div>
        <div className="feeRow"><span>Creator balance</span><span>৳925</span></div>
        <p className="muted">Balance stays pending for 72 hours. Then creator can request payout from ৳500 to bKash, Nagad or Rocket.</p>
      </div>
    </section>
  </>;
}
