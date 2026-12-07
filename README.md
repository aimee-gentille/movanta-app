# MOVANTA — Frontend

Smart cargo & transport matching for Rwanda and East Africa.
One website, two dashboards: **Customers (shippers)** and **Vehicle owners (transporters)**, plus live GPS tracking on a map.

**Stack:** React 18 · Vite · Tailwind CSS · React Router · Leaflet (map) · Lucide icons

---

## What's inside

| Area | Route | What it does |
|---|---|---|
| Landing page | `/` | Hero with quick search, how it works, two sides, AI features, live tracking, fleet types, CTA |
| Log in / Sign up | `/login`, `/register` | Choose role: *Ship cargo* or *Drive & earn* |
| **Customer dashboard** | `/customer` | Stats, live shipment map, AI tip, recent bookings |
| Ship cargo | `/customer/request` | Cargo form → AI-ranked matches → booking confirmation |
| My bookings | `/customer/bookings` | All / Active / Delivered |
| Live tracking | `/customer/track/:id` | Full-screen map, moving truck, driver card, trip timeline |
| AI assistant | `/customer/assistant` | Chat: "2 tons from Kigali to Huye" → offers |
| **Owner dashboard** | `/owner` | Earnings, return-load suggestion, active trip map, fleet status |
| Load board | `/owner/loads` | Available cargo, return-trip matches, accept / counter-offer |
| Live trip | `/owner/trip` | Share location (real GPS), mark pickup → delivered |
| My fleet | `/owner/vehicles` | Vehicle cards, add vehicle with documents |

All data is sample data in `src/data/mock.js` until the backend exists.

---

## Step-by-step: how this frontend is built

### Step 1 — Install the tools
- Install **Node.js 20+** (nodejs.org) and **VS Code**.
- Check: `node -v` and `npm -v`.

