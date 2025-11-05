🧠 Global Quant Strategy Lab

A modern sandbox for exploring global quantitative trading strategies

🚀 Overview

The Global Quant Strategy Lab is a research-oriented web application built with Next.js, TypeScript, and Tailwind CSS. It allows traders, analysts, and students of quantitative finance to load historical market data, test cross-asset trading strategies, and visualize risk-adjusted performance across regions.

This project demonstrates how generative AI tools (like Claude and GPT-5) can accelerate real quant system design — turning a high-level idea into a fully working lab environment in hours, not weeks.

🎯 Features

Data Uploads & Samples – Upload your own CSVs or use bundled global datasets (SPY, EZU, EWJ, EURUSD, USDJPY, GOLD).

Quant Strategies

Time-Series Momentum (TSMOM) – Trend-following logic with 200-day moving average.

Cross-Sectional Momentum (XSMOM) – 12-1 lookback, long winners / short losers.

Volatility Targeting – Normalizes portfolio risk to a fixed annualized vol target.

Performance Metrics

CAGR, Annualized Volatility, Sharpe Ratio, Max Drawdown, Hit Rate, Turnover.

Visualization Dashboard

Equity curve, drawdown chart, and per-asset contribution analysis.

Exports

CSVs for daily PnL and positions

Markdown Research Note for documentation or publication

🧩 Tech Stack
Layer	Technology	Purpose
Frontend	Next.js 14 + TypeScript	Modern, fast web application
Styling	Tailwind CSS	Clean, responsive UI
Charts	Recharts	Visual analytics
Parsing	Papaparse	Fast CSV ingestion
Testing	Jest + ts-jest	Unit tests for returns, drawdowns, and stats
⚙️ Installation & Run
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Visit the app
http://localhost:3000


For production:

npm run build
npm start

🧪 Testing
npm test


Runs Jest-based unit tests for portfolio utilities and strategy functions.

📈 Example Workflow

Upload or select sample data.

Choose strategy (e.g., Time-Series Momentum).

Configure parameters — moving average length, target vol, transaction costs.

Click Run to backtest.

Review equity, drawdown, and contribution charts.

Export the Research Note to document your findings.

🗺️ Future Roadmap

Equal-risk weighting by region

Carry factors for FX

Regime filters (e.g., volatility regime or rate trends)

Walk-forward robustness analysis

Backend API for live data ingestion

🧾 License

MIT License © 2025

✍️ Author

Rhonda Melo / MelOrchid
Pioneering generative AI for compliance and digital identity; exploring creativity and form as the artist MelOrchid.
