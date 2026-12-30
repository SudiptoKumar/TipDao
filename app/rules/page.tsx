import Link from "next/link";
export default function Rules(){return <section className="page container narrow"><h1>Payout rules</h1><p className="lead">How money moves on Tipdao, in plain words.</p><div className="card legalCard">
<h2>Support must have a perk</h2><p>Support gives a featured message, digital product, locked post or 30-day membership. Pure donation and crowdfunding campaigns are not allowed.</p>
<h2 id="payment-verification">Payment verification</h2><p>Supporter pays by bKash, Nagad or Rocket to the receiving number shown at checkout, then submits sender number and transaction ID. Payment stays <strong>pending verification</strong> until admin checks the receiving wallet and approves it. Pending is not paid. Wrong amount, wrong number or reused transaction ID can be rejected or held for review.</p>
<h2>Fee example</h2><p>Tipdao keeps the full <strong>5% platform fee</strong>. Gateway or receiving cost is recovered from the creator separately and shown before payout. Example: ৳1,000 support, ৳25 gateway cost, ৳50 Tipdao fee, creator net <strong>৳925</strong>.</p>
<h2>Hold and minimum</h2><p>Approved balance is held for <strong>72 hours</strong>. After the hold, creator can request payout when available net balance is at least <strong>৳500</strong>.</p>
<h2>Manual payout</h2><p>Payout is manual to the creator bKash, Nagad or Rocket number saved in dashboard. No bank payout at this stage. Admin marks paid with the sending transaction ID, and creator can see that proof in payout history. Suspicious, disputed or high-risk payments can be held longer for review.</p>
<p>See also <Link href="/refund">Refund rules</Link> and <Link href="/terms">Terms</Link>.</p>
</div></section>}
