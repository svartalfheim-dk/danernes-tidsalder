// Felttogets to udsnit bruger samme Rust-instans. Klienten bestemmer kun
// kamera, tempo og valg. Ejerskifte og overlevende læses efter kampsekundet.
const fyn7 = (() => {
  const noegle = (otte) => (otte ? 'danernes-tidsalder.lillebaelt.1' : 'danernes-tidsalder.fyn.1');
  let k = null,
    v = null;
  const knap = (n, t, l = '', stil = '') =>
    `<button data-fyn="${n}" class="${stil}"><span>${t}${l ? '<small>' + l + '</small>' : ''}</span></button>`;
  const rad = (a, b) => `<div class="rad7"><span>${a}</span><b>${b}</b></div>`;
  const vent = () => optaget() || r.byggeri.length > 0;
  const vej = (i) => JSON.parse(k.vej(maal, i));
  function laes() {
    v = JSON.parse(k.oversigt());
    visning = JSON.parse(k.laes());
    r = visning.rige;
    valgt = vej(valg);
  }
  function naeste() {
    if (v.m8) return rival8.naeste(v.m8);
    const mangler = v.maal.filter((i) => !r.by[i].egen);
    return mangler[0] ?? r.sted;
  }
  function luk() {
    if (!k) return;
    liv85.slut();
    plan85.ryd();
    if (vad6.aaben) vad6.luk();
    k.free();
    k = v = null;
    el('fyn7').hidden = true;
    el('send7').hidden = false;
    el('enkelt').hidden = false;
    document.body.classList.remove('m7', 'm8');
    el('alarm8').hidden = el('ledere8').hidden = true;
    el('lager').title = 'Se rigets seks varer og indtægter';
    el('lager').setAttribute('aria-label', 'Lager og indtægter');
    el('tid').removeAttribute('title');
  }
  function begynd(f = null, ny = false) {
    start86.luk();
    luk();
    if (vad6.aaben) vad6.luk();
    afslutDyst();
    if (modal.open) modal.close();
    k = f || new wasm_bindgen.Felttog();
    document.body.classList.add('m7');
    el('enkelt').hidden = true;
    el('fyn7').hidden = false;
    el('fyn7').scrollTop = 0;
    el('lager').title = 'Din hær og den aktive by';
    el('lager').setAttribute('aria-label', el('lager').title);
    el('signal').hidden = true;
    aktiv = !!f;
    pause = !!f && !ny;
    tempo = 1;
    del = 0;
    valg = 0;
    maal = 7;
    lag = true;
    el('lagvalg').setAttribute('aria-pressed', 'true');
    laes();
    document.body.classList.toggle('m8', !!v.m8);
    liv85.begynd(v.m8);
    el('fyn7').setAttribute('aria-label', v.m8 ? rival8.titel : 'Felttoget om Fyn');
    maal = r.tur?.ben.til ?? r.vej[0]?.til ?? v.rapport?.front.til ?? naeste();
    valgt = vej(valg);
    const c = el('hus7'),
      g = c.getContext('2d');
    g.clearRect(0, 0, c.width, c.height);
    malBrik6(g, 'langhus', 87, 132, 161);
    opdater();
    kortformat();
    nul();
    sidst = performance.now();
    if (v.fase === 'landsby' || v.fase === 'slag') return landsby(false, true);
    if (v.rapport || v.slut) return rapport();
    if (v.m8 && !oevelse86.aktiv) fokus87(el(ny ? 'landsby7' : 'fortsaet'));
    if (f && !ny) sig('Felttoget er indlæst. Vælg Fortsæt spillet.');
  }
  function landsby(hus = false, gemt = false) {
    const slag = k.fase() === 'slag';
    vad6.start(k, { pause: gemt || pause, tempo: slag ? 1 : tempo, hus });
    if (slag && !gemt) {
      if (k.forsvar()) return rival8.forsvar(v);
      const f = v.front;
      vis(
        'Slaget om ' + navn(f.til),
        '<p>Bevar langhuset i ' +
          navn(f.fra) +
          '. Bryd værnet i ' +
          navn(f.til) +
          ' og hold torvet i 45 sekunder med mad og overtal af øksekrigere.</p>' +
          rad('Felthær', f.folk + ' soldater') +
          rad('Proviant', '4 mad betalt') +
          '<p>Hæren er valgt. Tryk på <b>Tag ' +
          navn(f.til) +
          '</b> for at sende den mod torvet. Du kan også sætte dine bønder i arbejde.</p>',
        [
          ['Før hæren', null, '', 'guld'],
          ['Spilleregler', hjaelp],
        ],
      );
    }
  }
  function kortTilbage() {
    if (vad6.aaben) {
      pause = vad6.pause;
      tempo = vad6.tempo;
      vad6.luk();
    }
    el('signal').hidden = true;
    aktiv = true;
    del = 0;
    sidst = performance.now();
    laes();
    opdater();
    kortformat();
    tegn();
    if (v.m8 && !oevelse86.aktiv) fokus87(el('landsby7'));
  }
  function udfald() {
    kortTilbage();
    liv85.udfald(v.rapport, v.m8?.forsvaret);
    pause = false;
    maal = v.rapport?.front.til ?? r.sted;
    valg = 0;
    valgt = vej(0);
    opdater();
    center(maal);
    rapport();
  }
  function ordre(n, hus = false, by = maal, rute = valg) {
    const besked = vad6.aaben ? vad6.svar : sig;
    if (oevelse86.aktiv && !oevelse86.kort(n, by)) return besked(el('raad86').textContent);
    if (vad6.aaben ? vad6.pause : pause) {
      if (n === 'rejse' || n === 'tilbagetog' || n === 'stop') {
        return besked(plan85.tilfoej(() => ordre(n, hus, by, rute)));
      }
      if (plan85.antal && (n === 'kort' || n === 'landsby'))
        return besked('Fortsæt med planen, eller ryd den i Menu først.');
    }
    const a = JSON.parse(k.kortordre(n, by, rute));
    if (n === 'rejse' || n === 'tilbagetog' || n === 'stop') liv85.ordre(!a.Err);
    if (a.Err) {
      besked(a.Err, true);
      return a.Err;
    }
    if (n === 'tilbagetog') return udfald();
    if (n === 'kort') return kortTilbage();
    if (n === 'landsby') {
      laes();
      return landsby(hus);
    }
    if (n === 'fortsaet') {
      laes();
      maal = naeste();
      valg = 0;
      valgt = vej(0);
      del = 0;
      pause = false;
    }
    if (!aktiv || n === 'fortsaet') sidst = performance.now();
    aktiv = true;
    laes();
    opdater();
    center(maal);
    sig(a.Ok);
  }
  function klokke(dt) {
    if (!bred() || pause || modal.open || document.hidden || !aktiv || v.rapport || v.slut) return;
    del += dt * tempo;
    if (del < 1 - 1e-8) {
      if (r.tur || v.m8?.trussel?.tur) tegn();
      return;
    }
    const sted = r.sted,
      foer = r.tid;
    while (del >= 1 - 1e-8) {
      const videre = k.tik();
      del = Math.max(0, del - 1);
      if (!videre) return udfald();
      if (v.m8 && !v.m8.trussel && k.alarm()) {
        del = 0;
        laes();
        opdater();
        tegn();
        return rival8.varsel(v.m8.trussel, false);
      }
      if (k.fase() === 'slag') {
        del = 0;
        laes();
        return landsby();
      }
    }
    laes();
    if (sted !== r.sted && z > 1) center(r.sted);
    if (r.log[0]?.[0] > foer) sig(r.log[0][1]);
    opdater();
    tegn();
  }
  function overskrift(d) {
    if (d.m8 && (!d.m7.maal || d.forsvar)) return rival8.overskrift(d);
    if (!d.m7.maal)
      return `<button data-fyn="kort">${svg('returikon')}<span>${d.m7.by}</span><b>Til kortet ›</b></button>
   <div class="rad7"><span>Dit bagland</span><b>Fyn · ${d.m7.fyn}/3</b></div>`;
    return `<button data-fyn="hjaelp">${svg('flag')}<span>${d.m7.maal}</span><b>${d.ur}/45 s</b></button>${meter(d.ur, 45)}
    <div class="par6"><span>Værn ${d.vaern == null ? 'ukendt' : d.vaern + '/12'}</span><span>Proviant ${d.mad} s</span></div>`;
  }
  function panel() {
    const p = plan(),
      t = r.tur,
      b = r.by[maal],
      nu = vent(),
      eget = maal === r.sted,
      her = v.byer[r.sted];
    const folk = v.haer,
      okse = folk.filter((a) => a[1] === 'okse').length,
      bue = folk.length - okse;
    const bestilt = her?.huse.find((h) => h.rest || h.ko.length);
    const plads = el('angrib7');
    if (v.m8) rival8.panel(v.m8);
    else
      tegning(
        'faner7',
        `<div class="over">${svg('flag')} Fyn <i></i>${v.fyn} / 3</div>
    <h1>Felttoget om Fyn</h1>
    <div class="byvalg7">${v.maal.map((i) => knap('by' + i, (r.by[i].egen ? '✓ ' : '') + navn(i), '', maal === i ? 'peger7' : r.by[i].egen ? 'egen7' : '')).join('')}</div>`,
      );
    skriv('by7', navn(r.sted));
    const skibe = r.by[r.sted].baade;
    skriv('kaj7', skibe + (skibe === 1 ? ' færge' : ' færger'));
    el('landsby7').disabled = nu || !!v.rapport || !!v.slut;
    tegning(
      'styrke7',
      svg('sværd') +
        '<b>Hær · ' +
        folk.length +
        '</b><span>' +
        okse +
        ' økse' +
        (okse !== 1 ? 'r' : '') +
        ' · ' +
        bue +
        ' skytte' +
        (bue !== 1 ? 'r' : '') +
        '</span>›',
    );
    skriv('navn7', navn(maal));
    const galleri = el('tropper7');
    const felt = folk
      .map(
        ([id, n, liv]) =>
          `<span title="${navne6[n]} ${id} · ${liv}/${max6[n]} liv"><canvas width="96" height="96" data-type="${n}"></canvas><i style="width:${(100 * liv) / max6[n]}%"></i></span>`,
      )
      .join('');
    if (galleri._tekst !== felt) {
      tegning('tropper7', felt);
      for (const c of galleri.querySelectorAll('canvas'))
        malBrik6(c.getContext('2d'), c.dataset.type, 48, 93, 91);
    }
    const ctx = el('motiv7').getContext('2d');
    ctx.clearRect(0, 0, 145, 145);
    billede(ctx, ikoner[maal], 73, 71, 134);
    skriv(
      'ejer7',
      eget ? 'Her er du' : b.egen ? 'Egen by' : b.vaern ? 'Værn ' + b.vaern + '/12' : 'Værnet er brudt',
    );
    let tekst, raad, knaptekst;
    const dest = p.stoppested;
    const meter = el('gang7');
    meter.hidden = true;
    plads.disabled = false;
    if (v.rapport || v.slut) {
      tekst = v.slut || v.rapport.udfald;
      raad = 'Åbn beretningen for at se udfaldet.';
      knaptekst = 'Se udfald';
    } else if (nu) {
      const e = t?.ben || r.vej[0];
      tekst = t
        ? form(e) + ' · ' + (e.tid - t.gaaet) + ' s'
        : r.byggeri.length
          ? 'Værft · ' + r.byggeri[0] + ' s'
          : 'Næste etape';
      raad = r.byggeri.length
        ? 'Færger i kø · ' + r.byggeri.length
        : e
          ? 'Fra ' + navn(e.fra) + ' til ' + navn(e.til)
          : 'Værftet gør færgerne klar.';
      knaptekst = 'På vej' + (e ? ' til ' + navn(e.til) : '');
      plads.disabled = true;
      if (t || r.byggeri.length) {
        meter.hidden = false;
        meter.max = t ? t.ben.tid : 10;
        meter.value = t ? t.gaaet : 10 - r.byggeri[0];
      }
    } else if (eget) {
      tekst = her ? her.folk + ' hjemme · ' + b.baade + ' færger' : 'Din by';
      raad = 'Vælg en by på kortet for at marchere eller sejle.';
      knaptekst = 'Åbn landsbyen';
    } else if (!p.forreste) {
      tekst = 'Skift rute ›';
      raad = 'Ingen vej med dit valg af land og sø.';
      knaptekst = 'Vælg rute';
    } else {
      const pris = valgt.mangler * 10;
      const foerste = p.forreste;
      tekst =
        form(foerste) + ' · ' + p.ny + ' s' + (valgt.skibe ? ' · ' + valgt.skibe + ' færger' : '') + ' ›';
      raad =
        dest !== maal
          ? 'Første stop er ' + navn(dest) + '.'
          : b.egen
            ? 'Felthæren skifter base. Bønder og huse bliver i byen.'
            : 'Betal 4 mad for proviant. Du fører selv slaget.';
      if (pris)
        raad =
          'Byg ' +
          valgt.mangler +
          ' færge' +
          (valgt.mangler === 1 ? '' : 'r') +
          ' for ' +
          pris +
          ' træ før afgang.';
      if (!okse) raad = 'Hverv en øksekriger i landsbyen først.';
      knaptekst = (r.by[dest].egen ? 'Flyt til ' : 'Angrib ') + navn(dest);
      if (bestilt)
        raad =
          'Afvent ' +
          (bestilt.rest ? 'byggeri · ' + bestilt.rest + ' s' : 'uddannelse · ' + bestilt.ko[0].tid + ' s');
    }
    if (
      !nu &&
      !v.rapport &&
      !v.slut &&
      !bestilt &&
      !valgt.mangler &&
      dest === maal &&
      !eget &&
      !b.egen &&
      p.forreste &&
      okse
    ) {
      if (v.m8) raad = 'Før hæren til torvet. Tag og hold de fire byer.';
      else if (!aktiv) raad = 'Tag de tre fynske byer på en spiltime. Start med Middelfart.';
      else if (v.fyn && folk.length < 7) raad = 'Åbn landsbyen for at hverve flere før næste slag.';
    }
    if (!nu && !v.rapport && !v.slut && !bestilt && !eget && p.forreste && okse) {
      if (!r.by[dest].egen && r.lager[1] < 4) raad = 'Mangler mad. Sæt en bonde på marken og vent på høsten.';
      if (valgt.mangler * 10 > r.lager[0]) raad = 'Mangler træ til færger. Send en bonde i skoven.';
    }
    if (v.m8 && !nu && !v.rapport && !v.slut && !bestilt) {
      const a = v.m8.trussel;
      if (a) {
        const by = navn(a.til);
        if (r.sted === a.til) raad = 'Hæren er i ' + by + '. Hverv flere, eller gør klar ved langhuset.';
        else if (a.afgang <= r.tid || (maal === a.til && (r.tid + p.ny > a.afgang || valgt.mangler)))
          raad = 'Hæren kan ikke nå til ' + by + '. Hverv lokalt, når slaget begynder.';
        else raad = 'Forsvar ' + by + '. Flyt hæren før fjendens afgang, eller hverv lokalt.';
      } else if (r.tid < 30) raad = 'Hverv i vagtstuen.';
    }
    skriv('rute7', tekst);
    skriv('raad7', raad);
    skriv('angrib7', knaptekst);
    const start = !!v.m8 && !oevelse86.aktiv && r.tid < 30 && !nu && !bestilt && !v.rapport && !v.slut;
    el('fyn7').classList.toggle('start87', start);
    el('angrib7').classList.toggle('guld', !start);
    el('landsby7').classList.toggle('guld', start);
    el('send7').hidden = oevelse86.nr === 3 && !nu && maal !== 4;
    el('rute7').disabled = eget && !nu;
    el('rute7').title = 'Ruter og rejsetid';
    el('tid').title = 'Forløbet tid · ' + ur(v.frist - r.tid) + ' tilbage';
  }

  function afgang() {
    if (v.rapport || v.slut) return rapport();
    if (maal === r.sted) return ordre('landsby');
    const p = plan();
    if (!p.forreste) return ruter();
    const til = p.stoppested,
      e = p.forreste,
      angreb = !r.by[til].egen,
      byg = valgt.mangler;
    const vej = p.indtil.map((e) => navn(e.til)).join(' → ');
    if (oevelse86.nr === 3 && til === 4 && !angreb && !e.so) {
      return vis(
        'Flyt til Kolding',
        '<p data-hjaelp="march"><b>Fredericia → Kolding</b> · ' + p.ny + ' s</p>' +
          '<p>Vælg <b>Marchér</b> for at sende hæren af sted. Bønderne bliver i Fredericia.</p>',
        [['Fortryd'], ['Marchér', () => ordre('rejse'), null, 'guld']],
      );
    }
    vis(
      (angreb ? 'Angrib ' : 'Flyt til ') + navn(til),
      '<p>' +
        navn(r.sted) +
        ' → ' +
        vej +
        '</p>' +
        rad('Felthær', v.haer.length + ' soldater') +
        rad('Rejsetid', p.ny + ' s') +
        (e.so ? rad('Færger ved afgang', valgt.skibe + ' stk.') : '') +
        (byg ? rad('Nye færger', byg * 10 + ' træ · ' + byg * 10 + ' s') : '') +
        rad('Proviant', angreb ? '4 mad' : 'Ingen betaling') +
        (p.indtil.length > 1
          ? '<p>Senere etaper kontrolleres ved afgang fra hver by. De kan kræve flere færger.</p>'
          : '') +
        (angreb
          ? '<p>Angrebet åbner slagmarken. Landsbyen i ' +
            navn(p.indtil.at(-1).fra) +
            ' er dit bagland. Dine tab følger med tilbage.</p>'
          : '<p>Dine soldater flytter til den nye base. Huse og bønder bliver i byen.</p>'),
      [['Fortryd'], [e.so ? 'Sejl ud' : 'Marchér', () => ordre('rejse'), null, 'guld']],
    );
  }
  function folk() {
    const b = v.byer[r.sted];
    vis(
      'Felthæren i ' + navn(r.sted),
      rad('Tid tilbage', ur(v.frist - r.tid)) +
        rad('Hjemme i byen', b.folk + ' personer · ' + b.vagt + ' på vagt') +
        rad('Uro fra madmangel', b.uro) +
        rad('Færger ved kaj', r.by[r.sted].baade) +
        '<h3>Bygninger</h3>' +
        b.huse
          .map((h) =>
            rad(
              navne6[h.slags],
              h.rest ? 'Bygger · ' + h.rest + ' s' : h.ko.length ? h.ko.length + ' i kø' : h.liv + ' liv',
            ),
          )
          .join('') +
        '<h3>Med felthæren</h3>' +
        v.haer.map(([id, n, liv]) => rad(navne6[n] + ' ' + id, liv + '/' + max6[n] + ' liv')).join('') +
        '<p>Kun byen ved hæren arbejder. Byggeri og hvervning bindes til den by, hvor du betaler. Åbn landsbyen og brug Folk for at finde den ønskede bygning.</p>',
      !vent() && !v.slut && !v.rapport
        ? [['Tilbage'], ['Vagtstue', () => ordre('landsby', true), null, 'guld']]
        : [['Tilbage']],
    );
  }
  function rapport() {
    if (oevelse86.aktiv) return oevelse86.forsvar(v.rapport);
    if (v.m8) return rival8.rapport(v, knap, rad);
    const a = v.rapport;
    let t = v.slut || a.udfald,
      html = '';
    if (a) {
      const f = a.front;
      t = v.slut || (a.vundet ? navn(f.til) + ' er din' : a.udfald);
      html =
        `<div class="top7"><strong>${navn(f.fra)} → ${navn(f.til)}</strong><span>${ur(a.tid - f.tid)} i kamp</span></div>` +
        rad('Egne faldne · også bønder', a.tab[0]) +
        rad('Fjender faldet', a.tab[1]) +
        rad('Soldater i felthæren', f.folk + ' → ' + a.rest) +
        rad('Torvet holdt', a.ur + ' / 45 s') +
        rad('Træ · ved afgang og nu', f.lager[0] + ' → ' + a.lager[0]) +
        rad('Mad · inkl. 4 til proviant', f.lager[1] + ' → ' + a.lager[1]) +
        rad('Sten', f.lager[2] + ' → ' + a.lager[2]);
      if (!v.slut)
        html +=
          '<p>' +
          (a.vundet
            ? 'Din næste base er ' + navn(f.til) + '. Bønder, tårnvagter og huse blev i ' + navn(f.fra) + '.'
            : 'Hæren er tilbage i ' +
              navn(f.fra) +
              '. Værnet i ' +
              navn(f.til) +
              ' har ' +
              a.vaern +
              ' liv tilbage.') +
          '</p>';
    }
    html += rad('Fynske byer', v.fyn + ' af 3') + rad('Forløbet tid', ur(r.tid));
    if (v.slut)
      html +=
        '<p>' +
        (v.fyn === 3
          ? 'Middelfart, Odense og Nyborg er samlet under din fane.'
          : 'Felttoget er slut. Udbyg landsbyen og hold en vagt ved langhuset i næste forsøg.') +
        '</p>';
    opslag(
      t,
      html +
        '<div class="starter">' +
        (v.slut
          ? knap('ny', 'Nyt felttog', '', 'guld') + knap('ud', 'Alle kampformer')
          : knap('fortsaet', 'Til Danmarkskortet', '', 'guld') + knap('gem', 'Gem resultat')) +
        '</div>',
      'rapport7',
    );
  }
  function hjaelp() {
    if (v.m8) return rival8.hjaelp();
    vis(
      'Felttoget om Fyn',
      `<p>Tag <b>Middelfart, Odense og Nyborg</b> inden en spiltime. På kortet ser du forløbet tid. Hvert slag har højst ti minutter. Hvis dit aktive langhus falder, taber du hele felttoget.</p>
    <p><b>Landsbyen.</b> Tryk på din by i sidepanelet. Byg gårde, fordel bønder og tryk på vagtstuen for at hverve soldater. Du starter med tre øksekrigere, en skytte og tre færger. Senere byer kræver typisk flere folk. Til kortet fører dig tilbage uden at afbryde arbejdet.</p>
    <p><b>Rejsen.</b> Vælg et bynavn og rute. Første fremmede by standser rejsen. Fire mad betales ved afgang. Bønder, tårnvagt og huse bliver i deres by. Du kan besøge dem igen. Kun den aktive base arbejder, og arbejdet hviler under rejsen.</p>
    <p><b>Slaget.</b> Venstre bred er baglandet. Højre bred er byen, du vil indtage. Vælg Hær og Tag byen. En øksekriger bærer allerede provianten. Bryd værnet og hold overtal af øksekrigere ved det forsynede torv i 45 sekunder. Ved lige styrke nulstilles uret. Uden mad standser det. Send en ny portion fra venstre bred.</p>
    <p><b>Tilbagetog.</b> Menuen lader dig kalde folk tilbage under slaget. Du beholder skader, tab og forbrug. Du kan også gemme hele felttoget her. Banen er fri fiktion på Danmarkskortets rutenet.</p>`,
      vad6.aaben ? [['Betjening', vad6.hjaelp], ['Tilbage']] : [['Tilbage']],
    );
  }
  function gemt(otte = false) {
    try {
      return localStorage.getItem(noegle(otte));
    } catch {
      return null;
    }
  }
  function download() {
    const u = URL.createObjectURL(new Blob([k.gem()], { type: 'application/json' })),
      a = document.createElement('a');
    a.href = u;
    a.download = (v.m8 ? 'Lillebaelt-' : 'Fyn-') + (vad6.aaben ? vad6.data.tid : r.tid) + '.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(u), 2000);
  }
  function menu7() {
    if (oevelse86.aktiv) return oevelse86.menu();
    const lokal = vad6.aaben,
      slag = k.fase() === 'slag';
    const sted = lokal ? vad6.data.m7.maal || vad6.data.m7.by : navn(r.sted);
    opslag(
      v.m8 ? rival8.titel : 'Felttoget om Fyn',
      rad(sted, v.m8 ? v.m8.antal + ' af 4 byer' : v.fyn + ' af 3 byer') +
        '<p>Uret står stille. Gemmer du nu, følger kun udførte ordrer med. Du har én lokal gemmeplads.</p><div class="starter">' +
        plan85.menu +
        skaerm86.knap() +
        (v.m8 ? knap('lyd', 'Lyd og bevægelse', 'Styr lyde og animationer') : '') +
        (v.m8 && !plan85.antal && !v.slut && !v.rapport
          ? knap('oev', 'Lær at spille', 'Dit felttog venter her')
          : '') +
        (k.forsvar()
          ? knap('raad8', 'Krigsråd')
          : slag
            ? knap('tilbagetog', 'Træk hæren hjem', 'Opgiv angrebet')
            : lokal
              ? knap('kort', 'Til Danmarkskortet')
              : '') +
        knap('gem', 'Gem felttog', 'På denne enhed', 'guld') +
        knap('download', 'Hent kopi', 'Gem som fil') +
        (gemt(!!v.m8) ? knap('hent', 'Fortsæt gemt felttog') : '') +
        valgknap('fil', 'Åbn spilfil') +
        knap('hjaelp', 'Sådan spiller du') +
        knap('ny', 'Nyt felttog') +
        knap('ud', 'Alle kampformer') +
        '</div>',
    );
  }
  function afslut() {
    const tilbage = !!v.m8;
    luk();
    start(0);
    kortformat();
    if (tilbage) start86.vis();
    else spilvalg();
  }
  function klik7(n) {
    if (!k || !bred()) return;
    if (modal.open) modal.close();
    if (oevelse86.aktiv && ['oev', 'hent', 'download', 'gem', 'ny', 'ud'].includes(n)) return;
    if (n === 'oev') return oevelse86.vaelg();
    if (n.startsWith('by')) return vaelg(Number(n.slice(2)));
    if (n === 'send') return afgang();
    if (n === 'lyd') return liv85.indstil();
    if (n === 'rute') return ruter();
    if (n === 'historie') return historien();
    if (n === 'folk') return folk();
    if (n === 'hjaelp') return hjaelp();
    if (n === 'raad8') return rival8.raad(vad6.aaben ? vad6.data.m8 : v.m8);
    if (n === 'hent') return aabnGem(gemt(!!v.m8) || '');
    if (n === 'download') return download();
    if (n === 'gem') {
      let t = 'Felttoget er gemt.';
      try {
        localStorage.setItem(noegle(!!v.m8), k.gem());
      } catch {
        download();
        t = 'Brug den hentede fil for at fortsætte.';
      }
      return vad6.aaben ? vad6.svar(t) : sig(t);
    }
    if (n === 'tilbagetog')
      return vis(
        'Træk hæren hjem?',
        '<p>Du beholder overlevende og færger. Fjenden beholder byen. Mistede folk og brugte varer kommer ikke tilbage.</p>',
        [['Bliv i slaget'], ['Træk hjem', () => ordre(n)]],
      );
    if (n === 'ny' || n === 'ud') {
      const go = n === 'ud' ? afslut : () => (v.m8 ? begynd(wasm_bindgen.Felttog.rivaler(), true) : begynd());
      if (v.slut) return go();
      return vis(
        n === 'ud' ? 'Forlad felttoget?' : 'Start forfra?',
        '<p>Du mister ændringer siden sidste gemning.</p>',
        [['Fortryd'], ['Fortsæt', go]],
      );
    }
    return ordre(n);
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-fyn]');
    if (b) klik7(b.dataset.fyn);
  });
  return {
    start: begynd,
    indfald() {
      laes();
      landsby();
    },
    luk,
    ordre,
    panel,
    laes,
    vej,
    ur: klokke,
    overskrift,
    udfald,
    folk,
    hjaelp,
    menu: menu7,
    kopi: () => k.gem(),
    gemt,
    get aaben() {
      return !!k;
    },
    get data() {
      return v;
    },
  };
})();
