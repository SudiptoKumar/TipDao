import Link from "next/link";
import { readDb } from "@/lib/db";
export const dynamic = "force-dynamic";
export default async function Explore() {
  const db = await readDb();
  const creators = db.creators.filter((c) => !c.blocked);
  return <section className="page container"><h1>Explore creators</h1><p className="lead">Find a creator page and send support with a featured message.</p>
  {creators.length === 0 ? <div className="card"><h3>No creator page yet</h3><p>Be the first creator on Tipdao.</p><Link className="button" href="/signup">Create your page</Link></div> :
  <div className="grid">{creators.map((c) => <article className="card" key={c.username}><div className="avatar" aria-hidden="true">{c.displayName.slice(0,1).toUpperCase()}</div><h3>{c.displayName}</h3><p>@{c.username} · {c.category}</p><p>{c.bio}</p><Link className="button" href={"/" + c.username}>Open page</Link></article>)}</div>}
  </section>;
}
