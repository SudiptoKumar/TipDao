<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="public/logo-dark.png" />
  <img src="public/logo.png" width="150" alt="Tipdao logo" />
</picture>

# Tipdao

**Support Bangladeshi creators with bKash, Nagad and Rocket.**

Tipdao gives Bangladeshi creators one simple page for featured-message support, digital products, locked posts and 30-day memberships. Supporters pay with mobile banking, admin verifies the payment, and creators request payout after a clear 72-hour hold.

![Next.js](https://img.shields.io/badge/Next.js-16-1F1A16)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-C55F36)
![Postgres](https://img.shields.io/badge/Postgres-Neon_ready-1F1A16)
![Status](https://img.shields.io/badge/status-candidate-E07A52)

**Links:** [Target site: tipdao.vercel.app](https://tipdao.vercel.app) · [Repository](https://github.com/SudiptoKumar/TipDao)

Deployment status: candidate. The Vercel project and database env setup are pending owner setup, so the target link is not claimed live yet.

</div>

## Screenshots

<p align="center">
  <img src="screenshots/home-phone.png" width="240" alt="Tipdao home on phone" />
  <img src="screenshots/creator-phone.png" width="240" alt="Tipdao creator page on phone" />
  <img src="screenshots/explore-phone.png" width="240" alt="Tipdao explore creators on phone" />
  <img src="screenshots/home-desktop.png" width="520" alt="Tipdao home on desktop" />
  <img src="screenshots/dashboard-desktop.png" width="520" alt="Tipdao creator dashboard on desktop" />
</p>

## Features

- Creator page at `/username` with bio, category and followers
- Guest featured-message support, no supporter account needed
- Manual mobile banking proof flow with pending verification state
- Supporter wall with approved messages only
- Digital shop with delivery after payment approval and private token download link
- Locked members-only posts
- 30-day membership pass with manual renewal and member access code
- Creator dashboard with pending, hold, available and paid balances
- Clear fee breakdown on every payment
- Payout request to bKash, Nagad or Rocket
- Admin panel with transactions by creator profile, search, approve, hold and reject
- Payout queue with sending proof transaction ID
- Ledger entries and audit log
- English interface with Bangla labels where helpful
- Mobile-first Lime Sharp design: white, ink black and electric lime, sharp borders, dark mode support

## How it works

- Creator signs up and gets a public page
- Supporter sends money to the Tipdao receiving account shown on the page
- Supporter submits method, sender number, transaction ID and message
- Payment stays pending until admin checks the receiving wallet
- Admin approves or rejects from the admin panel
- Creator balance becomes available after 72 hours
- Creator requests payout from 500 BDT
- Admin sends money manually to bKash, Nagad or Rocket and saves proof

## Money rules

- Supporter pays 1,000 BDT
- Gateway cost example: 25 BDT, recovered from creator separately
- Tipdao platform fee: 5 percent = 50 BDT
- Creator balance: 925 BDT
- Hold: 72 hours after admin approval
- Minimum payout: 500 BDT available balance
- Payout methods at start: bKash, Nagad and Rocket only
- No bank payout at start

## Privacy and safety

- No card data touches the server
- No receiving payment number is hardcoded in code
- Receiving numbers are set only in admin settings
- Passwords are hashed with scrypt and per-user salt
- Sessions use signed httpOnly cookies
- Order and download links use private tokens
- Supporter message shows on the wall only after approval and supporter choice
- Gateway approval and legal review are required before real-money production launch

## Tech stack

- Next.js 16
- TypeScript strict mode
- Postgres through `DATABASE_URL`, Neon ready
- Local file store for development and tests only
- Lucide icons
- Token-based CSS with white, ink black and lime palette
- Plus Jakarta Sans for English, Hind Siliguri or Anek Bangla for Bangla

## Setup

- Only `DATABASE_URL` is required. Set it from Neon or another Postgres provider in hosting env settings
- `AUTH_SECRET` is optional. When empty, Tipdao derives the session signing secret from `DATABASE_URL` with domain separation. Set a long random `AUTH_SECRET` only if you want to rotate sessions separately from the database
- `ADMIN_EMAIL` is optional. When empty, open `/setup-admin` once, create the admin account with email and password, and Tipdao stores role `admin` in the database, then setup locks permanently. If `ADMIN_EMAIL` is set instead, sign up or log in with that email to get the admin role. No admin password env is needed either way
- `NEXT_PUBLIC_SITE_URL` is optional and defaults to `https://tipdao.vercel.app`
- Add secrets only in hosting env settings, never in chat or git
- Install and run:

```bash
npm install
npm run dev
```

- Open `/setup-admin`, create the admin account, and you land in the admin panel. After that, just log in normally
- Add receiving bKash, Nagad or Rocket numbers in Admin settings
- Local test seed with fake test numbers only:

```bash
node scripts/seed-test.mjs
```

## Tests

```bash
npm test
npm run typecheck
npm run lint
npm run build
```

## Project structure

- `app/` pages, routes, terms, privacy, order and download flow
- `lib/` money rules, database, auth, balance and server actions
- `components/` header and payment fields
- `public/` Lime Sharp recolored Tipdao cup logo, favicons, app icons and OG banners. Original supplied kit backed up in `docs/original-logo-kit/`
- `tests/` money rule unit tests
- `scripts/` local test seed
- `screenshots/` fresh phone and desktop screenshots

## Data and credits

- Logo kit supplied by the project owner
- Brand colors: lime `#A3E635`, ink `#0A0A0A`, white `#FFFFFF`. Logo cup shape supplied by Karn, recolored black outline with lime spark
- Research basis: public Buy Me a Coffee and SupportKori feature and fee review
- No fake creator, supporter, testimonial or earning data is used in production code

## Author

Built by Sudipto Kumar.
