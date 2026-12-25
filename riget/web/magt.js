// Spilvalg, teknologitræ og lokale optagelser. Alle ordrer afgøres i Rust.
let dyst = null,
  kerne = null,
  flok = 0,
  senest = 0;
const plads = 'danernes-tidsalder.viden.1';
const projekter = [
  ['Bavner', 'Krigskunst', 'flag', 'Få et varsel i 10 sekunder ved en synlig fjendtlig landgang.'],
  [
    'Ledingsliste',
    'Ting og lov',
    'people',
    'Indkald gårdenes bønder på én gang. De høster igen efter hjemsendelse.',
  ],
  ['Færgeleje', 'Søhandel', 'anchor', 'Lad færgen gentage en fast rute. Den venter på fuld last.'],
  [
    'Søkort',
    'Lærdom',
    'target',
    'Se skibets ankomsttid og kendte hindringer. Første varelevering giver 15 sekunders forskning.',
  ],
];
const gruppeNavne = ['Hær I', 'Hær II', 'Spejder'];
const herskere = ['Harald Blåtand', 'Svend Tveskæg', 'Knud den Hellige', 'Skipper Clement'];
const steder = ['Jelling', 'Roskilde', 'Odense', 'Aalborg'];
const antalGrene = (s) => s.tid.filter((t) => t === 60).length;
const meter = (v, max) => '<progress value="' + v + '" max="' + max + '"></progress>';
const valgknap = (n, t, tip = '', ikon = '', stil = '', id = '') =>
  '<button ' +
  (id ? 'id="' + id + '" ' : '') +
  'class="' +
  stil +
  '" data-spil="' +
  n +
  '">' +
  (ikon ? svg(ikon) : '') +
  '<span><b>' +
  t +
  '</b>' +
  (tip ? '<small>' + tip + '</small>' : '') +
  '</span></button>';
