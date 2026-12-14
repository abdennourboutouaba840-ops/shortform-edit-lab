# Shortform Edit Lab

A responsive landing page and order-intake site for a short-form video editing service.

## Current customer flow

- `/` — official homepage.
- `/offer` — founding-customer offer and order form.
- Free trial requests are saved for manual review.
- Paid requests are saved, then redirected to `/pay?orderId=...` for PayPal Checkout.
- `/admin` — private order dashboard login.
- `/admin/dashboard` — lists the latest 100 orders.

The site currently collects briefs and payments. Video editing, rendering, revisions, and delivery are handled manually by the service operator; there is no automated video-rendering engine or automatic subscription renewal.

## Cloudflare Pages setup

Connect this repository to Cloudflare Pages with:

- Framework preset: None
- Build command: leave empty
- Build output directory: `/`
- Production branch: `main`

### D1 database

Create or select the D1 database and add a binding:

- Variable name: `DB` (case-sensitive)
- Database: your project database (currently named `shortform`)

Apply both SQL migrations to the same D1 database, in order:

1. `migrations/0001_create_orders.sql`
2. `migrations/0002_add_order_rate_limits.sql`

Apply migrations to the Production database. If using a separate Preview database, apply them there too.

### Production secrets

In Pages → Settings → Variables and Secrets, configure these as encrypted secrets for Production:

- `PAYPAL_CLIENT_ID` — PayPal REST app Live client ID.
- `PAYPAL_CLIENT_SECRET` — matching PayPal Live secret.
- `ADMIN_API_TOKEN` — a long, random private token used to access `/admin`.

Do not put secret values in source code, commit them to GitHub, or share them in chat. The checkout code uses PayPal Live endpoints; Sandbox credentials will not work.

After changing bindings or secrets, trigger a new Production deployment.

## Release checks

1. Open `/` and confirm the homepage loads.
2. Open `/offer` and confirm the homepage link returns to `/`.
3. Submit a free trial using a test email and verify the order appears in `/admin/dashboard`.
4. Verify PayPal Live checkout only after confirming the Live credentials and account eligibility. Do not make a real charge merely as a test.
5. Confirm order status changes to `paid` only after PayPal capture verification.

## Operational notes

- Orders and customer contact details are stored in D1. Restrict dashboard access and protect the admin token.
- Promotional prices are one-time payments; there is no automatic recurring billing.
- Do not promise delivery times or automated editing until a real editing workflow and capacity are in place.
