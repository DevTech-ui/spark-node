# Assist Node

Assist Node is a marketplace for premium, fully-coded web templates — Angular 18 (SSR) frontend,
Node/Express API, MongoDB. Original glassmorphism + gradient design system, dark/light mode,
scroll animations, and SEO-friendly per-route metadata.

## Structure

```
SparkNode/
├── frontend/   Angular 18 app (standalone components, SSR, Tailwind CSS)
└── backend/    Express API + MongoDB (Mongoose)
```

## Frontend

```bash
cd frontend
npm install
npm start            # ng serve — http://localhost:4200
npm run build        # production build + prerendering, output in dist/frontend
```

- `src/app/core` — services (`ThemeService`, `SeoService`, `AuthService`, `ProductService`, `CheckoutService`, `CheckoutModalService`, `SquareService`, `ContactService`) and the auth HTTP interceptor.
- `src/app/shared` — reusable UI primitives (`sn-button`, `sn-glass-card`, `sn-badge`, `sn-navbar`, `sn-footer`, `sn-icon`, `sn-theme-toggle`, `sn-product-card`, `sn-checkout-modal`) and the `snReveal` scroll-animation directive.
- `src/app/pages` — one folder per route, each lazy-loaded via `app.routes.ts`.
- `src/environments` — `apiUrl` / `siteUrl` per environment.

Dark/light mode persists to `localStorage` and respects `prefers-color-scheme` on first visit.
Reduced-motion users automatically get animations disabled (see `styles.scss`).

### Prerendering

`/why-sparknode`, `/about`, `/contact`, `/login`, `/register`, and `/checkout/success|cancelled`
are static-prerendered at build time (see `prerender-routes.txt` + the `prerender` option in
`angular.json`). `/` and `/templates` are deliberately **excluded** and served via per-request SSR
instead, because they render live product data from MongoDB — prerendering them would bake in a
stale (or backend-offline) snapshot at build time.

## Backend

```bash
cd backend
cp .env.example .env   # then fill in MONGODB_URI and JWT_SECRET
npm install
npm run dev             # nodemon — http://localhost:5000
npm run seed             # upserts the demo template catalog into MongoDB
```

Requires a running MongoDB instance (local `mongod`/service or a hosted cluster URI). Run
`npm run seed` once so `/templates` has products to display.

### API

| Method | Route                      | Auth | Description                                     |
| ------ | --------------------------- | ---- | ------------------------------------------------ |
| POST   | `/api/auth/register`        | –    | Create account, returns JWT                       |
| POST   | `/api/auth/login`           | –    | Sign in, returns JWT                               |
| GET    | `/api/auth/me`              | ✓    | Current user profile                               |
| POST   | `/api/contact`              | –    | Submit contact form                                |
| POST   | `/api/newsletter`           | –    | Subscribe an email                                 |
| GET    | `/api/products`             | –    | List templates (optional `?category=`)             |
| GET    | `/api/products/:slug`       | –    | Single template detail                             |
| POST   | `/api/checkout/order`       | –    | Create a pending order for a template               |
| POST   | `/api/checkout/pay`         | –    | Charge a Square payment token, mark the order `paid` |
| GET    | `/api/orders/:id`           | –    | Look up an order's status                          |
| POST   | `/api/webhooks/square`      | –    | Square webhook — finalizes async payment updates     |

Checkout is guest-only (email + country, no login required), and processes real payments through
**Square** (no Stripe). The flow is two calls:

1. Step 1 of `sn-checkout-modal` collects email/country and calls `POST /api/checkout/order`, which creates a `pending` `Order` and returns its id.
2. Step 2 shows exactly **two payment buttons**, both rendered by Square's **Web Payments SDK** (loaded client-side from `web.squarecdn.com`, not an npm package):
   - **Google Pay** — `payments.googlePay(paymentRequest)`, attached to its own button container. Self-hides if the buyer's browser/device doesn't support it.
   - **Cash App Pay** — `payments.cashAppPay(paymentRequest, { redirectURL, referenceId })`. Square handles the device-appropriate UI itself: a **QR code overlay on desktop** for the buyer to scan with the Cash App mobile app, or an **in-place redirect into the Cash App app on mobile** — no extra code needed for either case.

   Either method produces a payment token (`sourceId`) client-side, which the modal immediately sends to `POST /api/checkout/pay`. That route is the only place real money moves — it calls Square's Payments API (`square.payments.create(...)`) and marks the order `paid`, `pending`, or `failed` based on the result.

`/api/checkout/pay` returns `503` until `SQUARE_ACCESS_TOKEN` is set in `.env` — wired but inert by
default. Once configured, add `SQUARE_LOCATION_ID` too (required for every payment). The webhook
is optional but recommended: Cash App Pay can settle asynchronously (the buyer approves on their
phone after the API call already returned), so `SQUARE_WEBHOOK_SIGNATURE_KEY` +
`SQUARE_WEBHOOK_NOTIFICATION_URL` let `/api/webhooks/square` catch the final status via Square's
`payment.updated` event.

**Setup** (all free in Square's Sandbox — no business verification needed to test):
1. Create an app at [developer.squareup.com/apps](https://developer.squareup.com/apps).
2. From the app's **Sandbox** tab, copy the **Sandbox Access Token** into `backend/.env` as `SQUARE_ACCESS_TOKEN`, and a **Sandbox Location ID** as `SQUARE_LOCATION_ID`.
3. Copy the **Sandbox Application ID** and the same Location ID into `frontend/src/environments/environment.ts` as `squareApplicationId` / `squareLocationId` — these are not secret, safe to ship in the frontend bundle.
4. Test with Square's sandbox test cards/flows (documented on the same dashboard) — no real money moves in Sandbox mode.
5. For the webhook, add a subscription to `payment.updated` under the app's **Webhooks** tab, pointing at `SQUARE_WEBHOOK_NOTIFICATION_URL`, and copy its **Signature Key** into `.env`.

## Running both together

Start MongoDB, then in two terminals:

```bash
cd backend && npm run dev
cd frontend && npm start
```

The Angular dev app calls the API at `environment.apiUrl` (`http://localhost:5000/api` by
default). Update `src/environments/environment.prod.ts` before deploying.
