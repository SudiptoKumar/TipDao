import type { Settings } from "@/lib/types";
export default function PaymentFields({ settings }: { settings: Settings }) {
  const configured = settings.receiving.bkash || settings.receiving.nagad || settings.receiving.rocket;
  return <>
    <div className="notice" role="note">
      {configured ? <>Send money first to the Tipdao receiving account, then submit proof. Your payment stays <strong>pending verification</strong> until admin checks the wallet. <span lang="bn">টাকা পাঠিয়ে প্রমাণ জমা দিন।</span>
      <ul className="plainList">
        {settings.receiving.bkash && <li>bKash: <strong>{settings.receiving.bkash}</strong></li>}
        {settings.receiving.nagad && <li>Nagad: <strong>{settings.receiving.nagad}</strong></li>}
        {settings.receiving.rocket && <li>Rocket: <strong>{settings.receiving.rocket}</strong></li>}
      </ul></> : <>Receiving account is not configured yet. Do not send money. Admin must add bKash, Nagad or Rocket receiving details first.</>}
    </div>
    <label>Your name<input name="supporterName" autoComplete="name" required /></label>
    <label>Your email<input name="supporterEmail" type="email" autoComplete="email" required /></label>
    <label>Payment method<select name="method" required><option value="bkash">bKash</option><option value="nagad">Nagad</option><option value="rocket">Rocket</option></select></label>
    <label>Sender number<input name="senderNumber" inputMode="tel" autoComplete="tel" required placeholder="01XXXXXXXXX" /></label>
    <label>Transaction ID<input name="txnId" required /></label>
  </>;
}
