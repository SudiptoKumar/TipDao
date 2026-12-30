import Link from "next/link";
import { redirect } from "next/navigation";
import { setupAdmin } from "@/lib/actions";
import { canSetupFirstAdmin } from "@/lib/admin";
import { readDb } from "@/lib/db";
export const dynamic = "force-dynamic";
export default async function SetupAdmin({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const q = await searchParams;
  const db = await readDb();
  if (!canSetupFirstAdmin(db.users)) redirect("/login?error=Admin+setup+is+locked.+Log+in+as+admin.");
  return <section className="page container narrow"><h1>First admin setup</h1>
    <p className="lead">Create the one Tipdao admin account. This page locks permanently after setup.</p>
    {q.error && <div className="error" role="alert">{q.error}</div>}
    <form className="stack card" action={setupAdmin}>
      <label>Admin email<input name="email" type="email" autoComplete="email" required /></label>
      <label>Password, 8 characters or more<input name="password" type="password" autoComplete="new-password" minLength={8} required /></label>
      <button className="button big full" type="submit">Create admin and open panel</button>
      <p className="muted small">Already set up? <Link href="/login">Log in</Link></p>
    </form></section>;
}
