// Společný sběr přihlášek ze všech webů na Cloudflare (D1 „prihlasky-vsechny-weby“, binding SBER).
// Odtud je naplánovaná úloha „Weby – přihlášky z Cloudflare do tabulky“ přepisuje do Google tabulky.
// psat: "ano" = obchodní lead (list Přihlášky, chodí mu uvítací e-mail), "ne" = jen evidence (list Ostatní weby).
// Chyba tady nesmí shodit formulář: vrací false a zapíše se do logu.
const t = (v, n = 300) => (v == null ? "" : String(v).trim().slice(0, n));

export async function sber(env, req, p) {
  try {
    const ref = req.headers.get("referer") || "";
    let stranka = "", kampan = "";
    try { const u = new URL(ref); stranka = u.hostname + u.pathname; kampan = u.searchParams.get("utm_campaign") || ""; } catch {}
    await env.SBER.prepare(
      "INSERT INTO prihlasky (kdy, web, formular, jmeno, email, telefon, zajem, jazyk, stranka, odkud, kampan, souhlas_novinky, souhlas_text, psat, data, token) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)"
    ).bind(
      new Date().toISOString(), p.web, p.formular, t(p.jmeno), t(p.email).toLowerCase(), t(p.telefon, 40), t(p.zajem), t(p.jazyk || "CS", 5),
      t(stranka), t(ref, 500), t(kampan), t(p.souhlas, 5), t(p.souhlasText), p.psat === "ano" ? "ano" : "ne",
      JSON.stringify(p.data || {}).slice(0, 8000), crypto.randomUUID()
    ).run();
    return true;
  } catch (e) {
    console.error("sber", e.message);
    return false;
  }
}
