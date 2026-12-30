import Link from "next/link";
import { Heart, Users, ShoppingBag } from "lucide-react";
import type { Creator } from "@/lib/types";
import DemoAvatar from "@/components/DemoAvatar";
export default function CreatorCard({ creator, followers, products, index }: { creator: Creator; followers: number; products: number; index: number }) {
  return <article className="creatorCard">
    <div className={"creatorCover cover" + (index % 5)} aria-hidden="true" />
    <div className="creatorCardBody">
      {creator.username === "arifrahman" ? <DemoAvatar className="creatorAvatar demoAvatar" /> : <div className="creatorAvatar" aria-hidden="true">{creator.displayName.slice(0,1).toUpperCase()}</div>}
      <h3>{creator.displayName} {["arifrahman","arifmusic","nusratwrites"].includes(creator.username) && <span className="badge demo">Demo</span>}</h3>
      <p className="handle">@{creator.username} · {creator.category || "Creator"}</p>
      <p className="bio">{creator.bio || "Support this creator on Tipdao."}</p>
      <div className="cardStats">
        <span><Users size={16} aria-hidden="true" /> <strong>{followers}</strong> {followers === 1 ? "follower" : "followers"}</span>
        {products > 0 && <span><ShoppingBag size={16} aria-hidden="true" /> <strong>{products}</strong> {products === 1 ? "product" : "products"}</span>}
      </div>
      <Link className="button full" href={"/" + creator.username}><Heart size={16} aria-hidden="true" /> Support</Link>
    </div>
  </article>;
}
