#!/usr/bin/env python3
"""Vygeneruje web Form Factory Hybrid Games ve čtyřech jazycích.

Použití (z kořene repozitáře):  python3 _build/build.py

- Texty:      _build/tr.py      (T['cz'], T['en'], T['pl'], T['de'])
- Šablona:    _build/template.tpl
- Styly:      _build/style.css
- Odkazy na ostatní weby STR2G: _build/net.py
Výstup: index.html (čeština), en/, pl/, de/, stránka Judges & Crew v crew/ (+ en/crew/ …), sitemap.xml
Texty Judges & Crew: _build/tr_crew.py, šablona _build/crew.tpl, styly crew.css, formulář crew.js
"""
import json
import re
import sys
from pathlib import Path
from string import Template

B = Path(__file__).resolve().parent
ROOT = B.parent
sys.path.insert(0, str(B))
from tr import T  # noqa: E402
from tr_crew import C  # noqa: E402
from tr_ath import A  # noqa: E402
from tr_race import R  # noqa: E402
import judges_guide  # noqa: E402
import net  # noqa: E402

SITE = "https://formfactorygames.cz"
# kód ve slovníku T -> (hreflang, cesta, og:locale, popisek v přepínači)
LANGS = {
    "cz": ("cs", "/", "cs_CZ", "CZ"),
    "en": ("en", "/en/", "en_US", "EN"),
}
# PL a DE vypnuté 26. 12. 2026: /pl/* a /de/* přesměrovává netlify.toml na /en/
VERIFY = "abf25QrYbQI8uNUvQ5bWpJksa7UN_hBxoRfm9DcwIHs"
LASTMOD = "2026-12-26"

STYLE = (B / "style.css").read_text(encoding="utf-8")
TPLS = {k: Template((B / f"{k}.tpl").read_text(encoding="utf-8")) for k in ("home", "praha", "brno")}
SUBS = {"home": "", "praha": "praha/", "brno": "brno/"}
FINDER = (B / "finder.js").read_text(encoding="utf-8")
ATH = (B / "athlete.js").read_text(encoding="utf-8")
# Stránka Judges & Crew: /crew/, /en/crew/, /pl/crew/, /de/crew/
CREW = "praha/judges/"
CREW_TPL = Template((B / "crew.tpl").read_text(encoding="utf-8"))
CREW_CSS = (B / "crew.css").read_text(encoding="utf-8")
CREW_JS = (B / "crew.js").read_text(encoding="utf-8")


EVENTS = [
    ("praha-vol2", "Form Factory Hybrid Games Praha VOL 2", "2027-01-23T09:00:00+01:00", "2027-01-23T16:00:00+01:00", 60, "549",
     "Form Factory Vinohradská", "Vinohradská 190", "130 00", "Praha 3"),
    ("brno-vol1", "Form Factory Hybrid Games Brno VOL 1", "2027-01-24T09:00:00+01:00", "2027-01-24T12:00:00+01:00", 30, "349",
     "Form Factory Campus", "Palachovo nám. 726/2", "625 00", "Brno"),
]


def ev(hl, path, t, slug, name, start, end, cap, price, place, street, zipc, city):
    return {
        "@type": "SportsEvent",
        "@id": SITE + "/#" + slug,
        "name": name,
        "description": t["meta"],
        "url": SITE + path + {"praha-vol2": "praha/", "brno-vol1": "brno/"}[slug],
        "inLanguage": hl,
        "image": [SITE + "/img/hero2.jpg"],
        "startDate": start,
        "endDate": end,
        "eventStatus": "https://schema.org/EventScheduled",
        "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
        "maximumAttendeeCapacity": cap,
        "offers": {"@type": "Offer", "price": price, "priceCurrency": "CZK", "url": SITE + path + {"praha-vol2": "praha/", "brno-vol1": "brno/"}[slug] + "#registrace"},
        "location": {
            "@type": "SportsActivityLocation",
            "name": place,
            "address": {"@type": "PostalAddress", "streetAddress": street, "postalCode": zipc,
                        "addressLocality": city, "addressCountry": "CZ"},
        },
        "organizer": [
            {"@type": "Organization", "@id": "https://str2g.com/#org", "name": "STR2G", "url": "https://str2g.com/"},
            {"@type": "Organization", "name": "Form Factory", "url": "https://www.formfactory.cz/"},
        ],
    }


def jsonld(L, t, kind="home"):
    hl, path, _, _ = LANGS[L]
    data = {
        "@context": "https://schema.org",
        "@graph": [
            *[ev(hl, path, t, *e) for e in EVENTS if kind == "home" or e[0].startswith(kind)],
            {
                "@type": "Person",
                "@id": "https://www.ladislavsuchanek.cz/#person",
                "name": "Ladislav Suchánek",
                "url": "https://hyrox-prague.eu/",
                "sameAs": ["https://www.ladislavsuchanek.cz/", "https://www.instagram.com/22segge_coach/"],
            },
        ],
    }
    return '<script type="application/ld+json">' + json.dumps(data, ensure_ascii=False) + "</script>"


