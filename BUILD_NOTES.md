# Hearth Ledger — Build Notes

Original household budget site for the Rivera family, November 2026.
Built 2026-11-27. Static files under `app/`, no build step, no network
requests (system fonts only, no external URLs, no fetch/XHR/eval/cookies).

## Totals check (all computed from the seed data, verified in Node)

- Income: $7,850 (Maya $4,600 + Luis $3,250)
- Spending: $5,214 across 43 transactions (Nov 1–26, 2026)
- Saved: $7,850 − $5,214 = $2,636 (34% of income)
- Safe to spend: $236 (after the $2,400 already moved to savings)
- Category spent (sums to $5,214): Housing $1,850, Groceries $820,
  Dining Out $365, Transport $310, Utilities $245, Kids & School $415,
  Health $225, Entertainment $198, Shopping $786
- Total budget $5,410 → $196 under budget
- October comparison sums to $5,050 (Groceries +12%, Dining Out −18%)
- Weekly spending: $2,500 / $1,172 / $1,000 / $542 = $5,214
- Goals: Emergency $6,000/$10,000 · Vacation $1,850/$2,400 ·
  Sofa $720/$1,200 · College $2,300/$5,000

## Files

- `app/index.html` — shell, top nav + footer nav on every view
- `app/data.js` — seed data only
- `app/charts.js` — hand-rolled SVG (donut, 6-month bars, weekly bars, progress bars)
- `app/views.js` — renderDashboard / renderTransactions / renderBudgets /
  renderGoals / renderInsights
- `app/main.js` — hash router, localStorage (`hearth-ledger-v1`), add/edit/
  delete transaction, edit budget limit, goal contributions, filters/search,
  reset-to-seed
- `app/style.css` — responsive, single-column phone layout under 640px
- `main.ts` / `serve.ts` — written for this entry (Node stdlib only)
- `vendor/makefun-frontend.ts` — copied unchanged from the kit starter
  (the only copied file); every other file was written fresh for this entry
- `shots.json` — the 4 screenshots below

## Screenshots (all inspected visually, text legible, nothing empty)

1. `1-dashboard.jpg` — 1280×800, 96,729 B — Dashboard: 4 summary cards,
   category donut + legend, 6-month income-vs-spending bars
2. `2-transactions.jpg` — 1280×800, 82,670 B — Transactions: add form,
   filters, full table (43 rows), filtered total
3. `3-budgets.jpg` — 1280×800, 102,073 B — Budgets: pace note + 9 category
   cards with progress bars and Edit limit buttons
4. `4-dashboard-phone.jpg` — 390×844, 43,125 B — Dashboard on a phone:
   single column, wrapped nav, 2-up stat cards

All four are ≤ 256 KiB, long side ≤ 1280, short side ≥ 360.

## Verification done

- `python3 -m http.server`: all 6 app files return 200, unknown path 404
- `node --check` clean on all four app JS files
- All five views rendered in headless Chromium and checked with
  `--dump-dom` (Goals + Insights) and screenshots (Dashboard,
  Transactions, Budgets, phone)
- Node render tests: 20/20 checks pass (totals, 43 rows, filters return
  10 rows for "freshmart" and for Groceries, goal amounts, movers +12%/−18%)
- `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts` — exit 0;
  `out/dossier.json` exists (schema makefun/dossier/v1, cover 0, 4 images),
  `out/app` (6 files, 52,920 B) and `out/screenshots` complete.
  First load: 6 files, 15,945 bytes gzip-9 — well under the caps.
- `node serve.ts --port 8080` serves the site (200, "Hearth Ledger")

## Known defects / notes

- Screenshots are viewport captures (800 px tall): the dashboard and
  budgets pages scroll further (bills, recent transactions, lower budget
  cards), which is normal page content, not missing content.
- The search box on Transactions re-renders the list on each keystroke;
  focus and caret position are restored after each render.
- Housing sits exactly at its $1,850 limit, so it shows an "At limit"
  flag (not "Over budget") — correct, by design.
- The Goals "fully funded" state (0 months left) is implemented but no
  seed goal is fully funded yet.
- Screenshots were taken with the Playwright Chromium binary
  (`~/.cache/ms-playwright/chromium-1255/`), because the Meta Chromium
  at `/opt/meta-chromium/chrome` refuses to start headless in this VM
  ("Hatch WebGL domain policy is required for browser startup").
- NOT submitted to make.fun, no GitHub repo created, no wallet touched.