function tegning(id, t) {
  const f = el(id);
  if (f._tekst !== t) {
    f.innerHTML = t;
    f._tekst = t;
  }
}
function opslag(t, indhold, klasse = '') {
  vis(t, indhold);
  modal.className = klasse;
}
function hentPlads() {
  try {
    return localStorage.getItem(plads);
  } catch {
    return null;
  }
}
function gemLokalt() {
  try {
    localStorage.setItem(plads, kerne.gem());
    senest = dyst.tid;
    return true;
  } catch {
    return false;
  }
}
function filGem() {
  const url = URL.createObjectURL(new Blob([kerne.gem()], { type: 'application/json' }));
  const a = document.createElement('a');
  a.download = 'Danernes-Tidsalder-' + dyst.tid + '.json';
  a.href = url;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
function aabnGem(data) {
  try {
    const felttog = wasm_bindgen.Felttog.hent(data);
    if (felttog) return fyn7.start(felttog);
    const kampfil = wasm_bindgen.Vad.hent(data);
    if (kampfil) {
      fyn7.luk();
      return vad6.start(kampfil);
    }
    const k = wasm_bindgen.Dyst.hent(data);
    if (k) {
      fyn7.luk();
      if (vad6.aaben) vad6.luk();
      begyndDyst(k);
      sig('Kampen er indlæst. Vælg Fortsæt spillet.');
      return;
    }
  } catch {}
  opslag(
    'Kunne ikke åbne spillet',
    '<p>Filen er ufuldstændig eller tilhører en anden regelversion. Din nuværende kamp er bevaret.</p>' +
      valgknap('fil', 'Vælg en anden fil'),
  );
}
function spilvalg() {
  const gem = hentPlads();
  const advarsel =
    dyst && aktiv && !r.sejr
      ? '<small>En ny kamp afslutter den aktuelle. Gem den først i menuen.</small>'
      : '';
  opslag(
    'Danernes Tidsalder',
    '<p class="under">Ét land. Mange herskere. Én krone.</p>' +
      advarsel +
      valgknap(
        'rivaler',
        'Striden om Lillebælt',
        'M8.5 · Et levende Danmark · Forsvar Kolding og Fredericia',
        'skjold',
        'hovedvalg front8',
        start86.aktiv ? 'rivalvalg86' : 'rivalspil',
      ) +
      (fyn7.gemt(true)
        ? valgknap('hent8', 'Fortsæt ved Lillebælt', 'Gemt kamp med rivaler', 'play', '', start86.aktiv ? 'hentvalg86' : 'fortsaet8')
        : '') +
      valgknap(
        'fyn',
        'Felttoget om Fyn',
        'Før din hær fra Danmarkskortet til slagmarken',
        'flag',
        'hovedvalg front7',
        'fynspil',
      ) +
      (fyn7.gemt()
        ? valgknap('hentfyn', 'Fortsæt felttoget', 'Gemt kamp om Fyn', 'play', '', 'fortsaetfyn')
        : '') +
      '<div class="par7">' +
      valgknap(
        'vad',
        'Slaget ved vadet',
        'Byg en landsby · Før dine folk i kamp',
        'sværd',
        'hovedvalg front6',
        'vadspil',
      ) +
      valgknap(
        'k-start',
        'Kampen om kronen',
        '18 byer · Militær, handel og kongevalg',
        'krone',
        'hovedvalg fortid6',
        'kronespil',
      ) +
      '</div>' +
      (vad6.gemt()
        ? valgknap('hentvad', 'Fortsæt ved vadet', 'Seneste gemte slag', 'play', '', 'fortsaetvad')
        : '') +
      '<div class="starter">' +
      valgknap('kyster', 'Viden på kysten', 'Forskning · 2 kyster', 'book', 'stort sund', 'kyster') +
      valgknap('riger', 'Rivaliserende kongeriger', '4 herskere · 18 byer', 'flag', 'stort mark', 'riger') +
      valgknap('solo', 'Saml Danmark', 'Øv dig mod byvagter', 'house', '', 'solo') +
      valgknap('sund', 'Hold Helsingør', 'Taktisk slag · 10 min.', 'skib', '', 'sund') +
      '</div>' +
      '<div class="smal">' +
      (gem ? valgknap('hent', 'Fortsæt gemt kamp', '', 'play', 'guld', 'fortsaetgemt') : '') +
      valgknap('fil', 'Åbn spilfil', '', 'returikon') +
      '</div>',
    'velkomst',
  );
}
function kystvalg() {
  opslag(
    'Viden på kysten',
    '<p>Bliv først til at nå tidlig middelalder. Vælg to projekter og handl med sild, så du har sølv nok til rådet.</p>' +
      '<div class="valgkort">' +
      valgknap('bane0', 'Fredelig kyst', 'Fri sejlads til handelsbyen', 'skib', 'guld', 'fred') +
      valgknap('bane1', 'Truet kyst', 'Vagtskib efter 30 s og landgang efter 80 s', 'sværd', '', 'truet') +
      valgknap('valg', 'Alle kampformer', '', 'returikon') +
      '</div>',
  );
}
function rigevalg() {
  opslag(
    'Vælg din hersker',
    '<p>De tre andre herskere kæmper også om kronen. Hold fire af de fem nøglebyer i 90 sekunder.</p>' +
      '<div class="starter">' +
      herskere
        .map((n, i) =>
          valgknap(
            'rige' + i,
            n,
            steder[i] +
              ' · ' +
              ['Inde i Jylland', 'Tæt på to nøglebyer', 'Midt på Fyn', 'Havn ved Limfjorden'][i],
            'skjold',
            'hjemsted',
            'hersker' + i,
          ),
        )
        .join('') +
      '</div>' +
      '<small>Alternativ historie · Herskerne kommer fra forskellige tider. Alle starter i vikingetiden.</small>' +
      valgknap('valg', 'Tilbage til spilvalg', '', 'returikon'),
    'velkomst',
  );
}
function afslutDyst() {
  document.body.classList.remove('m5');
  el('tingknap').hidden = true;
  el('frister5').hidden = true;
  kerne?.free();
  kerne = null;
  dyst = null;
  el('enkelt').hidden = false;
  el('dyst').hidden = true;
  for (const id of ['lag', 'saeson', 'kamera']) el(id).hidden = false;
  el('kystvalg').hidden = true;
  el('banner').hidden = true;
  document.body.classList.remove('krone', 'kystspil');
  el('tilbage').textContent = '‹ Danmarkskort';
}
function begyndDyst(k, gemt = true) {
  start86.luk();
  afslutDyst();
  kerne = k;
  flok = 0;
  tempo = 1;
  del = 0;
  senest = 0;
  sidst = performance.now();
  aktiv = gemt;
  pause = gemt;
  el('signal').hidden = true;
  dyst = JSON.parse(kerne.vis(0, 0));
  if (dyst.ting) {
    document.body.classList.add('m5');
    el('tingknap').hidden = false;
    byValg5 = dyst.mig.hjem;
  }
  maal = dyst.mig.hjem;
  if (gemt && dyst.land) maal = dyst.land.egne[0].sted;
  const vand = !!dyst.kyst;
  document.body.classList.add(vand ? 'kystspil' : 'krone');
  el('tilbage').textContent = '‹ Tilbage til kampen';
  el('enkelt').hidden = true;
  el('dyst').hidden = false;
  el('kystpanel').hidden = !vand;
  el('landpanel').hidden = vand;
  el('kystvalg').hidden = !vand;
  for (const id of ['lag', 'saeson', 'kamera']) el(id).hidden = vand;
  lag = true;
  el('lagvalg').setAttribute('aria-pressed', 'true');
  laesDyst();
  if (r.sejr) pause = false;
  visDyst();
  indret();
  nul();
}
function laesDyst() {
  dyst = JSON.parse(kerne.vis(flok, maal));
  const l = dyst.land,
    a = l?.egne[flok];
  r = {
    tid: dyst.tid,
    sted: a?.sted,
    by: l?.by.map((v) => ({ egen: v?.ejer === 0 })),
    sejr: dyst.vinder.length > 0,
    vej: a?.vej || [],
    tur: a?.ben ? { ben: a.ben } : null,
  };
  visning = l || {};
  valgt = l?.vej ? { vej: l.vej } : null;
}
function send(n, x = maal) {
  if (!bred() || kamp() || r.sejr) return false;
  if (pause) {
    sig('Tryk på Fortsæt spillet først.');
    return false;
  }
  const svar = JSON.parse(kerne.ordre(n, flok, x));
  if (svar.Err) {
    sig(svar.Err, true);
    return false;
  }
  if (!aktiv) sidst = performance.now();
  aktiv = true;
  laesDyst();
  visDyst();
  tegn();
  sig(svar.Ok);
  return true;
}
function maalvalg(i) {
  if (!dyst.land) return;
  maal = i;
  laesDyst();
  visDyst();
  center(maal);
}
function gruppe(i) {
  flok = i;
  const a = dyst.land.egne[i];
  maalvalg(a.ben?.til ?? (a.folk.length || a.koe || i === 2 ? a.sted : (dyst.raad ?? a.sted)));
}
function dystUr(dt) {
  if (!bred() || kamp() || pause || modal.open || document.hidden || !aktiv || r.sejr) return;
  del += dt * tempo;
  if (del >= 1 - 1e-8) {
    const t = dyst.tid,
      foer = dyst.mig.skole;
    while (del >= 1 - 1e-8) {
      kerne.tik();
      del = Math.max(0, del - 1);
      if (dyst.kyst) {
        // Giv også spilleren ved høj hastighed mulighed for at vælge ved hvert gennembrud.
        laesDyst();
        if (r.sejr || foer.aktiv !== dyst.mig.skole.aktiv || (!kanRaadFoer && kanRaad())) {
          del = 0;
          tempo = 1;
          break;
        }
      }
    }
    laesDyst();
    if (dyst.mig.bud[0]?.[0] > t) sig(dyst.mig.bud[0][1]);
    visDyst();
    tegn();
    if (r.sejr) dystResultat();
  } else if (
    dyst.kyst ||
    (dyst.ting && (dyst.ting.handel.skibe.some(Boolean) || dyst.ting.bud.some(Boolean))) ||
    dyst.land.egne.some((a) => a.ben) ||
    dyst.land.fjender.some((f) => f.spor.ben && f.spor.t === r.tid)
  )
    tegn();
}
const kanRaad = () => {
  const h = dyst.mig;
  return (
    h.skole.raad == null &&
    h.skole.alder === 1 &&
    antalGrene(h.skole) >= 2 &&
    h.lager[1] >= 60 &&
    h.lager[3] >= 20
  );
};
let kanRaadFoer = false;
function statusForsk() {
  const s = dyst.mig.skole;
  const i = s.aktiv;
  const n = antalGrene(s);
  if (s.raad != null) return 'Rådet · ' + (45 - s.raad) + ' s';
  if (i != null) return projekter[i][0] + ' · ' + (60 - s.tid[i]) + ' s';
  if (s.alder === 2) return 'Tidlig middelalder';
  if (kanRaad()) return 'Rådet er klar';
  return 'Forskning · ' + n + '/2 grene';
}
function visDyst() {
  const h = dyst.mig,
    s = h.skole;
  kanRaadFoer = kanRaad();
  for (let i = 0; i < 6; i++) skriv('v' + i, h.lager[i]);
  skriv('tid', ur(r.tid));
  skriv('tempo', tempo + '×');
  el('pauseknap')
    .querySelector('use')
    .setAttribute('href', pause ? '#play' : '#pause');
  el('fortsaet').hidden = !pause;
  const titel = dyst.kyst ? 'Viden på kysten' : dyst.profiler[0];
  const info = dyst.kyst
    ? dyst.navn
    : dyst.land.kroner +
      (dyst.ting ? '/5' : '/4') +
      ' nøglebyer · ' +
      dyst.land.antal +
      (dyst.land.antal === 1 ? ' by' : ' byer');
  tegning(
    'maalbog',
    '<span><small>' + info + '</small><b>' + titel + '</b></span>' + svg(dyst.kyst ? 'book' : 'skjold'),
  );
  tegning(
    'viden',
    svg('book') +
      '<span><small>' +
      (s.alder === 2 ? 'II · Tidlig middelalder' : 'I · Vikingetiden') +
      '</small><b>' +
      statusForsk() +
      '</b>' +
      (s.raad != null ? meter(s.raad, 45) : s.aktiv != null ? meter(s.tid[s.aktiv], 60) : '') +
      '</span>›',
  );
  el('viden').classList.toggle('klar', kanRaad());
  let banner = '';
  if (h.alarm)
    banner =
      'Bavnerne brænder · ' +
      (dyst.kyst ? 'Sydhavn' : navn(h.alarm[0])) +
      ' · ' +
      (h.alarm[1] - r.tid) +
      ' s';
  else if (dyst.land?.varsel && !dyst.ting) {
    const [p, d] = dyst.land.varsel;
    banner =
      (p ? dyst.profiler[p] + ' kræver kronen' : 'Hold fire nøglebyer') +
      ' · ' +
      Math.max(0, d - r.tid) +
      ' s';
  } else if (dyst.land && dyst.land.antal === 0) banner = 'Dit sidste torv er tabt · Følg kampen i Riget';
  else if (dyst.kyst && h.havn.skjul) banner = 'To gårde står stille · ' + h.havn.skjul + ' s';
  if (r.sejr) banner = dyst.vinder.includes(0) ? (dyst.vinder.length > 1 ? 'Delt sejr' : 'Sejr') : 'Nederlag';
  el('banner').hidden = !banner;
  skriv('banner', banner);
  if (dyst.kyst) visKyst();
  else visLand();
  if (dyst.ting) visKronraad();
}
function projektKnap(i, lang) {
  const [navn, gren, ikon, beskriv] = projekter[i],
    s = dyst.mig.skole,
    t = s.tid[i];
  const note =
    t === 60
      ? 'Færdig'
      : t == null
        ? '20 sølv · 60 s'
        : s.aktiv === i
          ? 'Pause · ' + t + '/60'
          : 'Genoptag · ' + t + '/60';
  return valgknap(
    'projekt' + i,
    navn + (t === 60 ? ' ✓' : ''),
    lang ? gren + ' · ' + note : note,
    ikon,
    t === 60 ? 'faerdig' : s.aktiv === i ? 'igang' : '',
    lang ? 'gren' + i : 'projekt' + i,
  ).replace('</span>', (lang ? '<em>' + beskriv + '</em>' : '') + '</span>');
}
function raadTekst() {
  const s = dyst.mig.skole;
  if (s.alder > 1) return 'Tidlig middelalder ✓';
  if (s.raad != null) return 'Råd · ' + (45 - s.raad) + ' s tilbage';
  if (antalGrene(s) < 2) return 'Råd · ' + antalGrene(s) + '/2 grene';
  if (kanRaad()) return 'Saml rådet · 45 s';
  const l = dyst.mig.lager;
  return (
    'Mangler ' +
    [l[1] < 60 ? 60 - l[1] + ' mad' : '', l[3] < 20 ? 20 - l[3] + ' sølv' : ''].filter(Boolean).join(' og ')
  );
}
function visKyst() {
  const h = dyst.mig.havn,
    s = dyst.mig.skole;
  tegning('grene', projekter.map((_, i) => projektKnap(i, false)).join(''));
  tegning(
    'samling',
    r.sejr ? 'Vis resultat' : '<span><b>' + raadTekst() + '</b><small>60 mad · 20 sølv</small></span>',
  );
  el('samling').classList.toggle('venter', !kanRaad() && !r.sejr);
  const baad = h.tur ? (h.last && h.tur > 12 ? 'På vej ud' : 'På vej hjem') : '2 sild → 6 sølv';
  const skib = h.vagt ? 'Eskorte klar' : h.byg ? 'Bygger · ' + h.byg + ' s' : '12 træ · 12 s';
  const fisk = h.fisker ? '+2 pr. 20 s' : h.fisk ? 'Bygger · ' + h.fisk + ' s' : '6 træ · 8 s';
  tegning(
    'kaj',
    valgknap(
      h.tur || h.fast ? 'retur' : 'sild',
      h.tur || h.fast ? 'Kald hjem' : 'Sælg sild',
      baad,
      'skib',
      '',
      'saelg',
    ) +
      valgknap('vagt', 'Vagtskib', skib, 'skjold', h.vagt ? 'faerdig' : '', 'eskorte') +
      valgknap('fisk', 'Fiskerbåd', fisk, 'anchor', h.fisker ? 'faerdig' : '') +
      valgknap(
        'gentag',
        h.fast ? 'Stop rute' : 'Fast rute',
        s.tid[2] === 60 ? 'Sydhavn ↔ handelsby' : 'Kræver Færgeleje',
        'repeat',
        h.fast ? 'igang' : '',
        'gentag',
      ) +
      valgknap(
        s.tid[1] === 60 ? 'leding' : 'indkald',
        h.leding ? 'Hjemsend' : 'Leding',
        s.tid[1] === 60
          ? h.leding
            ? 'Høst 0 → ' + (h.skjul ? 4 : 8)
            : 'Høst ' + dyst.gaarde * 2 + ' → 0'
          : h.kald + ' indkaldt',
        'people',
        '',
        'mobil',
      ) +
      valgknap('stilling', 'Lager', h.solgt + ' leveret', 'house'),
  );
  el('handelshavn').classList.toggle('fare', dyst.kyst.blokade);
}
function teknologi() {
  const h = dyst.mig,
    s = h.skole;
  const sted = dyst.kyst ? 'Sydhavn' : dyst.forsker == null ? 'Ingen by' : navn(dyst.forsker);
  opslag(
    'Viden og tidsaldre',
    '<div class="aldre"><b>I · Vikingetiden</b><i>›</i><b class="' +
      (s.alder === 2 ? 'aaben' : '') +
      '">II · Tidlig middelalder</b></div>' +
      '<p>Den lærde i ' +
      sted +
      ' arbejder på ét projekt ad gangen. Fuldfør to grene. En pause bevarer betalingen og det udførte arbejde.</p>' +
      '<div class="trae">' +
      projekter.map((_, i) => projektKnap(i, true)).join('') +
      '</div>' +
      '<div class="stamme"></div>' +
      valgknap(
        'raad',
        raadTekst(),
        '60 mad og 20 sølv · 45 rådssekunder',
        'house',
        kanRaad() ? 'guld' : '',
        'raadknap',
      ) +
      '<small>' +
      (dyst.kyst
        ? 'Handel giver sølvet til rådet. Første aldersskift vinder.'
        : 'Vælg Ledingsliste i indlandet. De øvrige grene kræver en havneby. Aldersskiftet åbner for bueskytter.') +
      (s.levering != null
        ? ' Første levering ved ' + ur(s.levering) + ' giver 15 sekunder til Søkort.'
        : '') +
      '</small>',
    'forskningsvindue',
  );
}
function ejerNavn(i) {
  const b = dyst.land.by[i];
  if (!b) return 'Ukendt';
  return (
    (b.ejer === 4 ? 'Neutral' : b.ejer === 0 ? 'Din by' : dyst.profiler[b.ejer]) +
    (b.t === r.tid ? '' : ' · set ' + ur(b.t))
  );
}
function gruppeStatus(a) {
  const b = dyst.land.by[a.sted];
  if (a.koe) return a.koe + ' i kø · ' + a.traen + ' s';
  if (a.byg) return 'Værft · ' + a.byg + ' s';
  if (a.ben) return 'Til ' + navn(a.ben.til);
  if (a.kig) return 'Spejder · ' + a.kig + ' s';
  if (a.h !== 2 && !a.folk.length) return 'Ingen tropper';
  if (b?.udfordrer === 0 && a.h !== 2) return b.ur + '/45 s på torvet';
  return navn(a.sted);
}
function visLand() {
  const l = dyst.land,
    h = dyst.mig,
    a = l.egne[flok],
    b = l.by[maal],
    p = l.vej,
    sted = l.by[a.sted];
  const spejd = flok === 2,
    tom = !spejd && !a.folk.length;
  const travlt = a.ben || a.vej.length || a.byg || a.koe || a.kig;
  tegning(
    'grupper',
    l.egne
      .map((e, i) =>
        valgknap(
          'gruppe' + i,
          gruppeNavne[i],
          i === 2 ? '' : e.folk.length + ' mand',
          '',
          i === flok ? 'valgt' : '',
          'gruppe' + i,
        ),
      )
      .join(''),
  );
  tegning(
    'enhed',
    svg(spejd ? 'target' : 'sværd') +
      '<span><b>' +
      gruppeStatus(a) +
      '</b><small>' +
      (spejd
        ? 'Syn 8 · går på opdagelse'
        : tom
          ? 'Hverv i en af dine byer'
          : a.folk.map((f) => f.liv).join(' · ') + ' liv') +
      '</small></span>›',
  );
  tegning(
    'kald',
    valgknap(
      spejd ? 'folk' : 'hverv',
      spejd ? 'Udsyn' : 'Hverv',
      spejd ? '8 trin' : '2 træ · 6 mad',
      spejd ? 'target' : 'sværd',
      '',
      'soldat',
    ) +
      valgknap(
        'skov',
        h.skov ? 'Til gård' : 'Hent træ',
        h.gang ? 'Går · ' + h.gang + ' s' : h.skov ? 'Høst +2 mad' : '+2 pr. 5 s',
        'leaf',
        '',
        'trae',
      ),
  );
  if (!dyst.ting)
    tegning(
      'noeglebyer',
      '<div class="over">Vejen til kronen<i></i></div><div class="byvalg">' +
        l.nogle
          .map(
            (i) =>
              '<button data-spil="maal' +
              i +
              '" class="' +
              (l.by[i]?.ejer === 0 ? 'din' : '') +
              '" title="' +
              ejerNavn(i) +
              '"><i style="background:' +
              byFarve(i) +
              '"></i>' +
              navn(i) +
              '</button>',
          )
          .join('') +
        '</div><small>Hold fire byer i 90 sekunder</small>',
    );
  tegning(
    'stedbog',
    '<span><small>' +
      ejerNavn(maal) +
      '</small><b>' +
      (l.nogle.includes(maal) ? '♛ ' : '') +
      navn(maal) +
      '</b></span>' +
      svg('book'),
  );
  let tip = '',
    handling = 'rejse',
    tekst = '',
    visMeter = '';
  if (r.sejr) {
    tip = dyst.grund;
    handling = 'resultat';
    tekst = 'Vis resultat';
  } else if (l.antal === 0) {
    tip = 'Du kan følge kampen frem til afgørelsen.';
    tekst = 'Se stillingen';
    handling = 'stilling';
  } else if (travlt) {
    tip = gruppeStatus(a);
    if (a.ben) {
      const frem = a.gaaet,
        max = a.ben.laengde;
      const tid = Math.ceil(((max - frem) * a.ben.tid) / max);
      tip =
        (a.ben.is ? 'Isvej' : a.ben.so ? 'Overfart' : 'March') +
        ' til ' +
        navn(a.ben.til) +
        (a.ben.so && h.skole.tid[3] !== 60 ? '' : ' · ' + tid + ' s');
      visMeter = meter(frem, max);
    } else if (a.byg) tip = 'Bygger færger · ' + a.byg + ' s';
    else if (a.koe) {
      tip = 'Hverver i ' + navn(a.sted) + ' · ' + a.traen + ' s';
      visMeter = meter((a.bue ? 12 : 10) - a.traen, a.bue ? 12 : 10);
    }
    tekst = a.vej.length ? 'Aflys næste etape' : 'Vis styrke';
    handling = a.vej.length ? 'stop' : 'folk';
  } else if (tom) {
    tip =
      b?.ejer === 0
        ? 'Hverv i ' + navn(maal) + '. Hver øksekriger tager 10 s.'
        : 'Vælg en blå by for at hverve.';
    tekst = b?.ejer === 0 ? 'Hverv her' : 'Vælg egen by';
    handling = b?.ejer === 0 ? 'hverv' : 'byer';
  } else if (!spejd && sted?.ejer !== 0) {
    tip = sted?.vagt
      ? 'Vagt · ' + sted.vagt + ' liv'
      : sted?.vaern
        ? 'Værn · ' + sted.vaern + ' liv'
        : (sted?.ur || 0) + '/45 s · ' + (sted?.mad || 0) + ' s mad';
    visMeter = meter(sted?.ur || 0, 45);
    tekst = sted?.udfordrer === 0 && sted.mad < 15 ? 'Forsyn · 4 mad' : 'Slaget om ' + navn(a.sted);
    handling = sted?.udfordrer === 0 && sted.mad < 15 ? 'forsyn' : 'folk';
  } else if (!p) {
    tip = 'Vælg en by på kortet eller i bylisten.';
    tekst = 'Vælg mål';
    handling = 'byer';
  } else {
    const vil = p.ben.some((e) => e.so),
      kort = h.skole.tid[3] === 60;
    const pris = [p.pris ? p.pris + ' træ' : '', p.mad ? p.mad + ' mad' : ''].filter(Boolean).join(' · ');
    tip =
      (p.stop !== maal ? 'Først ' + navn(p.stop) + ' · ' : '') +
      (vil && !kort ? 'Søvej' : p.tid + p.pris + ' s') +
      (pris ? ' · ' + pris : '');
    if (b?.t === r.tid && b.ejer !== 0)
      tip += (b.vagt ? ' · Vagt ' + b.vagt : '') + (b.vaern ? ' · Værn ' + b.vaern : '');
    tekst = (spejd ? 'Spejd ved ' : 'Mod ') + navn(p.stop);
    if (h.lager[0] < p.pris) {
      tekst = 'Mangler ' + (p.pris - h.lager[0]) + ' træ';
      handling = h.skov ? 'stilling' : 'skov';
    } else if (h.lager[1] < p.mad) {
      tekst = 'Afvent høsten';
      handling = 'stilling';
    } else if (!spejd && a.folk.length < 2 && p.mad) {
      tekst = 'Hverv før angreb';
      handling = 'hverv';
    }
  }
  tegning('besked', tip + visMeter);
  skriv('fremad', tekst);
  el('fremad').dataset.spil = handling;
  const t = r.tid % 600;
  skriv(
    'aarstid',
    t < 480
      ? 'Riget · ' + l.antal + '/18'
      : t < 500
        ? 'Frost om ' + (500 - t) + ' s'
        : t < 580
          ? 'Isvej · ' + (580 - t) + ' s'
          : 'Tøbrud',
  );
}
function dystByer() {
  if (!dyst.land) return stilling();
  vis(
    'Vælg mål',
    '<small>♛ Nøgleby · Ukendt betyder, at du mangler en observation.</small>',
    byer.map((b, i) => [
      (dyst.land.nogle.includes(i) ? '♛ ' : '') + b.navn,
      () => maalvalg(i),
      ejerNavn(i),
      i === maal ? 'guld' : '',
    ]),
    true,
  );
}
function enheder() {
  const l = dyst.land,
    a = l.egne[flok],
    h = dyst.mig,
    b = l.by[a.sted];
  const ind = a.folk.some((f) => f.bonde),
    antal = a.folk.filter((f) => f.bonde).length;
  const hoest = dyst.gaarde * 2;
  const valg =
    flok === 2
      ? '<p>Spejderen ser otte trin, undersøger et fremmed torv i tolv sekunder og vender tilbage. Et gråt tegn er en gammel observation.</p>'
      : '<p>' +
        a.folk
          .map(
            (m, i) =>
              i +
              1 +
              '. ' +
              (m.bonde ? 'Leding' : m.bue ? 'Bueskytte' : 'Øksekriger') +
              ' · ' +
              m.liv +
              ' liv',
          )
          .join('<br>') +
        '</p>' +
        (b?.ejer !== 0 && a.folk.length && a.ben === null
          ? valgknap('tilbage', 'Træk tilbage', navn(a.hjem), 'returikon') +
            valgknap('forsyn', 'Mere proviant', '4 mad · 60 s', 'house')
          : valgknap('hverv', 'Hverv øksekriger', '2 træ · 6 mad · 10 s', 'sværd') +
            (h.skole.alder > 1 ? valgknap('bue', 'Hverv bueskytte', '4 træ · 4 mad · 12 s', 'target') : '') +
            (h.skole.tid[1] === 60
              ? valgknap(
                  'leding',
                  ind ? 'Hjemsend leding' : 'Indkald leding',
                  'Næste høst ' + hoest + ' → ' + (ind ? hoest + antal * 2 : 0),
                  'people',
                  '',
                  'leding',
                )
              : '<small>Udforsk Ledingsliste for at indkalde bønder.</small>'));
  opslag(
    gruppeNavne[flok] + ' · ' + gruppeStatus(a),
    valg +
      (l.vej
        ? '<p>' +
          l.vej.ben
            .map((e) => navn(e.fra) + ' → ' + navn(e.til) + (e.so ? ' · skib' : ' · til fods'))
            .join('<br>') +
          '</p>'
        : '') +
      valgknap('tilkort', 'Til kortet', '', 'returikon'),
  );
}
function boender() {
  const h = dyst.mig.havn;
  opslag(
    'Ledingen',
    '<p>Indkald mindst to bønder inden 01:30 for at beskytte gårdene på den truede kyst. Hjemsend dem bagefter. Ledingsliste giver én samlet ordre til gruppen.</p><p>' +
      h.kald +
      ' indkaldt · ' +
      dyst.gaarde +
      ' på gårdene</p>' +
      (dyst.gaarde
        ? valgknap(
            'ind',
            'Indkald én bonde',
            'Næste høst ' + dyst.gaarde * 2 + ' → ' + (dyst.gaarde * 2 - 2),
            'people',
            'guld',
            'enbonde',
          )
        : '') +
      (h.kald ? valgknap('hjem', 'Hjemsend én bonde', 'Næste høst +2 mad', 'returikon') : '') +
      valgknap('tilkort', 'Tilbage'),
  );
}
function havneruter() {
  const l = dyst.land,
    h = dyst.mig,
    f = h.fragt;
  if (f) {
    return (
      '<p>' +
      navn(f.ben.fra) +
      ' ↔ ' +
      navn(f.ben.til) +
      ' · ' +
      (f.byg ? 'Værft ' + f.byg + ' s' : f.hjem ? 'Hjemrejse' : 'Udgående') +
      (h.skole.tid[3] === 60 && !f.byg ? ' · ' + Math.max(f.ben.tid - f.tid, 0) + ' s' : '') +
      '</p>' +
      valgknap('standse', 'Kald færgen hjem', f.fast ? 'Fast rute' : 'Én tur', 'returikon')
    );
  }
  if (!l.havne.length) return '<small>Erobr to direkte forbundne havne for at flytte en last.</small>';
  return (
    '<p>Sejl to sild mellem egne havne for at opnå gennembrud til Søkort. Varerne går tilbage til lageret. Der er intet salg.</p>' +
    l.havne
      .map((e) => {
        const pris = l.by[e.fra].baade ? 'Færge klar' : 'Ny færge · 10 træ';
        const navnene = navn(e.fra) + ' → ' + navn(e.til);
        return (
          valgknap('fragt' + (e.id - 15), navnene, pris, 'skib') +
          (h.skole.tid[2] === 60
            ? valgknap('pendul' + (e.id - 15), 'Fast rute · ' + navnene, pris, 'repeat')
            : '')
        );
      })
      .join('')
  );
}
function stilling() {
  if (dyst.ting) return raad5(5);
  const h = dyst.mig,
    l = dyst.land,
    t = r.tid;
  let tekst =
    '<p>' +
    varer.map((n, i) => n + ' ' + h.lager[i]).join(' · ') +
    '</p><p>' +
    dyst.gaarde +
    ' bønder på gårdene. Næste høst om ' +
    (30 - (t % 30)) +
    ' s giver ' +
    dyst.gaarde * 2 +
    ' mad. Skat om ' +
    (60 - (t % 60)) +
    ' s giver ' +
    (l ? l.antal * 6 : 6) +
    ' sølv.</p>';
  if (l) {
    tekst +=
      '<p>Fire af fem nøglebyer i 90 sekunder giver kronen. Farvede faner viser ejeren i dit synsfelt. Grå er senest kendte oplysninger.</p>' +
      '<div class="magter">' +
      dyst.profiler
        .map((n, i) => '<span style="color:' + farver[i] + '">◆ ' + n + (i === 0 ? ' · dig' : '') + '</span>')
        .join('') +
      '</div>' +
      '<div class="liste">' +
      l.nogle.map((i) => valgknap('maal' + i, navn(i), ejerNavn(i))).join('') +
      '</div>';
    const havne = l.by
      .map((b, i) => (b?.ejer === 0 && b.baade ? navn(i) + ' ' + b.baade : ''))
      .filter(Boolean);
    tekst += '<p>Færger ved kaj · ' + (havne.join(', ') || 'Ingen') + '</p>' + havneruter();
  } else {
    tekst +=
      '<p>To fuldførte grene og et møde i rådet er vejen til tidlig middelalder. Din rival i Helsingør har sin egen forskning. Ved samtidigt skift deler I sejren.</p>';
  }
  tekst +=
    '<strong>Seneste meldinger</strong>' +
    h.bud.map(([t, l]) => '<small>' + ur(t) + ' · ' + l + '</small>').join('');
  opslag(
    l ? 'Rigets stilling' : 'Sydhavn og Helsingør',
    tekst + valgknap('tilkort', 'Tilbage', '', 'returikon'),
  );
}
function dystHjaelp() {
  if (dyst.ting) return raad5(0);
  const t = dyst.kyst
    ? '<p>Begynd med Søkort og send to sild til handelsbyen. Leveringen giver 6 sølv og hjælper din lærde. Send den næste last, når færgen er hjemme.</p>' +
      '<p>Vælg en ny gren, når den første er færdig. Tryk på rådsknappen, når du har to grene, 60 mad og 20 sølv. Den første der gennemfører de 45 sekunder vinder.</p>' +
      '<p>På den truede kyst spærrer et vagtskib kajen fra 00:30 til 02:00. Byg et vagtskib til eskorte. Ved 01:20 går tropper i land. Indkald mindst to bønder inden 01:30. De beskytter to gårde mod 60 sekunders høsttab.</p>'
    : '<p>Vælg Hær I og hverv to eller tre øksekrigere. Send en bonde i skoven. Vælg et torv eller brug Bylisten. Hærens ordre standser ved første fremmede by.</p>' +
      '<p>Vil du have to hære, så vælg Hær II, vælg en egen by og tryk Hverv. Tryk på enhedens status for at indkalde bønder eller vælge en skytte i anden alder. Spejderen undersøger ukendt land.</p>' +
      '<p>Ved angreb kræves 4 mad. Erobr et torv ved at bryde værnet og have overtal med proviant i 45 sekunder. Hold fire af de fem byer mærket med en krone i 90 sekunder. De andre kan erobre dem tilbage.</p>';
  opslag(
    dyst.navn,
    t +
      '<p>F åbner forskningen. B viser bylisten. 1–3 vælger en gruppe. Mellemrum holder pause. Menuskærme og højformat stopper tiden.</p>' +
      valgknap('tilkort', 'Spil videre', '', 'play', 'guld'),
  );
}
function dystResultat() {
  const h = dyst.mig,
    l = dyst.land;
  const titel = dyst.vinder.length > 1 ? 'Delt sejr' : dyst.vinder[0] === 0 ? 'Sejr' : 'Nederlag';
  const vinder = dyst.kyst
    ? dyst.vinder.length > 1
      ? 'Begge råd'
      : dyst.vinder[0] === 0
        ? 'Sydhavn'
        : 'Helsingør'
    : dyst.vinder.map((p) => dyst.profiler[p]).join(' og ');
  opslag(
    titel,
    '<p><strong>' +
      vinder +
      ' · ' +
      ur(dyst.tid) +
      '</strong><br>' +
      dyst.grund +
      '</p>' +
      (dyst.ting ? kroneResultat() : '') +
      (l
        ? '<p>' +
          dyst.land.slut
            .map(
              ([n, k, e, a], p) =>
                dyst.profiler[p] +
                ' · ' +
                n +
                (n === 1 ? ' by · ' : ' byer · ') +
                k +
                (k === 1 ? ' nøgleby · alder ' : ' nøglebyer · alder ') +
                a,
            )
            .join('<br>') +
          '</p>'
        : '<p>' +
          h.havn.solgt +
          ' leverancer · ' +
          (h.skole.levering == null ? 'Intet gennembrud' : 'Gennembrud ' + ur(h.skole.levering)) +
          '</p>') +
      '<p>Tabte soldater ' +
      h.tab +
      ' · Erobringer ' +
      h.erobret +
      ' · Mistet høst ' +
      h.mistet +
      ' mad · Afbrudte krav ' +
      h.afbrudt +
      '</p>' +
      valgknap('igen', 'Spil igen', '', 'repeat', 'guld') +
      valgknap('valg', 'Vælg kamp', '', 'flag') +
      valgknap('tilkort', 'Se slutstillingen', '', 'target'),
  );
}
function dystMenu() {
  const gem = hentPlads();
  opslag(
    dyst.navn,
    '<p>Du kan gemme én kamp i browseren. Hent en kopi, hvis du vil flytte den til en anden enhed.</p>' +
      '<div class="starter">' +
      valgknap('tilkort', 'Fortsæt', ur(dyst.tid), 'play', 'guld') +
      skaerm86.knap() +
      valgknap('gem', 'Gem kamp', 'På denne enhed', 'book', '', 'gem') +
      (gem ? valgknap('hent', 'Indlæs kamp', 'Seneste gemte spil', 'returikon', '', 'hent') : '') +
      valgknap('download', 'Hent kopi', 'Gem som fil', 'flag', '', 'download') +
      valgknap('fil', 'Åbn spilfil', 'Fra enheden', 'house') +
      valgknap('hjaelp', 'Sådan spiller du', '', 'help') +
      valgknap('valg', 'Vælg kamp', '', 'repeat') +
      valgknap('sund', 'Hold Helsingør', 'Dit spil venter', 'skib') +
      '</div>',
  );
}
function klargoerDyst() {
  const felt = document.createElement('canvas');
  felt.width = 580;
  felt.height = 282;
  felt.getContext('2d').drawImage(flade, 0, 0, 580, 282);
  modal.style.setProperty('--kort', 'url(' + felt.toDataURL('image/jpeg', 0.92) + ')');
  felt.getContext('2d').drawImage(el('kystland'), 0, 0, 580, 282);
  modal.style.setProperty('--sund', 'url(' + felt.toDataURL('image/jpeg', 0.92) + ')');
  felt.getContext('2d').drawImage(el('eng6'), 0, 0, 580, 282);
  malBrik6(felt.getContext('2d'), 'langhus', 420, 186, 133);
  malBrik6(felt.getContext('2d'), 'taarn', 522, 208, 132);
  modal.style.setProperty('--vad', 'url(' + felt.toDataURL('image/jpeg', 0.93) + ')');
  el('indlaes').onchange = async (e) => {
    const f = e.target.files[0];
    e.target.value = '';
    if (f) {
      if (f.size > 4000000) return aabnGem('');
      aabnGem(await f.text());
    }
  };
  document.addEventListener('click', (e) => {
    const knap = e.target.closest('button[data-spil]');
    if (!knap || !bred() || kamp()) return;
    const n = knap.dataset.spil;
    if (n.startsWith('k-')) return klik5(n);
    if (modal.open) modal.close();
    if (n === 'fyn') return fyn7.start();
    if (n === 'rivaler') return fyn7.start(wasm_bindgen.Felttog.rivaler(), true);
    if (n === 'hent8') return aabnGem(fyn7.gemt(true) || '');
    if (n === 'hentfyn') return aabnGem(fyn7.gemt() || '');
    if (n === 'vad') return vad6.start();
    if (n === 'hentvad') return aabnGem(vad6.gemt() || '');
    if (n === 'valg') return spilvalg();
    if (n === 'kyster') return kystvalg();
    if (n === 'riger') return rigevalg();
    if (n === 'solo') return start(0);
    if (n === 'sund') return taktisk();
    if (n === 'hent') return aabnGem(hentPlads() || '');
    if (n === 'fil') return el('indlaes').click();
    if (n === 'gem') {
      if (!gemLokalt()) {
        filGem();
        sig('Browserlager er lukket. Kopien bliver hentet.');
      } else sig('Kampen er gemt ved ' + ur(senest) + '.');
      return;
    }
    if (n === 'download') return filGem();
    if (n.startsWith('rige')) return begyndDyst(new wasm_bindgen.Dyst(2, Number(n.at(-1))), false);
    if (n.startsWith('bane')) return begyndDyst(new wasm_bindgen.Dyst(Number(n.at(-1)), 0), false);
    if (n === 'igen')
      return begyndDyst(
        new wasm_bindgen.Dyst(
          dyst.bane,
          dyst.land ? (dyst.ting ? navne5 : herskere).indexOf(dyst.profiler[0]) : 0,
        ),
        false,
      );
    if (!dyst) return;
    if (n === 'stilling') return stilling();
    if (n === 'trae') return teknologi();
    if (n === 'hjaelp') return dystHjaelp();
    if (n === 'bog') return historien();
    if (n === 'tilkort') return;
    if (n === 'folk') return enheder();
    if (n === 'indkald') return boender();
    if (n.startsWith('fragt')) return send('fragt', Number(n.slice(5)));
    if (n.startsWith('pendul')) return send('pendul', Number(n.slice(6)));
    if (n === 'byer') return dystByer();
    if (n.startsWith('gruppe')) return gruppe(Number(n.at(-1)));
    if (n.startsWith('maal')) return maalvalg(Number(n.slice(4)));
    if (r.sejr || n === 'resultat') return dystResultat();
    if (n.startsWith('projekt')) {
      const i = Number(n.at(-1)),
        s = dyst.mig.skole;
      if (s.tid[i] === 60) return sig(projekter[i][3]);
      return send(s.aktiv === i ? 'pause' : 'forsk', i);
    }
    send(n);
  });
}
