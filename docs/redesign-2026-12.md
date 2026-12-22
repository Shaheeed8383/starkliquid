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

## Live effects (22 December 2026)

- `public/assets/home-fx.js` (loaded by `index.html`): the living mask (WebGL, uses `shadow-depth.webp`), market streams drawn from real 24 hour Hyperliquid prices, and the "enter the shadow" transition. If prices fail, the streams stay hidden.
- `src/fx.js`: personal masks, light on the live price, danger mode and the holographic result card. `npm run build:terminal` inserts it into `src/terminal.js` at the `/*@fx*/` marker.
- Masks are made only from the name shown on screen. With Shadow mode on that is the daily codename, so a mask cannot link one day to the next. Do not base masks on the Shadow ID.
- Effects switch off when the device asks for reduced motion. Danger mode still shows its text and a steady red edge.

## Pop-ups, order book and sealed trades (22 December 2026)

- Pop-up styles live at the end of `public/assets/pro-desk.css`.
- Order book steps follow each coin's price. Hyperliquid groups the levels (`nSigFigs`, `mantissa`), so every step returns a full book.
- The sealed-trade moment runs when a full, sealed trade closes. A trade's fingerprint is made when it opens; the browser checks the revealed details against it first and shows nothing if they do not match. Liquidations and partial closes do not play it.

## Say or type a trade (22 December 2026)

- A "Say or type a trade" button sits above the chart (Ctrl/⌘ + K). The code is in `src/command.js`, which the build adds to `terminal.js`.
- It understands orders ("long eth 20x 100"), limits, take profit and stop loss, closing all or part of a trade, switching market and opening pages.
- It only fills in the normal order panel. Nothing is placed, closed or changed until the trader presses the confirm button. If the order changes after the card appears, it is refused.
- Leverage above 100× is refused with a message unless the Degen challenge is already on.
- Voice uses the browser's own speech recognition, is off until the trader agrees to a short notice, and can be turned off again. Some browsers send audio to their own servers. Stark Liquid never receives or stores it. Where voice is missing, typing still works.
- Tests: `scripts/command.test.mjs`. Voice was tested with a simulated microphone only, not with a real one.

## Live demo on the home page (22 December 2026)

- The still terminal drawing is replaced by `public/assets/home-demo.js`: real one-minute candles and live prices for BTC, ETH, SOL and HYPE from Hyperliquid.
- Visitors can open one practice long or short with $1,000 at 10x to 100x before signing up. It uses the terminal's liquidation, fee and profit rules.
- The trade exists only on the page. Nothing is sent to Stark Liquid or saved. "Try a demo trade" at the top now scrolls here; if prices cannot load, that link opens the terminal as before.
- Orders and closing pause when prices stop. Coming back to the tab checks whether the trade would have been liquidated meanwhile.
- Home page styles and scripts now get a new address with each change (`npm run build:terminal`).

## Galaxy, masks, chart lines and picker (22 December 2026)

- **Indicators menu:** the toolbar was hiding everything below it, so the menu opened unseen. It now shows, with on/off switches, and stays on screen at every size.
- **Market galaxy** (`src/galaxy.js`): every live market is a star. Size is 24h volume, colour is 24h change, and stars brighten when prices tick. Opens from the ✦ button, the market picker and the Observatory. It replaces the old nine-coin universe.
- **Market picker:** Volume, Hot, Gainers, Losers and A–Z, mini charts of the last day, arrow keys and Enter. Mini charts load only for rows on screen, at most 36 a minute.
- **Pull lines** (`src/chart-lines.js`): drag take profit and stop loss on the chart. Letting go saves through the existing `tpsl` request. Levels cannot be dropped past the price or liquidation.
- **Evolving masks** (`src/mask-rank.js`): 1 point per closed trade (up to 5 a day) and 5 points for a day that ends in profit, over the last 60 trading days. Ranks are worked out on the device and shown only to the owner, or on a card they share, so they cannot link daily codenames.
- **Liquidation moment:** the chart cracks and falls, and the mask shatters and rebuilds. Clicks pass through. It is skipped when reduced motion is on.

## Home page mood, watching mask and glass (22 December 2026)

