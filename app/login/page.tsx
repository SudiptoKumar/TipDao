import Image from "next/image";
import { Heart, ShieldCheck, Wallet } from "lucide-react";
import { login } from "@/lib/actions";
export default async function Login({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const q = await searchParams;
  return <section className="page container"><div className="authWrap">
    <div className="authBrand">
      <Image src="/logo-dark.png" alt="Tipdao" width={150} height={150} />
      <h2>Welcome back to your page.</h2>
      <p>Check balance, approve nothing by guess, request payout when ready.</p>
      <ul>
        <li><Heart size={20} aria-hidden="true" /> Supporter messages in one place</li>
        <li><Wallet size={20} aria-hidden="true" /> Available balance from ৳500</li>
        <li><ShieldCheck size={20} aria-hidden="true" /> Every fee shown clearly</li>
      </ul>
    </div>
    <div className="authForm">
      <h1>Log in</h1><p className="lead">Creator and admin login.</p>
      {q.error && <div className="error" role="alert">{q.error}</div>}
      <form className="stack" action={login}>
        <label>Email<input name="email" type="email" autoComplete="email" required /></label>
        <label>Password<input name="password" type="password" autoComplete="current-password" required /></label>
        <button className="button big full" type="submit">Log in</button>
      </form>
    </div>
  </div></section>;
}
