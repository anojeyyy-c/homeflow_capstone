# HomeFlow — SDHAI Public Site

React + TypeScript + Vite implementation of the HomeFlow public website for the Severina Diamond Homeowners Association Inc. (SDHAI) capstone project. It covers the P01.01 landing page, the inner public pages from the Figma exports (Services, Residents' Business Advertisement, Properties, Account Terms, About SDHAI), the dedicated sign-in page, the resident portal (`#/dashboard`) that residents land on after signing in, and the admin portal (`#/admin`) that administrators land on.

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
- **Sign-in page (`#/login`)** — full-screen split layout from the Figma export: a white form card with HomeFlow logo, “Welcome home.” heading, Resident / Admin tabs, email and password fields, show/hide password, yellow Sign in CTA, and a green community welcome panel with photo, headline, and caption. Invalid fields turn red (`#FFF0F0` fill, `#C72929` border) with red messages beneath, matching the “Login · Error” export states. “Forgot your password?” opens `#/change-password`; “Register Here” and the footer link open `#/register`. Service links pass an intent (`#/login?intent=payments`, etc.) so the card explains what the resident is signing in for. Submitting moves to the six-digit verification step before the preview session is stored. Residents then land on the resident portal (`#/dashboard`); Admin sign-ins land on the admin portal (`#/admin`).
- **Create account (`#/register`)** — registration step 1 from the Figma export: full name, side-by-side block and lot, email, password and confirm password (with show/hide toggles and inline validation using the export’s red error style), Account Terms link, yellow Next CTA, and a link back to sign in.
- **Additional information (`#/register/details`)** — registration step 2: an Administrator Note (read-only reminder to confirm block and lot), prefilled Block and Lot fields, an Explanation textarea with a 0/500 counter, and a drag-and-drop / click upload for PDF, PNG, or JPG files up to 10 MB each (max 5, with per-file validation, a removable file list, and status feedback). Next stores the details and opens the verification step.
- **Change password (`#/change-password`)** — reached from “Forgot your password?”: New Password and Confirm Password (show/hide toggle, 8+ characters with a letter and a number, matching check) with a yellow “Change password” CTA. A valid submit shows the “Password changed.” confirmation with a full-width “Go back to Sign In” button.
- **Verify your code (`#/verify`)** — six 117 × 65 px digit inputs with auto-advance, overtype, backspace, arrow-key and paste handling, a Resend code action, and the yellow “Verify and Sign in” CTA. Works for both sign-in 2FA and new-account email verification. After a registration code is verified it shows the confirmation screen with “View verification update” (expands an account / email / residency status panel), “Go to your dashboard”, and “Go back to Homepage”.
- **Resident portal (`#/dashboard`)** — the dashboard from the R01 export, shown only to a signed-in resident: green 248 px sidebar (Overview, Reservations, Payments & records, Document requests, Concerns, Community forum, Notifications, Help & FAQs, plus the account block with General Settings and Sign out), the `MY COMMUNITY / RESIDENT` bar with a notifications bell, the time-of-day greeting, four summary cards (Outstanding balance, Active reservations, Open requests, Unread updates), five quick actions, the “Your recent activity” table (Activity / Reference / Updated / Status), and the right rail with the “Facility availability” calendar (Clubhouse, Swimming Pool, Covered Court, Multi-purpose Court; available / fully booked / unavailable states), the green promo card, and the “Promote your business” card. Every sidebar entry and quick action works against in-memory demo data: “Pay now” opens a payment dialog and settles the ₱1,500 balance; Reservations validates dates against the calendar rules and lets you book or cancel; Document requests, Concerns, the forum composer, and notification read states all update live. **Reservations** follows the Reservations export: the overview has the “Your Reservations” heading, four summary cards (Approved with Pay now, In Review, Completed, Cancelled — the last three filter the table), the Reserve a Facility / View Availability / History actions, the five-column reservations table with status pills (Approved, In review, Rescheduled, Completed, Cancelled) and a ⋯ details button, plus a right rail with the promo card, the next-reservation card (Request Reschedule / Request Cancellation) and the mini facility calendar. **View Availability** opens the full-page facility availability calendar (`Back to homepage`, facility tabs, month navigation, large availability grid with legend and a selected-date panel) where picking an open date and choosing Reserve this date opens the booking drawer. The right-side drawer handles four modes: book a facility (embedded calendar, time slot, guests, purpose), reference details, reschedule, and cancellation confirmation; requests update the counts, table, rail and activity feed. **General Settings** reproduces the R01 screens: read-only Account Details with a masked mobile number and one row of actions (Edit profile → Save changes / Cancel with validation, Change Password, Manage E-mail and SMS), plus the in-dashboard Change Password panel (current / new / confirm with the “Passwords do not match.” error state) and Manage E-mail and SMS panel (e-mail address, mobile number, receive updates by, Save preferences / Cancel). **Business advertisement** is a full page opened from “Submit” on the Promote your business card: breadcrumb `RESIDENT OVERVIEW / BUSINESS ADVERTISEMENT`, “Submit business advertisement” (or “Update advertisement details” from Status → Edit details), a two-column form with a locked Resident owner field, advertisement image upload (JPG / PNG), authorization checkbox, validation, and “Submit to administrator” / “Send updated details”. Below 1100 px the sidebar becomes a slide-in drawer and the rail stacks under the content. Visiting `#/dashboard` while signed out goes to `#/login`; an admin session is sent to `#/admin`, and signing out from the portal returns to `#/`.
- **Admin portal (`#/admin`)** — the M01 admin dashboard from the export, shown only to a signed-in administrator: the same green shell with an `ADMIN PORTAL` subtitle, seven 51 px nav items (Overview, Residents, Reservations, Payment records, Document requests, Concerns, Community forum), the account block (`Administrator account`, General Settings, Sign out) and a top bar bell carrying an unread badge (also available in the mobile bar). **M01.01 Overview** has the time-of-day greeting, four summary cards (Ads awaiting review with Review now, Verified residents, Open requests, Unread notifications), quick actions (Review resident submissions, Published advertisements, Resident directory, Document requests), the “Resident advertisement submissions” table (Business / Submitted by / Date submitted / Status with ⋯ review buttons; Pending review ×2, Updated details received ×1) and the “Recent administrative activity” table (Activity / Reference / Updated / Status; Pending, In review, Assigned), plus the right rail: “Latest notifications” (three unread items and View all notifications), the green “Advertisements awaiting review” promo with Review submissions, and “Today at a glance” (date, highlight, breakdown, Resident directory). Reviewing an ad opens a dialog with Publish advertisement / Request changes; publishing updates the counts, tables, activity log, notifications and rail. **M01.02 Notifications** has the heading, Mark all as read, category chips with live counts (All · 12, Advertisements · 4, Residents · 3, Reservations · 2, Requests & concerns · 3), and the notification list (Notification / Category / Date / Status / Action) with unread rows tinted `#F1F8F3`, unread dots, category + Unread/Read pills and Review/Open buttons that mark the row read and open the ad dialog or the related section. The remaining nav items are working admin directories built on the same table/chips styles: Residents (verify pending residents), Reservations (approve / decline), Payment records, Document requests (mark ready / completed), Concerns (assign / resolve) and Community forum (hide / restore); General Settings reuses the account settings panels. Every action updates the shared admin state, activity log and toast.
- **Polish** — keyboard focus styles, reduced-motion support, reveal-on-scroll, hover states, and fluid sizing from 320 px to 1920 px (the login page stacks to a single column below 1280 px).

## Routes

| Route | Page |
| --- | --- |
| `#/` | P01.01 Home |
| `#/login` | Sign in (optional `?intent=payments`, `documents`, `facilities`, or `community`) |
| `#/register` | Create account (step 1) |
| `#/register/details` | Registration step 2 — additional information + document upload |
| `#/change-password` | Choose a new password (from “Forgot your password?”) |
| `#/verify` | Six-digit code verification (sign-in 2FA or new-account email check) |
| `#/dashboard` | Resident portal — overview, reservations, services, community, notifications, Help & FAQs, General Settings (residents only) |
| `#/admin` | Admin portal — M01.01 Overview, M01.02 Notifications, residents, reservations, payment records, document requests, concerns, community forum, General Settings (administrators only) |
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
| Sidebar bar green (dashboard) | `#184E30` |
| Accent yellow | `#FFF384` |
| Sage canvas (dashboard) | `#A6BBAA` |
| Panel surface (dashboard) | `#F3F6F3` |
| Ink / footer | `#111711` |
| Muted text | `#58605A` |
| Card border | `#A6BBAA` |
| Font | Inter (variable, bundled locally); DM Sans for the dashboard calendar and sidebar account |

The hero copy follows the supplied screenshot. The lower sections, cards, spacing, and footer contacts follow the Figma CSS export. Sizes are fluid via `clamp()` so the 1920 px layout scales cleanly at 1440 px, tablet, and mobile widths.

## Project structure

```text
homeflow/
├─ public/
│  ├─ assets/hero-community.jpg   # tinted stage photo + listing/business artwork
│  └─ favicon.svg
├─ src/
│  ├─ components/                 # Header, Footer, PageStage, PropertyCard, BusinessModal, Toast…
│  │  ├─ dashboard/               # DashboardSidebar, OverviewView, FacilityCalendar, ReservationsView, ReservationsCalendarView, ReservationDrawer, ServiceViews, CommunityViews, BusinessView, DashboardDialogs, ui
│  │  └─ admin/                   # AdminSidebar, AdminOverviewView (+ AdminRail), AdminNotificationsView, AdminTable, AdminAdDialog, AdminSections
│  ├─ pages/                      # LoginPage, RegisterPage, RegisterDetailsPage, ChangePasswordPage, VerifyPage, DashboardPage, AdminDashboardPage, ServicesPage, BusinessPage, PropertiesPage, PropertyDetailPage, TermsPage, AboutPage
│  ├─ data/
│  │  ├─ content.ts               # nav links, services, FAQs, contact details, socials
│  │  ├─ pages.ts                 # services copy, businesses, properties, terms sections, about copy
│  │  ├─ dashboard.ts             # dashboard seed data (reservations, requests, concerns, payments, posts, notifications, FAQs), calendar rules, helpers
│  │  └─ admin.ts                 # admin seed data (ad submissions, notifications, activity, residents, reservations, payments, documents, concerns, forum), helpers
│  ├─ hooks/useHashRoute.ts       # hash router (#/, #/login, #/register, #/register/details, #/change-password, #/verify, #/dashboard, #/admin, #/services, #/business, #/properties/:slug, #/about, #/terms)
│  ├─ pendingAuth.ts              # sessionStorage hand-off between login/register and the verify step
│  ├─ App.tsx                     # page switch, demo session state, resident + admin portal route guards
│  ├─ main.tsx
│  ├─ styles.css                  # tokens, home-page layout, components, responsive rules
│  ├─ pages.css                   # inner-page frame, cards, dialogs, responsive rules
│  ├─ login.css                   # split sign-in layout, role tabs, form states, responsive stack
│  ├─ auth.css                    # register fields, step-2 upload, change password, code inputs, success + verification panel
│  ├─ dashboard.css               # resident portal shell, sidebar, cards, calendar rail, settings, dialogs, responsive rules
│  ├─ admin.css                   # admin portal additions (M01 summary cards, quick actions, admin tables, notification list, rail cards, review dialog, responsive rules)
│  └─ types.ts
├─ index.html
├─ package.json
├─ tsconfig*.json
└─ vite.config.ts
```

## Before connecting the backend

- **Sign-in, registration, and verification are a front-end demo only.** Sign-in accepts any valid email and a 6+ character password; registration validates both steps locally and keeps uploaded file names only in memory (no file is stored or sent); changing a password is a local confirmation only and does not alter any stored credential; the six-digit verification step accepts any six digits (no email is sent). The pending details travel through `sessionStorage` (`src/pendingAuth.ts`) and the verified session is stored in `localStorage`. Replace `handleSignInSuccess` in `src/App.tsx` and the submits in `src/pages/LoginPage.tsx`, `src/pages/RegisterPage.tsx`, `src/pages/RegisterDetailsPage.tsx`, `src/pages/ChangePasswordPage.tsx`, and `src/pages/VerifyPage.tsx` with Supabase Auth (including real email OTP / MFA, password reset, and storage uploads) when the backend is ready.
- **Resident portal data is in-memory demo state.** The dashboard starts from the seed values in `src/data/dashboard.ts` (₱1,500 balance, 10 seed reservations — 1 Approved, 2 In review, 3 Completed, 3 Cancelled and 1 Rescheduled, led by RSV-0241 Clubhouse · 24 October · Family gathering · 30 guests — 3 document requests, 3 unread updates, and the three R01 activity rows: RSV-0241 Approved, DOC-0108 In review, CON-0082 In progress) on every page load. Payments are simulated (no transaction is processed), facility availability follows simple weekday rules in `getDayStatus` (Sundays closed, Clubhouse booked Saturdays, Covered Court Wed / Sat, Swimming Pool Mon, Multi-purpose Court Fri / Sat), and new bookings, document requests, concerns, forum posts, notification read states, and the business listing live only until reload. Profile edits, e-mail / SMS preferences, and password changes are preview-only; the account name and e-mail are written back to the demo session in `localStorage` / `sessionStorage`. Replace these handlers in `src/pages/DashboardPage.tsx` and `src/components/dashboard/CommunityViews.tsx` with real API calls when the backend is ready.
- **Admin portal data is in-memory demo state.** `src/data/admin.ts` seeds 4 advertisement submissions (2 Pending review, 1 Updated details received, 1 Published), 12 notifications (3 unread: 4 Advertisements, 3 Residents, 2 Reservations, 3 Requests & concerns), 3 activity rows, 8 residents (6 Verified, 2 Pending verification), 4 reservations, 4 payments, 4 document requests, 3 concerns and 3 forum discussions on every page load. Publishing ads, verifying residents, approving reservations, advancing documents/concerns and hiding posts only last until reload. Replace the handlers in `src/pages/AdminDashboardPage.tsx` with real API calls when the backend is ready.
- **Social links** are placeholders. Add the official SDHAI URLs to `SOCIAL_LINKS` in `src/data/content.ts`; once `href` is set, the footer renders a real link.
- **Contact details and office hours** live in `CONTACT` in `src/data/content.ts`. Office hours were not present in the export, so they are sample values — confirm them with the HOA office.
- **Properties** are sample listings (`PROPERTIES` in `src/data/pages.ts`): prices, specs, descriptions, and features are illustrative. The detail page CTA opens a pre-filled email to the HOA office.
- **Businesses** are sample advertisements (`BUSINESSES` in `src/data/pages.ts`): owners, offerings, and descriptions are illustrative, and all three cards reuse `/assets/hero-community.jpg` as the artwork photo. Swap in the official subdivision archway photo (e.g. `public/assets/community-gate.jpg`) and update the `image` fields when available.
- **About SDHAI** — the welcome paragraphs and contact card come from the export; the Mission, Vision, Values, and office visit copy are sample content pending SDHAI approval, since the export was truncated.
- **Account Terms** — copy matches the export (“Draft for SDHAI approval”); “Back to registration” opens `#/register`. The residency verification step on the confirmation screen is sample copy pending SDHAI workflow confirmation.
- **Property visual** is illustrative; replace `/public/assets/hero-community.jpg` or wire the cards to live listings later.
- **Logo** is a vector recreation of the SDHAI seal (`src/components/Logo.tsx`). Swap in the official seal file if the association provides one.

## Credits

- Hero / community photo: [“An American suburb”](https://www.flickr.com/photos/87913776@N00/4006681320) by [futureatlas.com](https://www.flickr.com/people/87913776@N00), licensed under [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), sourced via Openverse / Wikimedia Commons.
- Icons: [Lucide](https://lucide.dev/).
- Fonts: [Inter](https://rsms.me/inter/) and [DM Sans](https://fonts.google.com/specimen/DM+Sans) via Fontsource.
