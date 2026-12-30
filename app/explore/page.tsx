import Link from "next/link";
import { Search, Compass } from "lucide-react";
import { readDb } from "@/lib/db";
import CreatorCard from "@/components/CreatorCard";
export const dynamic = "force-dynamic";
export default async function Explore({ searchParams }: { searchParams: Promise<{ q?: string; cat?: string }> }) {
  const sp = await searchParams;
  const db = await readDb();
  const all = db.creators.filter((c) => !c.blocked);
  const categories = ["All", ...Array.from(new Set(all.map((c) => c.category).filter(Boolean)))];
  const q = (sp.q || "").toLowerCase();
  const cat = sp.cat || "All";
  const creators = all.filter((c) => (cat === "All" || c.category === cat) && (!q || [c.displayName, c.username, c.category, c.bio].join(" ").toLowerCase().includes(q)));
  return <section className="page container">
    <div className="sectionHead"><p className="eyebrow">Explore creators</p><h1 style={{fontSize:"clamp(var(--text-30),5vw,var(--text-48))",lineHeight:1.12,margin:"0 0 var(--space-3)",fontWeight:850}}>Find a creator to support</h1><p>Open a page, choose an amount, and send a featured message with bKash, Nagad or Rocket.</p></div>
    <form className="searchPill" method="get" role="search">
      <Search size={20} aria-hidden="true" />
      <label className="small" htmlFor="exploreSearch" style={{position:"absolute",left:-9999}}>Search creators</label>
      <input id="exploreSearch" name="q" placeholder="Search creators" defaultValue={sp.q || ""} />
      {cat !== "All" && <input type="hidden" name="cat" value={cat} />}
      <button className="button small" type="submit">Search</button>
    </form>
    <nav className="chips" aria-label="Creator categories">
      {categories.map((c) => <Link key={c} className={"chip" + (cat === c ? " active" : "")} aria-current={cat === c ? "page" : undefined} href={"/explore?cat=" + encodeURIComponent(c) + (sp.q ? "&q=" + encodeURIComponent(sp.q) : "")}>{c}</Link>)}
    </nav>
    {creators.length === 0 ? <div className="emptyState"><div className="iconBadge"><Compass size={24} aria-hidden="true" /></div><h3>No creator found</h3><p>Try another search, or be the first creator in this category.</p><Link className="button" href="/signup">Create your page</Link></div>
    : <div className="creatorGrid">{creators.map((c, i) => <CreatorCard key={c.username} creator={c} index={i} followers={db.follows.filter((f) => f.creatorUsername === c.username).length} products={db.products.filter((p) => p.creatorUsername === c.username && p.active).length} />)}</div>}
  </section>;
}
