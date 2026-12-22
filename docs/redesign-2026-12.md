# Premium redesign (December 2026)

Styling and layout only. No trading maths, API, auth, anchoring or routes changed.

## Files

- `public/assets/pro-desk.css` – Pro Desk terminal styles. Every rule is prefixed with `:is(html,#sl)` so it outranks the older inline theme styles in `terminal.html` (same weight as one extra ID). Keep the prefix on new rules.
- `public/assets/home-premium.css` – new premium layer for the home page, loaded after `home-products.css`. Same prefix rule.
- `public/index.html` – loads Cormorant Garamond + Inter and `home-premium.css`; adds a "How it works" button; feature icons are now numerals I–IV; "Trading duels" renamed "Trading challenges".
- `public/terminal.html` – leverage chips use `×`; "Max win · 25× cap" and "Open fee 0.01%" labels; footer note no longer bold; points at the rebuilt terminal bundle.
- `src/terminal.js` – display text only: the liquidation note is now an amber callout (distance %, collateral at risk, small bar) and the order button reads "Long BTC · 20× · $2,000" (no ▲/▼). Rebuilt with `npm run build:terminal`.

## Terminal changes

- Header tabs use a thin underline; mark price is large mono.
- Order book: asks red, bids green, softer depth bars.
- Order panel: Long/Short pill, Market/Limit text tabs, underline collateral input, equal-width % and leverage chips, thin slider with flat thumb, wing graphic hidden, Degen challenge and TP/SL as matching toggle rows, plain summary rows, amber liquidation callout, pale pill order button.
- Positions bar flattened; market picker popover flattened (hairline rows, text filter tabs).
- Phone: fixed the full order sheet (blocks were laid out side by side and hidden fields such as Limit price, TP/SL and Refill were showing). Bottom tab bar highlight simplified.

## Checked

- `npm test` passes (25/25).
- Local preview at 1440, 1280 and 390 px wide with mocked Hyperliquid data: terminal, limit + TP/SL state, market picker, phone order sheet, home page. No console errors.

## Not checked

- Logged-in states (open positions, history, PnL cards), Degen mode on, modals (leaderboard, login, learn) – these keep their previous look.
- Real Hyperliquid data and real devices (Safari/iOS).
