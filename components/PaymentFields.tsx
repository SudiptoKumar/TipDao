import type { Settings } from "@/lib/types";
const isDemoNumber = (n: string) => /^01(\d)\1{8}$/.test(n.replace(/\D/g, ""));
export default function PaymentFields({ settings }: { settings: Settings }) {
  const entries = [["bKash", settings.receiving.bkash, "bkashDot"], ["Nagad", settings.receiving.nagad, "nagadDot"], ["Rocket", settings.receiving.rocket, "rocketDot"]] as const;
  const configured = entries.some(([, n]) => n);
  const demo = configured && entries.some(([, n]) => n && isDemoNumber(n));
  return <>
    <div className="notice" role="note">
      {configured ? <>
        {demo && <p style={{marginTop:0}}><span className="badge demo">Demo payment numbers</span> <span className="small">Preview only. Do not send real money to these numbers.</span></p>}
        Send money first to the Tipdao receiving account, then submit proof. Your payment stays <strong>pending verification</strong> until admin checks the wallet. <span lang="bn">টাকা পাঠিয়ে প্রমাণ জমা দিন।</span>
        <ul className="plainList">
          {entries.filter(([, n]) => n).map(([name, n, dot]) => <li key={name}><span className={"payDot " + dot} aria-hidden="true" style={{display:"inline-block",marginRight:8}} />{name}: <strong>{n}</strong>{isDemoNumber(n) && <> <span className="badge demo">Demo</span></>}</li>)}
        </ul>
      </> : <>Receiving account is not configured yet. Do not send money. Admin must add bKash, Nagad or Rocket receiving details first.</>}
    </div>
    <label>Your name<input name="supporterName" autoComplete="name" required /></label>
    <label>Your email<input name="supporterEmail" type="email" autoComplete="email" required /></label>
    <label>Payment method<select name="method" required>{entries.filter(([, n]) => n).map(([name]) => <option key={name} value={name.toLowerCase()}>{name}</option>)}</select></label>
    <label>Sender number<input name="senderNumber" inputMode="tel" autoComplete="tel" required placeholder="01XXXXXXXXX" /></label>
    <label>Transaction ID<input name="txnId" required /></label>
  </>;
}