def head(L, t, sub="", extra_css="", ld=True, hero="/img/hero2.webp", robots="", kind="home"):
    hl, path, locale, _ = LANGS[L]
    path += sub
    alts = "\n".join(f'<link rel="alternate" hreflang="{v[0]}" href="{SITE}{v[1]}{sub}">' for v in LANGS.values())
    alts += f'\n<link rel="alternate" hreflang="x-default" href="{SITE}/{sub}">'
    legacy = ""
    if not sub:  # staré odkazy: /#en, /#vlny (Brno), /#praha-vol2 (Praha) apod.
        lp = path
        legacy = ("<script>(function(){var h=location.hash,m=h.match(/^#(en|pl|de)$/i);if(m&&'" + L + "'==='cz'){location.replace('/'+m[1].toLowerCase()+'/');return;}"
                  "if(/^#(workouty|zateze|vlny|program|priprava)$/.test(h))location.replace('" + lp + "brno/'+h);"
                  "else if(h==='#praha-vol2')location.replace('" + lp + "praha/');})();</script>\n")
    return f'''<!doctype html>
<html lang="{hl}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{t["title"]}</title>
<meta name="description" content="{t["meta"]}">
<meta name="google-site-verification" content="{VERIFY}" />
<meta name="seznam-wmt" content="DXpLXl7dPPZGBov51k7ZHK86U0fSb2M2" />
<meta name="seznam-wmt" content="l4XWDxHz6KgGcG8FAYYqRdjThqfF7rkB" />
<link rel="canonical" href="{SITE}{path}">
{alts}
<meta property="og:type" content="website">
<meta property="og:title" content="{t["title"]}">
<meta property="og:description" content="{t["meta"]}">
<meta property="og:url" content="{SITE}{path}">
<meta property="og:image" content="{SITE}/img/hero2.jpg">
<meta property="og:locale" content="{locale}">
<meta property="og:image:width" content="1800">
<meta property="og:image:height" content="1200">
<meta name="twitter:card" content="summary_large_image">
{robots}<script src="/js/tracking.js"></script>
<link rel="icon" href="/favicon.png" type="image/png" sizes="160x160">
<link rel="apple-touch-icon" href="/favicon.png">
<link rel="preload" as="image" href="{hero}" fetchpriority="high">
{legacy}<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Roboto+Condensed:wght@300;400;700;800&display=swap">
<style>
html,body{{margin:0}}:root{{padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}}[hidden]{{display:none!important}}
{STYLE}{extra_css}</style>
{jsonld(L, t, kind) if ld else ""}
</head>
<body>
'''



def ff_h2(html):
    """Nadpisy jako na formfactory.cz: první věta normálně, druhá (nebo poslední slovo) tučně verzálkami."""
    def one(m):
        inner = m.group(2)
        if "<br>" in inner and inner.count("<") == inner.count("<br>"):
            a, z = inner.split("<br>", 1)
            return f"{m.group(1)}{a}<br><strong>{z}</strong></h2>"
        if "<" in inner:
            return m.group(0)
        txt = inner.strip()
        mm = re.search(r"(?<=[^\d\s])[.?!] ", txt)
        i = mm.start() if mm else -1
        if 0 < i < len(txt) - 2:
            a, z = txt[: i + 1], txt[i + 2 :]
        elif re.search(r"\s\d", txt):
            j = re.search(r"\s\d", txt).start()
            a, z = txt[:j], txt[j + 1 :]
        elif " " in txt:
            a, z = txt.rsplit(" ", 1)
        else:
            return m.group(0)
        return f"{m.group(1)}{a} <strong>{z}</strong></h2>"
    return re.sub(r"(<h2[^>]*>)(.*?)</h2>", one, html, flags=re.S)


