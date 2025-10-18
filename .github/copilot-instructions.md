## Quick orientation

This is a small React + Vite single-page app (SPA) that renders an e-commerce UI using MUI (Material UI) components.

- Entry: `src/main.jsx` -> renders `src/App.jsx`.
- Routes: defined in `src/App.jsx` (/, /products, /product/:id, /cart).
- UI pieces: `src/components/*` (header), `src/pages/*` (screens), `src/Footer.jsx`.

Dependencies to know: `react`, `react-dom`, `react-router-dom` (v7 API), `@mui/material` + emotion, and `axios` (available but not yet wired to data).

## Big picture & how data flows

- The app is client-only; there is no backend server in the repo. Sample product data is hard-coded inside `src/pages/Products.jsx` and `src/pages/ProductDetails.jsx`.
- Routing-centric flow: navigation (Navbar) -> route renders a page component -> page may read local arrays or call an API (not implemented). If you add network calls, centralize them under `src/services` or `src/api` and return plain objects.

## Project-specific patterns and conventions

- File extensions: JSX components use `.jsx` (not .tsx).
- Styling: mix of MUI `sx` props and small CSS files (e.g. `src/components/NavbarCss.css`, `src/index.css`). Prefer `sx` for new components unless you need global CSS.
- Routing: uses `BrowserRouter` with `Routes` / `Route` (see `src/App.jsx`). Use `Link` for internal navigation (see `src/components/Navbar.jsx`).
- Hard-coded demo data: when adding API integration, provide a fallback to the existing arrays so local dev continues to work.

## Build / dev / lint workflows

- Install: `npm install` (or `pnpm`/`yarn` if you prefer; package.json uses npm scripts).
- Run dev server (HMR): `npm run dev` (starts Vite). On Windows PowerShell use: npm run dev
- Build for production: `npm run build` -> outputs to `dist/` via Vite.
- Preview production build: `npm run preview`.
- Lint: `npm run lint` runs ESLint (config file: `eslint.config.js`).

## When modifying routes or adding pages

- Add new page components into `src/pages/` and add a matching `<Route path="/your-path" element={<YourPage/>} />` in `src/App.jsx`.
- If the page needs to fetch products by id, follow the pattern in `src/pages/ProductDetails.jsx` (useParams to read :id).

## Examples the agent can act on (concrete tasks)

- Implement remote products fetch: create `src/services/products.js` that exports `async function getProducts(){ return axios.get('/api/products') }`. Update `src/pages/Products.jsx` to call it in useEffect and fall back to the local `products` array on error.
- Add a cart state: add a minimal context provider `src/contexts/CartContext.jsx` that stores items and wrap `<App />` provider in `src/main.jsx`.

## Files to inspect for implementation details

- Routes and app layout: `src/App.jsx`
- Navbar / navigation: `src/components/Navbar.jsx` and `src/components/NavbarCss.css`
- Product list & sample data: `src/pages/Products.jsx`
- Product detail lookup: `src/pages/ProductDetails.jsx`
- Global CSS and entry point: `src/index.css`, `src/main.jsx`

## Do not assume

- There is no backend present in this repo. Do not create server-side code in this workspace unless instructed.
- No automated tests are present; avoid creating large test suites unless requested.

If anything is unclear or you want the file to include additional examples (hooks, context, or specific axios patterns), tell me which area to expand.
