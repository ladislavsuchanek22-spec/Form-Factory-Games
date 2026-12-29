# Průvodce pro judges, Praha VOL 2 (29. 12. 2026): průběh, workouty, standardy, zápis do score karty a vyplněné vzory.
# Výstup: guide(L) vrací HTML sekce, která se vkládá do stránky /praha/judges/ (CZ) a /en/praha/judges/ (EN).
from html import escape as E

TX = {
    'cz': dict(
        nav='Pro judges',
        eb='Pro judges', h='Jak závod poběží',
        lead='Všechno, co potřebuješ vědět předem: jak jdou vlny, co se počítá v každém workoutu, co je no-rep a jak vyplnit score kartu. Na briefingu v 8:40 to spolu projdeme ještě jednou naživo.',
        flow_h='Průběh jedné vlny',
        flow=[
            ('−6 min', 'Call-up', 'Speaker svolá vlnu. Na kartě máš jména na svých dvou drahách. Zkontroluj, že na dráze stojí ten správný atlet, a řekni mu, že jsi jeho judge.'),
            ('−2 min', 'Příprava', 'Vynulované ergy, sled na startovní čáře, zátěže podle kategorie (ženy / muži). Ukaž atletům standard, pokud si nejsou jistí.'),
            ('0:00', 'Start', 'Jeden signál startuje obě zóny zároveň. Hlídáš dva atlety vedle sebe, počítáš nahlas a no-rep hlásíš hned.'),
            ('10:00', 'Time cap', 'Kdo dokončí, má čas z TV. Kdo ne, zapíšeš, kde skončil. Hned po signálu atleti přestávají.'),
            ('+2:00', 'Zápis a reset', 'Kartu vyplníš, ukážeš atletovi, ať ji zkontroluje, podepíšeš a odneseš zapisovateli. Reset dráhy pro další vlnu.'),
        ],
        rules_h='Jak počítat a co je no-rep',
        rules=[
            ('Počítej nahlas', 'Atlet tě musí slyšet. U kalorií čteš monitor, u opakování počítáš sám.'),
            ('No-rep hned a s důvodem', '„No-rep, dřep!“ Neplatné opakování se nepočítá a atlet ho opakuje. Nehádej se, ukaž standard.'),
            ('Čas = poslední opakování', 'Čas dokončení odečteš z TV ve chvíli, kdy atlet dokončí poslední opakování posledního cviku. Zapisuješ minuty:sekundy.'),
            ('Ve sporu rozhoduje head judge', 'Pokud si nejsi jistý, dopočítej, co vidíš, a po vlně to řekni head judgovi. Na kartu nic nepřepisuj, přeškrtni a napiš znovu.'),
        ],
        wods=[
            dict(k='WOD 1', t='100 wall balls', meta='For time · time cap 10:00 · vlny po osmi · zóna 1 · 1 judge = 2 dráhy',
                 std=['Wall ball 4 kg ženy / 6 kg muži, target 2,70 m / 3,00 m.',
                      'Dřep: kyčel pod úroveň kolen. Míč musí trefit target. Míč pod targetem nebo nedodřep = no-rep.',
                      'Každá pauza = 5 burpees, než atlet pokračuje. Pauza je, když míč spadne na zem nebo ho atlet odloží. Burpees se nepočítají do skóre.'],
                 card=['Odškrtávej každou desítku v tabulce.', 'Dokončil 100: zapiš čas z TV.', 'Nestihl: zapiš, kolik wall balls má celkem (např. 86).']),
            dict(k='WOD 2', t='Row · Burpees · Sled', meta='For time · time cap 10:00 · vlny po čtyřech · zóna 2 · 1 judge = 2 dráhy',
                 std=['Row 20/30 cal, 15 burpees, sled push 25 m, row 10/15 cal, 15 burpees, sled push 25 m (ženy / muži). Sled 120 / 170 kg.',
                      'Row: kalorie čteš z monitoru. Před startem monitor vynulovaný, atlet nesmí vstát, dokud monitor neukáže číslo.',
                      'Burpees: hrudník a stehna na zemi, nahoře propnutý a výskok. Sled: celý sled musí přejet čáru. Dráha je 12,5 m, 25 m = tam a zpět.'],
                 card=['Hotový cvik zaškrtni.', 'Dokončil: zapiš čas z TV.', 'Nestihl: u cviku, kde skončil, napiš kolik v něm udělal. U sledu jen 0 nebo 12,5 m.']),
            dict(k='WOD 3', t='Ski · Deadlift · Push-ups', meta='For time · time cap 10:00 · vlny po čtyřech · zóna 1 · 1 judge = 2 dráhy',
                 std=['SkiErg 20/30 cal, 25 heavy KB deadlift, 30 hand release push-ups, 25 heavy KB deadlift, SkiErg 20/30 cal. KB 16 / 24 kg.',
                      'KB deadlift: nahoře propnuté kyčle i kolena, dole se KB dotkne země.',
                      'Hand release push-up: hrudník na zemi, ruce se odlepí od podlahy, nahoře propnuté lokty.'],
                 card=['Hotový cvik zaškrtni.', 'Dokončil: zapiš čas z TV.', 'Nestihl: u cviku, kde skončil, napiš kolik v něm udělal (opakování nebo kalorie z monitoru).']),
            dict(k='Finále', t='Workout odhalíme na místě', meta='For time · time cap 10:00 · top 4 ženy a top 4 muži · 1 judge = 2 dráhy',
                 std=['Workout a standardy dostanou judges na krátkém briefingu před finále.'],
                 card=['Karta má prázdné řádky, cviky dopíšeš podle briefingu.', 'Zapisuješ stejně jako ve WOD 2 a 3.']),
        ],
        std_l='Standardy', card_l='Zápis do karty',
        ex_h='Vyplněné vzory', ex_lead='Takhle má karta vypadat po vlně. Vlevo atlet, který dokončil, vpravo atlet, který nestihl time cap.',
        ex_note=['Atletka 1 dokončila 100 wall balls za 7:42. Atletka 2 nestihla, má 86 wall balls.',
                 'Atlet 3 dokončil za 9:12. Atlet 4 nestihl: má hotový první row a burpees a ve sledu ujel 12,5 m.',
                 'Atletka 1 nestihla: má hotový SkiErg a deadlifty a v push-ups udělala 18. Atletka 2 dokončila za 9:48.'],
        print_h='Prázdné karty k tisku', print_t='Chceš si zápis vyzkoušet na tréninku? Vytiskni si prázdné karty a jeď s kamarádem jednu vlnu.', print_b='Otevřít prázdné karty ›',
        lane='Dráha', item='Cvik', time='Čas', cap='Limit', wbtot='wall balls celkem', how='kolik', judge='Judge', ok='Zapsáno',
        dos_h='Na co nezapomenout',
        dos=['Přijď v 7:45, briefing začíná v 8:40.', 'Sportovní oblečení a pohodlné boty, budeš celý den na nohou.', 'Propiska. Karty a podložky dostaneš na místě.', 'Telefon v kapse, na dráze ho nepoužíváš.'],
    ),
    'en': dict(
        nav='For judges',
        eb='For judges', h='How the race runs',
        lead='Everything you need to know in advance: how the heats run, what counts in each workout, what a no-rep is and how to fill in the score card. We go through it all again live at the 8:40 briefing.',
        flow_h='One heat, step by step',
        flow=[
            ('−6 min', 'Call-up', 'The speaker calls the heat. Your card has the names on your two lanes. Check the right athlete is on each lane and tell them you are their judge.'),
            ('−2 min', 'Set-up', 'Ergs zeroed, sled on the start line, loads set for the division (women / men). Show the athletes the standard if they are unsure.'),
            ('0:00', 'Start', 'One signal starts both zones at once. You judge two athletes side by side, count out loud and call no-reps straight away.'),
            ('10:00', 'Time cap', 'Finishers get a time from the TV. Everyone else: you log where they stopped. Athletes stop on the signal.'),
            ('+2:00', 'Log and reset', 'Fill in the card, show it to the athlete to check, sign it and take it to the scorer. Reset the lane for the next heat.'),
        ],
        rules_h='How to count and what is a no-rep',
        rules=[
            ('Count out loud', 'The athlete has to hear you. Calories come from the monitor, reps you count yourself.'),
            ('No-rep straight away, with a reason', '"No-rep, depth!" An invalid rep does not count and the athlete repeats it. Don\'t argue, show the standard.'),
            ('Time = last rep', 'Read the finish time off the TV the moment the athlete completes the last rep of the last movement. Write minutes:seconds.'),
            ('The head judge settles disputes', 'If you are unsure, count what you see and tell the head judge after the heat. Never overwrite the card: cross out and write again.'),
        ],
        wods=[
            dict(k='WOD 1', t='100 wall balls', meta='For time · time cap 10:00 · heats of eight · zone 1 · 1 judge = 2 lanes',
                 std=['Wall ball 4 kg women / 6 kg men, target 2.70 m / 3.00 m.',
                      'Squat: hip crease below the knees. The ball has to hit the target. Ball below the target or a shallow squat = no-rep.',
                      'Every break = 5 burpees before the athlete continues. A break is when the ball hits the floor or the athlete puts it down. Burpees do not count towards the score.'],
                 card=['Tick each ten in the grid.', 'Finished 100: write the time from the TV.', 'Capped: write how many wall balls they did in total (e.g. 86).']),
            dict(k='WOD 2', t='Row · Burpees · Sled', meta='For time · time cap 10:00 · heats of four · zone 2 · 1 judge = 2 lanes',
                 std=['Row 20/30 cal, 15 burpees, sled push 25 m, row 10/15 cal, 15 burpees, sled push 25 m (women / men). Sled 120 / 170 kg.',
                      'Row: read calories off the monitor. Monitor zeroed before the start; the athlete may not get up until the monitor shows the number.',
                      'Burpees: chest and thighs on the floor, fully open at the top with a jump. Sled: the whole sled has to cross the line. The lane is 12.5 m; 25 m = there and back.'],
                 card=['Tick each finished movement.', 'Finished: write the time from the TV.', 'Capped: on the movement they stopped on, write how much they did. For the sled only 0 or 12.5 m.']),
            dict(k='WOD 3', t='Ski · Deadlift · Push-ups', meta='For time · time cap 10:00 · heats of four · zone 1 · 1 judge = 2 lanes',
                 std=['SkiErg 20/30 cal, 25 heavy KB deadlifts, 30 hand release push-ups, 25 heavy KB deadlifts, SkiErg 20/30 cal. KB 16 / 24 kg.',
                      'KB deadlift: hips and knees fully extended at the top, the KB touches the floor at the bottom.',
                      'Hand release push-up: chest on the floor, hands lift off the floor, elbows locked at the top.'],
                 card=['Tick each finished movement.', 'Finished: write the time from the TV.', 'Capped: on the movement they stopped on, write how much they did (reps or calories from the monitor).']),
            dict(k='Final', t='Workout revealed on the day', meta='For time · time cap 10:00 · top 4 women and top 4 men · 1 judge = 2 lanes',
                 std=['Judges get the workout and standards at a short briefing before the final.'],
                 card=['The card has blank rows; fill in the movements from the briefing.', 'Log it the same way as WOD 2 and 3.']),
        ],
        std_l='Standards', card_l='Filling in the card',
        ex_h='Filled-in examples', ex_lead='This is what the card should look like after a heat. Left: an athlete who finished. Right: an athlete who hit the time cap.',
        ex_note=['Athlete 1 finished 100 wall balls in 7:42. Athlete 2 was capped at 86 wall balls.',
                 'Athlete 3 finished in 9:12. Athlete 4 was capped: first row and burpees done, 12.5 m on the sled.',
                 'Athlete 1 was capped: SkiErg and deadlifts done, 18 push-ups. Athlete 2 finished in 9:48.'],
        print_h='Blank cards to print', print_t='Want to practise at training? Print blank cards and judge a friend through one heat.', print_b='Open blank cards ›',
        lane='Lane', item='Movement', time='Time', cap='Cap', wbtot='wall balls total', how='how many', judge='Judge', ok='Logged',
        dos_h="Don't forget",
        dos=['Arrive at 7:45; the briefing starts at 8:40.', 'Sports clothes and comfortable shoes, you will be on your feet all day.', 'A pen. Cards and clipboards are provided.', 'Phone in your pocket; not used on the lane.'],
    ),
}


