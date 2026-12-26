/* Form Factory Hybrid Games · výpočet bodů a vykreslení výsledků (sdílí /result/ i /result/zapis/) */
window.HG = (function () {
  /* závody: každý má vlastní data na serveru (?ev=), počet drah a kapacitu */
  const EVENTS = {
    'praha-vol1': { city: 'Praha', vol: 'VOL 1', day: 'So 5. 12. 2026', date: 'Sobota 5. 12. 2026', place: 'Form Factory Vinohradská', lanes: 4, cap: 40, t0: '2026-12-05T09:30:00+01:00', base: '/result/', ro: true },
    'brno-vol1': { city: 'Brno', vol: 'VOL 1', day: 'Ne 24. 1. 2027', date: 'Neděle 24. 1. 2027', place: 'Form Factory Campus', lanes: 2, cap: 30, t0: '2027-01-24T09:30:00+01:00', base: '/brno/vol1/' }
  };
  /* /brno/vol1/tv → brno-vol1 · /result/… → archiv Praha VOL 1 · krátké odkazy (/tv, /tv2, /vlny, /odpocet) → nejbližší nadcházející závod */
  const evOf = () => {
    const q = new URLSearchParams(location.search).get('ev');
    if (q && EVENTS[q]) return q;
    const m = location.pathname.match(/^\/(praha|brno)\/(vol\d+)\//);
    if (m && EVENTS[m[1] + '-' + m[2]]) return m[1] + '-' + m[2];
    if (/^\/result\//.test(location.pathname)) return 'praha-vol1';
    const live = Object.keys(EVENTS).filter((k) => !EVENTS[k].ro).sort((a, b) => Date.parse(EVENTS[a].t0) - Date.parse(EVENTS[b].t0));
    return live.find((k) => Date.parse(EVENTS[k].t0) + 12 * 3600e3 > Date.now()) || live[live.length - 1] || 'praha-vol1';
  };
  /* krátké odkazy do konce soboty 23. 1. vedou na Prahu VOL 2 (vlastní nástroje v /result/mw/) */
  (function () {
    const p = location.pathname.replace(/\/$/, '');
    const map = { '/tv': 'tv', '/tv2': 'tv2', '/vlny': 'vlny', '/odpocet': 'vlny', '/countdown': 'vlny', '/karty': 'karty', '/zapis': 'zapis', '/vysledky': 'vysledky' };
    if (map[p] && Date.now() < Date.parse('2027-01-24T00:00:00+01:00')) location.replace('/praha/vol2/' + map[p] + '/');
  })();
  const EV = evOf(), E = EVENTS[EV], LANES = E.lanes;
  /* odkaz na stránku téhož závodu: link('tv'), link('vysledky') */
  const link = (pg) => (E.base === '/result/' ? (pg === 'vysledky' ? '/result/' : '/result/' + pg + '/') : E.base + pg + '/');
  const API = '/api/results?ev=' + EV;
  /* odkazy /result/… v HTML přepíšu na stránky aktuálního závodu, data-e="city|vol|day|date|place" doplní údaje závodu */
  /* aplikace na plochu: na adrese závodu (/brno/vol1/…) manifest téhož závodu */
  if (location.pathname.indexOf(E.base) === 0 && E.base !== '/result/') {
    const mf = document.querySelector('link[rel="manifest"]');
    if (mf) mf.setAttribute('href', mf.getAttribute('href').replace('/result/app/', E.base + 'app/'));
  }
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('a[href^="/result/"]').forEach((a) => {
      const m = a.getAttribute('href').match(/^\/result\/([a-z0-9]*)\/?$/);
      if (m && m[1] !== 'app') a.setAttribute('href', link(m[1] || 'vysledky'));
    });
    document.querySelectorAll('[data-e]').forEach((el) => { el.textContent = el.dataset.e.split('|').map((k) => E[k]).join(' '); });
    if (!/·/.test(document.title.split('Hybrid Games')[1] || '')) document.title = document.title + ' · ' + E.city + ' ' + E.vol;
  });
  const ST = [
    { k: 'A', n: 'SkiErg / Wall balls', v: { W: 25, M: 27 } },
    { k: 'B', n: 'Echo Bike / Snatch', v: { W: 22, M: 25 } },
    { k: 'C', n: 'Sled push / pull', v: { W: 25, M: 25 }, m: 1 },
    { k: 'D', n: 'RowErg / Burpees', v: { W: 25, M: 27 } },
    { k: 'E', n: 'Shuttle / Lunges', v: { W: 100, M: 100 }, m: 1 }
  ];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const f1 = (n) => (Math.round(n * 10) / 10).toLocaleString('cs-CZ', { maximumFractionDigits: 1 });
  const score = (a, r, i) => Math.round((r[i].k * ST[i].v[a.cat] + r[i].x) * 10) / 10;

  /* body za stanoviště = 100 × (N − pořadí) / (N − 1); shoda = průměrné pořadí; při shodě celku rozhoduje E, pak C */
  function rank(state, cat) {
    const L = state.athletes.filter((a) => a.cat === cat && !(state.dns && state.dns[a.no]));
    const done = L.filter((a) => state.scores[a.no]);
    const N = done.length;
    const pts = new Map(done.map((a) => [a.no, [0, 0, 0, 0, 0]]));
    const sc = (a, i) => score(a, state.scores[a.no], i);
    ST.forEach((s, i) => {
      const arr = done.map((a) => ({ a, v: sc(a, i) })).sort((p, q) => q.v - p.v);
      let j = 0;
      while (j < arr.length) {
        let k = j;
        while (k + 1 < arr.length && arr[k + 1].v === arr[j].v) k++;
        const r = (j + k + 2) / 2;
        for (let m = j; m <= k; m++) pts.get(arr[m].a.no)[i] = N > 1 ? (100 * (N - r)) / (N - 1) : 100;
        j = k + 1;
      }
    });
    const rows = done
      .map((a) => ({ a, p: pts.get(a.no), t: pts.get(a.no).reduce((x, y) => x + y, 0) }))
      .sort((p, q) => q.t - p.t || sc(q.a, 4) - sc(p.a, 4) || sc(q.a, 2) - sc(p.a, 2) || p.a.no - q.a.no);
    let pos = 0;
    rows.forEach((r, i) => {
      const prev = rows[i - 1];
      if (!prev || prev.t !== r.t || sc(prev.a, 4) !== sc(r.a, 4) || sc(prev.a, 2) !== sc(r.a, 2)) pos = i + 1;
      r.pos = pos;
    });
    const wait = L.filter((a) => !state.scores[a.no]).sort((p, q) => p.wave - q.wave || p.lane - q.lane);
    return { rows, wait, N, total: L.length };
  }

  function boards(state, el, freshWave) {
    el.innerHTML = '';
    [['W', 'Ženy'], ['M', 'Muži']].forEach(([cat, lbl]) => {
      const { rows, wait, N, total } = rank(state, cat);
      if (!total) return;
      let h = '<div class="board"><div class="bh"><b>' + lbl + '</b><span>' + N + ' / ' + total + ' zapsáno</span></div><table class="lb"><thead><tr><th>#</th><th class="n">Atlet</th><th>Body</th></tr></thead><tbody>';
      rows.forEach((r) => {
        const cls = (r.pos <= 3 ? 'top ' : '') + (freshWave && r.a.wave === freshWave ? 'new' : '');
        h += '<tr class="' + cls + '"><td class="pos">' + r.pos + '</td><td class="n"><small>' + r.a.no + '</small>' + esc(r.a.name) + '</td><td class="tot">' + f1(r.t) + '</td></tr>';
      });
      wait.forEach((a) => {
        h += '<tr class="wait"><td class="pos">–</td><td class="n"><small>' + a.no + '</small>' + esc(a.name) + '</td><td class="tot">vlna ' + a.wave + '</td></tr>';
      });
      el.insertAdjacentHTML('beforeend', h + '</tbody></table></div>');
    });
  }

  /* rozdíl hodin TV a serveru, aby všechny obrazovky ukazovaly stejný čas */
  let skew = 0;
  /* atlet zapsaný jen číslem (přišel bez přihlášení) */
  const norm = (j) => { (j.athletes || []).forEach((a) => { if (!a.name) { a.anon = true; a.name = 'bez jména'; } }); j.dns = {}; for (const k of Object.keys(j.scores || {})) if (j.scores[k] === 'dns') { j.dns[k] = 1; delete j.scores[k]; } return j; };
  async function load() {
    const t1 = Date.now();
    const r = await fetch(API, { cache: 'no-store' });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const j = await r.json();
    if (j.now) skew = j.now - (t1 + Date.now()) / 2;
    /* atlet zapsaný jen číslem (přišel bez přihlášení) */
    return norm(j);
  }
  const now = () => Date.now() + skew;

  /* časomíra: vlny po 5:30, na stanovišti 4:00 práce + 1:30 přesun, 5 stanovišť A–E */
  const GAP = 330, WORK = 240;
  function race(state, t) {
    const waves = state.athletes.length ? Math.max(...state.athletes.map((a) => a.wave)) : 10;
    const t0 = state.timer && state.timer.t0;
    const e = (t - t0) / 1000;
    const startOf = (w) => t0 + (w - 1) * GAP * 1000;
    if (e < 0) return { phase: 'pre', left: -e, n: -1, waves, prep: 1, prepIn: -e, startOf, st: [null, null, null, null, null] };
    const n = Math.floor(e / GAP), inB = e - n * GAP;
    if (n >= waves + 4) return { phase: 'done', left: 0, n, waves, prep: null, startOf, st: [null, null, null, null, null] };
    const st = [0, 1, 2, 3, 4].map((s) => { const w = n - s + 1; return w >= 1 && w <= waves ? w : null; });
    const work = inB < WORK;
    const prep = n + 2 <= waves ? n + 2 : null;
    return { phase: work ? 'work' : 'move', left: work ? WORK - inB : GAP - inB, frac: work ? inB / WORK : (inB - WORK) / (GAP - WORK), n, waves, st, prep, prepIn: prep ? (startOf(prep) - t) / 1000 : 0, startOf };
  }
  const mmss = (s) => { s = Math.max(0, Math.ceil(s)); const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(x).padStart(2, '0'); };
  const hhmm = (ms) => { const d = new Date(ms); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0') + (d.getSeconds() ? ':' + String(d.getSeconds()).padStart(2, '0') : ''); };

  const LOGO = "<svg viewBox=\"0 22.6 162 39.8\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><g fill=\"currentColor\"><polygon points=\"55.82 37.63 58.5 37.63 58.5 31.63 65.14 31.63 65.14 29.43 58.5 29.43 58.5 26.13 68.08 26.13 68.08 23.88 55.82 23.88 55.82 37.63\"/><polygon points=\"55.82 53.82 58.5 53.82 58.5 47.82 65.14 47.82 65.14 45.62 58.5 45.62 58.5 42.32 68.08 42.32 68.08 40.07 55.82 40.07 55.82 53.82\"/><path d=\"M100.72,27.98c0-.66-.11-1.28-.34-1.85-.25-.6-.63-1.08-1.13-1.43-.44-.3-.97-.51-1.57-.63-.61-.12-1.43-.18-2.47-.18h-7.81v13.74h2.68v-5.6h3.910l3.87,5.6h2.92l-3.93-5.72c2.57-.38,3.85-1.69,3.85-3.93M94.9,29.75h-4.8v-3.62h4.8c.71,0,1.21.02,1.5.06s.56.13.82.26c.57.27.84.77.84,1.5s-.28,1.21-.84,1.49c-.27.12-.55.2-.84.24-.29.04-.79.06-1.48.06\"/><polygon points=\"116.71 23.89 111.88 32.13 107.31 23.89 103.95 23.89 103.95 37.62 106.4 37.62 106.4 28.14 111.62 37.44 117.15 28.14 117.15 37.62 119.83 37.62 119.83 23.89 116.71 23.89\"/><path d=\"M80.56,23.74h-7.11c-1.91,0-3.47,1.55-3.47,3.46v7.11c0,1.91,1.56,3.46,3.47,3.46h7.12c1.91,0,3.46-1.55,3.46-3.46v-7.11c0-1.91-1.55-3.46-3.47-3.46M81.47,33.67c0,1.28-.83,1.83-1.78,1.83h-5.37c-1.01,0-1.77-.58-1.77-1.83v-5.82c0-1.18.85-1.85,1.77-1.85h5.37c.9,0,1.78.64,1.78,1.85v5.82Z\"/><path d=\"M147.26,44.15c0-.66-.11-1.28-.34-1.85-.25-.6-.63-1.08-1.13-1.43-.44-.3-.97-.51-1.57-.63-.61-.12-1.43-.18-2.47-.18h-7.81v13.74h2.68v-5.6h3.91l3.87,5.6h2.92l-3.93-5.72c2.57-.38,3.85-1.69,3.85-3.93M141.44,45.92h-4.8v-3.62h4.8c.71,0,1.21.02,1.5.06.29.04.56.13.82.26.57.27.84.77.84,1.5s-.28,1.21-.84,1.49c-.27.12-.55.2-.84.24-.29.04-.79.06-1.48.06\"/><path d=\"M127.1,39.91h-7.11c-1.91,0-3.47,1.55-3.47,3.46v7.11c0,1.91,1.56,3.46,3.47,3.46h7.12c1.91,0,3.46-1.55,3.46-3.46v-7.11c0-1.91-1.55-3.46-3.47-3.46M128.01,49.84c0,1.28-.83,1.83-1.78,1.83h-5.37c-1.010,0-1.77-.58-1.77-1.83v-5.82c0-1.18.85-1.85,1.77-1.85h5.37c.89,0,1.78.64,1.78,1.85v5.82Z\"/><polygon points=\"82.68 53.82 76.13 40.07 73.72 40.07 67.18 53.82 70.05 53.82 74.93 43.44 79.8 53.82 82.68 53.82\"/><polygon points=\"100.88 42.31 106.4 42.31 106.4 53.8 109.07 53.8 109.07 47.81 109.07 45.62 109.07 42.31 114.59 42.31 114.59 40.05 100.88 40.05 100.88 42.31\"/><path d=\"M98.5,51.52h-9.33c-.98,0-1.72-.56-1.72-1.77v-5.64c0-1.14.82-1.79,1.72-1.79h9.33v-2.25h-10.21c-1.87,0-3.39,1.52-3.39,3.38v6.95c0,1.86,1.52,3.38,3.39,3.38h10.21v-2.27h0Z\"/><polygon points=\"158.99 40.07 155.16 45.49 151.4 40.07 148.23 40.07 153.78 48.07 153.78 53.82 156.47 53.82 156.47 48.07 162 40.07 158.99 40.07\"/><polygon points=\"28.31 23.08 0 23.08 0 51.39 6.47 51.39 6.47 29.55 28.31 29.55 28.31 23.08\"/><polygon points=\"38.83 33.6 10.52 33.6 10.52 61.92 16.99 61.92 16.99 40.07 38.83 40.07 38.83 33.6\"/><rect x=\"21.03\" y=\"44.11\" width=\"6.47\" height=\"6.47\"/></g></svg>";
  /* plánovaný start vlny w na stanovišti A */
  const waveStart = (state, w) => state.timer.t0 + (w - 1) * GAP * 1000;
  const hms = (ms) => { const d = new Date(ms); return d.getHours() + ':' + String(d.getMinutes()).padStart(2, '0') + ':' + String(d.getSeconds()).padStart(2, '0'); };
  /* dlouhý odpočet: 3 d 23:59:59, pod den 23:59:59, pod hodinu 59:59 */
  const cdLong = (s) => { s = Math.max(0, Math.ceil(s)); const d = Math.floor(s / 86400), h = Math.floor((s % 86400) / 3600), m = Math.floor((s % 3600) / 60), x = s % 60, p = (n) => String(n).padStart(2, '0'); return d ? d + ' d ' + p(h) + ':' + p(m) + ':' + p(x) : h ? h + ':' + p(m) + ':' + p(x) : m + ':' + p(x); };
  /* rezervní místa do kapacity závodu: nejdřív volné dráhy ve stávajících vlnách, pak nové vlny */
  const reserve = (state, cap = E.cap) => { const A = state.athletes, used = new Set(A.map((a) => a.no)); let n = 0; const next = () => { do n++; while (used.has(n)); return n; };
    const out = [], W = A.length ? Math.max(...A.map((a) => a.wave)) : 0, room = () => A.length + out.length < cap;
    for (let w = 1; w <= W && room(); w++) for (let d = 1; d <= LANES && room(); d++) if (!A.some((a) => a.wave === w && a.lane === d)) { const c = [...new Set(A.filter((a) => a.wave === w).map((a) => a.cat))]; out.push({ no: next(), wave: w, lane: d, cat: c.length === 1 ? c[0] : null }); }
    for (let w = W + 1; room(); w++) for (let d = 1; d <= LANES && room(); d++) out.push({ no: next(), wave: w, lane: d, cat: null });
    return out; };
  return { EV, E, EVENTS, LANES, API, link, norm, reserve, cdLong, hms, LOGO, waveStart, ST, esc, f1, score, rank, boards, load, now, race, mmss, hhmm, GAP, WORK };
})();
