export default function Privacy(){return <section className="page container narrow"><h1>Privacy</h1><p className="lead">Draft for legal review.</p><div className="card legalCard">
<p>Tipdao stores account email, password hash, creator profile, supporter name and message when given, payment proof details, payout number and transaction history needed to run the service, verify payment, pay creator and prevent fraud.</p>
<p>Supporter name and message appear on the wall only when supporter chooses that option and admin approves payment. Payout number and payment proof are shown to admin and the related creator or supporter account, not public pages.</p>
<p>We do not sell personal data. Tipdao does not store card numbers in the current manual mobile banking flow. Records are stored in Neon Postgres and served over HTTPS on Vercel.</p>
<p>Transaction and payout history is kept for accounting, dispute and fraud review. Demo page is preview only and collects no real payment.</p>
</div></section>}
