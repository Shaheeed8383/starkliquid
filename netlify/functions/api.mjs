// Stark Liquid server API (Netlify Function).
// Every trade for a logged-in player is priced here from Hyperliquid, never by the browser,
// so leaderboard results can't be faked from the client.
import { getStore } from '@netlify/blobs';
import { importSPKI, jwtVerify } from 'jose';
import { createHash, createHmac, randomBytes } from 'node:crypto';

const START = 10000, MAXWIN = 25, FEE = 0.0001, MAXLEV = 1000, MAX_POS = 25, MAX_ORD = 25;
const HL = process.env.SL_HL_URL || 'https://api.hyperliquid.xyz/info';
const BOARD_TTL = +process.env.SL_BOARD_TTL || 30_000;

class HttpErr extends Error { constructor(status, msg) { super(msg); this.status = status; } }
const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
});

/* ---------- storage ---------- */
function store(name) {
  // Local testing can point at a Blobs server; on Netlify this is configured automatically.
  if (process.env.SL_BLOBS_URL) return getStore({ name, siteID: 'local', token: 'local', apiURL: process.env.SL_BLOBS_URL });
  return getStore({ name, consistency: 'strong' });
}

/* ---------- privacy: server secret, daily codenames, public keys ---------- */
// A random secret, created once and kept in storage (or SL_SECRET if set). It salts codenames
// so nobody can work out who is behind one, and signs proof cards.
let SECRET = null;
async function loadSecret() {
  if (SECRET) return SECRET;
  if (process.env.SL_SECRET) return (SECRET = process.env.SL_SECRET);
  const st = store('meta');
  let s = await st.get('secret', { type: 'json' });
  if (!s) {
    const v = { k: randomBytes(32).toString('hex') };
    const r = await st.setJSON('secret', v, { onlyIfNew: true });
    s = r && r.modified === false ? await st.get('secret', { type: 'json' }) : v;
  }
  return (SECRET = s.k);
}
const sha = x => createHash('sha256').update(x).digest('hex');
const hmac = x => createHmac('sha256', SECRET).update(x).digest('hex');
const ADJ = ['Silent', 'Hidden', 'Night', 'Void', 'Shadow', 'Phantom', 'Cipher', 'Veiled', 'Dark', 'Quiet', 'Masked', 'Obsidian', 'Nebula', 'Eclipse', 'Stealth', 'Midnight'];
const NOUN = ['Fox', 'Raven', 'Wolf', 'Lynx', 'Viper', 'Owl', 'Moth', 'Shark', 'Ghost', 'Ronin', 'Shinobi', 'Comet', 'Panther', 'Falcon', 'Specter', 'Orca'];
// New codename every day; can't be linked back to the account or to other days without the secret.
function aliasOf(id, day) { const h = hmac('alias|' + id + '|' + day); return `${ADJ[parseInt(h.slice(0, 2), 16) % 16]} ${NOUN[parseInt(h.slice(2, 4), 16) % 16]} ${h.slice(4, 6).toUpperCase()}`; }
const privOf = a => ({ shadow: a.priv?.shadow !== false, sealed: a.priv?.sealed !== false }); // private by default
const pubName = (id, a) => (privOf(a).shadow ? aliasOf(id, a.day || dayInfo().key) : a.name);
const pubKey = (id, a) => (privOf(a).shadow ? 'x' + hmac('key|' + id + '|' + (a.day || dayInfo().key)).slice(0, 7) : id.slice(-8));

