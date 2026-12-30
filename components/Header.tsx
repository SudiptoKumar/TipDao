import Link from "next/link";
import Image from "next/image";
import { Heart, LayoutDashboard, ShieldCheck, Compass } from "lucide-react";
import { currentUser } from "@/lib/auth";
import { logout } from "@/lib/actions";
export default async function Header() {
  const user = await currentUser();
  return <header className="header"><div className="container headerRow">
    <Link className="wordmark" href="/" aria-label="Tipdao home"><Image className="logoLight" src="/logo-icon.png" alt="" width={36} height={47} priority /><Image className="logoDark" src="/logo-icon-dark.png" alt="" width={36} height={47} priority />Tipdao</Link>
    <nav className="nav" aria-label="Main">
      <Link href="/explore"><Compass size={16} aria-hidden="true" /> Explore</Link>
      {user ? <>
        <Link href={user.role === "admin" ? "/admin" : "/dashboard"}>{user.role === "admin" ? <ShieldCheck size={16} aria-hidden="true" /> : <LayoutDashboard size={16} aria-hidden="true" />} {user.role === "admin" ? "Admin" : "Dashboard"}</Link>
        <form action={logout}><button className="linkButton" type="submit">Log out</button></form>
      </> : <><Link href="/login">Log in</Link><Link className="button small" href="/signup">Sign up</Link></>}
    </nav></div></header>;
}
