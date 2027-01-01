# Cloudflare

Web běží jako Cloudflare Worker `formfactorygames` se statickými soubory (wrangler.jsonc v kořeni repa).

- Build command ve Workers Builds: `cp cloudflare/_redirects cloudflare/_headers .`
- Deploy command: `npx wrangler deploy`
- `_redirects` a `_headers` jsou tady, ne v kořeni, aby je nečetlo Netlify, které zatím běží souběžně.
- Data: D1 databáze `formfactorygames` (tabulka `kv` = stav závodů, `crew` = přihlášky judges).
- Secret `RESULTS_PIN` (PIN k zápisu výsledků a exportu přihlášek): nastavit ve Workeru.
- Export přihlášek judges: `/api/crew?format=csv` s hlavičkou `x-pin`.
