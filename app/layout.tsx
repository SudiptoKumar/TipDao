import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import "./globals.css";
export const metadata: Metadata = { title: "TipDao - Support Bangladeshi creators", description: "TipDao helps Bangladeshi creators receive featured-message support, sell digital products and offer memberships with bKash, Nagad and Rocket.", metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://tipdao.vercel.app") };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>
    <a className="skip" href="#main">Skip to content</a>
    <Header />
    <main id="main">{children}</main>
    <footer className="footer"><div className="container footerRow">
      <span><strong>TipDao</strong><span className="dot" aria-hidden="true" /> Creator support for Bangladesh. <span lang="bn">স্রষ্টাদের পাশে থাকুন।</span></span>
      <span><Link href="/terms">Terms</Link> · <Link href="/privacy">Privacy</Link> · <Link href="/explore">Explore creators</Link></span>
    </div></footer>
  </body></html>;
}