### Step 2 — Run this project
```bash
cd movanta-app
npm install
npm run dev
```
Open the link shown (usually http://localhost:5173).

*(To create the same project from zero instead: `npm create vite@latest movanta-app -- --template react`, then Step 3.)*

### Step 3 — Add the libraries
```bash
npm i react-router-dom@6 leaflet@1.9.4 react-leaflet@4.2.1 lucide-react
npm i -D tailwindcss@3 postcss autoprefixer
npx tailwindcss init -p
```

### Step 4 — Set up the brand (Tailwind)
`tailwind.config.js` holds the brand system — change colours here once and the whole site updates:
- `navy #0B2350` (trust, sidebar, dark sections)
- `brand #1557E0` (actions, links, route line)
- `sun #F9C22E` (highlights, primary CTA on dark)
- Font: **Plus Jakarta Sans** (loaded in `index.html`)

`src/index.css` defines reusable classes: `.btn-primary`, `.btn-sun`, `.card`, `.input`, `.label`, `.chip`, `.h2`…

### Step 5 — The logo
`src/components/Logo.jsx` — an **"M" drawn as a route line** ending at a **yellow destination point**: movement + arrival, in one mark. It scales from favicon (`public/favicon.svg`) to the sidebar.
- `<Logo />` dark text · `<Logo light />` on dark backgrounds · `<LogoMark />` icon only.

### Step 6 — Folder structure
```
src/
  components/   Logo, TrackingMap, ui (StatCard, Status, Modal, Segmented, Avatar)
  layouts/      DashboardLayout (sidebar on desktop, bottom tabs on mobile)
  hooks/        useTrip (moves the truck along the route)
  data/         mock.js (towns, routes, transporters, bookings, matching logic)
  pages/        Landing, Auth
    customer/   CustomerHome, NewRequest, Bookings, Track, Assistant
    owner/      OwnerHome, LoadBoard, LiveTrip, Vehicles
  App.jsx       all routes
```

### Step 7 — Routing (one website, two dashboards)
`src/App.jsx` defines public pages and two nested route groups, `/customer/*` and `/owner/*`. Both use the same `DashboardLayout` but receive their **own menu** (`customerNav`, `ownerNav`). The login page sends the user to the right dashboard based on the role they pick.

We use `HashRouter` (URLs like `/#/customer`) so the site works on any static host with no server config. Switch to `BrowserRouter` later if your host supports rewrites.

### Step 8 — Responsive design
- Mobile-first Tailwind classes: `sm:` (640px), `md:` (768px), `lg:` (1024px), `xl:` (1280px).
- Dashboards: **sidebar ≥ 1024px**, **bottom tab bar on phones**.
- Tracking page: **side panel on desktop**, **bottom sheet on mobile** (like Uber/Bolt).
- Test with Chrome DevTools → device toolbar (iPhone, Galaxy, iPad).

### Step 9 — The tracking map
`src/components/TrackingMap.jsx` uses **Leaflet + free OpenStreetMap/CARTO tiles** (no API key, no cost to start). It draws:
- the full route (grey dashed), the part already travelled (blue),
- pickup **A** and delivery **B** pins, and a pulsing **truck** marker.

**Want Google Maps instead?**
1. Create a key in Google Cloud Console → enable *Maps JavaScript API* (needs billing).
2. `npm i @vis.gl/react-google-maps`
3. Replace `<MapContainer>` with `<APIProvider apiKey={import.meta.env.VITE_GOOGLE_MAPS_KEY}><Map …><AdvancedMarker position={…} /></Map></APIProvider>`.
4. Put the key in `.env` as `VITE_GOOGLE_MAPS_KEY=…` (never commit it).

### Step 10 — Real live tracking (when the backend exists)
Right now `useTrip` **simulates** the truck moving. For real tracking:
1. **Driver's phone** (Owner → Live trip → *Share live location*) already calls `navigator.geolocation.watchPosition` — send each position to your server.
2. **Server** stores the latest position per trip and broadcasts it (WebSocket / Socket.IO, or Firebase Realtime Database).
3. **Customer's Track page** subscribes to that trip and passes the live `[lat, lng]` to `<TrackingMap position={…} />`.

### Step 11 — AI features (frontend side)
- **Matching & price:** `findMatches()` in `mock.js` scores vehicles on route fit, return-trip savings (−25%), rating and capacity use. Later this becomes an API call: `POST /api/matches`.
- **Assistant:** `Assistant.jsx` uses simple rules. Later, call your AI endpoint (e.g. Claude API through your backend) and render its answer the same way.

### Step 12 — Connect the backend (next phase)
Replace each import from `data/mock.js` with API calls (e.g. with `fetch` or TanStack Query):
| Screen | Endpoint |
|---|---|
| Login / Register | `POST /auth/login`, `POST /auth/register` |
| Ship cargo | `POST /requests`, `GET /requests/:id/matches` |
| Book | `POST /bookings` |
| Bookings | `GET /bookings?role=customer` |
| Tracking | `GET /trips/:id` + WebSocket `trip:position` |
| Load board | `GET /loads`, `POST /loads/:id/accept` |
| Fleet | `GET /vehicles`, `POST /vehicles` (with document upload) |
| Payments | Mobile Money (MTN MoMo / Airtel Money APIs) |

### Step 13 — Build and deploy
```bash
npm run build      # creates /dist
npm run preview    # test the production build
```
Deploy `/dist` free on **Vercel**, **Netlify** or **Render** (static site). Connect your GitHub repo and it redeploys on every push.

---

## Suggested build order (if you're rebuilding it yourself)
1. Tailwind + brand colours + logo
2. Landing page (section by section, top to bottom)
3. Auth page with role choice
4. Dashboard layout (sidebar + bottom tabs)
5. Customer: Overview → Ship cargo → Bookings
6. Tracking map component → Track page
7. Owner: Overview → Load board → Live trip → Fleet
8. AI assistant
9. Polish on phone sizes, then deploy
