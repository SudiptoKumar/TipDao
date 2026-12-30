import Link from "next/link";
import { notFound } from "next/navigation";
import { Heart, Lock, ShoppingBag, UserPlus, Download, Crown } from "lucide-react";
import { readDb } from "@/lib/db";
import { submitPayment, followCreator } from "@/lib/actions";
import PaymentFields from "@/components/PaymentFields";
import SupportCard from "@/components/SupportCard";
import DemoAvatar from "@/components/DemoAvatar";
import { formatBDT } from "@/lib/money";
import { sha256 } from "@/lib/auth";
import { demoCreator, demoPosts, demoProducts, isDemoUsername } from "@/lib/demo";
export const dynamic = "force-dynamic";
export default async function CreatorPage({ params, searchParams }: { params: Promise<{ username: string }>; searchParams: Promise<{ error?: string; followed?: string; memberEmail?: string; memberCode?: string; tab?: string }> }) {
  const { username } = await params; const q = await searchParams;
  const db = await readDb();
  const preview = isDemoUsername(username);
  const creator = preview ? demoCreator : db.creators.find((c) => c.username === username.toLowerCase());
  if (!creator || creator.blocked) notFound();
  const tab = ["support", "shop", "posts", "membership"].includes(q.tab || "") ? q.tab! : "support";
  const products = preview ? demoProducts : db.products.filter((p) => p.creatorUsername === creator.username && p.active);
  const posts = preview ? demoPosts : db.posts.filter((p) => p.creatorUsername === creator.username);
  const wall = preview ? [] : db.payments.filter((p) => p.creatorUsername === creator.username && p.status === "approved" && p.showOnWall && p.kind === "support");
  const followers = preview ? 0 : db.follows.filter((f) => f.creatorUsername === creator.username).length;
  const member = !preview && q.memberEmail && q.memberCode ? db.memberships.some((m) => m.creatorUsername === creator.username && m.email === q.memberEmail!.toLowerCase() && m.accessCodeHash === sha256(q.memberCode!.toUpperCase()) && new Date(m.expiresAt) > new Date()) : false;
  const tabs = [["support", "Support"], ["shop", "Shop"], ["posts", "Posts"], ["membership", "Membership"]] as const;
  return <div className="container">
    <div className="creatorHero">
      <div className="creatorCoverBig" aria-hidden="true" />
      <section className="creatorIdentity">
        {preview ? <DemoAvatar className="creatorAvatar demoAvatar" /> : <div className="creatorAvatar" aria-hidden="true">{creator.displayName.slice(0,1).toUpperCase()}</div>}
        <div className="creatorMain">
          <h1>{creator.displayName} {(preview || ["arifmusic","nusratwrites"].includes(creator.username)) && <span className="badge demo">Demo</span>}</h1>
          <p className="handle">@{creator.username} · {creator.category || "Creator"} · {followers} followers</p>
          <p className="bio">{creator.bio}</p>
        </div>
        <div className="identityActions">
          <Link className="button" href={"/" + creator.username + "?tab=support"}><Heart size={16} aria-hidden="true" /> Support</Link>
          {preview ? <button className="button secondary" type="button" disabled><UserPlus size={16} aria-hidden="true" /> Follow</button> : <form className="followPill" action={followCreator}>
            <input type="hidden" name="creatorUsername" value={creator.username} />
            <label className="small" htmlFor="followEmail" style={{position:"absolute",left:-9999}}>Email to follow {creator.displayName}</label>
            <input id="followEmail" name="email" type="email" autoComplete="email" required placeholder="Email to follow" />
            <button className="button secondary" type="submit"><UserPlus size={16} aria-hidden="true" /> Follow</button>
          </form>}
        </div>
      </section>
    </div>
    {q.error && <div className="error" role="alert" style={{maxWidth:640,margin:"24px auto"}}>{q.error}</div>}
    {q.followed && <div className="success" role="status" style={{maxWidth:640,margin:"24px auto"}}>You are following {creator.displayName}.</div>}
    <nav className="tabs" aria-label="Creator page sections">
      {tabs.map(([key, label]) => <Link key={key} className={tab === key ? "active" : ""} href={"/" + creator.username + "?tab=" + key} aria-current={tab === key ? "page" : undefined}>{label}</Link>)}
    </nav>

    {tab === "support" && <>
      <SupportCard username={creator.username} displayName={creator.displayName} settings={db.settings} preview={preview} />
      <section className="section">
        <div className="sectionHead"><p className="eyebrow">Supporter wall</p><h2>Recent supporters</h2><p>Approved featured messages from people who supported {creator.displayName}.</p></div>
        {wall.length === 0 ? <div className="emptyState"><div className="iconBadge"><Heart size={24} aria-hidden="true" /></div><h3>No supporter message yet</h3><p>Be the first to send support with a featured message.</p></div>
        : <div className="wallGrid">{wall.map((p, i) => <article className="wallCard" key={p.id}><span className={"miniAvatar av" + ((i % 5) + 1)} aria-hidden="true">{p.supporterName.slice(0,1).toUpperCase()}</span><div><strong>{p.supporterName}</strong> <span className="badge">{formatBDT(p.amount)}</span><p>{p.message || "Sent support."}</p></div></article>)}</div>}
      </section>
    </>}

    {tab === "shop" && <section className="section" style={{paddingTop:0}}>
      <div className="sectionHead"><p className="eyebrow">Digital shop</p><h2>Products by {creator.displayName}</h2><p>Delivery opens after admin approves your payment.</p></div>
      {products.length === 0 ? <div className="emptyState"><div className="iconBadge"><ShoppingBag size={24} aria-hidden="true" /></div><h3>No product yet</h3><p>This creator has not added a digital product.</p></div>
      : <div className="shopGrid">{products.map((p) => <article className="shopCard" key={p.id}>
        <span className="productThumb"><Download size={24} aria-hidden="true" /></span>
        <h3>{p.title}</h3><p>{p.description}</p>
        <div className="priceRow"><span className="price">{formatBDT(p.price)}</span><span className="badge">Digital delivery</span></div>
        {preview ? <p><span className="badge demo">Demo</span> <span className="small">Buying is disabled.</span></p> : <details><summary>Buy this product</summary>
          <form className="stack" action={submitPayment} style={{marginTop:12}}>
            <input type="hidden" name="creatorUsername" value={creator.username} /><input type="hidden" name="kind" value="product" /><input type="hidden" name="productId" value={p.id} />
            <PaymentFields settings={db.settings} />
            <button className="button big full" type="submit">Buy for {formatBDT(p.price)}</button>
          </form>
        </details>}
      </article>)}</div>}
    </section>}

    {tab === "posts" && <section className="section" style={{paddingTop:0}}>
      <div className="sectionHead"><p className="eyebrow">Posts</p><h2>From {creator.displayName}</h2><p>Public posts are open. Locked posts need a membership pass.</p></div>
      {posts.length === 0 ? <div className="emptyState"><div className="iconBadge"><Lock size={24} aria-hidden="true" /></div><h3>No post yet</h3><p>Follow this creator to hear about the first post.</p></div>
      : <div className="shopGrid">{posts.map((p) => <article className="postCard" key={p.id}>
        <span className="badge">{p.locked ? "Members only" : "Public"}</span>
        <h3 style={{marginTop:12}}>{p.locked && <Lock size={16} aria-hidden="true" />} {p.title}</h3>
        {p.locked && !member ? <><div className="lockedLines" aria-hidden="true"><span /><span /><span /></div><p className="muted">Members only. Buy the 30-day pass or unlock with your access code in Membership.</p><Link className="button secondary" href={"/" + creator.username + "?tab=membership"}>Get membership</Link></> : <p className="muted">{p.body}</p>}
      </article>)}</div>}
    </section>}

    {tab === "membership" && <section className="section" style={{paddingTop:0}}>
      <div className="supportCard">
        <div className="iconBadge"><Crown size={24} aria-hidden="true" /></div>
        <h2 style={{marginTop:12}}>{creator.membershipTitle}</h2>
        <p className="muted">30-day membership pass for <strong>{formatBDT(creator.membershipPrice)}</strong>. Manual renewal. After approval, your order page shows a member access code.</p>
        {preview ? <p className="emptyState"><span className="badge demo">Demo</span> Membership buying is disabled. Do not send money.</p> : <form className="stack" action={submitPayment}>
          <input type="hidden" name="creatorUsername" value={creator.username} /><input type="hidden" name="kind" value="membership" />
          <PaymentFields settings={db.settings} />
          <button className="button big full" type="submit">Buy membership for {formatBDT(creator.membershipPrice)}</button>
        </form>}
        <form className="stack" method="get" style={{marginTop:32}}>
          <input type="hidden" name="tab" value="posts" />
          <h3>Already a member?</h3>
          <label>Member email<input name="memberEmail" type="email" /></label>
          <label>Access code<input name="memberCode" /></label>
          <button className="button secondary full" type="submit">Unlock posts</button>
        </form>
      </div>
    </section>}
  </div>;
}