def pgrid(t):
    """Rozpis vln Praha VOL 2 pro plnou kapacitu (60, z toho 30 Ž / 30 M): 12min rytmus, dvě zóny."""
    w = t["pv_wave"]
    m = lambda h, mi: f"{h}:{mi:02d}"
    def at(k):
        x = 9 * 60 + 30 + 12 * k
        return m(x // 60, x % 60)
    rows = []
    for k in range(25):  # 9:30 … 14:18
        z1 = z2 = ""
        if k < 8:
            z1 = f'<td class="g1"><b>WOD 1</b> {w} {k + 1}</td>'
        elif k == 8:
            z1 = f'<td class="gx">{t["pv_change"]}</td>'
        else:
            z1 = f'<td class="g3"><b>WOD 3</b> {w} {k - 8}</td>'
        if 3 <= k < 19:
            z2 = f'<td class="g2"><b>WOD 2</b> {w} {k - 2}</td>'
        else:
            z2 = '<td class="g0"></td>'
        rows.append(f"<tr><th>{at(k)}</th>{z1}{z2}</tr>")
    tail = [("14:30", t["pv_check"]), ("15:05", t["pv_fin_w"]), ("15:20", t["pv_fin_m"]), ("15:40", t["pv_awards"])]
    for tm, txt in tail:
        cl = "gf" if "15:0" in tm or "15:2" in tm else "gx"
        rows.append(f'<tr><th>{tm}</th><td class="{cl}" colspan="2">{txt}</td></tr>')
    return ('<div class="pg-wrap"><table class="pgrid"><thead><tr><th>' + t["pv_time"] + '</th><th>' + t["pv_z1"]
            + '</th><th>' + t["pv_z2"] + '</th></tr></thead><tbody>' + "".join(rows) + "</tbody></table></div>")


def page(L, kind="home"):
    t = dict(T[L])
    t.update(A[L])
    t.update(R[L])
    hl, path, _, _ = LANGS[L]
    sub = SUBS[kind]
    t["L"] = L
    t["HOME"] = path
    t["U_PRAHA"] = path + "praha/"
    t["U_BRNO"] = path + "brno/"
    if kind == "praha":
        t["title"], t["meta"] = t["p_title"], t["p_meta"]
        t["P_GRID"] = pgrid(t)
    elif kind == "brno":
        t["title"], t["meta"] = t["b_title"], t["b_meta"]
    t["LANGLINKS"] = "".join(
        f'<a href="{v[1]}{sub}" hreflang="{v[0]}" lang="{v[0]}"' + (' aria-current="page"' if k == L else "") + f">{v[3]}</a>"
        for k, v in LANGS.items())
    t["U_HP"] = net.url("hp", hl)
    t["U_HTC"] = net.url("htc", hl)
    t["NET"] = net.block("ffg", hl).replace("<a href=", "<a tabindex=\"-1\" href=")
    t["U_CREW"] = path + CREW
    t["link_main"] = C[L]["link_main"]
    body = TPLS[kind].substitute(t)
    left = re.findall(r"\$\{\w+\}", body)
    assert not left, left
    hero = {"home": "/img/hero2.webp", "praha": "/img/hero2.webp", "brno": "/img/sled.webp"}[kind]
    return ff_h2(head(L, t, sub=sub, hero=hero, kind=kind) + body + FINDER + ATH + "\n</body>\n</html>\n")


def page_crew(L):
    t = dict(C[L])
    hl, path, _, _ = LANGS[L]
    t["HL"] = hl
    t["HOME"] = path
    t["lang_aria"] = T[L]["lang_aria"]
    t["LANGLINKS"] = "".join(
        f'<a href="{v[1]}{CREW}" hreflang="{v[0]}" lang="{v[0]}"' + (' aria-current="page"' if k == L else "") + f">{v[3]}</a>"
        for k, v in LANGS.items())
    t["NET"] = net.block("ffg", hl).replace("<a href=", "<a tabindex=\"-1\" href=")
    t["SCHED"] = "".join(f'\n          <li{" class=\"key\"" if k else ""}><span class="t">{tm}</span><div><b>{h}</b><p>{x}</p></div></li>'
                         for tm, k, h, x in t.pop("SCHED_ROWS")) + "\n        "
    t["GUIDE"] = judges_guide.guide(L)
    t["nav_guide"] = judges_guide.TX[L]["nav"]
    body = CREW_TPL.substitute(t)
    left = re.findall(r"\$\{\w+\}", body)
    assert not left, left
    return ff_h2(head(L, t, sub=CREW, extra_css=CREW_CSS + judges_guide.CSS, ld=False, hero="/img/sled.webp", robots='<meta name="robots" content="noindex">\n') + body + CREW_JS + "\n</body>\n</html>\n")


def sitemap(extra=()):
    rows = []
    for sub in ("", "praha/", "brno/"):
        for v in LANGS.values():
            alts = "".join(f'\n    <xhtml:link rel="alternate" hreflang="{w[0]}" href="{SITE}{w[1]}{sub}"/>' for w in LANGS.values())
            alts += f'\n    <xhtml:link rel="alternate" hreflang="x-default" href="{SITE}/{sub}"/>'
            rows.append(f"  <url>\n    <loc>{SITE}{v[1]}{sub}</loc>\n    <lastmod>{LASTMOD}</lastmod>{alts}\n  </url>")
    extra = list(extra) + [SITE + "/praha/vol1/"]
    rows += [f"  <url>\n    <loc>{u}</loc>\n    <lastmod>{LASTMOD}</lastmod>\n  </url>" for u in extra]
    return ('<?xml version="1.0" encoding="UTF-8"?>\n'
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'
            + "\n".join(rows) + "\n</urlset>\n")


def main():
    for L, v in LANGS.items():
        for kind, sub in SUBS.items():
            out = ROOT / (v[1] + sub).strip("/") / "index.html"
            out.parent.mkdir(parents=True, exist_ok=True)
            out.write_text(page(L, kind), encoding="utf-8")
            print("zapsáno", out.relative_to(ROOT))
        out = ROOT / (v[1] + CREW).strip("/") / "index.html"
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(page_crew(L), encoding="utf-8")
        print("zapsáno", out.relative_to(ROOT))
    import sys
    sys.path.insert(0, str(Path(__file__).parent))
    import articles
    (ROOT / "sitemap.xml").write_text(sitemap(articles.build(ROOT)), encoding="utf-8")
    print("zapsáno sitemap.xml")


if __name__ == "__main__":
    main()
