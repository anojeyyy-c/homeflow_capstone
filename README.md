# HomeFlow — SDHAI Public Home (P01.01)

React + TypeScript + Vite implementation of the HomeFlow landing page for the Severina Diamond Homeowners Association Inc. (SDHAI) capstone project.

## Open the project

You need [Node.js](https://nodejs.org/) 18 or newer (Node 22 is recommended).

### Easiest way (Windows)

Double-click **`OPEN_HOMEFLOW.bat`** in this folder. The first launch installs the packages automatically (this can take a minute), starts the site, and opens it in your browser at **http://localhost:5173**. Keep the black terminal window open while you are viewing the site; press `Ctrl+C` there to stop it.

### Manual way

Open a terminal in this folder and run:

```bash
cd C:\Users\Cj\Desktop\homeflow
npm install
npm run dev -- --open
```

`npm install` downloads the packages listed in `package.json` into `node_modules` (this is the only reason thousands of files appear — they are library files, not project code). It only needs to be run once. `npm run dev -- --open` starts the site and opens it in your browser automatically.

If the browser does not open, go to: **http://localhost:5173**

### Other commands

```bash
npm run build     # production build into dist/
npm run preview   # preview the production build
npm run typecheck # TypeScript check only
```

## What is included

- **Header + yellow intro strip** — sticky navigation with active-section underline, scroll-to-section links, and a responsive mobile menu.
- **Hero** — matches the supplied 1920 × 1080 screenshot: eyebrow, two-line headline, supporting copy, CTAs, caption, and tinted aerial community photo.
- **Our services** — three Figma service cards (Facility bookings, Payments & records, Documents & concerns).
- **Business & Facilities** — green local-business artwork panel, facility list, and community listings CTA.
- **Property feature** — aerial community visual with location chip and “Find your next chapter.” card.
- **About SDHAI** — three pillars: who we serve, what we handle, how we protect records.
- **Help and FAQs** — accessible accordion with answers based on the capstone documentation.
- **Footer** — brand, social placeholders, HOA contact numbers, email, and office hours.
- **Sign-in dialog** — client-side demo with role selector (Resident / Board-Admin), validation, show/hide password, focus trap, Escape/backdrop close, and a preview session.
- **Polish** — keyboard focus styles, reduced-motion support, reveal-on-scroll, hover states, and fluid sizing from 360 px to 1920 px.

## Design tokens

| Token | Value |
| --- | --- |
| Primary green | `#164D2C` |
| Accent yellow | `#FFF384` |
| Ink / footer | `#111711` |
| Muted text | `#58605A` |
| Card border | `#A6BBAA` |
| Font | Inter (variable, bundled locally) |

The hero copy follows the supplied screenshot. The lower sections, cards, spacing, and footer contacts follow the Figma CSS export. Sizes are fluid via `clamp()` so the 1920 px layout scales cleanly at 1440 px, tablet, and mobile widths.

## Project structure

```text
homeflow/
├─ public/
│  ├─ assets/hero-community.jpg   # tinted hero + property visual
│  └─ favicon.svg
├─ src/
│  ├─ components/                 # Header, Hero, sections, Footer, SignInModal, Toast…
│  ├─ data/content.ts             # nav links, services, FAQs, contact details, socials
│  ├─ hooks/useActiveSection.ts   # scroll-spy for nav underline
│  ├─ App.tsx                     # page composition + demo session state
│  ├─ main.tsx
│  ├─ styles.css                  # tokens, layout, components, responsive rules
│  └─ types.ts
├─ index.html
├─ package.json
├─ tsconfig*.json
└─ vite.config.ts
```

## Before connecting the backend

- **Sign-in is a front-end demo only.** It accepts any valid email and a 6+ character password and stores a preview session in `localStorage` / `sessionStorage`. Replace `handleSignInSuccess` in `src/App.tsx` and the form submit in `src/components/SignInModal.tsx` with Supabase Auth when the backend is ready.
- **Social links** are placeholders. Add the official SDHAI URLs to `SOCIAL_LINKS` in `src/data/content.ts`; once `href` is set, the footer renders a real link.
- **Contact details and office hours** live in `CONTACT` in `src/data/content.ts`. Office hours were not present in the export, so they are sample values — confirm them with the HOA office.
- **Property visual** is illustrative; replace `/public/assets/hero-community.jpg` or wire the card to live listings later.
- **Logo** is a vector recreation of the SDHAI seal (`src/components/Logo.tsx`). Swap in the official seal file if the association provides one.

## Credits

- Hero / community photo: [“An American suburb”](https://www.flickr.com/photos/87913776@N00/4006681320) by [futureatlas.com](https://www.flickr.com/people/87913776@N00), licensed under [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), sourced via Openverse / Wikimedia Commons.
- Icons: [Lucide](https://lucide.dev/).
- Font: [Inter](https://rsms.me/inter/) via Fontsource.
