import Image from "next/image";
import Link from "next/link";
import { Heart, ShieldCheck, Wallet } from "lucide-react";
import { signup } from "@/lib/actions";
export default async function Signup({ searchParams }: { searchParams: Promise<{ error?: string; username?: string }> }) {
  const q = await searchParams;
  const username = (q.username || "").toLowerCase().replace(/[^a-z0-9_]/g, "").slice(0, 30);
  return <section className="page container"><div className="authWrap">
    <div className="authBrand">
      <Image src="/logo-dark.png" alt="Tipdao" width={150} height={150} />
      <h2>One link for every supporter.</h2>
      <p>Featured messages, digital shop and memberships, paid in taka.</p>
      <ul>
        <li><Heart size={20} aria-hidden="true" /> Guest support, no supporter account</li>
        <li><Wallet size={20} aria-hidden="true" /> bKash, Nagad and Rocket payout</li>
        <li><ShieldCheck size={20} aria-hidden="true" /> Clear 5% fee, 72-hour hold</li>
      </ul>
    </div>
    <div className="authForm">
      <h1>Create your creator page</h1>
      <p className="lead">Your link will be tipdao.vercel.app/{username || "yourname"}.</p>
      {q.error && <div className="error" role="alert">{q.error}</div>}
      <form className="stack" action={signup}>
        <label>Display name<input name="displayName" autoComplete="name" required /></label>
        <label>Username<span className="usernameField">tipdao.vercel.app/<input name="username" autoComplete="username" required pattern="[a-z0-9_]{3,30}" placeholder="yourname" defaultValue={username} /></span></label>
        <label>Email<input name="email" type="email" autoComplete="email" required /></label>
        <label>Password, 8 characters or more<input name="password" type="password" autoComplete="new-password" minLength={8} required /></label>
        <label>Category<input name="category" placeholder="Music, teaching, writing, video" /></label>
        <label>Bio<textarea name="bio" placeholder="Tell supporters what you create." /></label>
        <button className="button big full" type="submit">Create page</button>
        <p className="muted small">Already have an account? <Link href="/login">Log in</Link></p>
      </form>
    </div>
  </div></section>;
}
