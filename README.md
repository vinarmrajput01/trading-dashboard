# Pulse Trading Dashboard

A personal, front-end dashboard for a focused intraday equity scanner and options-flow analysis. Open `index.html` in a browser to use the interactive prototype.

## Deploy on GitHub Pages

The included GitHub Actions workflow deploys this static site after every push to `main`. In the GitHub repository, enable **Settings → Pages → Build and deployment → GitHub Actions**. The dashboard will then be published at `https://<your-github-user>.github.io/<repository-name>/`.

## What it measures

- **Equity Radar** ranks and caps the output at 10 stocks using price momentum, relative volume, trend persistence, VWAP behaviour and proximity to a breakout level.
- **Options Activity Map** combines option-chain OI and OI change, volume, delta, IV context, put-call ratio and max pain. A rapid-change flag appears when OI changes at least 8% or volume reaches 2.5× the comparison window.

## Integrating Fyers safely

Fyers credentials and access-token exchange must live in a server-side service, never in browser JavaScript. Build a small backend that:

1. Redirects to Fyers OAuth and exchanges the returned auth code for an access token.
2. Subscribes to Fyers Data WebSocket symbols for equities, NIFTY spot/futures and selected option strikes.
3. Fetches/normalizes option-chain data on a short interval, stores a previous snapshot, and calculates OI, volume, LTP and Greek deltas.
4. Exposes only normalized dashboard data to this UI (REST or your own WebSocket).

Suggested endpoints: `GET /api/scanner`, `GET /api/options/NIFTY`, and `WS /api/stream`. Store `FYERS_APP_ID`, `FYERS_SECRET_KEY`, `FYERS_REDIRECT_URI` and access tokens in the backend environment.

This prototype deliberately uses simulated data until that secure backend is in place.
