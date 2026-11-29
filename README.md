# Inqoins

A crypto exchange frontend for African markets. Users can buy, sell and swap **Bitcoin, Ethereum, USDT and BNB** for local currencies such as the Nigerian Naira, Ghana Cedi, CFA Franc, Botswana Pula and Sierra Leonean Leone, and pay by bank transfer, mobile money or card.

**Live demo:** https://inqoins.vercel.app

![Inqoins landing page](docs/screenshots/inqoins.png)

![Inqoins trading dashboard](docs/screenshots/inqoins-dashboard.png)

> This is a frontend prototype. Prices, wallets and transactions come from mock data (`src/data/mock.ts`), so the full user journey can be reviewed before a backend is connected.

## Features

**Landing site**
- A hero section with a quick-exchange widget and a live-style price ticker
- Features, how it works, security, supported countries, testimonials and FAQ
- Markets, About, Contact, Login and Sign-up pages

**Trading dashboard**
- **Overview:** wallet summary and market snapshot
- **Trade:** a buy/sell/swap flow with a confirmation step, a payment modal and bank-details capture
- **Wallet:** balances and fiat deposits
- **Rates:** market rates across supported currencies
- **History:** past transactions
- **Verification and settings:** identity verification and account preferences
- A responsive layout with a sidebar on desktop and bottom navigation on mobile

## Tech stack

React 19 · TypeScript · Vite · Tailwind CSS · React Router 7 · Motion (animations) · Sonner (toasts) · Lucide icons · shadcn/ui-style components

## Run it locally

```bash
git clone https://github.com/MaryAMsendoo/Inqoins.git
cd Inqoins
npm install
npm run dev
```

No environment variables are needed while the app runs on mock data.

## Project structure

```
src/
  pages/              landing pages and dashboard pages
  components/
    sections/         landing-page sections
    dashboard/        sidebar, top bar, mobile nav
    trade/            swap, payment and bank-details flow
    wallet/           deposit modal
    shared/           price ticker, trade widget
    ui/               buttons, cards, inputs, selects
  routes/             landing and dashboard routers
  data/mock.ts        mock prices, wallets and transactions
  types/              shared TypeScript types
```
