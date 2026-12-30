<div align="center">

# TipDao

**Support Bangladeshi creators with bKash, Nagad and Rocket.**

Featured-message support, digital shop, locked posts and 30-day memberships in one simple creator page.

![Next.js](https://img.shields.io/badge/Next.js-16-black)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-blue)
![Postgres](https://img.shields.io/badge/Postgres-Neon-0b6b4f)
![Status](https://img.shields.io/badge/status-candidate-f5b301)

</div>

## Screenshots

<p align="center">
  <img src="screenshots/home-phone.png" width="260" alt="TipDao home on phone" />
  <img src="screenshots/creator-phone.png" width="260" alt="TipDao creator page on phone" />
</p>

<p align="center">
  <img src="screenshots/home-desktop.png" width="720" alt="TipDao home on desktop" />
</p>

## Features

- Creator page at `/username` with bio, category and followers
- Guest featured-message support, no supporter account needed
- Manual mobile banking proof flow: supporter submits method, sender number and transaction ID; payment stays pending until admin verifies the wallet
- Supporter wall with approved messages only
- Digital shop with delivery after payment approval and expiring download link
- Locked members-only posts
- 30-day membership pass with manual renewal and member access code
- Creator dashboard with pending, 72-hour hold, available and paid balances
- Clear fee breakdown on every payment
- Payout request to bKash, Nagad or Rocket, minimum 500 BDT
- Admin panel with transactions by creator profile, search, approve, hold, reject and payout queue with proof transaction ID
- Immutable ledger entries and audit log

## Money rule

- Supporter pays 1,000 BDT
- Gateway cost example 25 BDT, recovered from creator
- TipDao platform fee 5 percent = 50 BDT
- Creator balance = 925 BDT
- Balance holds for 72 hours after admin approval
- Minimum payout 500 BDT, mobile banking only at start, no bank payout

## How it works

- Creator signs up and gets a public page
- Supporter sends money to the TipDao receiving account shown on the page
- Supporter submits payment proof and gets a private order status link
- Admin checks the receiving wallet and approves or rejects
- Creator balance becomes available after 72 hours
- Creator requests payout; admin sends money manually and saves the proof transaction ID

## Privacy and safety

- No card data touches the server
- No payment number is hardcoded; receiving numbers are set in admin settings
- Passwords are hashed with scrypt; sessions are signed httpOnly cookies
- Download and order links use private tokens
- Legal and gateway approval are still required before real-money production launch

## Tech stack

- Next.js 16 and TypeScript
- Postgres through `DATABASE_URL` (Neon ready), local file store for development only
- Lucide icons, token-based CSS, mobile-first design, dark mode support

## Setup

- Copy `.env.example` to `.env.local`
- Set `DATABASE_URL`, `AUTH_SECRET`, `ADMIN_EMAIL` and `ADMIN_PASSWORD` in your hosting env, never in chat or git
- Install and run:

```bash
npm install
npm run dev
```

- Log in as admin and add receiving bKash, Nagad or Rocket numbers in Admin settings
- Local test seed with fake test numbers only: `node scripts/seed-test.mjs`

## Tests

```bash
npm test
npm run typecheck
npm run lint
npm run build
```

## Project structure

- `app/` pages and routes
- `lib/` money rules, database, auth, balance and server actions
- `components/` header and payment fields
- `tests/` money rule unit tests
- `scripts/` local test seed
- `screenshots/` phone and desktop screenshots

## Author

Built by Sudipto Kumar.