/* ---------- auth: verify the Privy access token ---------- */
let verKey = null;
async function auth(req) {
  const tok = (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');
  if (!tok) throw new HttpErr(401, 'Log in to trade on the leaderboard');
  if (!process.env.PRIVY_APP_ID || !process.env.PRIVY_VERIFICATION_KEY) throw new HttpErr(500, 'Server is missing Privy settings');
  verKey ||= await importSPKI(process.env.PRIVY_VERIFICATION_KEY.replace(/\\n/g, '\n'), 'ES256');
  try {
    const { payload } = await jwtVerify(tok, verKey, { issuer: 'privy.io', audience: process.env.PRIVY_APP_ID });
    if (!payload.sub) throw new Error('no subject');
    return payload.sub;
  } catch { throw new HttpErr(401, 'Session expired. Log in again.'); }
}

/* ---------- Hyperliquid prices ---------- */
async function hl(body) {
  const r = await fetch(HL, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
  if (!r.ok) throw new HttpErr(502, 'Price feed is unavailable. Try again.');
  return r.json();
}
const dexOf = c => (c.includes(':') ? c.split(':')[0] : null);
function midsFor(cache, dex) {
  const k = dex || '';
  if (!cache.has(k)) cache.set(k, hl(dex ? { type: 'allMids', dex } : { type: 'allMids' }));
  return cache.get(k);
}
async function mid(cache, coin) {
  if (typeof coin !== 'string' || !/^[A-Za-z0-9:_.-]{1,40}$/.test(coin)) throw new HttpErr(400, 'Unknown market');
  const dex = dexOf(coin), m = await midsFor(cache, dex);
  const v = +(m[coin] ?? (dex ? m[coin.split(':')[1]] : undefined));
  if (!(v > 0)) throw new HttpErr(400, 'Unknown market');
  return v;
}
function intervalFor(spanMs) {
  if (spanMs <= 3 * 864e5) return ['1m', 6e4];
  if (spanMs <= 40 * 864e5) return ['15m', 9e5];
  return ['1h', 36e5];
}

/* ---------- daily competition: resets at 00:00 America/New_York ---------- */
const TZ = 'America/New_York';
const _fmt = new Intl.DateTimeFormat('en-US', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' });
function nyParts(ts) { const o = {}; for (const p of _fmt.formatToParts(new Date(ts))) o[p.type] = +p.value; return o; }
function nyOffset(ts) { const p = nyParts(ts); return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - Math.floor(ts / 1000) * 1000; }
function nyMidnight(y, m, d) { const t = Date.UTC(y, m - 1, d); return t - nyOffset(t + 4.5 * 36e5); } // NY midnight is always 04:00–05:00 UTC
function dayInfo(ts = Date.now()) {
  const p = nyParts(ts), start = nyMidnight(p.year, p.month, p.day);
  const n = new Date(Date.UTC(p.year, p.month - 1, p.day + 1)), end = nyMidnight(n.getUTCFullYear(), n.getUTCMonth() + 1, n.getUTCDate());
  const key = `${p.year}-${String(p.month).padStart(2, '0')}-${String(p.day).padStart(2, '0')}`;
  return { key, start, end };
}
const prevDayKey = () => dayInfo(dayInfo().start - 1).key;

/* ---------- trading maths (same rules as the site) ---------- */
const liqOf = (e, lev, s) => e * (1 - s / lev);
const capOf = (e, lev, s) => e * (1 + s * MAXWIN / lev);
const rawPnl = (p, px) => p.col * p.lev * (px / p.entry - 1) * p.s;
const num = (v, lo, hi) => { const n = +v; if (!Number.isFinite(n) || n < lo || n > hi) throw new HttpErr(400, 'Invalid number'); return n; };
const optPx = v => (v == null || v === '' ? null : num(v, 1e-12, 1e12));
const uid = () => Date.now() + Math.random();

function newAccount(name) {
  return { name, priv: { shadow: true, sealed: true }, bal: START, pos: [], ord: [], hist: [], eq: [{ t: Date.now(), v: START }], refills: 0, realized: 0, fees: 0, trades: 0, wins: 0, vol: 0, best: null, created: Date.now(), v: 1 };
}
function cleanName(n) {
  const s = String(n || '').replace(/[^\p{L}\p{N} _.\-]/gu, '').trim().slice(0, 20);
  return s.length >= 2 ? s : null;
}

function closeInto(a, p, exit, why, frac = 1, at = Date.now()) {
  const part = frac >= 1 ? 1 : Math.max(0.01, frac), col = p.col * part;
  const pnl = why === 'liq' ? -col : why === 'cap' ? col * MAXWIN : Math.max(-col, Math.min(rawPnl(p, exit) * part, col * MAXWIN));
  a.bal += col + pnl;
  if (part >= 1) a.pos = a.pos.filter(x => x.id !== p.id); else { p.col -= col; p.fee = (p.fee || 0) * (1 - part); }
  const h = { id: uid(), m: p.m, s: p.s, lev: p.lev, col, entry: p.entry, exit, pnl, why, part: part < 1 ? part : undefined, t0: p.t, t: at, seal: p.seal, salt: p.salt };
  a.hist.unshift(h); a.hist = a.hist.slice(0, 300);
  a.realized += pnl; a.trades += 1; if (pnl > 0) a.wins += 1;
  const roe = pnl / col * 100;
  if(a.launchScores&&(!a.launchScores.best||roe>a.launchScores.best.roe))a.launchScores.best={roe,m:p.m,lev:p.lev,s:p.s};
  if (!a.best || roe > a.best.roe) a.best = { roe, m: p.m, lev: p.lev, s: p.s };
  a.eq.push({ t: at, v: equityRealized(a) }); a.eq = a.eq.slice(-500);
  return h;
}
const equityRealized = a => a.bal + a.pos.reduce((s, p) => s + p.col, 0) + a.ord.reduce((s, o) => s + o.col + o.fee, 0);

function openInto(a, o, entry, at = Date.now()) {
  const p = { id: o.id || uid(), m: o.m, s: o.s, col: o.col, lev: o.lev, fee: o.fee, entry, liq: liqOf(entry, o.lev, o.s), tp: o.tp || null, sl: o.sl || null, t: at, lc: at };
  if (!a.isDuel && privOf(a).sealed) sealPos(p);
  a.pos.push(p);
  a.vol += o.col * o.lev;
}
// Sealed trade receipt: a public fingerprint of the trade, published while it is open.
// When it closes, the details and the salt are revealed, so anyone can recompute the
// fingerprint and check the trade was not changed after the fact.
const sealText = (p, salt) => `starkliquid|${p.m}|${p.s > 0 ? 'long' : 'short'}|${+p.lev.toFixed(4)}|${p.entry}|${p.t}|${salt}`;
function sealPos(p) { if (p.seal) return; p.salt = randomBytes(16).toString('hex'); p.seal = sha(sealText(p, p.salt)); }

/* Walk candles since each position/order was last checked, so liquidations, TP/SL,
   the 25x cap and limit fills that happened while nobody was watching still count. */
async function settle(a, until = null) {
  const coins = [...new Set([...a.pos.map(p => p.m), ...a.ord.map(o => o.m)])];
  if (!coins.length) return false;
  const now = until ?? Date.now(); let changed = false;
  for (const coin of coins) {
    const from = Math.min(...a.pos.filter(p => p.m === coin).map(p => p.lc ?? p.t), ...a.ord.filter(o => o.m === coin).map(o => o.lc ?? o.t));
    if (!(now - from > 0)) continue;
    const [iv, ms] = intervalFor(now - from);
    let candles;
    try { candles = await hl({ type: 'candleSnapshot', req: { coin, interval: iv, startTime: from - ms, endTime: now } }); } catch { continue; }
    if (!Array.isArray(candles)) continue;
    candles.sort((x, y) => x.t - y.t);
    for (const k of candles) {
      const t0 = +k.t, t1 = (+k.T || t0 + ms - 1) + 1, hi = +k.h, lo = +k.l, done = t1 <= now;
      // limit orders: only candles that start after the order was placed
      for (const o of a.ord.filter(x => x.m === coin)) {
        if (t0 < (o.lc ?? o.t)) continue;
        if ((o.s > 0 && lo <= o.px) || (o.s < 0 && hi >= o.px)) {
          a.ord = a.ord.filter(x => x.id !== o.id); openInto(a, o, o.px, done ? t1 : now); changed = true;
        } else if (done) o.lc = t1;
      }
      // positions: ignore the candle the position opened in; check worst case first
      for (const p of a.pos.filter(x => x.m === coin)) {
        if (t0 < (p.lc ?? p.t)) continue;
        const cap = capOf(p.entry, p.lev, p.s), L = p.s > 0;
        const hitLiq = L ? lo <= p.liq : hi >= p.liq, hitSl = p.sl && (L ? lo <= p.sl : hi >= p.sl);
        const hitTp = p.tp && (L ? hi >= p.tp : lo <= p.tp), hitCap = L ? hi >= cap : lo <= cap;
        const at = done ? t1 : now;
        if (hitLiq) closeInto(a, p, p.liq, 'liq', 1, at);
        else if (hitSl) closeInto(a, p, p.sl, 'sl', 1, at);
        else if (hitTp && (!hitCap || (L ? p.tp <= cap : p.tp >= cap))) closeInto(a, p, p.tp, 'tp', 1, at);
        else if (hitCap) closeInto(a, p, cap, 'cap', 1, at);
        else { if (done) p.lc = t1; continue; }
        changed = true;
      }
    }
  }
  return changed;
}
async function priceAt(coin, ts, cache) {
  try {
    const c = await hl({ type: 'candleSnapshot', req: { coin, interval: '1m', startTime: ts - 5 * 6e4, endTime: ts } });
    const before = (Array.isArray(c) ? c : []).filter(k => +k.t < ts).sort((x, y) => x.t - y.t);
    if (before.length) return +before[before.length - 1].c;
  } catch {}
  return mid(cache, coin);
}
function newDay(a, key) {
  Object.assign(a, { day: key, bal: START, pos: [], ord: [], refills: 0, realized: 0, fees: 0, trades: 0, wins: 0, vol: 0, best: null, eq: [{ t: Date.now(), v: START }] });
}
// Finish yesterday at exactly 00:00 ET, save its result, then start a fresh $10,000 day.
async function rollover(id, a, cache) {
  const today = dayInfo();
  if (!a.day) { a.day = today.key; return false; }
  if (a.day === today.key) return false;
  const oldEnd = dayInfo(Date.parse(a.day + 'T12:00:00Z')).end;
  await settle(a, oldEnd);
  for (const p of [...a.pos]) closeInto(a, p, await priceAt(p.m, oldEnd, cache), 'reset', 1, oldEnd);
  a.ord = [];
  if(a.launchScores?.day===a.day)await store('lb-launch1-' + a.day).setJSON(id, boardRow(id, a));
  a.days = [{ day: a.day, pnl: a.realized, trades: a.trades, wins: a.wins, best: a.best, refills: a.refills }, ...(a.days || [])].slice(0, 60);
  newDay(a, today.key);
  return true;
}

async function settleLive(a, cache) {
  let changed = false;
  for (const o of [...a.ord]) {
    let px; try { px = await mid(cache, o.m); } catch { continue; }
    if ((o.s > 0 && px <= o.px) || (o.s < 0 && px >= o.px)) { a.ord = a.ord.filter(x => x.id !== o.id); openInto(a, o, o.px); changed = true; }
  }
  for (const p of [...a.pos]) {
    let px; try { px = await mid(cache, p.m); } catch { continue; }
    const L = p.s > 0, cap = capOf(p.entry, p.lev, p.s);
    if (L ? px <= p.liq : px >= p.liq) closeInto(a, p, p.liq, 'liq');
    else if (p.sl && (L ? px <= p.sl : px >= p.sl)) closeInto(a, p, p.sl, 'sl');
    else if (p.tp && (L ? px >= p.tp : px <= p.tp) && (L ? p.tp <= cap : p.tp >= cap)) closeInto(a, p, p.tp, 'tp');
    else if (L ? px >= cap : px <= cap) closeInto(a, p, cap, 'cap');
    else continue;
    changed = true;
  }
  return changed;
}

/* ---------- actions ---------- */
async function apply(a, act, body, cache) {
  const findPos = id => { const p = a.pos.find(x => x.id === +id); if (!p) throw new HttpErr(404, 'Position not found'); return p; };
  switch (act) {
    case 'me': return;
    case 'privacy': {
      a.priv = { shadow: !!body.shadow, sealed: !!body.sealed };
      if (a.priv.sealed) a.pos.forEach(sealPos);
      return;
    }
    case 'name': { const n = cleanName(body.name); if (!n) throw new HttpErr(400, 'Name must be 2–20 letters or numbers'); a.name = n; return; }
    case 'open': {
      const s = body.s === -1 ? -1 : 1, col = num(body.col, 1, 1e9), lev = Math.round(num(body.lev, 1, MAXLEV));
      const fee = col * lev * FEE, tp = optPx(body.tp), sl = optPx(body.sl), px = await mid(cache, body.m);
      if (col + fee > a.bal + 1e-9) throw new HttpErr(400, 'Not enough balance');
      if (a.pos.length >= MAX_POS) throw new HttpErr(400, `Max ${MAX_POS} open positions`);
      const isLim = body.type === 'limit', lim = isLim ? num(body.px, 1e-12, 1e12) : null;
      const resting = isLim && ((s > 0 && lim < px) || (s < 0 && lim > px));
      const entry = resting ? lim : px, liq = liqOf(entry, lev, s);
      if (tp && (s > 0 ? tp <= entry : tp >= entry)) throw new HttpErr(400, 'Take profit is on the wrong side of entry');
      if (sl && (s > 0 ? (sl >= entry || sl <= liq) : (sl <= entry || sl >= liq))) throw new HttpErr(400, 'Stop loss must sit between entry and liquidation');
      if (resting && a.ord.length >= MAX_ORD) throw new HttpErr(400, `Max ${MAX_ORD} open orders`);
      const o = { id: uid(), m: body.m, s, col, lev, fee, tp, sl };
      a.bal -= col + fee; a.fees += fee; a.realized -= fee;
      if (resting) { a.ord.push({ ...o, px: lim, t: Date.now(), lc: Date.now() }); }
      else openInto(a, o, px);
      return;
    }
    case 'close': {
      const p = findPos(body.id), frac = body.frac == null ? 1 : num(body.frac, 0.01, 1);
      closeInto(a, p, await mid(cache, p.m), 'manual', frac); return;
    }
    case 'closeAll': { for (const p of [...a.pos]) closeInto(a, p, await mid(cache, p.m), 'manual'); return; }
    case 'cancel': {
      const o = a.ord.find(x => x.id === +body.id); if (!o) throw new HttpErr(404, 'Order not found');
      a.ord = a.ord.filter(x => x.id !== o.id); a.bal += o.col + o.fee; a.fees -= o.fee; a.realized += o.fee; return;
    }
    case 'margin': {
      const p = findPos(body.id), amt = num(body.amt, 0.01, 1e9);
      if (amt > a.bal + 1e-9) throw new HttpErr(400, 'Not enough balance');
      const n = p.col * p.lev, add = Math.min(amt, Math.max(0, n - p.col)); if (add <= 0) throw new HttpErr(400, 'Already at 1x leverage');
      a.bal -= add; p.col += add; p.lev = n / p.col; p.liq = liqOf(p.entry, p.lev, p.s);
      if (p.sl && ((p.s > 0 && p.sl <= p.liq) || (p.s < 0 && p.sl >= p.liq))) p.sl = null;
      return;
    }
    case 'tpsl': {
      const p = findPos(body.id), tp = optPx(body.tp), sl = optPx(body.sl), px = await mid(cache, p.m);
      if (tp && (p.s > 0 ? tp <= px : tp >= px)) throw new HttpErr(400, 'Take profit must be beyond the mark price');
      if (sl && (p.s > 0 ? (sl >= px || sl <= p.liq) : (sl <= px || sl >= p.liq))) throw new HttpErr(400, 'Stop loss must sit between the mark price and liquidation');
      p.tp = tp; p.sl = sl; return;
    }
    case 'flip': {
      const p = findPos(body.id), px = await mid(cache, p.m), lev = Math.max(1, Math.min(MAXLEV, Math.round(p.lev))), want = p.col;
      closeInto(a, p, px, 'flip');
      const col = Math.min(want, a.bal / (1 + lev * FEE)); if (col < 1) return;
      const fee = col * lev * FEE; a.bal -= col + fee; a.fees += fee; a.realized -= fee;
      openInto(a, { m: p.m, s: -p.s, col, lev, fee }, px); return;
    }
    case 'refill': {
      if (a.isDuel) throw new HttpErr(400, 'No refills in a duel');
      if (a.pos.length || a.ord.length || a.bal >= 1) throw new HttpErr(400, 'Refills are only for empty accounts');
      a.bal = START; a.refills += 1; a.eq.push({ t: Date.now(), v: START }); return;
    }
    default: throw new HttpErr(404, 'Unknown action');
  }
}

// Isolate launch standings from prelaunch data without deleting account history.
function beginLaunchScores(a) {
 if(a.launchScores?.day===a.day)return false;
 a.launchScores={day:a.day,realized:a.realized,trades:a.trades,wins:a.wins,vol:a.vol,refills:a.refills,best:null};
 return true;
}
function scored(a){
 const base=a.launchScores;
 if(!base||base.day!==a.day)return a;
 return {...a,realized:a.realized-base.realized,trades:a.trades-base.trades,wins:a.wins-base.wins,vol:a.vol-base.vol,refills:a.refills-base.refills,best:base.best};
}
function boardRow(id, account) {
  const a=scored(account);
  const base = START * (1 + (a.refills || 0));
  const P = privOf(a);
  return { id, pk: pubKey(id, a), shadow: P.shadow, sealed: P.sealed, day: a.day, name: pubName(id, a), pnl: a.realized, roi: a.realized / base * 100, trades: a.trades, wins: a.wins, vol: a.vol, best: a.best, refills: a.refills, open: a.pos.length,
    pos: P.sealed ? [] : a.pos.slice(0, 10).map(p => ({ m: p.m, s: p.s, lev: p.lev, entry: p.entry, t: p.t })),
    seals: P.sealed ? a.pos.slice(0, 10).map(p => ({ seal: p.seal || null, t: p.t })) : [], t: Date.now() };
}

async function leaderboard(day) {
  const cache = store('board'), ck = 'top-launch1-' + day, isToday = day === dayInfo().key;
  const hit = await cache.get(ck, { type: 'json' });
  if (hit && (!isToday || Date.now() - hit.t < BOARD_TTL)) return hit;
  const lb = store('lb-launch1-' + day), keys = [];
  for await (const page of lb.list({ paginate: true })) keys.push(...page.blobs.map(b => b.key));
  const rows = (await Promise.all(keys.slice(0, 5000).map(k => lb.get(k, { type: 'json' })))).filter(r => r && r.trades > 0);
  rows.sort((x, y) => y.pnl - x.pnl);
  const out = { t: Date.now(), day, players: rows.length, rows: rows.slice(0, 100).map((r, i) => ({ rank: i + 1, ...r, id: undefined, pk: undefined, key: r.pk || r.id.slice(-8) })) };
  await cache.setJSON(ck, out);
  return out;
}

/* ---------- shared: conditional JSON update ---------- */
async function withJSON(st, key, fn, init) {
  for (let i = 0; i < 6; i++) {
    const got = await st.getWithMetadata(key, { type: 'json' });
    const cur = got?.data ?? structuredClone(init), etag = got?.etag;
    const out = await fn(cur);
    if (out === false) return cur;
    const r = got ? await st.setJSON(key, cur, { onlyIfMatch: etag }) : await st.setJSON(key, cur, { onlyIfNew: true });
    if (!r || r.modified !== false) return cur;
    await new Promise(z => setTimeout(z, 40 + Math.random() * 120));
  }
  throw new HttpErr(409, 'Busy, please retry');
}
/* ---------- Duels: 1v1, $1,000 each, separate from the main account ---------- */
const DUEL_START = 1000, DUEL_DURS = { '15m': 15 * 6e4, '1h': 36e5, '24h': 864e5 };
function duelSub(name) { return { name, bal: DUEL_START, pos: [], ord: [], hist: [], eq: [], refills: 0, realized: 0, fees: 0, trades: 0, wins: 0, vol: 0, best: null, isDuel: true }; }
// In a dark duel, nobody sees the other player's balance, trades or score until the clock ends.
function duelView(d, viewer = null) {
  const hide = d.dark && d.status === 'live';
  return { id: d.id, status: d.status, dur: d.dur, dark: !!d.dark, created: d.created, start: d.start, end: d.end, by: d.by.slice(-8), winner: d.winner ?? null,
    players: Object.fromEntries(Object.entries(d.players).map(([k, p]) => [k.slice(-8), hide && k.slice(-8) !== viewer
      ? { name: p.name, hidden: true, bal: null, realized: null, trades: null, pos: [], final: null }
      : { name: p.name, bal: p.bal, realized: p.realized, trades: p.trades,
        pos: p.pos.map(x => ({ m: x.m, s: x.s, lev: x.lev, col: x.col, entry: x.entry, liq: x.liq })), final: p.final ?? null }])) };
}
async function finishDuel(d, cache) {
  if (d.status !== 'live' || Date.now() < d.end) return false;
  for (const p of Object.values(d.players)) {
    await settle(p, d.end);
    for (const x of [...p.pos]) closeInto(p, x, await priceAt(x.m, d.end, cache), 'duel', 1, d.end);
    p.bal += p.ord.reduce((s2, o) => s2 + o.col + o.fee, 0); p.ord = [];
    p.final = p.bal;
  }
  const [a, b] = Object.entries(d.players);
  d.winner = !b ? null : Math.abs(a[1].final - b[1].final) < 0.005 ? 'draw' : (a[1].final > b[1].final ? a[0] : b[0]).slice(-8);
  d.status = 'done';
  return true;
}
async function indexDuel(uidv, id) { await withJSON(store('duelidx'), uidv, l => { if (!l.includes(id)) l.unshift(id); l.splice(30); }, []); }
async function duelRoute(req, parts, cache) {
  const st = store('duels');
  if (parts[1] === 'mine') {
    const id = await auth(req), ids = (await store('duelidx').get(id, { type: 'json' })) || [];
    const ds = (await Promise.all(ids.slice(0, 20).map(k => st.get(k, { type: 'json' })))).filter(Boolean);
    return json({ me: id.slice(-8), duels: ds.map(x => duelView(x, id.slice(-8))) });
  }
  if (parts[1] === 'create') {
    const id = await auth(req), body = await req.json().catch(() => ({}));
    const dur = DUEL_DURS[body.dur] ? body.dur : '1h', acct = await store('accounts').get(id, { type: 'json' });
    const d = { id: Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4), by: id, dur, dark: !!body.dark, created: Date.now(), status: 'open', start: null, end: null, players: { [id]: duelSub(acct ? pubName(id, acct) : 'Trader ' + id.slice(-4)) } };
    await st.setJSON(d.id, d, { onlyIfNew: true }); await indexDuel(id, d.id);
    return json({ duel: duelView(d, id.slice(-8)), me: id.slice(-8) });
  }
  const did = String(parts[1] || '').replace(/[^a-z0-9]/g, '').slice(0, 20), act = parts[2] || 'view';
  if (!did) throw new HttpErr(404, 'Duel not found');
  if (act === 'view' && req.method === 'GET') {
    let viewer = null; if (req.headers.get('authorization')) { try { viewer = (await auth(req)).slice(-8); } catch {} }
    let d = await st.get(did, { type: 'json' }); if (!d) throw new HttpErr(404, 'Duel not found');
    if (d.status === 'live' && Date.now() >= d.end) d = await withJSON(st, did, async x => (await finishDuel(x, cache)) ? undefined : false, null);
    return json({ duel: duelView(d, viewer), me: viewer });
  }
  const id = await auth(req), body = req.method === 'POST' ? await req.json().catch(() => ({})) : {};
  let reply = null;
  const d = await withJSON(st, did, async x => {
    if (!x) throw new HttpErr(404, 'Duel not found');
    if (act === 'join') {
      if (x.players[id]) { reply = { joined: true }; return false; }
      if (x.status !== 'open') throw new HttpErr(400, 'This duel already has two players');
      const acct = await store('accounts').get(id, { type: 'json' });
      x.players[id] = duelSub(acct ? pubName(id, acct) : 'Trader ' + id.slice(-4));
      x.status = 'live'; x.start = Date.now(); x.end = x.start + DUEL_DURS[x.dur];
      return;
    }
    if (act === 'cancel') {
      if (x.by !== id || x.status !== 'open') throw new HttpErr(400, 'Only an unaccepted duel you created can be cancelled');
      x.status = 'cancelled'; return;
    }
    const p = x.players[id]; if (!p) throw new HttpErr(403, 'You are not in this duel');
    if (await finishDuel(x, cache)) { reply = { ended: true }; return; }
    if (x.status !== 'live') { if (act === 'me') return false; throw new HttpErr(400, x.status === 'open' ? 'Waiting for your opponent to accept' : 'This duel has ended'); }
    await settle(p); await settleLive(p, cache);
    if (act !== 'me') await apply(p, act, body, cache);
  }, null);
  if (act === 'join') await indexDuel(id, did);
  return json({ duel: duelView(d, id.slice(-8)), account: d.players[id] || null, me: id.slice(-8), ...(reply || {}) });
}

/* ---------- Time Machine: replay famous market moments on real Hyperliquid candles ---------- */
// 4-hour candles captured from Hyperliquid's candleSnapshot (they roll off its API over time, so they live here).
const TM_DATA = {"election":{"coin":"BTC","t0":1730592000000,"c":[[69362,69380,67877,68383],[68383,68769,68311,68411],[68405,68615,68191,68337],[68337,68542,67475,68100],[68092,68680,67685,68667],[68667,69338,68500,68766],[68769,69491,68243,69053],[69058,69390,68620,68620],[68620,69034,68481,68801],[68801,69280,68233,68666],[68667,68820,67276,67885],[67883,68149,66878,67889],[67889,68300,67523,68298],[68298,69000,68267,68935],[68944,69137,68650,68861],[68861,70370,68726,69650],[69660,70612,68758,69050],[69050,69947,68892,69411],[69410,75774,69308,74431],[74431,75506,73203,73433],[73433,74556,72782,74351],[74351,74847,73540,74367],[74368,75924,74198,75886],[75892,76484,75570,75640],[75640,76060,75043,75090],[75091,75091,74465,74821],[74822,75212,74736,74772],[74800,76115,74570,76105],[76117,76755,75610,76562],[76562,76847,75540,75925],[75924,76410,75632,75946],[75945,76302,75760,76249],[76249,76363,75811,76022],[76021,76645,75710,76477],[76481,77240,75836,76975],[76976,77139,76284,76541],[76542,76670,76164,76360],[76360,76810,76350,76571],[76571,76739,76421,76538],[76538,76593,76314,76360],[76361,76737,75750,76256],[76256,77007,76223,76765],[76766,77562,76555,77291],[77290,79840,77211,78896],[78897,80152,78896,79950],[79945,80180,79250,79742],[79742,81163,79420,79829],[79830,81619,78554,80458],[80447,81923,80284,81691],[81694,81813,80514,81210],[81200,82410,81082,82170],[82174,84345,81485,84119],[84119,86840,83890,86210],[86210,89702,86210,88776],[88775,89590,86658,88195],[88180,90050,87831,89140],[89129,89580,85501,87270],[87237,87930,85185,86712],[86714,89865,85785,88782],[88783,89951,87346,88040],[88040,88600,87088,87180],[87190,87787,86183,87414],[87424,88180,87141,87749],[87741,92907,87590,92704],[92700,93466,90030,90303],[90302,91252,88002,90440],[90439,90609,89546,90029]]},"memecoin":{"coin":"TRUMP","t0":1737172800000,"c":[[8.7494,19.222,8.6541,13.653],[13.653,25.467,13.653,20.313],[20.336,34.833,17.626,33.687],[33.79,35.0,25.5,26.216],[26.216,30.062,22.222,28.433],[28.433,33.56,24.01,33.009],[33.009,48.518,30.733,46.675],[46.674,88.8,45.598,74.0],[74.0,75.209,55.214,62.444],[62.444,70.932,59.093,66.153],[66.158,75.995,37.406,46.632],[46.644,52.4,42.141,44.915],[44.901,64.239,44.541,59.431],[59.454,59.642,50.4,53.416],[53.414,56.4,45.0,49.41],[49.43,52.053,34.85,42.435],[42.462,42.629,34.5,36.47],[36.48,37.473,30.331,35.294],[35.294,38.904,32.0,38.8],[38.804,41.955,36.598,37.886],[37.897,41.17,36.8,38.973],[38.986,44.7,37.961,42.0],[42.0,48.536,33.0,43.808],[43.809,44.56,40.716,41.294],[41.318,43.96,40.412,42.511],[42.541,42.66,40.881,42.159],[42.16,42.86,38.154,38.743],[38.741,39.963,37.423,39.144],[39.184,40.001,36.092,36.848],[36.871,39.265,36.374,37.51],[37.524,37.748,36.041,37.168],[37.096,37.279,35.2,36.147],[36.164,38.506,34.166,38.036],[38.042,39.672,35.308,35.621],[35.622,37.449,34.098,34.705],[34.7,35.016,32.0,33.148],[33.111,34.988,32.721,34.447],[34.443,35.473,34.11,34.376],[34.386,34.517,32.828,33.059],[33.087,33.939,32.454,32.797],[32.766,32.871,29.094,30.172],[30.192,30.201,27.258,29.531],[29.532,29.532,27.324,27.598],[27.59,28.329,25.715,26.903],[26.903,28.321,26.438,27.413],[27.411,29.974,26.871,29.102],[29.108,30.648,28.764,28.894],[28.903,31.859,28.887,30.477]]},"bybit":{"coin":"ETH","t0":1739923200000,"c":[[2671.4,2699.8,2655.7,2693.8],[2693.8,2717.0,2664.0,2708.4],[2708.1,2736.4,2705.5,2726.5],[2726.6,2731.4,2675.9,2695.8],[2695.8,2724.4,2694.3,2711.9],[2711.2,2734.1,2705.1,2714.3],[2714.2,2750.0,2708.1,2742.0],[2741.7,2759.2,2721.0,2729.8],[2730.0,2746.6,2725.1,2741.3],[2741.4,2770.0,2706.4,2710.4],[2710.3,2767.3,2706.5,2746.3],[2746.7,2759.9,2721.1,2737.0],[2737.1,2749.4,2724.5,2743.2],[2743.4,2767.7,2743.4,2754.5],[2754.5,2830.6,2745.6,2787.2],[2787.2,2845.0,2669.9,2723.1],[2723.0,2770.2,2624.2,2639.3],[2639.3,2666.5,2615.4,2664.4],[2664.9,2690.7,2654.8,2675.8],[2675.7,2697.8,2674.1,2685.4],[2685.5,2753.6,2676.0,2733.1],[2733.2,2786.3,2721.8,2776.1],[2776.4,2799.6,2756.7,2770.9],[2771.0,2778.6,2759.6,2763.1],[2763.3,2775.5,2744.5,2752.4],[2752.3,2829.5,2746.0,2825.0],[2825.0,2831.0,2782.8,2796.4],[2796.4,2831.0,2770.1,2780.6],[2780.9,2823.4,2780.9,2806.8],[2806.9,2858.3,2782.3,2818.2],[2818.2,2842.6,2708.3,2715.3],[2715.2,2734.2,2689.8,2720.1],[2720.1,2720.5,2661.7,2687.8],[2687.8,2696.3,2632.5,2657.0],[2657.0,2681.8,2620.9,2639.2],[2639.2,2662.4,2472.3,2513.4],[2513.3,2530.6,2458.5,2494.4],[2494.3,2512.0,2316.6,2368.0],[2367.7,2438.3,2355.9,2432.3],[2432.3,2447.1,2360.9,2408.2],[2407.9,2472.9,2382.8,2470.2],[2470.3,2532.3,2456.3,2493.7],[2494.1,2506.1,2470.1,2490.0],[2489.4,2504.8,2474.0,2482.0],[2482.3,2494.3,2457.1,2463.2],[2462.9,2465.5,2369.0,2427.5],[2427.4,2432.4,2268.6,2294.5],[2294.6,2386.4,2253.9,2335.3],[2335.4,2369.0,2315.9,2331.7],[2331.7,2373.1,2302.9,2356.4],[2356.5,2381.0,2343.1,2352.7],[2352.7,2361.7,2289.5,2323.2],[2323.1,2337.3,2276.9,2290.8],[2290.7,2311.3,2229.4,2307.3],[2307.4,2314.4,2120.1,2145.9],[2145.9,2155.1,2076.2,2105.1],[2105.0,2150.0,2072.5,2125.0],[2125.0,2226.3,2103.9,2221.6],[2221.5,2254.0,2192.1,2229.0],[2228.9,2238.0,2197.1,2235.6],[2235.7,2275.2,2211.4,2261.7]]},"tariff":{"coin":"BTC","t0":1743465600000,"c":[[82520,83216,82386,82939],[82939,83582,82863,83431],[83430,84452,83429,83888],[83888,85464,82515,85230],[85230,85448,84653,84905],[84905,85547,84701,85124],[85123,85208,84475,84507],[84508,84675,83860,84384],[84384,85416,84222,84529],[84530,87272,84425,86708],[86661,87250,86135,86834],[86834,88566,82272,82484],[82484,83880,82110,83451],[83451,83720,82951,83420],[83421,83728,83001,83043],[83043,83093,81210,82017],[82017,82400,81493,81982],[81971,83302,81752,83154],[83153,83393,82569,82777],[82779,83984,82562,83975],[83975,84697,81622,82649],[82648,83686,81830,82831],[82834,84604,82702,84030],[84030,84454,83475,83872],[83873,84265,83436,83607],[83608,83859,83305,83498],[83498,83886,83349,83434],[83435,83535,82346,82599],[82588,83119,82568,82826],[82826,83670,82807,83503],[83503,83747,83166,83330],[83330,83522,83000,83012],[83011,83148,82618,82802],[82801,82933,82146,82515],[82516,82534,78605,79618],[79618,79864,77073,78376],[78376,79323,77311,77684],[77684,77951,74442,75094],[75093,77530,75069,76659],[76659,81356,75770,78510],[78508,79392,77295,78121],[78120,80189,78120,79180],[79181,80888,78799,79911],[79912,80434,79209,79492],[79493,80079,78823,79992],[79993,80392,78163,78481],[78482,78512,76338,76838],[76840,77289,76160,76288],[76289,76838,74600,75042],[75041,77950,74960,77700],[77701,77866,75772,76234],[76234,78544,76025,77278],[77278,83072,77151,82342],[82342,83606,82029,82629],[82629,82756,81457,81773],[81772,82346,81303,81587],[81587,82131,81348,81887],[81884,82511,78604,78786],[78786,80033,78500,79656],[79656,80049,79378,79607],[79607,80900,78954,80848],[80848,81454,80507,81270],[81270,82983,80802,82135],[82136,83350,81332,82514],[82517,84226,81994,83842],[83844,84300,83135,83397],[83397,83561,82777,82954],[82954,83812,82848,83715],[83715,84020,83291,83512],[83512,85466,83460,85041],[85041,85305,84469,84973],[84973,86004,84916,85327],[85326,86193,84800,85461]]},"ath":{"coin":"BTC","t0":1751846400000,"c":[[109200,109760,108700,109450],[109450,109510,108670,109070],[109070,109100,108610,108680],[108680,108740,108000,108330],[108330,108530,107530,108060],[108060,108340,107800,108280],[108280,108580,107450,107920],[107920,108490,107760,108480],[108480,109010,108220,108740],[108750,109250,108220,108270],[108270,109200,108100,108800],[108800,108990,108600,108930],[108930,109160,108340,108390],[108390,108960,108350,108720],[108720,109140,108590,109070],[109070,109810,108480,109080],[109080,112070,109030,111760],[111750,111950,110530,111230],[111230,111590,110850,111020],[111030,111410,110900,111210],[111210,111420,110830,111000],[111000,111380,110530,111380],[111380,113770,111320,113280],[113280,117860,113240,116060],[116060,117020,115240,116920],[116920,118480,116550,117660],[117660,118970,117660,117890],[117890,118340,116840,117030],[117030,118300,116690,118220],[118220,118220,117260,117600],[117600,117940,117190,117840],[117840,118170,117580,117820],[117820,118330,117620,117830],[117830,117900,116960,117150],[117150,117690,117100,117620],[117620,117640,117040,117490],[117490,117900,117260,117830],[117830,118150,117760,118090],[118090,118200,117760,118180],[118180,119470,118090,118760],[118760,119600,118470,119020],[119020,119470,118330,119130],[119130,121810,118960,120870],[120880,123360,120650,122830],[122840,122880,121440,121590],[121590,122250,119730,120050],[120050,120730,119390,120070],[120060,120620,119660,119970],[119970,120060,117000,117360],[117360,117910,116320,116840],[116840,117300,116370,117200],[117200,118590,115740,116470],[116470,117790,115970,116470],[116470,118050,116230,117830],[117830,118340,117130,117620],[117620,118480,117390,118350],[118350,119460,118290,118870],[118870,119900,118300,119170],[119170,120030,118590,119340],[119340,120180,118480,118720],[118720,119270,117680,118190]]},"oct10":{"coin":"BTC","t0":1759881600000,"c":[[121400,122300,121260,121420],[121430,121970,121100,121660],[121660,123290,121580,122960],[122960,123390,121700,122240],[122240,124300,122170,123520],[123510,123810,122880,123390],[123380,123430,121500,122080],[122080,122310,121740,121920],[121920,122860,121130,122750],[122750,123780,120700,121190],[121190,121500,119530,120870],[120880,121740,120780,121620],[121620,121850,120780,120960],[120960,121700,120810,120870],[120870,121750,120870,121500],[121500,122460,118410,118980],[118990,119430,115800,116630],[116630,117130,100840,112760],[112730,113300,110950,112290],[112290,112950,110050,110350],[110350,112310,110120,112240],[112240,112490,111740,111740],[111740,112150,110800,111150],[111150,111300,109550,110590],[110590,111300,109520,110620],[110620,112100,110550,111470],[111470,112050,111070,111800],[111800,113720,111140,113170],[113170,114710,113170,114330],[114330,115790,114220,114940],[114940,115960,114600,114810],[114810,115580,114400,115400],[115400,115440,113600,114150],[114150,115480,113750,114260],[114270,115840,114170,115750],[115750,115830,114930,115120],[115120,115370,113080,113430],[113430,113610,111280,111650],[111650,112100,110020,111260],[111260,112860,109760,112850],[112850,113570,111690,112580],[112580,113580,112210,113020],[113020,113590,111760,111990]]}};
const TM_META = {
  election: { title: 'Election week', when: 'Nov 2024', blurb: 'The 2024 US election, and the rally that followed.' },
  memecoin: { title: 'Memecoin mania', when: 'Jan 2025', blurb: 'A brand-new memecoin launches. Ride the hype or fade it.' },
  bybit: { title: 'The Bybit hack', when: 'Feb 2025', blurb: 'A record exchange hack shakes the market.' },
  tariff: { title: 'Tariff shock', when: 'Apr 2025', blurb: 'New US tariffs hit every market. Then a sudden pause.' },
  ath: { title: 'Road to new highs', when: 'Jul 2025', blurb: 'Bitcoin pushes into all-time-high territory.' },
  oct10: { title: 'The October 10 crash', when: 'Oct 2025', blurb: 'One of the biggest liquidation days in crypto history.' },
};
const TM_IDS = ['mystery', ...Object.keys(TM_DATA)];
const TM_STEP = +process.env.SL_TM_STEP || 2500, TM_CTX = 12, TM_H = 4 * 36e5, TM_START = 10000, TM_FAKE_T0 = Date.UTC(2020, 0, 6);
const tmCands = x => TM_DATA[x.real].c.map(c => c.map(v => v * x.scale));
const tmPath = c => (c[3] >= c[0] ? [c[0], c[2], c[1], c[3]] : [c[0], c[1], c[2], c[3]]); // open, then the nearer wick first, close
const tmShown = x => Math.min(x.n, TM_CTX + 1 + Math.floor((Date.now() - x.start) / TM_STEP)); // candles revealed so far
const tmT = (x, k) => (x.sc === 'mystery' ? TM_FAKE_T0 : TM_DATA[x.real].t0) + k * TM_H;
function tmInfo(id, x) {
  const m = TM_META[id], d = id !== 'mystery' && TM_DATA[id];
  return id === 'mystery'
    ? { id, title: 'Mystery replay', when: 'Hidden', blurb: 'A random moment from history. Coin, dates and price scale hidden until the end. Pure skill.', coin: '???', candles: null }
    : { id, title: m.title, when: m.when, blurb: m.blurb, coin: d.coin, from: d.t0, to: d.t0 + (d.c.length - 1) * TM_H, candles: d.c.length - TM_CTX };
}
// Walk every revealed candle since each position was opened; liquidation or the 25x cap can hit inside a candle.
function tmAdvance(x, upto) {
  const C = tmCands(x), a = x.acct;
  for (let k = x.k + 1; k <= upto; k++) {
    for (const v of tmPath(C[k])) {
      for (const p of [...a.pos]) {
        if (p.k >= k) continue;
        const L = p.s > 0, cap = capOf(p.entry, p.lev, p.s);
        if (L ? v <= p.liq : v >= p.liq) closeInto(a, p, p.liq, 'liq', 1, tmT(x, k));
        else if (L ? v >= cap : v <= cap) closeInto(a, p, cap, 'cap', 1, tmT(x, k));
      }
    }
  }
  x.k = Math.max(x.k, upto);
}
function tmFinish(x) {
  if (x.done || tmShown(x) < x.n || Date.now() < x.start + (x.n - TM_CTX) * TM_STEP) return false;
  tmAdvance(x, x.n - 1);
  const last = tmCands(x)[x.n - 1][3];
  for (const p of [...x.acct.pos]) closeInto(x.acct, p, last, 'end', 1, tmT(x, x.n - 1));
  x.final = x.acct.bal; x.done = true;
  return true;
}
function tmView(x) {
  const shown = tmShown(x), C = tmCands(x), info = tmInfo(x.sc);
  const reveal = x.done || x.sc !== 'mystery';
  return { id: x.id, sc: x.sc, title: info.title, coin: reveal ? TM_DATA[x.real].coin : '???', real: x.done ? { ...tmInfo(x.real), candles: undefined } : null,
    n: x.n, ctx: TM_CTX, step: TM_STEP, start: x.start, now: Date.now(), next: x.done ? null : x.start + (shown - TM_CTX) * TM_STEP,
    endsAt: x.start + (x.n - TM_CTX) * TM_STEP, shown,
    candles: C.slice(0, shown).map((c, k) => ({ t: tmT(x, k), o: c[0], h: c[1], l: c[2], c: c[3] })),
    account: x.acct, done: x.done, final: x.final, roi: x.final != null ? (x.final / TM_START - 1) * 100 : null, rank: x.rank ?? null };
}
async function tmBoard(sc) {
  const st = store('tmlb-' + sc), keys = [];
  for await (const page of st.list({ paginate: true })) keys.push(...page.blobs.map(b => b.key));
  const rows = (await Promise.all(keys.slice(0, 3000).map(async k => ({ ...(await st.get(k, { type: 'json' })), key: hmac('tm|' + k).slice(0, 8) })))).filter(r => r.roi != null);
  rows.sort((p, q) => q.roi - p.roi);
  return rows.map((r, i) => ({ ...r, rank: i + 1 }));
}
async function tmRoute(req, parts) {
  const st = store('tm'), what = parts[1];
  if (what === 'list' && req.method === 'GET') {
    let id = null; if (req.headers.get('authorization')) { try { id = await auth(req); } catch {} }
    const cache = store('board'); let tops = await cache.get('tmtops', { type: 'json' });
    if (!tops || Date.now() - tops.t > BOARD_TTL) {
      tops = { t: Date.now(), m: {} };
      for (const sc of TM_IDS) { const b = await tmBoard(sc); tops.m[sc] = { top: b[0] ? { name: b[0].name, roi: b[0].roi } : null, players: b.length }; }
      await cache.setJSON('tmtops', tops);
    }
    const mine = id ? Object.fromEntries(await Promise.all(TM_IDS.map(async sc => [sc, (await store('tmlb-' + sc).get(id, { type: 'json' }))?.roi ?? null]))) : {};
    return json({ step: TM_STEP, scenarios: TM_IDS.map(sc => ({ ...tmInfo(sc), ...tops.m[sc], best: mine[sc] ?? null })) });
  }
  if (what === 'board' && req.method === 'GET') {
    const sc = TM_IDS.includes(parts[2]) ? parts[2] : 'mystery', b = await tmBoard(sc);
    let me = null; if (req.headers.get('authorization')) { try { const id = await auth(req), r = await store('tmlb-' + sc).get(id, { type: 'json' }); if (r) me = b.find(x => x.key === hmac('tm|' + id).slice(0, 8)) || null; } catch {} }
    return json({ scenario: tmInfo(sc), rows: b.slice(0, 50), players: b.length, me });
  }
  const id = await auth(req);
  if (what === 'start' && req.method === 'POST') {
    const body = await req.json().catch(() => ({}));
    const sc = TM_IDS.includes(body.sc) ? body.sc : null; if (!sc) throw new HttpErr(400, 'Unknown scenario');
    const keys = Object.keys(TM_DATA), real = sc === 'mystery' ? keys[randomBytes(1)[0] % keys.length] : sc;
    const scale = sc === 'mystery' ? 1000 / TM_DATA[real].c[0][0] : 1;
    const acct = await store('accounts').get(id, { type: 'json' });
    const x = { id: randomBytes(8).toString('hex'), by: id, sc, real, scale, start: Date.now(), n: TM_DATA[real].c.length, k: TM_CTX - 1, done: false, final: null,
      name: acct ? pubName(id, acct) : 'Trader ' + id.slice(-4), acct: duelSub('tm') };
    x.acct.bal = TM_START;
    await st.setJSON(x.id, x, { onlyIfNew: true });
    await store('tmidx').setJSON(id, { sid: x.id, t: Date.now() });
    return json({ session: tmView(x) });
  }
  const sid = String(what || '').replace(/[^a-f0-9]/g, '').slice(0, 16), act = parts[2] || 'view';
  if (!sid) throw new HttpErr(404, 'Session not found');
  const body = req.method === 'POST' ? await req.json().catch(() => ({})) : {};
  let scored = false;
  const x = await withJSON(st, sid, async x => {
    if (!x || x.by !== id) throw new HttpErr(404, 'Session not found');
    const was = x.done;
    if (tmFinish(x)) { scored = true; return; }
    if (x.done) { if (act === 'view') return false; throw new HttpErr(400, 'This replay has ended'); }
    const k = tmShown(x) - 1; tmAdvance(x, k);
    const px = tmCands(x)[k][3], a = x.acct, t = tmT(x, k);
    if (act === 'open') {
      const s = body.s === -1 ? -1 : 1, col = num(body.col, 1, 1e9), lev = Math.round(num(body.lev, 1, MAXLEV)), fee = col * lev * FEE;
      if (col + fee > a.bal + 1e-9) throw new HttpErr(400, 'Not enough balance');
      if (a.pos.length >= 10) throw new HttpErr(400, 'Max 10 open positions');
      a.bal -= col + fee; a.fees += fee; a.realized -= fee;
      openInto(a, { m: TM_DATA[x.real].coin, s, col, lev, fee }, px, t); a.pos[a.pos.length - 1].k = k;
    } else if (act === 'close') {
      const p = a.pos.find(q => q.id === +body.id); if (!p) throw new HttpErr(404, 'Position not found');
      closeInto(a, p, px, 'manual', 1, t);
    } else if (act === 'closeAll') { for (const p of [...a.pos]) closeInto(a, p, px, 'manual', 1, t); }
    else if (act !== 'view') throw new HttpErr(404, 'Unknown action');
    if (act === 'view' && !was && !x.done) return false;
  }, null);
  if (scored) {
    const roi = (x.final / TM_START - 1) * 100, lb = store('tmlb-' + x.sc);
    await withJSON(lb, id, r => { if (r.roi != null && r.roi >= roi) return false; Object.assign(r, { name: x.name, roi, final: x.final, t: Date.now(), real: x.real }); }, {});
    await store('board').delete('tmtops');
    const b = await tmBoard(x.sc); x.rank = b.findIndex(r => r.key === hmac('tm|' + id).slice(0, 8)) + 1 || null;
    x.best = (await lb.get(id, { type: 'json' }))?.roi ?? roi;
  }
  return json({ session: { ...tmView(x), best: x.best ?? null } });
}

/* ---------- Starknet anchoring: hourly Merkle roots of sealed receipts and proofs ---------- */
// Every sealed-trade receipt and proof link goes into the current UTC hour's batch. Once the hour
// is over, a scheduled job (anchor-hourly.mjs) publishes the batch's Merkle root to the
// ReceiptAnchor contract on Starknet. Only hashes go on-chain: no names, trades or account IDs.
const STARK = {
  network: process.env.STARK_NETWORK === 'sepolia' ? 'sepolia' : process.env.STARK_NETWORK === 'devnet' ? 'devnet' : 'mainnet',
  rpc: process.env.STARK_RPC || '', publicRpc: process.env.STARK_PUBLIC_RPC || '',
  address: process.env.STARK_ACCOUNT_ADDRESS || '', key: process.env.STARK_PRIVATE_KEY || '', contract: process.env.STARK_ANCHOR_CONTRACT || '',
};
// ZAN's public nodes compile the newest Sierra versions; some other public nodes lag behind.
const DEFAULT_RPC = { mainnet: 'https://api.zan.top/public/starknet-mainnet', sepolia: 'https://api.zan.top/public/starknet-sepolia' };
STARK.rpc ||= DEFAULT_RPC[STARK.network] || '';
STARK.publicRpc ||= DEFAULT_RPC[STARK.network] || '';
STARK.explorer = STARK.network === 'sepolia' ? 'https://sepolia.voyager.online' : STARK.network === 'mainnet' ? 'https://voyager.online' : '';
// When a node can't estimate fees (e.g. it can't compile a new Sierra version yet), send with
// explicit limits based on the latest block's gas prices instead.
const isEstimateErr = e => /estimateFee|simulateTransaction|compile Sierra|Cannot compile/i.test(String(e?.message || e));
async function explicitBounds(provider) {
  const b = await provider.getBlockWithTxHashes('latest'), p = k => BigInt(b?.[k]?.price_in_fri || '0x0');
  return { l1_gas: { max_amount: 60000n, max_price_per_unit: p('l1_gas_price') * 2n }, l2_gas: { max_amount: 3000000000n, max_price_per_unit: p('l2_gas_price') * 2n }, l1_data_gas: { max_amount: 30000n, max_price_per_unit: p('l1_data_gas_price') * 2n } };
}
// tip: 0 stops starknet.js from scanning recent blocks for a tip (public nodes rate-limit that burst).
const isRateErr = e => /cu limit|too fast|rate limit|429/i.test(String(e?.message || e));
async function retry(fn) { for (let i = 0; ; i++) { try { return await fn(); } catch (e) { if (!isRateErr(e) || i >= 4) throw e; await new Promise(z => setTimeout(z, 1200 * (i + 1))); } } }
async function sendTx(provider, fn) {
  try { return await retry(() => fn({ tip: 0 })); }
  catch (e) { if (!isEstimateErr(e)) throw e; console.log('fee estimate failed, sending with explicit limits'); const rb = await retry(() => explicitBounds(provider)); return await retry(() => fn({ tip: 0, resourceBounds: rb })); }
}
const anchorReady = () => !!(STARK.rpc && STARK.address && STARK.key);
const batchOf = ts => { const d = new Date(ts); return d.getUTCFullYear() * 1e6 + (d.getUTCMonth() + 1) * 1e4 + d.getUTCDate() * 100 + d.getUTCHours(); };
const batchStart = b => Date.UTC(Math.floor(b / 1e6), Math.floor(b / 1e4) % 100 - 1, Math.floor(b / 100) % 100, b % 100);
const H = x => createHash('sha256').update(x).digest();
// Merkle tree: leaf = sha256("sl-leaf|" + value); parent = sha256(left || right); a lone node moves up unchanged.
function merkleLayers(values) {
  let level = values.map(v => H('sl-leaf|' + v)); const layers = [level];
  while (level.length > 1) { const nx = []; for (let i = 0; i < level.length; i += 2) nx.push(i + 1 < level.length ? H(Buffer.concat([level[i], level[i + 1]])) : level[i]); level = nx; layers.push(level); }
  return layers;
}
const rootFelt = hex => '0x' + hex.slice(0, 62); // first 248 bits fit in one Starknet felt
function merklePath(layers, idx) {
  const path = [];
  for (let d = 0; d < layers.length - 1; d++) { const sib = idx ^ 1; if (sib < layers[d].length) path.push({ h: layers[d][sib].toString('hex'), r: idx % 2 === 0 }); idx >>= 1; }
  return path;
}
async function addLeaves(values) {
  if (!values.length) return;
  // never add to an hour that is already on-chain: its root must not change
  let t = Date.now(); while (await store('anchors').get(String(batchOf(t)), { type: 'json' })) t += 36e5;
  const b = String(batchOf(t));
  try { await withJSON(store('anchorleaves'), b, l => { l.l.push(...values); }, { l: [] }); } catch (e) { console.error('anchor leaves', e); }
}
const proofLeaf = rec => 'proof|' + sha(JSON.stringify(rec));
const sealsOf = a => new Set([...a.pos, ...a.hist].map(x => x.seal).filter(Boolean));
async function anchorContract() {
  if (STARK.contract) return { address: STARK.contract, network: STARK.network };
  const c = await store('meta').get('anchorContract', { type: 'json' });
  return c && c.network === STARK.network ? c : null;
}
// Runs from the hourly scheduled function. Netlify stops scheduled functions after ~30s, so every
// step is saved as soon as its transaction is sent and confirmed on a later run if needed.
export async function runAnchor({ now = Date.now(), max = 24, settle = 3 * 6e4, budget = 20e3 } = {}) {
  if (!anchorReady()) return { skipped: 'Starknet anchoring is not configured' };
  const t0 = Date.now(), left = () => budget - (Date.now() - t0);
  const { RpcProvider, Account } = await import('starknet');
  const provider = new RpcProvider({ nodeUrl: STARK.rpc });
  const account = new Account({ provider, address: STARK.address, signer: STARK.key });
  const meta = store('meta'), out = { network: STARK.network, anchored: [], confirmed: [] };
  const ok = async (tx, ms) => { try { const r = await provider.waitForTransaction(tx, { retryInterval: 1500, lifeCycleRetries: Math.max(1, Math.floor(ms / 1500)) }); return r.isSuccess ? r.isSuccess() : (r.execution_status || r.value?.execution_status) !== 'REVERTED'; } catch (e) { return /REVERTED|REJECTED/i.test(String(e?.message || e)) ? false : null; } };
  let c = STARK.contract ? { address: STARK.contract, network: STARK.network, ready: true } : await meta.get('anchorContract', { type: 'json' });
  if (c && c.network !== STARK.network) c = null;
  if (c && !c.ready) { // a deploy was sent on an earlier run: confirm it
    const r = await ok(c.deployTx, Math.min(8e3, left()));
    if (r === true) { c.ready = true; await meta.setJSON('anchorContract', c); out.deployed = c; }
    else if (r === false) c = null; else return { ...out, waiting: 'contract deployment' };
  }
  if (!c) {
    const { classes } = (await import('./lib/anchor-class.mjs')).default;
    let dec = null, lastErr = null;
    for (const cls of classes) { // newest Sierra first; fall back if the network doesn't accept it
      try { dec = await sendTx(provider, d => account.declareIfNot({ contract: cls.sierra, casm: cls.casm }, d)); out.sierra = cls.sierraVersion; break; }
      catch (e) { lastErr = e; if (!/Invalid contract class|not supported|Cannot compile|compile Sierra/i.test(String(e?.message || e))) throw e; console.log(`Sierra ${cls.sierraVersion} not accepted, trying the next build`); }
    }
    if (!dec) throw lastErr;
    if (dec.transaction_hash) { const r = await ok(dec.transaction_hash, Math.min(12e3, left())); if (r !== true) return { ...out, waiting: 'contract declaration' }; }
    const dep = await sendTx(provider, d => account.deployContract({ classHash: dec.class_hash, constructorCalldata: [STARK.address] }, d));
    c = { address: dep.contract_address, classHash: dec.class_hash, network: STARK.network, deployTx: dep.transaction_hash, ready: false, t: Date.now() };
    await meta.setJSON('anchorContract', c);
    if ((await ok(dep.transaction_hash, Math.min(10e3, left()))) !== true) return { ...out, waiting: 'contract deployment', contract: c.address };
    c.ready = true; await meta.setJSON('anchorContract', c); out.deployed = c;
  }
  out.contract = c.address;
  const lst = store('anchorleaves'), ast = store('anchors'), keys = [], done = [];
  for await (const page of lst.list({ paginate: true })) keys.push(...page.blobs.map(x => x.key));
  for await (const page of ast.list({ paginate: true })) done.push(...page.blobs.map(x => x.key));
  // confirm batches whose transaction was sent on an earlier run
  for (const key of done) {
    if (left() < 4e3) break;
    const rec = await ast.get(key, { type: 'json' }); if (!rec || rec.status !== 'sent') continue;
    const onchain = await retry(() => provider.callContract({ contractAddress: c.address, entrypoint: 'get_anchor', calldata: [String(rec.batch)] }));
    if (BigInt(onchain[0]) === BigInt(rec.felt)) { rec.status = 'confirmed'; await ast.setJSON(key, rec); out.confirmed.push(rec.batch); }
    else if ((await ok(rec.tx, 2e3)) === false) await ast.delete(key); // reverted: retry below
  }
  const cur = batchOf(now), doneSet = new Set((await Promise.all(done.map(async k => (await ast.get(k, { type: 'json' })) ? k : null))).filter(Boolean));
  for (const key of keys.sort()) {
    if (out.anchored.length >= max || left() < 6e3) break;
    const b = +key; if (!(b < cur) || now < batchStart(b) + 36e5 + settle || doneSet.has(key)) continue;
    const leaves = (await lst.get(key, { type: 'json' }))?.l || []; if (!leaves.length) continue;
    const layers = merkleLayers(leaves), root = layers.at(-1)[0].toString('hex'), felt = rootFelt(root);
    const onchain = await retry(() => provider.callContract({ contractAddress: c.address, entrypoint: 'get_anchor', calldata: [String(b)] }));
    const rec = { batch: b, root, felt, count: leaves.length, tx: null, contract: c.address, network: STARK.network, t: Date.now(), status: 'confirmed' };
    if (BigInt(onchain[0]) === 0n) {
      const r = await sendTx(provider, d => account.execute({ contractAddress: c.address, entrypoint: 'anchor', calldata: [String(b), felt, String(leaves.length)] }, d));
      rec.tx = r.transaction_hash; rec.status = 'sent'; await ast.setJSON(key, rec);
      if ((await ok(r.transaction_hash, Math.min(8e3, left()))) === true) { rec.status = 'confirmed'; await ast.setJSON(key, rec); }
    } else if (BigInt(onchain[0]) !== BigInt(felt)) { console.error('anchor mismatch', key); continue; }
    else await ast.setJSON(key, rec);
    out.anchored.push(rec);
  }
  return out;
}
async function anchorRoute(req, parts, url) {
  const what = parts[1];
  if (what === 'info') {
    const c = await anchorContract();
    return json({ enabled: !!c, network: STARK.network, contract: c?.address || null, explorer: STARK.explorer, rpc: STARK.publicRpc || null, selector: '0x19d579b184fe8166560255e95d18b3670866751cb2cc513d04062a53f99dcd8' });
  }
  if (what === 'batches') {
    const ast = store('anchors'), keys = [];
    for await (const page of ast.list({ paginate: true })) keys.push(...page.blobs.map(x => x.key));
    const recent = keys.sort().reverse().slice(0, 48);
    const rows = await Promise.all(recent.map(k => ast.get(k, { type: 'json' })));
    return json({ batches: rows.filter(Boolean), total: keys.length, contract: (await anchorContract())?.address || null, explorer: STARK.explorer, network: STARK.network });
  }
  if (what === 'proof') {
    const leaf = String(url.searchParams.get('leaf') || '').slice(0, 200), ts = +url.searchParams.get('ts') || Date.now();
    if (!leaf) throw new HttpErr(400, 'Missing leaf');
    const lst = store('anchorleaves');
    for (let k = 0; k < 6; k++) { // a receipt lands in the hour it was sealed, which can be a little after it opened
      const b = batchOf(ts + k * 36e5), got = await lst.get(String(b), { type: 'json' }), idx = got ? got.l.indexOf(leaf) : -1;
      if (idx < 0) continue;
      const layers = merkleLayers(got.l), root = layers.at(-1)[0].toString('hex');
      const a = await store('anchors').get(String(b), { type: 'json' });
      return json({ batch: b, index: idx, count: got.l.length, path: merklePath(layers, idx), root, felt: rootFelt(root), anchored: a && a.root === root ? a : null, explorer: STARK.explorer, network: STARK.network });
    }
    throw new HttpErr(404, 'Receipt not in a batch yet');
  }
  throw new HttpErr(404, 'Not found');
}

/* ---------- Proof cards: signed, verifiable, anonymous by default ---------- */
const PROOF_DAY_MAX = 40;
const proofSig = rec => hmac('proof|' + JSON.stringify(rec));
async function proofRoute(req, parts) {
  const st = store('proofs');
  if (req.method === 'GET') {
    const pid = String(parts[1] || '').replace(/[^a-z0-9]/g, '').slice(0, 16);
    const got = pid && await st.get(pid, { type: 'json' });
    if (!got) throw new HttpErr(404, 'This proof does not exist');
    return json({ id: pid, proof: got.rec, verified: got.sig === proofSig(got.rec), created: got.created });
  }
  const id = await auth(req), body = await req.json().catch(() => ({}));
  const a = await store('accounts').get(id, { type: 'json' });
  if (!a) throw new HttpErr(400, 'Make a trade first');
  const who = body.named ? a.name : 'Anonymous trader';
  let rec;
  if (body.kind === 'trade') {
    const h = a.hist.find(x => x.id === +body.hid); if (!h) throw new HttpErr(404, 'Trade not found');
    rec = { kind: 'trade', who, m: h.m, side: h.s > 0 ? 'long' : 'short', lev: h.lev, entry: h.entry, exit: h.exit, roe: h.pnl / h.col * 100, pnl: h.pnl, why: h.why, opened: h.t0, closed: h.t, seal: h.seal || null, salt: h.salt || null };
  } else {
    const b = await leaderboard(a.day), pk = pubKey(id, a), row = b.rows.find(r => r.key === pk);
    const score=scored(a);rec = { kind: 'day', who, day: a.day, pnl: score.realized, roi: score.realized / (START * (1 + (score.refills || 0))) * 100, trades: score.trades, wins: score.wins, rank: row?.rank || null, players: b.players };
  }
  rec.issued = Date.now();
  const day = dayInfo().key;
  await withJSON(store('proofidx'), id, l => { if (l.day !== day) { l.day = day; l.n = 0; } if (++l.n > PROOF_DAY_MAX) throw new HttpErr(429, 'Proof limit reached for today'); }, { day, n: 0 });
  const pid = randomBytes(8).toString('hex').replace(/[^a-z0-9]/g, '').slice(0, 12);
  await st.setJSON(pid, { rec, sig: proofSig(rec), created: Date.now() }, { onlyIfNew: true });
  await addLeaves([proofLeaf(rec)]);
  return json({ id: pid, proof: rec, verified: true });
}

// Delete everything we keep about a player. Codenamed public records (old duels, proofs) stay anonymous.
async function deleteAccount(req) {
  const id = await auth(req), day = dayInfo().key;
  await Promise.all([store('accounts').delete(id), store('lb-' + day).delete(id), store('lb-' + prevDayKey()).delete(id), store('lb-launch1-' + day).delete(id), store('lb-launch1-' + prevDayKey()).delete(id), store('duelidx').delete(id), store('proofidx').delete(id), store('tmidx').delete(id)]);
  await store('board').delete('top-launch1-' + day);
  return json({ deleted: true });
}

/* ---------- handler ---------- */
export default async (req) => {
  try {
    const url = new URL(req.url), path = url.pathname.replace(/^.*\/api\/?/, '').replace(/\/$/, '');
    await loadSecret();
    if (path === 'proof' || path.startsWith('proof/')) return await proofRoute(req, path.split('/'));
    if (path.startsWith('anchor/')) return await anchorRoute(req, path.split('/'), url);
    if (path === 'account/delete' && req.method === 'POST') return await deleteAccount(req);
    if (path === 'tm' || path.startsWith('tm/')) return await tmRoute(req, path.split('/'));
    if (path === 'duel' || path.startsWith('duel/') || path === 'duels/mine') { const parts = path === 'duels/mine' ? ['duel', 'mine'] : path.split('/'); return await duelRoute(req, parts, new Map()); }
    if (req.method === 'GET' && path === 'leaderboard') {
      const di = dayInfo(), day = url.searchParams.get('day') === 'yesterday' ? prevDayKey() : di.key;
      const b = await leaderboard(day);
      let me = null;
      const h = req.headers.get('authorization');
      if (h) { try { const id = await auth(req); const r = await store('lb-launch1-' + day).get(id, { type: 'json' }); if (r) { const k = r.pk || id.slice(-8); me = { key: k, rank: b.rows.find(x => x.key === k)?.rank || null, pnl: r.pnl, trades: r.trades }; } } catch {} }
      return json({ ...b, me, resetAt: di.end, today: di.key });
    }
    const id = await auth(req);
    const body = req.method === 'POST' ? await req.json().catch(() => ({})) : {};
    const act = path || 'me', accts = store('accounts'), cache = new Map();
    for (let attempt = 0; attempt < 4; attempt++) {
      const got = await accts.getWithMetadata(id, { type: 'json' });
      let a = got?.data, etag = got?.etag;
      const fresh = !a;
      if (fresh) { a = newAccount(cleanName(body.name) || 'Trader ' + id.slice(-4)); a.day = dayInfo().key; }
      const before = sealsOf(a);
      const rolled = await rollover(id, a, cache);
      const firstLaunchVisit=beginLaunchScores(a);
      const settled = (await settle(a)) | (await settleLive(a, cache));
      await apply(a, act, body, cache);
      const changed = firstLaunchVisit || fresh || rolled || settled || act !== 'me';
      if (changed) {
        const res = fresh ? await accts.setJSON(id, a, { onlyIfNew: true }) : await accts.setJSON(id, a, { onlyIfMatch: etag });
        if (res && res.modified === false) continue; // someone else wrote first: reload and retry
        await store('lb-launch1-' + a.day).setJSON(id, boardRow(id, a));
        await addLeaves([...sealsOf(a)].filter(x => !before.has(x)));
      }
      return json({ account: a, resetAt: dayInfo().end, alias: aliasOf(id, a.day), pk: pubKey(id, a) });
    }
    throw new HttpErr(409, 'Busy, please retry');
  } catch (e) {
    if (e instanceof HttpErr) return json({ error: e.message }, e.status);
    console.error(e);
    return json({ error: 'Server error' }, 500);
  }
};

export const config = { path: '/api/*' };
