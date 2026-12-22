# Pro Desk terminal redesign (December 2026)

Base: the live site, Worker version `a60c1f28` (branch `live-current`). The server source in this branch was rebuilt and compared with the deployed Worker bundle: identical apart from the source map comment.

## Different from live
- `public/assets/pro-desk.css`: terminal styles. Every rule is prefixed with `:is(html,#sl)` so it outranks the older inline theme styles. Keep the prefix on new rules.
- `public/terminal.html`: labels, and the rebuilt script reference.
- `src/terminal.js` and the built `public/assets/terminal-*.js`:
  - order button and liquidation note text
  - `/terminal?open=markets&symbol=ETH-USD` now opens that market (used by "Try a demo trade")
- `scripts/check.test.mjs`: the two home page tests now describe the current home page.

The home page (`index.html`, `home-v3.css`), `stats.html`, server code and `wrangler.json` match live.

## Fixed
- Squeezed % and leverage buttons, white Degen checkbox, chrome slider.
- 24h change was always red, even when the price was up.
- Phone: broken full order sheet, dimmed chart, cut-off balance.
- Tablet: clipped market bar and account button.

## Checked
Local copy with sample prices at 1440, 1280, 1040, 820, 390 and 360 px. Logged out and logged in: new Shadow ID, market order, sealed receipt, open position, Degen on and off.

## Not checked
Real Hyperliquid data with this build, Safari/iOS, closing a trade, History and PnL cards. Pop-up windows keep their earlier look.
