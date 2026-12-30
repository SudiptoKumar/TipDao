import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource/hind-siliguri/bengali-400.css";
import "@fontsource/hind-siliguri/bengali-600.css";
import "./globals.css";
export const metadata: Metadata = { title: "Tipdao - Support Bangladeshi creators", description: "Tipdao helps Bangladeshi creators receive featured-message support, sell digital products and offer memberships with bKash, Nagad and Rocket.", metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://tipdao.vercel.app"), icons: { icon: [{url:"/favicon.ico"},{url:"/favicon-32x32.png",sizes:"32x32"},{url:"/favicon-16x16.png",sizes:"16x16"}], apple: "/apple-touch-icon.png" }, manifest: "/manifest.webmanifest", openGraph: { title: "Tipdao", description: "Support Bangladeshi creators with bKash, Nagad and Rocket.", images: [{url:"/og.png",width:1200,height:630}] }, twitter: { card: "summary_large_image", images: ["/og.png"] } };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>
    <a className="skip" href="#main">Skip to content</a>
    <Header />
    <main id="main">{children}</main>
    <footer className="footer"><div className="container">
      <div className="footerGrid">
        <div>
          <Link className="wordmark" href="/" aria-label="Tipdao home"><Image src="/logo-icon-dark.png" alt="" width={32} height={42} />Tipdao</Link>
          <p>Creator support for Bangladesh. Featured messages, digital shop and memberships with bKash, Nagad and Rocket. <span lang="bn">ক্রিয়েটরদের পাশে থাকুন।</span></p>
          <div className="payBadges" style={{justifyContent:"flex-start",marginTop:16}}>
            <span className="payBadge"><span className="payDot bkashDot" aria-hidden="true" /> bKash</span>
            <span className="payBadge"><span className="payDot nagadDot" aria-hidden="true" /> Nagad</span>
            <span className="payBadge"><span className="payDot rocketDot" aria-hidden="true" /> Rocket</span>
          </div>
        </div>
        <nav aria-label="Product"><h3>Product</h3><ul>
          <li><Link href="/signup">Create your page</Link></li>
          <li><Link href="/explore">Explore creators</Link></li>
          <li><Link href="/login">Log in</Link></li>
        </ul></nav>
        <nav aria-label="Money rules"><h3>Money rules</h3><ul>
          <li>Platform fee 5%</li>
          <li>72-hour balance hold</li>
          <li>Minimum payout ৳500</li>
          <li>Mobile banking payout</li>
        </ul></nav>
        <nav aria-label="Legal"><h3>Legal</h3><ul>
          <li><Link href="/terms">Terms</Link></li>
          <li><Link href="/privacy">Privacy</Link></li>
        </ul></nav>
      </div>
      <div className="footerBottom"><span>Tipdao candidate. Payments stay pending until admin verification.</span><span>Made for Bangladeshi creators.</span></div>
    </div></footer>
  </body></html>;
}
