# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- **Dev server:** `npm run dev` (Vite HMR)
- **Build:** `npm run build` (runs `tsc -b && vite build`)
- **Lint:** `npm run lint` (ESLint with typescript-eslint + react-hooks + react-refresh)
- **Preview production build:** `npm run preview`

## Architecture

Single-page React 19 + TypeScript app built with Vite.

The app is a Cairo monthly budget planner for a family of 2 (Zone Diet + CrossFit lifestyle).

- `src/main.tsx` — React root entry
- `src/App.tsx` — Wrapper that renders `CairoBudgetPlanner`
- `src/types.ts` — `BudgetItem`, `Category`, `ItemState` interfaces
- `src/data/categories.ts` — `CATEGORIES` constant, `USD_RATE`, `EGP()` helper
- `src/CairoBudgetPlanner.tsx` — Main component: state management, useMemo calculations, composes child components
- `src/CairoBudgetPlanner.module.css` — Root/header/layout styles
- `src/components/Toggle/` — Toggle switch component
- `src/components/QtyControl/` — Quantity +/− control
- `src/components/SummaryCards/` — 3-card summary grid (Total Spend, Remaining with salary input, Daily Protein)
- `src/components/SpendingBar/` — Horizontal spending breakdown bar + legend
- `src/components/CategorySection/` — Expandable category card with item rows (uses Toggle + QtyControl)
- `src/components/Footer/` — Footer tips and disclaimer

All budget data (categories, items, prices) is defined in `src/data/categories.ts`. Prices are in EGP with a hardcoded `USD_RATE = 50`.

## Key Conventions

- TypeScript strict mode enabled (`noUnusedLocals`, `noUnusedParameters`, `erasableSyntaxOnly`)
- Styling via CSS Modules (`.module.css` files co-located with components)
- Dark theme (slate color palette: `#0f172a` background, `#1e293b` cards)
- Fonts loaded via Google Fonts CDN link in JSX: DM Sans + Space Mono
