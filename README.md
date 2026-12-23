# StylizeText — Fancy Unicode Text Generator

A clean, high-contrast, full-stack Fancy Text Generator built with **React (Vite)**, **Tailwind CSS**, **Lucide React**, and **Node.js + Express**.

Transform plain text into **114 unique Unicode font styles** across six categories (`Cool`, `Cursive`, `Bold`, `Gaming / Symbols`, `Glitch / Zalgo`, and `Small Caps`), preview them inside realistic Instagram and Gaming profile mockups, save favorites to `localStorage`, and copy with one click.

## Project Structure

```text
StylizeText/
├── client/                        # React + Vite + Tailwind CSS frontend
│   ├── src/
│   │   ├── api/
│   │   │   └── client.js          # REST API wrapper (uses VITE_API_URL)
│   │   ├── components/
│   │   │   ├── CategoryTabs.jsx   # Scrollable pill category filter tabs + Favorites
│   │   │   ├── Header.jsx         # Navbar with logo & Live Preview switch
│   │   │   ├── LivePreviewPanel.jsx # Instagram Bio & Gaming Profile mockup drawer
│   │   │   ├── StickyInputBar.jsx # Sticky backdrop-blur input with clear & char counter
│   │   │   ├── StyleCard.jsx      # One-click copy card with favorite & preview actions
│   │   │   └── Toast.jsx          # Floating Emerald Green confirmation toast
│   │   ├── hooks/
│   │   │   ├── useDebounce.js     # 150ms input debounce hook
│   │   │   └── useFavorites.js    # localStorage-backed favorites hook
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   └── vite.config.js
├── server/                        # Node.js + Express REST API
│   ├── src/
│   │   ├── config/
│   │   │   └── constants.js       # Port, categories, length & popular limits
│   │   ├── data/
│   │   │   └── unicodeMaps.js     # Astral-safe Unicode maps & combining helpers
│   │   ├── routes/
│   │   │   └── api.js             # Validation & REST route handlers
│   │   ├── utils/
│   │   │   ├── analyticsStore.js  # In-memory copy counter persisted to JSON
│   │   │   ├── transformers.js    # 60 style definitions across 6 categories
│   │   │   └── zalgo.js           # Seeded deterministic Zalgo/glitch generator
│   │   └── index.js               # Express app, CORS, JSON & error handling
│   ├── .env.example
│   └── package.json
├── .gitignore
└── README.md
```

## Features

- **114 Unicode Font Styles** across `Cool` (26), `Gaming / Symbols` (24), `Bold` (18), `Cursive` (17), `Glitch / Zalgo` (15), and `Small Caps` (14)
- **Dark Navy + Purple Theme** (`#0F172A` background, `#1E293B` cards, `#8B5CF6` / `#A78BFA` purple accents)
- **Sticky Input Bar** with backdrop blur, clear button, character counter, and `16px` mobile font size to prevent iOS Safari auto-zoom
- **Debounced Generation (`150ms`)** with instant default preview text (`"StylizeText"`)
- **One-Click Copy** anywhere on a card with instant Emerald Green `"Copied!"` feedback (2s) and floating toast notification
- **Live Profile Preview Drawer** with realistic **Instagram Bio** and **Gaming Profile** mockups
- **Favorites** saved locally in `localStorage` with a dedicated `Favorites` tab
- **Copy Analytics** tracking most-copied style IDs and highlighting the top 5 with a `Popular` badge

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/generate` | Accepts `{ text, category? }`. Returns array of `{ id, name, category, output }`. |
| `GET` | `/api/categories` | Returns the list of available categories. |
| `POST` | `/api/analytics/copy` | Accepts `{ styleId }` and increments its copy count. |
| `GET` | `/api/popular` | Returns the top 5 most-copied font style IDs. |
| `GET` | `/api/health` | Health check endpoint. |

## Getting Started

### Prerequisites

- **Node.js** 18+ (tested on v24)
- **npm** 9+

### 1. Install Dependencies

```bash
# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd ../client
npm install
```

### 2. Configure Environment Variables (Optional)

Both apps work out of the box with local defaults. To customize, copy the example files:

```bash
# server/.env
cp server/.env.example server/.env

# client/.env
cp client/.env.example client/.env
```

Default values:
- `server/.env`: `PORT=5000`, `CORS_ORIGIN=http://localhost:5173`
- `client/.env`: `VITE_API_URL=http://localhost:5000`

### 3. Run Locally

Open two terminals from the project root:

**Terminal 1 — Backend API**
```bash
cd server
npm run dev
```
Runs at `http://localhost:5000`.

**Terminal 2 — Frontend App**
```bash
cd client
npm run dev
```
Runs at `http://localhost:5173`.

### 4. Production Build

```bash
cd client
npm run build
npm run preview
```

```bash
cd server
npm start
```

## SEO & Deployment Configuration

StylizeText includes production-grade SEO out of the box:
- **Dynamic Meta Tags & Open Graph** via `react-helmet-async` (`client/src/components/SeoHead.jsx`)
- **JSON-LD Structured Data** (`WebApplication`, `FAQPage`, and `BreadcrumbList` schemas)
- **Programmatic SEO Landing Pages** via `react-router-dom`:
  - `/` — Main Fancy Text Generator (All styles)
  - `/instagram-fonts` — Instagram Bio Fonts Generator (`Cool` & `Cursive`)
  - `/gaming-names` — Stylish Gaming Name Generator (`Gaming / Symbols`)
  - `/cursive-text-generator` — Cursive & Calligraphy Fonts (`Cursive`)
  - `/glitch-text-generator` — Zalgo & Glitch Text Generator (`Glitch / Zalgo`)
  - `/bold-text-generator` — Bold & Fraktur Text Generator (`Bold`)
  - `/small-caps-generator` — Small Caps & Aesthetic Text Generator (`Small Caps`)
- **Static & Dynamic Crawl Files:** `client/public/robots.txt`, `client/public/sitemap.xml`, and dynamic Express endpoints `GET /sitemap.xml` & `GET /robots.txt`
- **Social Preview & Icons:** `client/public/og-image.png` (1200×630), `client/public/og-image.svg`, `client/public/favicon.svg`, and `client/public/apple-touch-icon.png` (180×180)

### Replacing the Placeholder Domain Before Deployment

Before deploying to production, replace `https://stylizetext.com` with your live domain in:
1. `client/.env` → set `VITE_SITE_URL=https://your-domain.com`
2. `server/.env` → set `SITE_URL=https://your-domain.com` (for dynamic `/sitemap.xml` and `/robots.txt`)
3. `client/public/robots.txt` and `client/public/sitemap.xml` (update the static fallback URLs)
4. Ensure your hosting provider serves `index.html` as a fallback for SPA client routes (e.g., `/instagram-fonts`, `/gaming-names`).