- The hero mask's brightest point follows the pointer (or a touch), it blinks, narrows to crimson when BTC falls over ten seconds, and flashes when a button is pressed.
- The page takes a soft green or red light from BTC's real 24h change; under 0.1% it stays violet.
- "What does 100× feel like?" (`public/assets/home-break.js`) is a labelled example of a 1% move at 100×, 20× or 5×. The weekly count below it is real Hyperliquid data.
- Total traders is no longer shown on the home page. The Stats page still has it.
- Shared links use `og-shadow.jpg` (79 KB). It appears once the live site is updated.

## Shadow Zone and sound (22 December 2026)

- **Shadow Zone** (`src/shadow-zone.js`): loads seven days of real five-minute prices for the open market. For every moment in that week it measures how far the price went in the next hour or day.
- The order panel shows the share of those moments that would have reached this order's liquidation (or its stop loss, if one is set). The windows overlap, so a day view holds about seven separate days. The text says it is not a prediction.
- The chart cloud was removed at the owner's request; the order panel card stays.
- Markets with less than about a day of prices show "Not enough price history".
- The order button now stays at the bottom of the panel on computers and tablets.
- **Sound** (`public/assets/sound.js`): a low hum, a glass crack and a seal click, made in the browser. One switch covers both pages (`sl_sound`) and is off by default. This also turns off the older trade beeps, which used to be on by default.
- The hum stops when the tab is hidden and rises slightly as an open trade nears liquidation.

## Smoother mask opening (22 December 2026)

- **Page load:** the still mask is lined up with the living one and fades into it over about a second. Pictures decode and the shader compiles without freezing the page. If a device falls behind, the mask draws fewer pixels.
- **Entering the terminal:** each layer is drawn once, then only transformed and faded, so the browser can animate it off the main thread. The terminal page is fetched when a visitor reaches for the button and opens when the zoom ends.
- **Arriving:** the opening circle uses a scaled layer instead of an animated mask.
- With reduced motion on, links open normally with no animation.

## Become the shadow (22 December 2026)

- `public/assets/home-shadow.js`: a visitor types a name, the hero mask breaks into particles and forms their mask, the mask stamps their demo trade, and both go on a card they can save, share or post.
- `public/assets/mask.js` is generated from `src/fx.js` by the build, so the home page and terminal draw the same masks. Do not edit it by hand.
- The name is never sent or stored. The card and stamp say "demo". Liquidated demo trades are not stamped.
- With reduced motion on, the mask changes without particles or the stamp animation.

## Before launch (22 December 2026)

- About, Stats and Receipt pages share `public/assets/page.css` and match the home page. The empty builder, email and X boxes are gone from About.
- `/api/public/stats` also returns `latestAnchors` (the last ten confirmed batches on any network), so the Stats list agrees with the receipt count. `latestMainnetAnchors` is unchanged.
- Phones: the terminal page now grows with its content. On short screens an open position, and its Close button, used to be cut off.

## Phone fixes (22 December 2026)

- The Exit button on the chart did nothing on phones because an invisible drawing layer caught the taps.
- The full order sheet opened on any upward swipe, and its close button sat under the top bar. It now opens only from its buttons, starts below the bar, keeps "Back to chart" in view and closes after an order opens.
- Swiping up or down on the chart scrolls the page. Take profit and stop loss tags need a short hold on touch screens before they move. Scrolling past the leverage bar no longer changes it.
- The stale price warning sits above the order bar on phones, so it covers no controls.
- Test with real touch gestures: tap, swipe and hold, not only mouse clicks.

## Whole-site check (22 December 2026)

- Login codes: new accounts now see a screen that cannot be closed by Escape or a tap outside. Copy all, Download file, then a tick box before Continue. The first-trade guide waits behind it.
- Prices: a connection that dies silently (sleep, network change) is replaced on return, when back online, or after 20 seconds without a price.
- The order button now shows "Price feed paused" and is disabled whenever prices are stale.
- The price warning was half off screen on phones; it is now a small note that leaves Exit visible. On computers it sits over the chart, not over buttons.
- Small phones (under 390 px): account button and chart tools fit. Tablets: Share, Manage and Close stay in view.
- Tidier Manage, Portfolio and Private challenge layouts; larger table buttons.
- Not tested: a real phone, or a real account on the live site.
