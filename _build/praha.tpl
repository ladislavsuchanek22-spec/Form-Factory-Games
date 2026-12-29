<header class="nav">
  <div class="wrap">
    <a class="brand" href="${HOME}">
      <span class="brand-mark"><img src="/img/ff-logo.jpg" alt="Form Factory" width="40" height="40"></span>
      <span class="brand-t"><b>Form Factory</b><i>Hybrid Games</i></span>
    </a>
    <ul>
      <li><a href="#workouty">${p_wo_eb}</a></li>
      <li><a href="#vlny">${nav_wv}</a></li>
      <li><a href="#program">${nav_pg}</a></li>
      <li><a href="#bodovani">${sc_nav}</a></li>
      <li><a href="#pravidla">${nav_rules}</a></li>
      <li><a href="#priprava">${prep_eb}</a></li>
      <li><a href="${U_CREW}">Judges</a></li>
    </ul>
    <div class="nav-r">
      <nav class="lsw" aria-label="${lang_aria}">${LANGLINKS}</nav>
      <a class="btn btn-ghost" href="#registrace">${reg_btn} ›</a>
    </div>
  </div>
</header>

<main id="top">
  <section class="hero rh">
    <div class="hero-img"><img src="/img/hero2.webp" alt="${hero_alt}"></div>
    <div class="wrap hero-grid">
      <div class="hero-main">
      <p class="crumb"><a href="${HOME}">‹ ${back}</a></p>
      <p class="when"><b>${zp_date}</b> <span>·</span> <span>9:00–16:00</span></p>
      <h1><span class="h1-s">Form Factory Hybrid Games</span><span class="h1-l">Praha <em>VOL 2</em></span></h1>
      <p class="lead">${p_lead}</p>
      <p class="race-f rf"><span>Form Factory Vinohradská</span><span>${p_chip1}</span><span>${p_chip2}</span><span>${p_chip3}</span></p>
      <div class="hero-cta">
        <a class="btn btn-red" href="#registrace">${reg_btn}</a>
        <a class="btn btn-ghost" href="/praha/vol2/vysledky/">${btn_res} ›</a>
        <a class="btn btn-ghost" href="/praha/vol2/vlny/">${btn_when} ›</a>
      </div>
      <div class="cdown" data-t="2027-01-23T09:00:00+01:00" hidden>
        <span class="lbl">${cd_h}</span>
        <div class="cd-u"><b data-u="d">00</b><small>${cd_d}</small></div>
        <div class="cd-u"><b data-u="h">00</b><small>${cd_hh}</small></div>
        <div class="cd-u"><b data-u="m">00</b><small>${cd_m}</small></div>
        <div class="cd-u"><b data-u="s">00</b><small>${cd_s}</small></div>
      </div>
      </div>
      <p class="hero-side"><b>Form Factory Vinohradská</b><span>${addr}</span></p>
    </div>
  </section>

  <section class="alt" id="workouty">
    <div class="wrap">
      <div class="sec-head">
        <p class="eyebrow">${p_wo_eb}</p>
        <h2>${p2_h}</h2>
        <p class="lead">${p2_lead}</p>
      </div>
      <div class="races p2w">
        <article class="race">
          <span class="race-k">WOD 1</span>
          <h3>For time</h3>
          <p class="race-t">TC 10 min</p>
          <ul class="wl"><li><b>100</b> Wall balls</li></ul>
          <p>${p2_w1n}</p>
          <p class="race-f"><span>Wall ball 4/6 kg</span><span>${p2_w1t}</span></p>
        </article>
        <article class="race">
          <span class="race-k">WOD 2</span>
          <h3>For time</h3>
          <p class="race-t">TC 10 min</p>
          <ul class="wl"><li><b>20/30 cal</b> Row</li><li><b>15</b> Burpees</li><li><b>25 m</b> Sled push</li><li><b>10/15 cal</b> Row</li><li><b>15</b> Burpees</li><li><b>25 m</b> Sled push</li></ul>
          <p class="race-f"><span>Sled 120/170 kg</span></p>
        </article>
        <article class="race">
          <span class="race-k">WOD 3</span>
          <h3>For time</h3>
          <p class="race-t">TC 10 min</p>
          <ul class="wl"><li><b>20/30 cal</b> SkiErg</li><li><b>25</b> Heavy KB deadlift</li><li><b>30</b> Hand release push-ups</li><li><b>25</b> Heavy KB deadlift</li><li><b>20/30 cal</b> SkiErg</li></ul>
          <p class="race-f"><span>KB 16/24 kg</span></p>
        </article>
        <article class="race race-hl">
          <span class="race-k">${p2_fk}</span>
          <h3>${p2_fh}</h3>
          <p class="race-t">TC 10 min</p>
          <p>${p2_fp}</p>
          <p class="race-st">${p2_fs}</p>
        </article>
      </div>
      <p class="note">${p2_note}</p>
    </div>
  </section>

  <section id="vlny">
    <div class="wrap">
      <div class="wave-head">
        <div class="sec-head" style="margin:0">
          <p class="eyebrow">${pv_eb}</p>
          <h2>${pv_h}</h2>
        </div>
        <p class="lead">${pv_lead}</p>
      </div>
      ${P_GRID}
      <p class="note">${pv_note}</p>

      <div class="cd-row">
        <div class="cd"><span class="t">−6 min</span><b>Call-up</b><p>${pc1}</p></div>
        <div class="cd"><span class="t">0:00</span><b>${pc2h}</b><p>${pc2}</p></div>
        <div class="cd"><span class="t">${pc3t}</span><b>${pc3h}</b><p>${pc3}</p></div>
        <div class="cd"><span class="t">${pc4t}</span><b>${pc4h}</b><p>${pc4}</p></div>
      </div>

      <h3 class="py-h">${py_h}</h3>
      <div class="std">
        <div><b>${py1h}</b><p>${py1}</p></div>
        <div><b>${py2h}</b><p>${py2}</p></div>
        <div><b>${py3h}</b><p>${py3}</p></div>
      </div>
      <p class="note">${py_link} <a href="/praha/vol2/vlny/">formfactorygames.cz/praha/vol2/vlny ›</a></p>
    </div>
  </section>

  <section class="day" id="program">
    <div class="wrap">
      <div class="day-img"><img loading="lazy" decoding="async" src="/img/gym.webp" alt="${day_alt}"></div>
      <div>
        <div class="sec-head">
          <p class="eyebrow">${pg_eb}</p>
          <h2>${pg_h2}</h2>
        </div>
        <ul class="sched">
          <li><span class="t">09:00</span><div><b>${pp1h}</b><p>${pp1}</p></div></li>
          <li><span class="t">09:10</span><div><b>Briefing</b><p>${pp2}</p></div></li>
          <li><span class="t">09:15–09:30</span><div><b>${pp3h}</b><p>${pp3}</p></div></li>
          <li class="key"><span class="t">09:30–11:04</span><div><b>${pp4h}</b><p>${pp4}</p></div></li>
          <li class="key"><span class="t">10:06–13:16</span><div><b>${pp5h}</b><p>${pp5}</p></div></li>
          <li class="key"><span class="t">11:18–14:28</span><div><b>${pp6h}</b><p>${pp6}</p></div></li>
          <li><span class="t">14:30–15:00</span><div><b>${pp7h}</b><p>${pp7}</p></div></li>
          <li class="key"><span class="t">15:05–15:30</span><div><b>${pp8h}</b><p>${pp8}</p></div></li>
          <li><span class="t">15:40</span><div><b>${pp9h}</b><p>${pp9}</p></div></li>
        </ul>
        <p class="note">${pg_note2}</p>
      </div>
    </div>
  </section>

  <section class="alt" id="bodovani">
    <div class="wrap">
      <div class="sec-head">
        <p class="eyebrow">${sc_eb}</p>
        <h2>${sc_h}</h2>
        <p class="lead">${sc_lead}</p>
      </div>
      <ol class="sc-steps">
        <li><b>${sc1h}</b><p>${sc1}</p></li>
        <li><b>${sc2h}</b><p>${sc2}</p></li>
        <li><b>${sc3h}</b><p>${sc3}</p></li>
        <li><b>${sc4h}</b><p>${sc4}</p></li>
      </ol>
      <div class="sc-ex">
        <p class="eyebrow">${sc_exh}</p>
        <div class="pg-wrap"><table class="pgrid sc-t">
          <thead><tr><th>${sc_t0}</th><th>WOD 1</th><th>WOD 2</th><th>WOD 3</th><th>${sc_t4}</th><th>${sc_t5}</th></tr></thead>
          <tbody>
            <tr><th>Eva</th><td>1. · 100</td><td>4. · 84,2</td><td>2. · 94,7</td><td><b>278,9</b></td><td>1.</td></tr>
            <tr><th>Petra</th><td>2. · 94,7</td><td>3. · 89,5</td><td>4. · 84,2</td><td><b>268,4</b></td><td>2.</td></tr>
            <tr><th>Jana</th><td>3. · 89,5</td><td>1. · 100</td><td>5. · 78,9</td><td><b>268,4</b></td><td>3.</td></tr>
          </tbody>
        </table></div>
        <p class="note">${sc_exn}</p>
      </div>
      <h3 class="py-h">${tb_h}</h3>
      <div class="std">
        <div><b>${tb1h}</b><p>${tb1}</p></div>
        <div><b>${tb2h}</b><p>${tb2}</p></div>
        <div><b>${tb3h}</b><p>${tb3}</p></div>
      </div>
    </div>
  </section>

    <section id="pravidla">
    <div class="wrap">
      <div class="sec-head">
        <p class="eyebrow">${rl_eb}</p>
        <h2>${pr_h}</h2>
      </div>
      <div class="std std4">
        <div><b>${pr3h}</b><p>${pr3}</p></div>
        <div><b>${pr4h}</b><p>${pr4}</p></div>
        <div><b>${pr5h}</b><p>${pr5}</p></div>
        <div><b>${pr6h}</b><p>${pr6}</p></div>
      </div>
    </div>
  </section>

  <section class="prep" id="priprava">
    <div class="wrap">
      <div class="sec-head">
        <p class="eyebrow">${prep_eb}</p>
        <h2>${prep_h}</h2>
        <p class="lead">${prep_lead}</p>
      </div>
      <div class="prep-g">
        <div class="ck" data-of="${ck_of}">
          <div class="ck-top"><div class="ck-bar"><i></i></div><span class="ck-n">0 / 8 ${ck_of}</span><button type="button" class="ck-reset">${ck_reset}</button></div>
          <ul><li><label><input type="checkbox" data-k="1"><span>${ck1}</span></label></li><li><label><input type="checkbox" data-k="2"><span>${ck2}</span></label></li><li><label><input type="checkbox" data-k="3"><span>${ck3}</span></label></li><li><label><input type="checkbox" data-k="4"><span>${p_ck4}</span></label></li><li><label><input type="checkbox" data-k="5"><span>${ck5}</span></label></li><li><label><input type="checkbox" data-k="6"><span>${p_ck6}</span></label></li><li><label><input type="checkbox" data-k="7"><span>${ck7}</span></label></li><li><label><input type="checkbox" data-k="8"><span>${ck8r}</span></label></li></ul>
          <p class="ck-done" hidden>${ck_done}</p>
        </div>
        <div class="venue">
          <span class="lbl">${ven_h}</span>
          <p class="ev-a">Praha VOL 2 · ${hs1d}</p>
          <p class="ev-d">Form Factory Vinohradská, ${addr} · <a href="https://www.google.com/maps/search/?api=1&amp;query=Form+Factory+Vinohradsk%C3%A1+190+Praha" target="_blank" rel="noopener">${ven_map} ›</a></p>
          <span class="lbl">${p2_dh}</span>
          <dl>
            <dt>09:00</dt><dd>${pp1h}</dd>
            <dt>09:30</dt><dd>${pp4h}</dd>
            <dt>15:05</dt><dd>${pp8h}</dd>
            <dt>16:00</dt><dd>${pp9h}</dd>
          </dl>
        </div>
      </div>
    </div>
  </section>

    <section class="alt" id="judges">
    <div class="wrap jd">
      <div class="sec-head" style="margin:0">
        <p class="eyebrow">Judges &amp; Crew</p>
        <h2>${jd_h}</h2>
        <p class="lead">${jd_p}</p>
      </div>
      <a class="btn btn-red" href="${U_CREW}">${jd_btn} ›</a>
    </div>
  </section>

  <section class="cta" id="registrace">
    <div class="wrap">
      <p class="eyebrow">${reg_btn}</p>
      <h2>${p_cta_h}</h2>
      <p class="lead">${p_cta_lead}</p>
      <div class="cta-row">
        <span class="btn btn-red btn-off">${z_reg}</span>
        <span class="mail">${q_lbl} <b>info@hyrox-czech.cz</b> · <b>+420 722 077 070</b></span>
      </div>
    </div>
  </section>
</main>

<footer>
  <div class="wrap">
    ${NET}
    <span>Form Factory Hybrid Games · Form Factory × STR2G · Praha · Brno</span>
    <span><a href="https://www.formfactory.cz/hyrox/" target="_blank" rel="noopener">formfactory.cz/hyrox</a> · <a href="https://www.instagram.com/hyroxprague/" target="_blank" rel="noopener">@hyroxprague</a> · <a href="#" onclick="window.cookieSettings&&cookieSettings();return false">Cookies</a></span>
  </div>
</footer>
