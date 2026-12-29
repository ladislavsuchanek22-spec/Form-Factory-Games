<header class="nav">
  <div class="wrap">
    <a class="brand" href="${HOME}">
      <span class="brand-mark"><img src="/img/ff-logo.jpg" alt="Form Factory" width="40" height="40"></span>
      <span class="brand-t"><b>Form Factory</b><i>Hybrid Games</i></span>
    </a>
    <ul>
      <li><a href="#zavody">${nav_zv}</a></li>
      <li><a href="${U_PRAHA}">Praha VOL 2</a></li>
      <li><a href="${U_BRNO}">Brno VOL 1</a></li>
      <li><a href="#vysledky">${nav_res}</a></li>
      <li><a href="#faq">FAQ</a></li>
    </ul>
    <div class="nav-r">
      <nav class="lsw" aria-label="${lang_aria}">${LANGLINKS}</nav>
      <a class="btn btn-ghost" href="#zavody">${nav_reg} ›</a>
    </div>
  </div>
</header>

<main id="top">
  <section class="hero">
    <div class="hero-img"><img src="/img/hero2.webp" alt="${hero_alt}"></div>
    <div class="wrap hero-grid">
      <div class="hero-main">
      <p class="when"><b>${when_date}</b> <span>·</span> <span>${when_time}</span></p>
      <h1><span class="h1-s">Form Factory Hybrid</span><span class="h1-l">Games</span></h1>
      <p class="lead">${hero_lead}</p>
      <div class="hero-cta">
        <a class="btn btn-red" href="${U_PRAHA}">${hero_cta_p}</a>
        <a class="btn btn-ghost" href="${U_BRNO}">${hero_cta_b}</a>
      </div>
      <div class="cdown" data-t="2027-01-23T09:00:00+01:00" hidden>
        <span class="lbl">${cd_h}</span>
        <div class="cd-u"><b data-u="d">00</b><small>${cd_d}</small></div>
        <div class="cd-u"><b data-u="h">00</b><small>${cd_hh}</small></div>
        <div class="cd-u"><b data-u="m">00</b><small>${cd_m}</small></div>
        <div class="cd-u"><b data-u="s">00</b><small>${cd_s}</small></div>
      </div>
      </div>
      <p class="hero-side"><b>Form Factory Hybrid Games</b><a href="${U_PRAHA}">${hs1}</a><a href="${U_BRNO}">${hs2}</a></p>
    </div>
  </section>

  <div class="stats">
    <div class="wrap">
      <div class="stat"><strong>2</strong><span>${st1}</span></div>
      <div class="stat"><strong>${st_a}</strong><span>${st_a_t}</span></div>
      <div class="stat"><strong>${st_b}</strong><span>${st_b_t}</span></div>
      <div class="stat"><strong>${st_c}</strong><span>${st_c_t}</span></div>
    </div>
  </div>

  <section class="races-sec" id="zavody">
    <div class="wrap">
      <div class="sec-head">
        <p class="eyebrow">${nav_zv}</p>
        <h2>${zv_h}</h2>
        <p class="lead">${zv_lead}</p>
      </div>
      <div class="races races2">
        <article class="race race-hl">
          <span class="race-k">Praha · VOL 2</span>
          <h3><a href="${U_PRAHA}">${zp_date}</a></h3>
          <p class="race-t">9:00–16:00</p>
          <p class="race-v"><b>Form Factory Vinohradská</b>${addr}</p>
          <p>${zp_short}</p>
          <p class="race-f"><span>60 ${z_spots}</span><span>${zp_fee}</span></p>
          <p class="race-st">${zp_st}</p>
          <div class="race-cta"><a class="btn btn-white" href="${U_PRAHA}">${btn_detail} ›</a><a class="race-lnk" href="${P_REG}" target="_blank" rel="noopener">${p_reg_btn} ›</a><a class="race-lnk" href="/praha/vol2/vysledky/">${btn_res} ›</a></div>
        </article>
        <article class="race">
          <span class="race-k">Brno · VOL 1</span>
          <h3><a href="${U_BRNO}">${zb_date}</a></h3>
          <p class="race-t">9:00–12:00</p>
          <p class="race-v"><b>Form Factory Campus</b>Palachovo nám. 726/2, Brno-Starý Lískovec</p>
          <p>${zb_short}</p>
          <p class="race-f"><span>30 ${z_spots}</span><span>${z1_fee}</span></p>
          <p class="race-st">${zp_st}</p>
          <div class="race-cta"><a class="btn btn-red" href="${U_BRNO}">${btn_detail} ›</a><a class="race-lnk" href="${B_REG}" target="_blank" rel="noopener">${p_reg_btn} ›</a><a class="race-lnk" href="/brno/vol1/vysledky/">${btn_res} ›</a></div>
        </article>
      </div>
    </div>
  </section>

  <section class="alt" id="vysledky">
    <div class="wrap">
      <div class="sec-head">
        <p class="eyebrow">${res_eb}</p>
        <h2>${res_h}</h2>
        <p class="lead">${res_lead}</p>
      </div>
      <div class="resl">
        <a class="resc" href="/praha/vol2/vysledky/"><b>${res_p2}</b><span>${res_p2_d}</span><i>${res_live}</i></a>
        <a class="resc" href="/brno/vol1/vysledky/"><b>${res_b1}</b><span>${res_b1_d}</span><i>${res_live}</i></a>
        <a class="resc" href="/result/"><b>${res_p1}</b><span>${res_p1_d}</span><i>${res_live}</i></a>
      </div>
      <p class="note">${ar_t} <a href="/praha/vol1/">${ar_arch}</a></p>
    </div>
  </section>

  <section class="concept">
    <div class="wrap">
      <div class="concept-text">
        <p class="eyebrow">${ab_eb}</p>
        <h2>${h_ab_h}</h2>
        <p>${h_ab_p1}</p>
        <p>${h_ab_p2}</p>
        <div class="cats">
          <div><span>${cat_w}</span><b>Women</b></div>
          <div><span>${cat_m}</span><b>Men</b></div>
        </div>
      </div>
      <figure>
        <img loading="lazy" decoding="async" src="/img/stations.webp" alt="${fig_alt}">
        <figcaption>${figcap}</figcaption>
      </figure>
    </div>
  </section>

  <section class="alt">
    <div class="wrap">
      <div class="sec-head">
        <p class="eyebrow">${tm_eb}</p>
        <h2>${tm_h}</h2>
        <p class="lead">${tm_lead}</p>
      </div>
      <div class="crew">
        <article><span class="role">Big Eye</span><h3>Ladislav Suchánek</h3><p>${c1}</p><a class="team-link vh" href="${U_HP}" target="_blank" rel="noopener" tabindex="-1">${c1_link}</a></article>
        <article><span class="role">Speaker</span><h3>Ria Suchánek Hrušovská</h3><p>${c2}</p><a class="team-link" href="https://www.instagram.com/riahrusovskaofficial/" target="_blank" rel="noopener">@riahrusovskaofficial</a></article>
        <article><span class="role">Head Judge</span><h3>Michal Holotík</h3><p>${c3}</p></article>
      </div>
      <p class="note">${tm_more} <a href="${U_HTC}" target="_blank" rel="noopener">${tm_more_link}</a></p>
    </div>
  </section>

  <section class="alt" id="faq">
    <div class="wrap">
      <div class="sec-head">
        <p class="eyebrow">${fq_eb}</p>
        <h2>${fq_h}</h2>
      </div>
      <div class="faq-list">
        <details open><summary>${q1}</summary><p>${a1}</p></details>
        <details><summary>${q2}</summary><p>${a2}</p></details>
        <details><summary>${q3}</summary><p>${a3}</p></details>
        <details><summary>${q4}</summary><p>${a4}</p></details>
        <details><summary>${q5}</summary><p>${a5}</p></details>
        <details><summary>${q6}</summary><p>${a6}</p></details>
        <details><summary>${q7}</summary><p>${a7}</p></details>
      </div>
    </div>
  </section>

  <section class="cta" id="registrace">
    <div class="wrap">
      <p class="eyebrow">${nav_reg}</p>
      <h2>${cta_h2}</h2>
      <p class="lead">${cta_lead2}</p>
      <div class="cta-row">
        <a class="btn btn-red" href="${U_PRAHA}">${hero_cta_p}</a> <a class="btn btn-white" href="${U_BRNO}">${hero_cta_b}</a>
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