def card(T, wod, title, heat, lanes, rows, times, wb=None):
    """Malá kopie tištěné score karty. rows: [(cvik, [buňka, buňka])], buňka: (zaškrtnuto, počet, dopsáno)."""
    hd = ''.join(f'<div class="jc-hd"><span>{ln}</span><b>{E(n)}</b><small>{E(c)}</small></div>' for ln, n, c in lanes)
    body = ''
    for i, (it, cells) in enumerate(rows):
        body += f'<div class="jc-it"><i>{i + 1}</i>{E(it)}</div>'
        for c in cells:
            if c[0] == 'tally':
                body += '<div class="jc-c"><div class="jc-t">' + ''.join(
                    f'<i class="{"on" if k * 10 <= c[1] else ""}">{k * 10}</i>' for k in range(1, 11)) + '</div></div>'
            else:
                chk, q, w = c
                body += (f'<div class="jc-c"><span class="jc-b{" on" if chk else ""}"></span><span class="jc-q">{q}</span>'
                         f'<span class="jc-w">{("<em>" + w + "</em>") if w else T["how"]}</span></div>')
    body += f'<div class="jc-r">{T["time"]}</div>' + ''.join(f'<div class="jc-tm">{("<em>" + x + "</em>") if x else "__ : __"}</div>' for x in times)
    if wb is not None:
        body += f'<div class="jc-r">{T["cap"]}</div>' + ''.join(
            f'<div class="jc-c jc-wb">{T["wbtot"]}<em>{x}</em></div>' if x else f'<div class="jc-c jc-wb">{T["wbtot"]}<b>_____</b></div>' for x in wb)
    return (f'<div class="jcard"><div class="jc-h"><div><b>{E(wod)} · {E(title)}</b></div><div class="jc-v">{heat}</div></div>'
            f'<div class="jc-g"><div class="jc-hd jc-hd0">{T["item"]}</div>{hd}{body}</div>'
            f'<div class="jc-f"><span>{T["judge"]}: <em>Jana N.</em></span><span>{T["ok"]} <em>✓</em></span></div></div>')


