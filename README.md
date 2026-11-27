# Hearth Ledger

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/zth83326-sketch/household-budget-site/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/zth83326-sketch/household-budget-site/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

An original household budget site for the Rivera family, November 2026. Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards

Hearth Ledger shows one household's money at a glance: what came in, what
went out, what is left, and what the family is saving for. Everything is
real figures that add up, and every control on the site works.

## What it covers

- **Dashboard** — income, spending, savings and safe-to-spend for the month,
  a spending-by-category chart, income vs spending for the last six months,
  upcoming bills, and recent transactions.
- **Transactions** — all 43 November purchases, with search, category and
  month filters, and add / edit / delete. The dashboard, budgets and
  insights update as transactions change.
- **Budgets** — a monthly limit for each of nine categories, with spent,
  remaining and a progress bar, plus a spending-pace note for the month.
- **Goals** — four savings goals with progress and contributions.
- **Insights** — movers against October, top merchants, weekly spending,
  and three money tips tied to this family's own numbers.

## Run it

Serve `app/` with any static HTTP server, for example:

```sh
node serve.ts
```

Then open http://localhost:8080 in a browser, on a desktop or a phone.
The site loads nothing from the network and keeps its data in the
browser's local storage; a reset button restores the seed figures.

## Layout

- `app/` — the site itself: `index.html`, `style.css`, `data.js` (seed
  figures), `charts.js` (hand-rolled SVG charts), `views.js` (one render
  function per page), `main.js` (hash router, state and persistence).
- `screenshots/` — four screenshots of the site.
- `main.ts` — the hand-in program: copies `app/` and `screenshots/` to
  the output directory and writes `dossier.json`.
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged.

## Figures

November 2026: income $7,850 (Maya $4,600 + Luis $3,250), spending
$5,214, saved $2,636, safe to spend $236. Total budget $5,410, $196
under budget with four days left in the month.
