"use client";
import { useState } from "react";
import { Heart, ShieldCheck, Clock3, Wallet } from "lucide-react";
import { submitPayment } from "@/lib/actions";
import PaymentFields from "@/components/PaymentFields";
import type { Settings } from "@/lib/types";
export default function SupportCard({ username, displayName, settings, preview = false }: { username: string; displayName: string; settings: Settings; preview?: boolean }) {
  const [amount, setAmount] = useState(100);
  const [custom, setCustom] = useState("");
  const effective = custom ? Math.max(0, Number(custom) || 0) : amount;
  return <section className="supportCard" aria-label={"Support " + displayName}>
    <h2><Heart size={20} aria-hidden="true" /> Send support</h2>
    <p className="muted">Featured message support. <span lang="bn">মেসেজসহ সাপোর্ট পাঠান।</span></p>
    <form className="stack" action={submitPayment}>
      <input type="hidden" name="creatorUsername" value={username} />
      <input type="hidden" name="kind" value="support" />
      <input type="hidden" name="amount" value={effective} />
      <div>
        <span id="amountLabel" style={{fontWeight:650}}>Choose amount</span>
        <div className="amountTiles" role="group" aria-labelledby="amountLabel">
          {[50,100,200].map((v) => <button type="button" key={v} className={"amountTile" + (!custom && amount === v ? " selected" : "")} aria-pressed={!custom && amount === v} onClick={() => { setAmount(v); setCustom(""); }}>৳{v}</button>)}
        </div>
        <label>Custom amount in BDT<input name="customAmount" type="number" min="10" step="1" inputMode="numeric" placeholder="Other amount" value={custom} onChange={(e) => setCustom(e.target.value)} /></label>
      </div>
      <label>Featured message<textarea name="message" placeholder="Write a kind message for the creator." /></label>
      {preview ? <p className="emptyState"><span className="badge demo">Demo page</span> Preview only. Support submission is disabled. Do not send money.</p> : <PaymentFields settings={settings} />}
      <label className="check"><input type="checkbox" name="showOnWall" defaultChecked /> Show my name and message on supporter wall after approval</label>
      <button className="button big full" type="submit" disabled={preview || effective < 10}><Heart size={20} aria-hidden="true" /> {preview ? "Preview only" : "Support " + (effective >= 10 ? "৳" + effective.toLocaleString("en-IN") : "")}</button>
    </form>
    <div className="trustRow">
      <span><ShieldCheck size={16} aria-hidden="true" /> Admin verifies payments</span>
      <span><Clock3 size={16} aria-hidden="true" /> 72-hour hold</span>
      <span><Wallet size={16} aria-hidden="true" /> bKash, Nagad, Rocket</span>
    </div>
  </section>;
}
