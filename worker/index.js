// Form Factory Hybrid Games na Cloudflare Workers: statický web (assets) + API výsledků a přihlášek.
// Data v D1 (tabulka kv = stav závodů, stejné klíče jako v Netlify Blobs; tabulka crew = přihlášky judges).
// Přesměrování jsou v _redirects, hlavičky statických souborů v _headers. Tady jsou jen přepisy adres
// nástrojů závodů (/praha/vol2/tv …) a API, protože ty musí projít kódem.
import { handleResults } from "../lib/results-core.mjs";
import { sber } from "./sber.js";

const SEC = {
  "Strict-Transport-Security": "max-age=31536000",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "SAMEORIGIN",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  "Content-Security-Policy": "frame-ancestors 'self'; base-uri 'self'; object-src 'none'; upgrade-insecure-requests",
};

/* přepisy: adresa závodu -> soubor s nástrojem (stejné jako v netlify.toml) */
const TOOLS_VOL2 = ["tv", "tv2", "vlny", "karty", "zapis", "vysledky"];
const TOOLS_VOL1 = { tv: "tv", tv2: "tv2", vlny: "vlny", odpocet: "odpocet", karty: "karty", zapis: "zapis", vysledky: "" };
const SHORT = { tv: "tv", tv2: "tv2", vlny: "vlny", odpocet: "odpocet", countdown: "odpocet", karty: "karty", zapis: "zapis", vysledky: "" };

function route(path) {
  let m = path.match(/^\/praha\/vol2\/?$/);
  if (m) return { redirect: "/praha/vol2/vysledky/", status: 302 };
  m = path.match(/^\/praha\/vol2\/([a-z0-9]+)(\/.*)?$/);
  if (m && TOOLS_VOL2.includes(m[1])) return { file: `/result/mw/${m[1]}/` };
  m = path.match(/^\/brno\/vol1\/?$/);
  if (m) return { redirect: "/brno/vol1/vysledky/", status: 302 };
  m = path.match(/^\/brno\/vol1\/([a-z0-9]+)(\/.*)?$/);
  if (m && m[1] in TOOLS_VOL1) return { file: TOOLS_VOL1[m[1]] ? `/result/${TOOLS_VOL1[m[1]]}/` : "/result/" };
  m = path.match(/^\/([a-z0-9]+)$/);
  if (m && m[1] in SHORT) return { file: SHORT[m[1]] ? `/result/${SHORT[m[1]]}/` : "/result/" };
  return null;
}

const json = (o, status = 200) =>
  new Response(JSON.stringify(o), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });

async function kvGet(env, k) {
  const r = await env.DB.prepare("SELECT v FROM kv WHERE k = ?").bind(k).first();
  return r ? JSON.parse(r.v) : null;
}
async function kvSet(env, k, v) {
  await env.DB.prepare("INSERT INTO kv (k, v, updated) VALUES (?1, ?2, ?3) ON CONFLICT(k) DO UPDATE SET v = ?2, updated = ?3")
    .bind(k, JSON.stringify(v), new Date().toISOString()).run();
}

/* přihláška judges & crew: POST form-urlencoded (stejná pole jako Netlify Forms), GET = export pro správce s PINem */
async function crew(req, env) {
  if (req.method === "POST") {
    const f = await req.formData();
    if (f.get("bot-field")) return json({ ok: true });
    const data = {};
    for (const [k, v] of f.entries()) if (k !== "form-name" && k !== "bot-field") data[k] = String(v).slice(0, 2000);
    if (!data.jmeno && !data.email) return json({ error: "Chybí jméno nebo e-mail." }, 400);
    await env.DB.prepare("INSERT INTO crew (created, data) VALUES (?, ?)").bind(new Date().toISOString(), JSON.stringify(data)).run();
    await sber(env, req, { web: "formfactorygames.cz", formular: "Crew / judges", jmeno: data.jmeno, email: data.email, telefon: data.telefon, zajem: [data.role, data.zavod].filter(Boolean).join(" – "), jazyk: (data.jazyk || "cs").toUpperCase(), souhlas: data["souhlas-novinky"] ? "ano" : "ne", data });
    return json({ ok: true });
  }
  if (req.method === "GET") {
    const u = new URL(req.url);
    if (!env.RESULTS_PIN || (req.headers.get("x-pin") || u.searchParams.get("pin")) !== env.RESULTS_PIN) return json({ error: "Špatný PIN." }, 401);
    const rows = (await env.DB.prepare("SELECT id, created, data FROM crew ORDER BY id").all()).results.map((r) => ({ id: r.id, created: r.created, ...JSON.parse(r.data) }));
    if (u.searchParams.get("format") === "csv") {
      const keys = [...new Set(rows.flatMap((r) => Object.keys(r)))];
      const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
      const csv = "\ufeff" + [keys.map(esc).join(";"), ...rows.map((r) => keys.map((k) => esc(r[k])).join(";"))].join("\r\n");
      return new Response(csv, { headers: { "content-type": "text/csv; charset=utf-8", "content-disposition": "attachment; filename=prihlasky-judges.csv", "cache-control": "no-store" } });
    }
    return json(rows);
  }
  return json({ error: "Metoda není povolená." }, 405);
}

function withHeaders(res, extra) {
  const r = new Response(res.body, res);
  for (const [k, v] of Object.entries({ ...SEC, ...extra })) r.headers.set(k, v);
  return r;
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const p = url.pathname;
    if (p === "/api/results") {
      const res = await handleResults(req, { get: (k) => kvGet(env, k), set: (k, v) => kvSet(env, k, v), pin: env.RESULTS_PIN });
      return withHeaders(res, {});
    }
    if (p === "/api/crew") return withHeaders(await crew(req, env), {});
    const r = route(p);
    if (r && r.redirect) return Response.redirect(new URL(r.redirect, url).href, r.status);
    if (r && r.file) {
      const a = await env.ASSETS.fetch(new Request(new URL(r.file, url), req));
      return withHeaders(a, { "Cache-Control": "no-cache, must-revalidate" });
    }
    return env.ASSETS.fetch(req);
  },
};
