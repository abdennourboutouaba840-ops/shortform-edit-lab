# Shortform Edit Lab
Responsive short-form video editing service website.

## Cloudflare Pages deployment
1. Connect this repository to Cloudflare Pages.
2. Framework preset: None. Build command: leave empty. Build output directory: `/`.
3. Create a Cloudflare D1 database and bind it as `DB`.
4. Apply `migrations/0001_create_orders.sql` to the D1 database.
5. Test the project request form; it must return a saved order reference.

No checkout is integrated. Payment terms are confirmed manually before work starts.