def guide(L):
    T = TX[L]
    cz = L == 'cz'
    W, M = ('žena', 'muž') if cz else ('woman', 'man')
    flow = ''.join(f'<li><span class="t">{t}</span><div><b>{E(h)}</b><p>{E(x)}</p></div></li>' for t, h, x in T['flow'])
    rules = ''.join(f'<div><b>{E(h)}</b><p>{E(x)}</p></div>' for h, x in T['rules'])
    wods = ''
    for w in T['wods']:
        wods += (f'<article class="jg-w"><div class="jg-wh"><span>{w["k"]}</span><h3>{E(w["t"])}</h3><p>{E(w["meta"])}</p></div>'
                 f'<div class="jg-wc"><div><p class="jg-l">{T["std_l"]}</p><ul>' + ''.join(f'<li>{E(x)}</li>' for x in w['std']) + '</ul></div>'
                 f'<div><p class="jg-l">{T["card_l"]}</p><ul>' + ''.join(f'<li>{E(x)}</li>' for x in w['card']) + '</ul></div></div></article>')
    v = 'Vlna' if cz else 'Heat'
    ex1 = card(T, 'WOD 1', '100 wall balls', f'{v} 3 · 1–2',
               [(1, 'Atletka 1' if cz else 'Athlete 1', '#17 · ' + W), (2, 'Atletka 2' if cz else 'Athlete 2', '#18 · ' + W)],
               [('Wall balls', [('tally', 100), ('tally', 80)])], ['7:42', ''], wb=['', '86'])
    ex2 = card(T, 'WOD 2', 'Row · Burpees · Sled', f'{v} 9 · 3–4',
               [(3, 'Atlet 3' if cz else 'Athlete 3', '#41 · ' + M), (4, 'Atlet 4' if cz else 'Athlete 4', '#42 · ' + M)],
               [('Row', [(1, '30 cal', ''), (1, '30 cal', '')]), ('Burpees', [(1, '15', ''), (1, '15', '')]),
                ('Sled push', [(1, '25 m', ''), (0, '25 m', '12,5' if cz else '12.5')]), ('Row', [(1, '15 cal', ''), (0, '15 cal', '')]),
                ('Burpees', [(1, '15', ''), (0, '15', '')]), ('Sled push', [(1, '25 m', ''), (0, '25 m', '')])], ['9:12', ''])
    ex3 = card(T, 'WOD 3', 'Ski · Deadlift · Push-ups', f'{v} 2 · 1–2',
               [(1, 'Atletka 1' if cz else 'Athlete 1', '#5 · ' + W), (2, 'Atletka 2' if cz else 'Athlete 2', '#6 · ' + W)],
               [('SkiErg', [(1, '20 cal', ''), (1, '20 cal', '')]), ('KB deadlift', [(1, '25', ''), (1, '25', '')]),
                ('HR push-ups', [(0, '30', '18'), (1, '30', '')]), ('KB deadlift', [(0, '25', ''), (1, '25', '')]),
                ('SkiErg', [(0, '20 cal', ''), (1, '20 cal', '')])], ['', '9:48'])
    exs = ''.join(f'<figure>{c}<figcaption>{E(n)}</figcaption></figure>' for c, n in zip((ex1, ex2, ex3), T['ex_note']))
    dos = ''.join(f'<li>{E(x)}</li>' for x in T['dos'])
    return f'''
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Caveat:wght@700&display=swap">
  <section id="pro-judges">
    <div class="wrap">
      <div class="sec-head">
        <p class="eyebrow">{T["eb"]}</p>
        <h2>{T["h"]}</h2>
        <p class="lead">{T["lead"]}</p>
      </div>
      <div class="jg-two">
        <div>
          <h3 class="jg-h">{T["flow_h"]}</h3>
          <ul class="sched">{flow}</ul>
        </div>
        <div>
          <h3 class="jg-h">{T["rules_h"]}</h3>
          <div class="std std-col">{rules}</div>
        </div>
      </div>
      <div class="jg-ws">{wods}</div>
      <h3 class="jg-h">{T["ex_h"]}</h3>
      <p class="note" style="margin-top:0">{T["ex_lead"]}</p>
      <div class="jg-ex">{exs}</div>
      <div class="jg-bot">
        <div class="jg-pr"><b>{T["print_h"]}</b><p>{T["print_t"]}</p><a class="btn btn-red" href="/praha/vol2/karty/?prazdne" target="_blank" rel="noopener">{T["print_b"]}</a></div>
        <div class="jg-dos"><b>{T["dos_h"]}</b><ul>{dos}</ul></div>
      </div>
    </div>
  </section>
'''


