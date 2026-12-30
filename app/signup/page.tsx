import { signup } from "@/lib/actions";
export default async function Signup({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const q = await searchParams;
  return <section className="page container narrow"><h1>Create your creator page</h1><p className="lead">Your link will be tipdao.vercel.app/yourname.</p>
  {q.error && <div className="error" role="alert">{q.error}</div>}
  <form className="stack card" action={signup}>
    <label>Display name<input name="displayName" autoComplete="name" required /></label>
    <label>Username<input name="username" autoComplete="username" required pattern="[a-z0-9_]{3,30}" placeholder="yourname" /></label>
    <label>Email<input name="email" type="email" autoComplete="email" required /></label>
    <label>Password<input name="password" type="password" autoComplete="new-password" minLength={8} required /></label>
    <label>Category<input name="category" placeholder="Music, teaching, writing, video" /></label>
    <label>Bio<textarea name="bio" placeholder="Tell supporters what you create." /></label>
    <button className="button" type="submit">Create page</button>
  </form></section>;
}
