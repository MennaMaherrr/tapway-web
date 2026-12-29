# TapWay Web — Official Product Landing Page

Official bilingual (**Arabic RTL / English LTR**) product landing page and interactive Port Said transit simulator for the **TapWay** smart public transit & digital wallet app.

Built with **React 19**, **Vite**, and **Tailwind CSS v4**, structured cleanly for production deployment on **Vercel** and portfolio presentation on **GitHub**.

---

## Highlights

- **Interactive Tap & Pay Simulator:** Select real Port Said corridors (`PS-01`, `PS-02`, `PS-INT`, `PS-PF`), top up the demo wallet, trigger Tap & Pay, receive an InstaPay-style confirmation receipt sheet, and inspect a live Apple Wallet–style QR boarding pass.
- **Port Said & Suez Canal Corridor Explorer:** Interactive SVG corridor map with live search, empty-state recovery, official fares, and stop timelines synchronized with the hero simulator.
- **Official Governorate Fare Guide:** Tabbed tariff ledger covering Internal Service & Buses, Official Taxis, and the Port Said Land Port.
- **Live Accessibility Playground:** Test scalable typography and High-Contrast mode interactively on a transit ticket.
- **Complete Form States:** Early-access request form handling client validation, loading state, success confirmation, Dynamic Island floating toasts, and simulated offline/network-failure recovery.

---

## Folder Structure

```text
src/
├── main.jsx
├── App.jsx
├── styles/index.css
├── context/LanguageContext.jsx
├── data/
│   ├── portSaidTransit.js
│   └── translations.js
├── components/
│   ├── TapWayLogo.jsx
│   ├── Navbar.jsx
│   ├── TapPayPhoneDemo.jsx
│   ├── DynamicToast.jsx
│   └── Footer.jsx
└── sections/
    ├── HeroSection.jsx
    ├── CorridorExplorerSection.jsx
    ├── FareGuideSection.jsx
    ├── BoardingFlowSection.jsx
    ├── AccessibilitySection.jsx
    ├── ArchitectureSection.jsx
    └── EarlyAccessSection.jsx
```

---

## Scripts

```bash
npm install
npm run dev      # Start Vite dev server
npm run build    # Production build
npm run lint     # Run ESLint
npm run format   # Format codebase with Prettier
```

---

## Deploy to Vercel

1. Push this directory to a GitHub repository.
2. Import the repository on [vercel.com/new](https://vercel.com/new) (Framework Preset: **Vite**).
3. Click **Deploy** — zero environment variables required.
