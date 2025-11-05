# Global Quant Strategy Lab

A modern research sandbox to load global assets, run simple robust quant strategies, and visualize results.

## Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:3000

### Features
- CSV upload + bundled samples (SPY, EZU, EWJ, EURUSD, USDJPY, Gold)
- Strategies: cross-sectional momentum (12-1), time-series momentum (200d MA), volatility targeting
- Risk metrics: CAGR, Annualized Vol, Sharpe, Max Drawdown, Hit Rate, Turnover
- Visuals: equity, drawdown, per-asset contribution
- Exports: CSV (PnL/positions) and Markdown Research Note

### Scripts
- `npm run dev` – start Next.js dev server
- `npm run build` – production build
- `npm start` – start production server
- `npm test` – run unit tests (Jest)
- `npm run lint` – lint code
- `npm run format` – prettier

### Notes
This is a client-side MVP for demo purposes (no external data fetching). CSV schema in `DATA_SCHEMA.txt`.