CSS = '''
.jg-two{display:grid;grid-template-columns:1fr 1fr;gap:40px;margin-bottom:48px}
.jg-h{font:800 26px/1.1 var(--f-display);text-transform:uppercase;margin:0 0 16px}
.jg-ws{display:grid;gap:16px;margin-bottom:48px}
.jg-w{display:grid;grid-template-columns:260px 1fr;border:1px solid var(--line);background:var(--surface)}
.jg-wh{padding:22px;border-right:1px solid var(--line);border-top:3px solid var(--acc)}
.jg-wh span{font:800 14px/1 var(--f-display);letter-spacing:.14em;color:var(--acc)}
.jg-wh h3{font:800 26px/1.05 var(--f-display);text-transform:uppercase;margin:8px 0}
.jg-wh p{color:var(--muted);font-size:14px;margin:0}
.jg-wc{display:grid;grid-template-columns:1fr 1fr;gap:24px;padding:22px}
.jg-l{font:700 12px/1 var(--f-body);letter-spacing:.16em;text-transform:uppercase;color:var(--acc);margin:0 0 10px}
.jg-wc ul,.jg-dos ul{margin:0;padding-left:18px;display:grid;gap:7px;color:var(--fg);font-size:15px;line-height:1.45}
.jg-ex{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;margin:18px 0 40px}
.jg-ex figure{margin:0;min-width:0}
.jg-ex figcaption{color:var(--muted);font-size:14px;margin-top:10px;line-height:1.45}
.jcard{background:#fff;color:#111;padding:12px;border-radius:2px;font-family:"Roboto Condensed",Arial,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.35)}
.jc-h{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:3px solid #000;padding-bottom:6px;margin-bottom:8px;gap:8px}
.jc-h b{font:800 14px/1.1 "Roboto Condensed",Arial;text-transform:uppercase}
.jc-v{font:italic 900 18px/1 "Barlow Condensed","Roboto Condensed";color:#C41D3E;white-space:nowrap}
.jc-g{display:grid;grid-template-columns:74px 1fr 1fr;border-top:1.5px solid #000;border-left:1.5px solid #000}
.jc-g>div{border-right:1.5px solid #000;border-bottom:1.5px solid #000;padding:5px 6px;min-width:0;display:flex;align-items:center}
.jc-hd{background:#111;color:#fff;display:block!important;line-height:1.1}
.jc-hd span{font:italic 900 18px/1 "Barlow Condensed";color:#ff8fa3;margin-right:4px}
.jc-hd b{font:800 12px/1 "Roboto Condensed";text-transform:uppercase}
.jc-hd small{display:block;font-size:10px;color:#ccc;margin-top:2px}
.jc-hd0{background:#fff;color:#000;font:800 10px/1 "Roboto Condensed";text-transform:uppercase}
.jc-it{background:#eee;font:800 10.5px/1.1 "Roboto Condensed";text-transform:uppercase}
.jc-it i{font-style:normal;color:#C41D3E;margin-right:3px}
.jc-c{gap:5px;justify-content:space-between}
.jc-b{flex:none;width:15px;height:15px;border:2px solid #000;border-radius:2px;position:relative}
.jc-b.on::after{content:"✓";position:absolute;inset:-6px 0 0 2px;font:700 18px/1 "Caveat",cursive;color:#1a4fd6}
.jc-q{flex:1;font:800 13px/1 "Roboto Condensed"}
.jc-w{flex:none;font-size:9px;color:#777;border-bottom:1px solid #999;min-width:34px;text-align:right}
.jc-w em,.jc-tm em,.jc-wb em,.jc-f em{font:700 19px/1 "Caveat",cursive;color:#1a4fd6;font-style:normal}
.jc-t{display:grid;grid-template-columns:repeat(5,1fr);gap:3px;width:100%}
.jc-t i{font-style:normal;display:flex;align-items:center;justify-content:center;height:20px;border:1.5px solid #000;font:700 10px/1 "Roboto Condensed";position:relative}
.jc-t i.on::after{content:"";position:absolute;left:2px;right:2px;top:50%;height:2px;background:#1a4fd6;transform:rotate(-28deg)}
.jc-r{background:#000;color:#fff;font:800 11px/1 "Roboto Condensed";text-transform:uppercase}
.jc-tm{justify-content:center;font:700 15px/1 "Roboto Condensed";color:#aaa;letter-spacing:.08em;min-height:34px}
.jc-wb{font-size:9.5px;color:#555}.jc-wb b{color:#aaa;font-size:14px}
.jc-f{display:flex;justify-content:space-between;font:700 10.5px/1 "Roboto Condensed";margin-top:7px}
.jg-bot{display:grid;grid-template-columns:1fr 1fr;gap:20px}
.jg-pr,.jg-dos{border:1px solid var(--line);background:var(--surface);padding:24px}
.jg-pr b,.jg-dos b{display:block;font:800 22px/1.1 var(--f-display);text-transform:uppercase;margin-bottom:10px}
.jg-pr p{color:var(--muted);margin:0 0 16px}
@media (max-width:1000px){.jg-ex{grid-template-columns:1fr 1fr}.jg-w{grid-template-columns:1fr}.jg-wh{border-right:0;border-bottom:1px solid var(--line)}}
@media (max-width:700px){.jg-two,.jg-wc,.jg-bot,.jg-ex{grid-template-columns:1fr}}
'''
