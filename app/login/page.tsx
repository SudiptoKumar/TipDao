import { login } from "@/lib/actions";
export default async function Login({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const q = await searchParams;
  return <section className="page container narrow"><h1>Log in</h1><p className="lead">Creator and admin login.</p>
  {q.error && <div className="error" role="alert">{q.error}</div>}
  <form className="stack card" action={login}>
    <label>Email<input name="email" type="email" autoComplete="email" required /></label>
    <label>Password<input name="password" type="password" autoComplete="current-password" required /></label>
    <button className="button" type="submit">Log in</button>
  </form></section>;
}
