import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import "./globals.css";
export const metadata: Metadata = { title: "Tipdao - Support Bangladeshi creators", description: "Tipdao helps Bangladeshi creators receive featured-message support, sell digital products and offer memberships with bKash, Nagad and Rocket.", metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://tipdao.vercel.app"), icons: { icon: [{url:"/favicon.ico"},{url:"/favicon-32x32.png",sizes:"32x32"},{url:"/favicon-16x16.png",sizes:"16x16"}], apple: "/apple-touch-icon.png" }, manifest: "/manifest.webmanifest", openGraph: { title: "Tipdao", description: "Support Bangladeshi creators with bKash, Nagad and Rocket.", images: [{url:"/og.png",width:1200,height:630}] }, twitter: { card: "summary_large_image", images: ["/og.png"] } };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>
    <a className="skip" href="#main">Skip to content</a>
    <Header />
    <main id="main">{children}</main>
    <footer className="footer"><div className="container footerRow">
      <span><strong>Tipdao</strong> Creator support for Bangladesh. <span lang="bn">স্রষ্টাদের পাশে থাকুন।</span></span>
      <span><Link href="/terms">Terms</Link> · <Link href="/privacy">Privacy</Link> · <Link href="/explore">Explore creators</Link></span>
    </div></footer>
  </body></html>;
}
