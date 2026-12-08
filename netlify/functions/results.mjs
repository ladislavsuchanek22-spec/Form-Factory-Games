// Výsledky Form Factory Hybrid Games: soupiska + skóre z karet vln.
// GET  /api/results  -> veřejný stav (soupiska, zapsaná kola/navíc)
// POST /api/results  -> zápis, chráněný PINem (env RESULTS_PIN), hlavička x-pin
// timer.t0 = start vlny 1 na stanovišti A (ms), časomíra na TV se počítá z něj
import { getStore } from "@netlify/blobs";

// Každý závod má vlastní data (?ev=…). Praha VOL 1 zůstává pod původním klíčem "state" a je jen pro čtení (archiv).
const EVENTS = {
  "praha-vol1": { key: "state", t0: "2026-12-05T09:30:00+01:00", ro: true },
  "brno-vol1": { key: "state:brno-vol1", t0: "2027-01-24T09:30:00+01:00" },
  "ostrava-vol1": { key: "state:ostrava-vol1", t0: "2027-01-31T09:30:00+01:00" },
};
const DEFAULT_EV = "praha-vol1";
const json = (o, status = 200) =>
  new Response(JSON.stringify(o), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });

const int = (v, min, max) => Number.isInteger(v) && v >= min && v <= max;

export default async (req) => {
  const evId = new URL(req.url).searchParams.get("ev") || DEFAULT_EV;
  const EV = EVENTS[evId];
  if (!EV) return json({ error: "Neznámý závod." }, 404);
  const KEY = EV.key, PLAN_T0 = Date.parse(EV.t0);
  const empty = () => ({ athletes: [], scores: {}, lastWave: null, updated: null, timer: { t0: PLAN_T0 } });
  const store = getStore({ name: "hybrid-games", consistency: "strong" });
  const load = async () => {
    const s = (await store.get(KEY, { type: "json" })) || empty();
    if (!s.timer || !Number.isFinite(s.timer.t0)) s.timer = { t0: PLAN_T0 };
    return s;
  };

  if (req.method === "GET") return json({ ...(await load()), now: Date.now() });
  if (req.method !== "POST") return json({ error: "Metoda není povolená." }, 405);

  const pin = (globalThis.Netlify?.env?.get("RESULTS_PIN")) || process.env.RESULTS_PIN;
  if (!pin || req.headers.get("x-pin") !== pin) return json({ error: "Špatný PIN." }, 401);

  let body;
  try { body = await req.json(); } catch { return json({ error: "Neplatná data." }, 400); }
  const s = await load();

  if (body.action === "check") return json({ ok: true, ro: !!EV.ro });
  if (EV.ro) return json({ error: "Tenhle závod je archiv, zápis je vypnutý." }, 403);

  if (body.action === "roster") {
    const list = Array.isArray(body.athletes) ? body.athletes : null;
    if (!list || list.length > 200) return json({ error: "Soupiska chybí nebo je moc dlouhá." }, 400);
    const seen = new Set();
    for (const a of list) {
      if (!int(a.no, 1, 9999) || typeof a.name !== "string" || !["W", "M", "X"].includes(a.cat) || !int(a.wave, 1, 99) || !int(a.lane, 1, 8))
        return json({ error: `Chybný řádek soupisky: ${JSON.stringify(a)}` }, 400);
      if (seen.has(a.no)) return json({ error: `Startovní číslo ${a.no} je v soupisce dvakrát.` }, 400);
      seen.add(a.no);
    }
    s.athletes = list.map((a) => ({ no: a.no, name: a.name.trim().slice(0, 60), cat: a.cat, wave: a.wave, lane: a.lane }));
    for (const no of Object.keys(s.scores)) if (!seen.has(+no)) delete s.scores[no];
  } else if (body.action === "wave") {
    const e = body.entries;
    if (!e || typeof e !== "object") return json({ error: "Chybí výsledky vlny." }, 400);
    /* oprava jména a kategorie přímo při zápisu vlny (lidé bez přihlášení) */
    const ppl = body.people && typeof body.people === "object" ? body.people : {};
    for (const [no, p] of Object.entries(ppl)) {
      const a = s.athletes.find((x) => x.no === +no);
      if (!a || !p || typeof p.name !== "string" || !["W", "M", "X"].includes(p.cat)) return json({ error: `Chybné údaje atleta ${no}.` }, 400);
      a.name = p.name.trim().slice(0, 60); a.cat = p.cat;
    }
    for (const [no, r] of Object.entries(e)) {
      if (!s.athletes.some((a) => a.no === +no)) return json({ error: `Atlet ${no} není v soupisce.` }, 400);
      if (r === null) { delete s.scores[no]; continue; }
      if (r === "dns") { s.scores[no] = "dns"; continue; }
      if (!Array.isArray(r) || r.length !== 5 || !r.every((x) => x && int(x.k, 0, 200) && typeof x.x === "number" && Number.isFinite(x.x) && x.x >= 0 && x.x <= 200))
        return json({ error: `Chybné skóre u atleta ${no}.` }, 400);
      s.scores[no] = r.map((x) => ({ k: x.k, x: Math.round(x.x * 10) / 10 }));
    }
    s.lastWave = int(body.wave, 1, 99) ? body.wave : s.lastWave;
  } else if (body.action === "timer") {
    const t0 = body.t0 === "plan" ? PLAN_T0 : body.t0;
    if (!Number.isFinite(t0) || Math.abs(t0 - Date.now()) > 400 * 864e5) return json({ error: "Neplatný čas startu." }, 400);
    s.timer = { t0: Math.round(t0) };
  } else if (body.action === "reset") {
    s.scores = {}; s.lastWave = null;
  } else {
    return json({ error: "Neznámá akce." }, 400);
  }

  s.updated = new Date().toISOString();
  await store.setJSON(KEY, s);
  return json({ ...s, now: Date.now() });
};

export const config = { path: "/api/results" };
