/* Form Factory Hybrid Games · Praha VOL 2 (tři workouty + finále)
   Sdílená logika pro /praha/vol2/{zapis,tv,tv2,vlny,karty,vysledky}.
   Vlny se počítají ze soupisky (pořadí řádků) a plánu (start první vlny, takt, limit, velikost vlny). */
window.MW = (function () {
  const EV = 'praha-vol2';
  const API = '/api/results?ev=' + EV;
  const BASE = '/praha/vol2/';
  const INFO = { city: 'Praha', vol: 'VOL 2', day: 'So 23. 1. 2027', place: 'Form Factory Vinohradská' };

  /* q: počet pro ženy/muže, u: jednotka. Pořadí položek = pořadí na score kartě. */
  const WOD = {
    w1: {
      k: 'w1', n: 'WOD 1', zone: 1, type: 'For time', title: '100 Wall balls',
      note: 'Každá pauza = 5 burpees. Wall ball 4/6 kg, target 2,70/3,00 m.',
      items: [{ n: 'Wall balls', q: { W: 100, M: 100 }, u: 'op.', tally: 10 }]
    },
    w2: {
      k: 'w2', n: 'WOD 2', zone: 2, type: 'For time', title: 'Row · Burpees · Sled',
      note: 'Sled 120/170 kg. Úsek dráhy 12,5 m, 25 m = tam a zpět.',
      items: [
        { n: 'Row', q: { W: 20, M: 30 }, u: 'cal' },
        { n: 'Burpees', q: { W: 15, M: 15 }, u: 'op.' },
        { n: 'Sled push', q: { W: 25, M: 25 }, u: 'm', step: 12.5 },
        { n: 'Row', q: { W: 10, M: 15 }, u: 'cal' },
        { n: 'Burpees', q: { W: 15, M: 15 }, u: 'op.' },
        { n: 'Sled push', q: { W: 25, M: 25 }, u: 'm', step: 12.5 }
      ]
    },
    w3: {
      k: 'w3', n: 'WOD 3', zone: 1, type: 'For time', title: 'Ski · Deadlift · Push-ups',
      note: 'KB 16/24 kg.',
      items: [
        { n: 'SkiErg', q: { W: 20, M: 30 }, u: 'cal' },
        { n: 'Heavy KB deadlift', q: { W: 25, M: 25 }, u: 'op.' },
        { n: 'HR push-ups', q: { W: 30, M: 30 }, u: 'op.' },
        { n: 'Heavy KB deadlift', q: { W: 25, M: 25 }, u: 'op.' },
        { n: 'SkiErg', q: { W: 20, M: 30 }, u: 'cal' }
      ]
    },
    f: {
      k: 'f', n: 'Finále', zone: 1, type: 'For time', title: 'Finálový workout',
      note: 'Top 4 ženy a top 4 muži. Workout se zveřejní v den závodu.',
      items: [{ n: 'Opakování celkem', q: { W: 0, M: 0 }, u: 'op.' }]
    }
  };
  const ORDER = ['w1', 'w2', 'w3'];
  const CATS = [['W', 'Ženy'], ['M', 'Muži']];

  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const f1 = (n) => (Math.round(n * 10) / 10).toLocaleString('cs-CZ', { maximumFractionDigits: 1 });
  const pad = (n) => String(n).padStart(2, '0');
  const hm = (ms) => { const d = new Date(ms); return pad(d.getHours()) + ':' + pad(d.getMinutes()); };
  const hms = (ms) => { const d = new Date(ms); return hm(ms) + (d.getSeconds() ? ':' + pad(d.getSeconds()) : ''); };
  const mmss = (sec) => { sec = Math.max(0, Math.round(sec)); return Math.floor(sec / 60) + ':' + pad(sec % 60); };
  const parseTime = (v) => {
    v = String(v || '').trim().replace(',', ':').replace('.', ':');
    if (!v) return null;
    let m = v.match(/^(\d{1,2}):(\d{1,2})$/);
    if (m) return +m[1] * 60 + +m[2];
    m = v.match(/^(\d{1,4})$/);
    if (m) { const n = m[1]; return n.length <= 2 ? +n : +n.slice(0, -2) * 60 + +n.slice(-2); }
    return null;
  };

  /* ---------- vlny ---------- */
  /* rovnoměrné dělení: 13 lidí po 4 → 4+3+3+3, nikdo nestartuje sám */
  const split = (list, size) => {
    if (!list.length) return [];
    const k = Math.ceil(list.length / size), out = [];
    let i = 0;
    for (let h = 0; h < k; h++) { const n = Math.floor(list.length / k) + (h < list.length % k ? 1 : 0); out.push(list.slice(i, i + n)); i += n; }
    return out;
  };
  /* pořadí: ženy, pak muži (v pořadí ze soupisky). WOD 1 míchá kategorie (každý má svůj míč), WOD 2 a 3 jsou po kategoriích. */
  function heats(S, w) {
    const P = S.plan[w], A = S.athletes;
    const W = A.filter((a) => a.cat === 'W'), M = A.filter((a) => a.cat === 'M');
    let groups;
    if (w === 'w1') groups = split(W.concat(M), P.size);
    else if (w === 'f') groups = finalists(S).filter((g) => g.length);
    else groups = split(W, P.size).concat(split(M, P.size));
    return groups.map((g, i) => ({ w, h: i + 1, t0: P.t0 + i * P.slot * 60e3, t1: P.t0 + i * P.slot * 60e3 + P.cap * 60e3, lanes: g.map((a, j) => ({ ...a, lane: j + 1 })) }));
  }
  const allHeats = (S) => ORDER.concat(['f']).flatMap((w) => heats(S, w));
  /* kde a kdy startuje atlet */
  function athletePlan(S) {
    const m = new Map(S.athletes.map((a) => [a.no, {}]));
    for (const H of allHeats(S)) for (const a of H.lanes) if (m.has(a.no)) m.get(a.no)[H.w] = H;
    return m;
  }
  /* nejkratší pauzy mezi workouty (min) */
  function restCheck(S) {
    const pl = athletePlan(S); let r12 = Infinity, r23 = Infinity, who12 = null, who23 = null;
    for (const a of S.athletes) {
      const p = pl.get(a.no);
      if (p.w1 && p.w2) { const r = (p.w2.t0 - p.w1.t1) / 60e3; if (r < r12) { r12 = r; who12 = a; } }
      if (p.w2 && p.w3) { const r = (p.w3.t0 - p.w2.t1) / 60e3; if (r < r23) { r23 = r; who23 = a; } }
    }
    return { r12, r23, who12, who23 };
  }

  /* ---------- skóre ---------- */
  const isDns = (r) => r === 'dns';
  /* hodnota pro řazení: dokončil = podle času, v limitu = podle hotových položek a rozdělané položky */
  function key(w, a, r) {
    if (!r || isDns(r)) return null;
    if (r.t != null) return [0, r.t];
    const it = WOD[w].items, cur = it[r.i];
    const frac = cur ? (cur.q[a.cat] ? r.p / cur.q[a.cat] : r.p / 1000) : 0;
    return [1, -(r.i + Math.min(frac, 0.999))];
  }
  const cmp = (x, y) => x[0] - y[0] || x[1] - y[1];
  function label(w, a, r) {
    if (!r) return '';
    if (isDns(r)) return 'DNS';
    if (r.t != null) return mmss(r.t);
    const it = WOD[w].items;
    if (w === 'f' || it.length === 1) return 'CAP ' + f1(r.p) + ' ' + (it[0].u === 'op.' ? 'op.' : it[0].u);
    const cur = it[r.i];
    return 'CAP ' + r.i + '/' + it.length + (cur && r.p ? ' +' + f1(r.p) + ' ' + cur.u : '');
  }
  /* body za workout = 100 × (N − pořadí) / (N − 1), shoda = průměrné pořadí */
  function points(S, w, cat) {
    const sc = (S.mscores && S.mscores[w]) || {};
    const L = S.athletes.filter((a) => a.cat === cat && sc[a.no] && !isDns(sc[a.no])).map((a) => ({ a, k: key(w, a, sc[a.no]) }));
    L.sort((p, q) => cmp(p.k, q.k));
    const N = L.length, out = new Map();
    let j = 0;
    while (j < N) {
      let k = j;
      while (k + 1 < N && cmp(L[k + 1].k, L[j].k) === 0) k++;
      const r = (j + k + 2) / 2;
      for (let x = j; x <= k; x++) out.set(L[x].a.no, { rank: r, pts: N > 1 ? 100 * (N - r) / (N - 1) : 100 });
      j = k + 1;
    }
    return out;
  }
  /* celkové pořadí po WOD 1–3: součet bodů; shoda = víc bodů ve WOD 3, pak WOD 2, pak WOD 1; úplná shoda = sdílené místo */
  const r1 = (x) => Math.round(x * 100);
  function standings(S, cat) {
    const P = ORDER.map((w) => points(S, w, cat));
    const rows = S.athletes.filter((a) => a.cat === cat).map((a) => {
      const per = P.map((m) => m.get(a.no) || null);
      const total = per.reduce((s, x) => s + (x ? x.pts : 0), 0);
      const n = per.filter(Boolean).length;
      const dns = ORDER.some((w) => isDns((S.mscores[w] || {})[a.no]));
      const tk = [r1(total), r1(per[2] ? per[2].pts : 0), r1(per[1] ? per[1].pts : 0), r1(per[0] ? per[0].pts : 0)];
      return { a, per, total, n, dns, tk };
    });
    const tcmp = (p, q) => (q.n > 0) - (p.n > 0) || q.tk[0] - p.tk[0] || q.tk[1] - p.tk[1] || q.tk[2] - p.tk[2] || q.tk[3] - p.tk[3];
    rows.sort(tcmp);
    rows.forEach((r, i) => { r.pos = r.n ? (i > 0 && rows[i - 1].n && tcmp(rows[i - 1], r) === 0 ? rows[i - 1].pos : i + 1) : null; });
    return rows;
  }
  /* finalisté = top 4 v kategorii; v rozjížďce finále jde 1. na dráhu 1 */
  function finalists(S) {
    return CATS.map(([c]) => standings(S, c).filter((r) => r.n === 3 && !r.dns).slice(0, 4).map((r) => r.a));
  }
  /* konečné pořadí: finalisté podle finále, ostatní podle součtu */
  function finalOrder(S, cat) {
    const st = standings(S, cat), fin = finalists(S)[cat === 'W' ? 0 : 1];
    const fs = (S.mscores.f || {});
    const inF = new Set(fin.map((a) => a.no));
    const F = st.filter((r) => inF.has(r.a.no)).map((r) => ({ ...r, fk: key('f', r.a, fs[r.a.no]) }));
    const done = F.every((r) => r.fk);
    if (done && F.length) F.sort((p, q) => cmp(p.fk, q.fk));
    const rest = st.filter((r) => !inF.has(r.a.no));
    return { final: F, rest, finalDone: done && F.length > 0 };
  }

  /* ---------- čas ---------- */
  let skew = 0;
  const now = () => Date.now() + skew;
  /* stav zóny v daném okamžiku: běžící vlna, další vlna */
  function zoneState(S, zone, t) {
    const H = allHeats(S).filter((h) => WOD[h.w].zone === zone).sort((a, b) => a.t0 - b.t0);
    const run = H.find((h) => t >= h.t0 && t < h.t1) || null;
    const next = H.find((h) => h.t0 > t) || null;
    const last = H.filter((h) => h.t1 <= t).pop() || null;
    return { run, next, last, all: H };
  }

  /* ---------- server ---------- */
  async function load() {
    const r = await fetch(API, { cache: 'no-store' });
    if (!r.ok) throw new Error('load');
    const S = await r.json();
    if (S.now) skew = S.now - Date.now();
    S.athletes = S.athletes || [];
    S.mscores = S.mscores || { w1: {}, w2: {}, w3: {}, f: {} };
    return S;
  }
  async function post(pin, body) {
    const r = await fetch(API, { method: 'POST', headers: { 'content-type': 'application/json', 'x-pin': pin }, body: JSON.stringify(body) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(j.error || 'Chyba ' + r.status);
    if (j.now) skew = j.now - Date.now();
    return j;
  }

  /* ---------- zvuk ---------- */
  let AC = null;
  const unlock = () => { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); AC.resume(); } catch (e) {} };
  const beep = (f = 880, d = 0.15, v = 0.6) => {
    if (!AC) return;
    const o = AC.createOscillator(), g = AC.createGain();
    o.frequency.value = f; g.gain.value = v; o.connect(g); g.connect(AC.destination);
    o.start(); g.gain.exponentialRampToValueAtTime(0.001, AC.currentTime + d); o.stop(AC.currentTime + d + 0.02);
  };
  const say = (txt) => { try { const u = new SpeechSynthesisUtterance(txt); u.lang = 'en-US'; u.rate = 1; u.volume = 1; speechSynthesis.speak(u); } catch (e) {} };

  const LOGO = '<svg viewBox="0 0 120 28" aria-label="Form Factory"><rect width="28" height="28" rx="3" fill="#C41D3E"/><path d="M7 7h14v4H11v3h8v4h-8v5H7z" fill="#fff"/><text x="34" y="13" font-family="Roboto Condensed,Arial" font-weight="800" font-size="11" fill="currentColor" letter-spacing=".5">FORM FACTORY</text><text x="34" y="25" font-family="Roboto Condensed,Arial" font-weight="400" font-size="9" fill="currentColor" letter-spacing="1.6">HYBRID GAMES</text></svg>';

  return { EV, API, BASE, INFO, WOD, ORDER, CATS, esc, f1, hm, hms, mmss, parseTime, split, heats, allHeats, athletePlan, restCheck, key, label, points, standings, finalists, finalOrder, now, zoneState, load, post, unlock, beep, say, LOGO };
})();
