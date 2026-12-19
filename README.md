# HomeFlow — SDHAI Public Site

React + TypeScript + Vite implementation of the HomeFlow public website for the Severina Diamond Homeowners Association Inc. (SDHAI) capstone project. It covers the P01.01 landing page, the inner public pages from the Figma exports (Services, Residents' Business Advertisement, Properties, Account Terms, About SDHAI), and the dedicated sign-in page.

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

- **Header + yellow intro strip** — sticky navigation shared by every page (Home, Our services, Business & Facilities, SDHAI, Help and FAQs, Sign In) with active-page underline, hash routing, and a responsive mobile menu.
- **Home (P01.01)** — hero, Our services cards, Business & Facilities section, property feature with a “Browse properties” CTA, About SDHAI pillars, Help and FAQs accordion.
- **Our services (P01.02, `#/services`)** — three resident-only cards (Facility bookings, Payment information, Documents & concerns) that open the sign-in page with the matching intent, plus Community forum and Residents' businesses cards and the public/private note.
- **Business & Facilities (`#/business`)** — “Residents Business Advertisement”: three resident-owned business cards (Jhoanna's Home Bakes, Mikha's Creative Studio, Aiah's Everyday Essentials) with a “View business” dialog and inquiry link to the HOA office.
- **Properties (`#/properties`)** — “Homes for your next chapter.” sample listing grid; each card opens a detail page (`#/properties/:slug`) with artwork, price, specs, description, features, and an inquiry email link. Reachable from the home property section and the community section.
- **Help and FAQs / Account Terms (`#/terms`)** — HomeFlow Account Terms draft with the six sections from the export and a “Back to registration” button that opens sign-in.
- **SDHAI / About (`#/about`)** — welcome copy from the export, contact information card (address, phones, email, office hours, Google Maps), Mission / Vision / Values pillars, and an office visit band.
- **Footer** — brand, social placeholders, HOA contact numbers, email, and office hours.
- **Sign-in page (`#/login`)** — full-screen split layout from the Figma export: a white form card with HomeFlow logo, “Welcome home.” heading, Resident / Admin tabs, email and password fields, show/hide password, validation, recovery and registration notices, yellow Sign in CTA, and a green community welcome panel with photo, headline, and caption. Service links pass an intent (`#/login?intent=payments`, etc.) so the card explains what the resident is signing in for. Signing in stores a preview session and returns to the home page.
- **Polish** — keyboard focus styles, reduced-motion support, reveal-on-scroll, hover states, and fluid sizing from 320 px to 1920 px (the login page stacks to a single column below 1280 px).

## Routes

| Route | Page |
| --- | --- |
| `#/` | P01.01 Home |
| `#/login` | Sign in (optional `?intent=payments`, `documents`, `facilities`, or `community`) |
| `#/services` | P01.02 Our services |
| `#/business` | Business & Facilities — Residents Business Advertisement |
| `#/properties` | P01.03 Properties listing |
| `#/properties/:slug` | Property detail (e.g. `#/properties/the-garden-residence`) |
| `#/about` | P01.11 About SDHAI |
| `#/terms` | Account Terms (Help and FAQs) |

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
│  ├─ assets/hero-community.jpg   # tinted stage photo + listing/business artwork
│  └─ favicon.svg
├─ src/
│  ├─ components/                 # Header, Footer, PageStage, PropertyCard, BusinessModal, Toast…
│  ├─ pages/                      # LoginPage, ServicesPage, BusinessPage, PropertiesPage, PropertyDetailPage, TermsPage, AboutPage
│  ├─ data/
│  │  ├─ content.ts               # nav links, services, FAQs, contact details, socials
│  │  └─ pages.ts                 # services copy, businesses, properties, terms sections, about copy
│  ├─ hooks/useHashRoute.ts       # hash router (#/, #/services, #/business, #/properties/:slug, #/about, #/terms)
│  ├─ App.tsx                     # page switch + demo session state
│  ├─ main.tsx
│  ├─ styles.css                  # tokens, home-page layout, components, responsive rules
│  ├─ pages.css                   # inner-page frame, cards, dialogs, responsive rules
│  └─ login.css                   # split sign-in page, role tabs, form states, responsive stack
│  └─ types.ts
├─ index.html
├─ package.json
├─ tsconfig*.json
└─ vite.config.ts
```

## Before connecting the backend

- **Sign-in is a front-end demo only.** It accepts any valid email and a 6+ character password and stores a preview session in `localStorage`. Replace `handleSignInSuccess` in `src/App.tsx` and the form submit in `src/pages/LoginPage.tsx` with Supabase Auth when the backend is ready.
- **Social links** are placeholders. Add the official SDHAI URLs to `SOCIAL_LINKS` in `src/data/content.ts`; once `href` is set, the footer renders a real link.
- **Contact details and office hours** live in `CONTACT` in `src/data/content.ts`. Office hours were not present in the export, so they are sample values — confirm them with the HOA office.
- **Properties** are sample listings (`PROPERTIES` in `src/data/pages.ts`): prices, specs, descriptions, and features are illustrative. The detail page CTA opens a pre-filled email to the HOA office.
- **Businesses** are sample advertisements (`BUSINESSES` in `src/data/pages.ts`): owners, offerings, and descriptions are illustrative, and all three cards reuse `/assets/hero-community.jpg` as the artwork photo. Swap in the official subdivision archway photo (e.g. `public/assets/community-gate.jpg`) and update the `image` fields when available.
- **About SDHAI** — the welcome paragraphs and contact card come from the export; the Mission, Vision, Values, and office visit copy are sample content pending SDHAI approval, since the export was truncated.
- **Account Terms** — copy matches the export (“Draft for SDHAI approval”); “Back to registration” opens the demo sign-in page because no separate registration page exists in the prototype.
- **Property visual** is illustrative; replace `/public/assets/hero-community.jpg` or wire the cards to live listings later.
- **Logo** is a vector recreation of the SDHAI seal (`src/components/Logo.tsx`). Swap in the official seal file if the association provides one.

## Credits

- Hero / community photo: [“An American suburb”](https://www.flickr.com/photos/87913776@N00/4006681320) by [futureatlas.com](https://www.flickr.com/people/87913776@N00), licensed under [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), sourced via Openverse / Wikimedia Commons.
- Icons: [Lucide](https://lucide.dev/).
- Font: [Inter](https://rsms.me/inter/) via Fontsource.
