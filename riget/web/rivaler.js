// Offentlige faner og varsler i Striden om Lillebælt.
// Klienten får ingen lister over skjulte tropper eller rivalers lagre.
const rival8 = (() => {
  const titel = 'Striden om Lillebælt';
  const farve = (i) => {
    const ejer = fyn7.data?.m8?.ejere[i];
    return ejer === 3 ? '#a82d26' : ejer === 7 ? '#713880' : null;
  };
  const maerke = (h) => `<i class="vaaben8 e${h.by}">${svg(h.by === 3 ? 'sværd' : 'skib')}</i>`;
  const trussel = () => fyn7.data.m8.trussel;
  function naeste(m) {
    if (m.trussel) return m.trussel.til;
    if (!r.by[4].egen) return 4;
    if (!r.by[5].egen) return 5;
    if (r.sted === 7 && !r.by[3].egen) return 4;
    if (r.sted === 3 && !r.by[7].egen) return 5;
    return !r.by[7].egen ? 7 : 3;
  }
  function panel(m) {
    const a = m.trussel;
    tegning(
      'faner7',
      `<div class="over">${svg('skjold')} Dine byer <i></i>${m.antal} / 4</div>
 <h1>${titel}</h1>
 <div class="byvalg7">${m.byer.map((i) => `<button data-fyn="by${i}" class="e${m.ejere[i]} ${maal === i ? 'peger7' : ''} ${i === a?.til ? 'fare8' : ''}" aria-pressed="${maal === i}"><i></i>${navn(i)}</button>`).join('')}</div>`,
    );
    el('ledere8').hidden = false;
    tegning(
      'ledere8',
      `<button data-fyn="raad8" aria-label="Krigsråd og rivalernes udvikling">
 <span class="over">Rivaler <i></i>Krigsråd ›</span>
 ${m.ledere.map((h) => `<span class="chef8 ${h.aktiv ? '' : 'slaaet8'}">${maerke(h)}<span><b>${h.navn}</b><small>${h.melding}</small></span><em>${h.aktiv ? h.gaarde + ' ' + (h.gaarde === 1 ? 'gård' : 'gårde') : 'Besejret'}</em></span>`).join('')}</button>`,
    );
    el('alarm8').hidden = !a;
    if (a)
      tegning(
        'alarm8',
        `${maerke(m.ledere[a.i])}<span><b>${a.navn} → ${navn(a.til)}</b><small>${a.folk} soldater · ${a.byg ? 'Værft' : a.sendt ? 'På vej' : 'Ruster sig'}</small></span><strong>${ur(a.rest)}</strong>`,
      );
  }
  function rute(s) {
    const a = trussel();
    if (!a?.ben) return;
    const linje = sti(visning.ruter[a.ben.id]).map(sk);
    const farve = a.i ? '#752679' : '#b72e1e';
    streg(g, linje, '#481808cc', Math.max(6, s * 0.18));
    streg(g, linje, '#ffb96a', Math.max(4, s * 0.135));
    streg(g, linje, farve, Math.max(3, s * 0.08), [6, 3]);
    const [x, y] = sk(bypunkt[a.til]);
    ring(g, x, y, s * 0.74, '#e8411930', '#902d17', 4);
    ring(g, x, y, s * 0.75, null, '#ffbc63', 2);
  }
  function haer(s) {
    const a = trussel();
    if (!a) return;
    const t = a.tur,
      f = t ? Math.min(1, (t.gaaet + (liv85.ro ? 0 : del)) / t.ben.tid) : 0;
    let [x, y] = sk(bypunkt[a.fra]);
    if (t) {
      const b = visning.ruter[t.ben.id];
      [x, y] = sk(punkt(sti(b), b.fra === t.ben.fra ? f : 1 - f));
    } else {
      x += s * 0.55;
      y -= s * 0.45;
    }
    const u = hold(s * 0.62, 23, 53);
    ring(g, x, y, u * 0.54, a.i ? '#753287' : '#ad3223', '#ffda7c', 2);
    if (t?.ben.so) {
      figurer85.aarer(g, x, y, u, del);
      billede(g, 0, x, y - u * 0.06, u, 'skibe', 2);
    } else
      figurer85.mal(
        g,
        { slags: 'okse', fjende: true },
        x,
        y + u * 0.44,
        u * 0.95,
        t && !liv85.ro ? 'gang' : 'hvile',
        t && !liv85.ro ? Math.floor(del * 8) : 0,
        5,
      );
    ring(g, x + u * 0.43, y + u * 0.31, u * 0.27, '#511b0f', '#ffc660', 1);
    g.fillStyle = '#ffefd6';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = 'bold ' + Math.max(10, u * 0.36) + 'px Georgia';
    g.fillText(String(a.folk), x + u * 0.43, y + u * 0.32);
  }
  function varsel(a, lokal) {
    liv85.varsel(a);
    const h = navn(a.til),
      her = r.sted === a.til;
    const oversigt = () => {
      if (lokal) fyn7.ordre('kort');
      vaelg(a.til);
      center(a.til);
    };
    if (oevelse86.nr === 3 && a.til === 4) {
      return vis(
        'Kolding er truet',
        `<p data-hjaelp="vis"><b>Marsken</b> · »${liv85.raad}«</p>
        <p>Din hær står i Fredericia. Vælg <b>Vis Kolding</b> for at finde den truede by. Tiden står stille.</p>`,
        [['Bliv på kortet'], ['Vis Kolding', oversigt, null, 'guld']],
      );
    }
    vis(
      h + ' er truet',
      `<div class="top7"><strong>${a.navn} fra ${navn(a.fra)}</strong><span>${a.folk} soldater</span></div>
 <p><b>Rådgiveren</b> · »${liv85.raad}«</p>
 <p>Angreb om ca. <b>${a.rest} s</b>. Fjenden ${a.ben?.so ? 'går til værftet' : 'drager ud'} om <b>${a.afgang - (lokal ? vad6.data.tid : r.tid)} s</b>. Uret er sat på pause.</p>
 <p>${her ? 'Din hær er i byen. Hverv flere, eller byg og bemand et tårn.' : 'Flyt hæren fra ' + navn(r.sted) + ' til ' + h + ' før fjenden drager ud. Du kan også hverve lokalt, når slaget begynder.'}</p>`,
      [[lokal ? 'Bliv i landsbyen' : 'Bliv på kortet'], ['Vis ' + h, oversigt, null, 'guld']],
    );
  }
  function forsvar(v) {
    const a = v.front,
      h = navn(a.til);
    if (oevelse86.nr === 3 && a.til === 4 && a.folk) {
      return vis(
        'Forsvar Kolding',
        '<p data-hjaelp="forsvar">Hæren er fremme. Dit torv ligger ved langhuset til venstre.</p>' +
          '<p>Vælg <b>Før forsvaret</b> for at give soldaterne en ordre.</p>',
        [['Før forsvaret', null, null, 'guld'], ['Spilleregler', hjaelp]],
      );
    }
    vis(
      'Forsvar ' + h,
      `<div class="top7"><strong>${v.m8.modstander} angriber</strong><span>${a.folk} egne soldater</span></div>
 <p>Fjenden kommer fra øst. <b>Dit torv er ved langhuset til venstre.</b> Stands bæreren med det gyldne 4-tal, eller bryd fjendens overtal, før de har holdt torvet i 45 sekunder.</p>
 <p>${a.folk ? 'Hæren er valgt. Tryk på <b>Forsvar torvet</b> for at samle den ved langhuset.' : 'Din felthær er i ' + navn(r.sted) + '. Hverv straks en øksekriger i den lokale vagtstue, hvis du vil redde byen.'}</p>`,
      [
        ['Før forsvaret', null, null, 'guld'],
        ['Spilleregler', hjaelp],
      ],
    );
  }
  function overskrift(d) {
    if (!d.forsvar) {
      const a = d.m8.trussel;
      return `<button data-fyn="kort">${svg('returikon')}<span>${d.m7.by}</span><b>Til kortet ›</b></button>
 <div class="rad7"><span>${a ? 'Angreb på ' + navn(a.til) : 'Dine byer'}</span><b>${a ? ur(a.rest) : d.m8.antal + ' / 4'}</b></div>`;
    }
    return `<button data-fyn="hjaelp">${svg('skjold')}<span>${d.m7.by}</span><b>${d.ur}/45 s</b></button>${meter(d.ur, 45)}
 <div class="par6"><span>Værn ${d.vaern}/12</span><span>Fjendens mad ${d.mad} s</span></div>`;
  }
  function raad(m) {
    const a = m.trussel;
    vis(
      'Krigsråd',
      `<p>${m.antal} af 4 byer under din fane. ${a ? 'Angrebet på ' + navn(a.til) + ' ventes om ca. ' + a.rest + ' sekunder.' : 'Hold øje med gårde, vagtstuer og mobilisering.'}</p>
 ${m.ledere
   .map(
     (
       h,
     ) => `<article class="op8">${maerke(h)}<div><b>${h.navn} · ${navn(h.by)}</b><p>${h.aktiv ? h.melding + ' · siden ' + ur(h.tid) + '<br>' + h.gaarde + (h.gaarde === 1 ? ' gård' : ' gårde') + ' · ' + (h.stue ? 'Vagtstue klar' : 'Ingen færdig vagtstue') : 'Du har taget basen. Ingen nye angreb herfra.'}</p>
 <small>Angreb · ${h.angreb} · Byer · ${
   m.ejere
     .map((id, i) => (id === h.by ? navn(i) : null))
     .filter(Boolean)
     .join(', ') || 'Ingen'
 }</small></div></article>`,
   )
   .join('')}
 <p>Asger rykker ud fra Jelling. Sigrid skal skaffe træ til færger, når Lillebælt er åbent. De betaler for folk og byggeri ligesom dig. Skjulte styrker kender du først, når de varsler angreb.</p>`,
      [['Sådan vinder du', hjaelp], ['Tilbage']],
    );
  }
  function rapport(v, knap, rad) {
    const a = v.rapport,
      m = v.m8;
    let t = v.slut,
      html = '';
    if (a) {
      const f = a.front,
        by = navn(f.til),
        forsvar = m.forsvaret;
      t =
        t ||
        (forsvar
          ? a.vundet
            ? by + ' holdt stand'
            : by + ' er faldet'
          : a.vundet
            ? by + ' er din'
            : a.udfald);
      const besked = forsvar
        ? a.vundet
          ? m.modstander + ' er slået tilbage. Du beholder ' + by + '.'
          : m.modstander + ' har taget ' + by + '. De overlevende forsvarer nu byen.'
        : a.vundet
          ? 'Hæren er rykket ind i ' + by + '.'
          : 'Hæren er tilbage i ' + navn(f.fra) + '.';
      html =
        `<div class="top7"><strong>${navn(f.fra)} → ${by}</strong><span>${ur(a.tid - f.tid)} i kamp</span></div><p>${besked}</p>` +
        (forsvar
          ? '<p>Rådgiveren · »' +
            (a.vundet ? 'Vi holdt stand. Fjenden trækker sig.' : 'Vi har mistet byen.') +
            '«</p>'
          : '') +
        rad('Faldne · dine / fjendens', a.tab.join(' / ')) +
        rad(forsvar ? 'Fjendens overtal' : 'Dit overtal', a.ur + ' / 45 s') +
        rad('Træ · mad · sten', a.lager.join(' · '));
    }
    html += rad('Under din fane', m.antal + ' af 4') + rad('Forløbet tid', ur(r.tid));
    if (v.slut)
      html +=
        '<p>' +
        (r.sejr
          ? 'Du råder over Jelling, Kolding, Fredericia og Middelfart. Begge rivaler har mistet deres base.'
          : 'Felttoget er slut. Prøv at sende forstærkninger fra Fredericia, når varslet kommer.') +
        '</p>';
    else if (m.forsvaret) html += '<p>Du kan nu sende hæren på modangreb fra ' + navn(r.sted) + '.</p>';
    opslag(
      t,
      html +
        '<div class="starter">' +
        (v.slut
          ? knap('ny', 'Ny kamp', '', 'guld') + knap('ud', 'Alle kampformer')
          : knap('fortsaet', 'Til Danmarkskortet', '', 'guld') + knap('gem', 'Gem resultat')) +
        '</div>',
      'rapport7',
    );
  }
  function hjaelp() {
    vis(
      titel,
      `<p>Du har Kolding og Fredericia. <b>Tag også Jelling og Middelfart</b>, og hold alle fire byer samtidig inden en spiltime. Mister du begge dine startbyer, taber du straks.</p>
 <p><b>Vælg din åbning.</b> Asger og Sigrid bygger, høster og træner folk, mens du spiller. Tryk på deres våbenskjolde for at følge dem. Du kan gå på offensiven med det samme eller bemande et tårn i den truede by.</p>
 <p><b>Hjælp i tide.</b> Varslet giver dig 24 spilsekunder til at forberede en by. Hæren kan flytte mellem egne byer, hvis den kan nå frem senest ved fjendens afgang. Når et angreb er varslet, må dit næste angreb vente til efter slaget.</p>
 <p><b>Forsvar.</b> Hold torvet ved langhuset på venstre bred. Vælg Hær og Forsvar torvet. Du kan også hverve lokalt. Stop fjendens forsyning eller hold ud i 150 sekunder.</p>
 <p><b>Angreb.</b> Vælg en rival på kortet. Værftet bygger eventuelle færger. Du betaler 4 mad for første portion ved afgang. Bryd værnet og hold overtal af øksekrigere på eller lige ved torvet i 45 forsynede sekunder. Lige styrke nulstiller tiden. Samme regel gælder ved en generobring.</p>
 <p><b>Hvert minut</b> spiser hele riget én mad pr. påbegyndt gruppe på fire, også under rejsen. Ved mangel får byerne uro og ny uddannelse venter på et fuldt måltid.</p>
 <p><b>Pause.</b> Planlæg ordrer. Fortsæt for at prøve dem i rækkefølge. Ryd planen eller justér lyd og bevægelse i Menu.</p>
 <p>Rivalerne og kampagnen er opdigtet. Tryk på målbyens bygning for at læse byens historie.</p>`,
      vad6.aaben ? [['Betjening', vad6.hjaelp], ['Tilbage']] : [['Tilbage']],
    );
  }
  return { titel, naeste, panel, farve, rute, haer, varsel, forsvar, overskrift, raad, rapport, hjaelp };
})();
