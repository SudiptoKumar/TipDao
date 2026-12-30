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
      <div className="footerTop">
        <div className="footerBrand">
          <Link className="wordmark" href="/" aria-label="Tipdao home"><Image src="/logo-icon-dark.png" alt="" width={32} height={42} />Tipdao</Link>
          <p>Featured-message support, digital shop and 30-day memberships for Bangladeshi creators. <span lang="bn">ক্রিয়েটরদের পাশে থাকুন।</span></p>
          <div className="footerPay" aria-label="Supported payment methods"><span>bKash</span><span>Nagad</span><span>Rocket</span></div>
        </div>
        <div className="footerCta">
          <strong>Your page. Your taka.</strong>
          <span>tipdao.vercel.app/yourname</span>
          <Link className="footerClaim" href="/signup">Claim your page</Link>
        </div>
      </div>
      <div className="footerLedger" aria-label="Money rules">
        <div><strong>5%</strong><span>platform fee</span></div>
        <div><strong>72h</strong><span>balance hold</span></div>
        <div><strong>৳500</strong><span>minimum payout</span></div>
        <div><strong>Mobile</strong><span>bKash, Nagad, Rocket payout</span></div>
      </div>
      <div className="footerGrid">
        <nav aria-label="Product"><h3>Product</h3><ul>
          <li><Link href="/signup">Create your page</Link></li>
          <li><Link href="/explore">Explore creators</Link></li>
          <li><Link href="/demo">Demo page</Link></li>
          <li><Link href="/login">Log in</Link></li>
        </ul></nav>
        <nav aria-label="Legal"><h3>Legal</h3><ul>
          <li><Link href="/terms">Terms</Link></li>
          <li><Link href="/privacy">Privacy</Link></li>
          <li><Link href="/rules">Payout rules</Link></li>
          <li><Link href="/refund">Refund rules</Link></li>
          <li><Link href="/security">Security and encryption</Link></li>
          <li><Link href="/rules#payment-verification">Payment verification</Link></li>
        </ul></nav>
        <div className="footerTrust"><h3>Admin verified</h3><p>Payments stay pending until admin verifies proof. No fake success, no hidden cut.</p></div>
      </div>
      <div className="footerBottom"><span>Tipdao</span><span>Made for Bangladeshi creators</span></div>
    </div></footer>
  </body></html>;
}
