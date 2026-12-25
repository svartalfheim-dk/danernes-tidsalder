let motor,
  visning,
  r,
  valgt,
  maal = 2,
  valg = 0,
  aktiv = false,
  pause = false,
  tempo = 1,
  del = 0,
  sidst = 0,
  timer,
  ventende = false,
  besked = '';
const modal = el('modal');
// Flyt kun fokus til den nye opgave efter tastaturbetjening.
// Berøring og mus skal lade spilleren undersøge skærmen i fred.
let tastatur87 = false;
document.addEventListener(
  'keydown',
  (e) => {
    if (['Tab', 'Enter', ' '].includes(e.key)) tastatur87 = true;
  },
  true,
);
document.addEventListener('pointerdown', () => (tastatur87 = false), true);
function fokus87(knap) {
  if (tastatur87 && bred() && !modal.open) knap?.focus({ preventScroll: true });
}
const bred = () => innerWidth > innerHeight,
  kamp = () => !el('slag').hidden;
const skriv = (id, t) => {
  if (el(id).textContent !== String(t)) el(id).textContent = t;
};
const svg = (id) => '<svg aria-hidden="true"><use href="#' + id + '"/></svg>';
const klik = (id, fn) => el(id).addEventListener('click', fn);
const navn = (i) => byer[i].navn;
const ur = (t) => String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0');
const varer = ['Træ', 'Mad', 'Sten', 'Sølv', 'Sild', 'Øl'];
const optaget = () => r.tur || r.slag || r.vej.length || r.byggeri.length;
const form = (e) => (e.is ? 'Isvej' : e.so ? 'Søvej' : 'Landvej');
function sig(t, fejl = false) {
  clearTimeout(timer);
  skriv('signal', t);
  el('signal').classList.toggle('fejl', fejl);
  el('signal').hidden = false;
  timer = setTimeout(() => (el('signal').hidden = true), fejl ? 4200 : 2900);
}
function vis(t, html = '', knapper = [], liste = false) {
  modal.className = '';
  skriv('modalnavn', t);
  const d = el('indhold');
  d.innerHTML = html;
  const b = document.createElement('div');
  b.className = liste ? 'liste' : 'svar';
  for (const [a, f, k, stil] of knapper) {
    const p = document.createElement('button');
    p.className = stil || '';
    p.innerHTML = '<i>' + a + '</i>' + (k ? '<small>' + k + '</small>' : '');
    p.onclick = () => {
      modal.close();
      f?.();
    };
    b.appendChild(p);
  }
  d.appendChild(b);
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
  el('luk').focus({ preventScroll: true });
  if (oevelse86.aktiv) oevelse86.trin();
}
function laes() {
  if (fyn7.aaben) return fyn7.laes();
  visning = JSON.parse(motor.laes());
  r = visning.rige;
  valgt = JSON.parse(motor.vis(maal, valg));
}
function start(profil) {
  start86.luk();
  afslutDyst();
  motor?.free();
  motor = new wasm_bindgen.Danmark(profil);
  aktiv = false;
  pause = false;
  valg = 0;
  tempo = 1;
  del = 0;
  besked = '';
  sidst = performance.now();
  laes();
  if (visning.navne.some((n, i) => n !== navn(i))) throw Error('Kortet mangler byer.');
  maal = [2, 11, 14, 12, 11, 14, 1, 2, 13, 9][profil];
  el('signal').hidden = true;
  laes();
  opdater();
  indret();
  nul();
}
function vaelg(i) {
  if (!bred() || kamp()) return;
  if (dyst) return maalvalg(i);
  maal = i;
  valg = 0;
  laes();
  opdater();
  center(maal);
}
function ordre(type) {
  if (fyn7.aaben) return fyn7.ordre(type);
  if (!bred() || kamp() || modal.open || r.sejr) return;
  if (pause) {
    sig('Fortsæt spillet for at give ordren.');
    return;
  }
  const a = JSON.parse(motor.ordre(type, maal, valg));
  if (a.Err) {
    sig(a.Err, true);
    return;
  }
  if (!aktiv) sidst = performance.now();
  aktiv = true;
  laes();
  opdater();
  tegn();
  sig(a.Ok);
}
function skiftPause() {
  if (modal.open || !bred() || kamp() || r.sejr) return;
  pause = !pause;
  if (fyn7.aaben && !pause) plan85.udfoer();
  liv85.ramme();
  if (fyn7.aaben) aktiv = true;
  sidst = performance.now();
  if (dyst) visDyst();
  else opdater();
}
function kortformat() {
  start86.format();
  el('spil').inert = vad6.aaben || kamp() || !bred();
  if (vad6.aaben) vad6.format();
  if (!bred() && modal.open) {
    ventende = true;
    modal.close();
  }
  if (bred() && ventende) {
    ventende = false;
    modal.showModal();
  }
  skriv('ventestatus', aktiv || vad6.aaben ? 'Tiden står stille.' : 'Vælg en by i bredformat.');
  sidst = performance.now();
  indret();
}
function klokke(t) {
  if (start86.aktiv) {
    start86.tegn(t);
    sidst = t;
    requestAnimationFrame(klokke);
    return;
  }
  const vent = oevelse86.aktiv && oevelse86.trin();
  liv85.ramme();
  const billedtid = hold((t - sidst) / 1000, 0, 1);
  const dt = vent ? 0 : billedtid;
  sidst = t;
  if (vad6.aaben) {
    vad6.ur(dt, billedtid);
    requestAnimationFrame(klokke);
    return;
  }
  if (fyn7.aaben) {
    fyn7.ur(dt);
    requestAnimationFrame(klokke);
    return;
  }
  if (dyst) {
    dystUr(dt);
    requestAnimationFrame(klokke);
    return;
  }
  if (bred() && !kamp() && !pause && !modal.open && !document.hidden && aktiv && !r.sejr) {
    del += dt * tempo;
    const flytter = r.tur;
    if (del >= 1 - 1e-8) {
      const foer = r.tid,
        sted = r.sted;
      while (del >= 1 - 1e-8) {
        motor.tik();
        del = Math.max(0, del - 1);
      }
      laes();
      if (r.log[0]?.[0] > foer) {
        besked = r.log[0][1];
        sig(besked);
      }
      if (sted !== r.sted && z > 1) center(r.sted);
      opdater();
      tegn();
      if (r.sejr) resultat();
    } else if (flytter) tegn();
  }
  requestAnimationFrame(klokke);
}
function plan() {
  const ben = valgt.vej?.ben ?? [],
    forreste = ben[0],
    neutral = ben.find((e) => !r.by[e.til].egen);
  const stoppested = neutral?.til ?? maal;
  const indtil = neutral ? ben.slice(0, ben.indexOf(neutral) + 1) : ben;
  const ny = indtil.reduce((t, e) => t + e.tid, 0);
  return { ben, forreste, stoppested, indtil, ny };
}
function indtilByggeri(ben) {
  return ben.slice(1).some((e) => e.so);
}
function opdater() {
  for (let i = 0; i < 6; i++) skriv('v' + i, r.lager[i]);
  skriv('tid', ur(r.tid));
  skriv('tempo', tempo + '×');
  el('pauseknap')
    .querySelector('use')
    .setAttribute('href', pause ? '#play' : '#pause');
  el('fortsaet').hidden = !pause;
  skriv('antal', visning.antal + ' / 18');
  el('landbar').value = visning.antal;
  const c = r.tid % 600;
  skriv(
    'aarstid',
    c < 480
      ? 'Åbent vand'
      : c < 500
        ? 'Frost · ' + (500 - c) + ' s'
        : c < 580
          ? 'Isvej · ' + (580 - c) + ' s'
          : 'Tøbrud',
  );
  if (fyn7.aaben) return fyn7.panel();
  skriv('hersker', visning.profil[r.profil]);
  skriv('hjem', r.tur ? 'Mod ' + navn(r.tur.ben.til) : navn(r.sted));
  el('trop').innerHTML = svg('sværd') + r.folk.length;
  el('hverv').disabled = !!optaget() || r.sejr;
  el('skov').disabled = r.sejr;
  skriv('job', r.hugger ? 'Til gård' : 'Hent træ');
  skriv('udbytte', r.gang ? 'Går · ' + r.gang + ' s' : r.hugger ? 'Høst +2 mad' : '+2 pr. 5 s');
  skriv(
    'pris',
    r.uddannelse.length ? r.uddannelse.length + ' i kø · ' + r.uddannelse[0] + ' s' : '2 træ · 6 mad',
  );
  const by = r.by[maal],
    p = plan(),
    f = p.forreste;
  skriv('hvor', by.egen ? 'Under din fane' : r.slag?.til === maal ? 'Under angreb' : 'Neutral by');
  skriv('maal', navn(maal));
  const ctx = el('motiv').getContext('2d');
  ctx.clearRect(0, 0, 160, 160);
  billede(ctx, ikoner[maal], 80, 80, 156);
  const kyst = visning.ruter.some((e) => (e.so || e.is) && [e.fra, e.til].includes(maal));
  skriv(
    'status',
    by.egen
      ? kyst
        ? 'Havn · ' + by.baade + ' færger'
        : 'Vagtstue · Inde i landet'
      : 'Værn ' + by.vaern + '/12 · ' + (by.vagt ? 'Vagt ' + by.vagt + '/14' : 'Ingen vagt'),
  );
  const hoved = el('afsted');
  hoved.disabled = false;
  let raad,
    ordre = 'rejse',
    tekst,
    vej,
    frem = 0,
    tid = 0;
  if (r.sejr) {
    raad = 'Alle 18 byer hører til dit rige.';
    tekst = 'Vis resultat';
    ordre = 'resultat';
    vej = 'Danmark er samlet';
  } else if (r.slag) {
    const s = r.slag,
      b = r.by[s.til];
    vej = 'Slaget om ' + navn(s.til);
    raad = b.vagt
      ? 'Angriber vagten. ' + b.vagt + ' liv tilbage.'
      : b.vaern
        ? 'Bryder værnet. ' + b.vaern + ' liv tilbage.'
        : 'Du holder torvet. Proviant til ' + s.mad + ' s.';
    frem = s.ur;
    tid = 45;
    tekst = s.ur + ' / 45 s på torvet';
    hoved.disabled = true;
  } else if (r.tur) {
    const t = r.tur,
      e = t.ben;
    vej = form(e) + ' · ' + navn(e.fra) + ' → ' + navn(e.til);
    raad = e.so
      ? t.baade + ' færger er på vandet. ' + (t.portion ? 'Én har proviant med.' : 'Tropper om bord.')
      : (e.is ? 'Hæren går over isen.' : 'Hæren marcherer.') + (t.portion ? ' Medbringer 4 mad.' : '');
    frem = t.gaaet;
    tid = e.tid;
    tekst = 'Fremme om ' + (tid - frem) + ' s';
    hoved.disabled = true;
  } else if (r.byggeri.length || r.vej.length) {
    vej = 'Overfart fra ' + navn(r.sted);
    raad = r.byggeri.length
      ? 'Værftet bygger færger til tropper og proviant. Afgang er automatisk.'
      : 'Næste etape begynder om lidt.';
    frem = 10 - (r.byggeri[0] || 0);
    tid = 10;
    tekst = r.byggeri.length ? r.byggeri.length + ' i kø · ' + r.byggeri[0] + ' s' : 'Afgang';
    hoved.disabled = true;
  } else if (r.sted === maal || !f) {
    vej = r.sted === maal ? 'Udforsk ruter' : 'Ingen vej · Skift rute';
    raad =
      r.sted === maal
        ? 'Vælg næste mål på landkortet eller i bylisten.'
        : 'Der er ingen direkte vej med den valgte rejseform.';
    tekst = 'Vælg næste by';
    ordre = 'liste';
  } else {
    const ny = valgt.mangler;
    const rejse = p.ben.length > 1 ? p.ben.length + ' etaper' : form(f);
    vej = rejse + ' · ' + valgt.vej.tid + ' s' + (ny ? ' · ' + ny + ' nye færger' : '');
    if (p.stoppested !== maal)
      raad = 'Første mål er ' + navn(p.stoppested) + '. Hæren kan ikke passere en neutral by.';
    else if (by.egen) raad = 'Flyt hæren gennem egne byer. Rejsetiden er uden byggeri.';
    else if (ny) raad = 'Byg ' + ny + ' færger til ' + ny * 10 + ' træ. Én færge fragter de 4 mad.';
    else raad = 'Bryd værnet, og hold torvet i 45 s. Hæren tager 4 mad med.';
    const førsteHavn = indtilByggeri(p.indtil);
    tekst = ny
      ? 'Byg og sejl · ' + (ny * 10 + f.tid) + ' s'
      : førsteHavn
        ? 'Mod ' + navn(f.til) + ' · ' + f.tid + ' s'
        : 'Mod ' + navn(p.stoppested) + ' · ' + p.ny + ' s';
    if (r.uddannelse.length) {
      tekst = 'Hverver · ' + r.uddannelse.reduce((a, b) => a + b, 0) + ' s';
      hoved.disabled = true;
      frem = 10 - r.uddannelse[0];
      tid = 10;
      raad =
        'Du har ' +
        r.folk.length +
        ' øksekrigere. ' +
        r.uddannelse.length +
        ' flere er på vej. Vent på hæren.';
    } else if (r.folk.length < 2 && !by.egen) {
      raad = 'Hverv to ekstra øksekrigere før angrebet. Du har ' + r.folk.length + ' klar.';
      tekst = 'Hverv øksekriger';
      ordre = 'hverv';
    } else if (ny * 10 > r.lager[0]) {
      raad =
        'Mangler ' +
        (ny * 10 - r.lager[0]) +
        ' træ til ' +
        ny +
        ' nye færger. Hver færge tager 10 s at bygge.';
      if (!r.hugger) {
        tekst = 'Send bonde i skoven';
        ordre = 'arbejde';
      } else {
        tekst = 'Henter træ · ' + r.lager[0] + '/' + ny * 10;
        hoved.disabled = true;
      }
    } else if (r.folk.length === 0) {
      tekst = 'Hverv øksekriger';
      ordre = 'hverv';
    }
  }
  skriv('raad', raad);
  skriv('vej', vej);
  skriv('afsted', tekst);
  hoved.dataset.ordre = ordre;
  el('frem').hidden = !tid;
  if (tid) {
    el('frem').max = tid;
    el('frem').value = frem;
  }
}
function byliste() {
  if (dyst) return dystByer();
  const liste = byer.map((b, i) => [
    (r.by[i].egen ? '◆ ' : '') + b.navn,
    () => vaelg(i),
    i === r.sted
      ? 'Her'
      : visning.ruter.some((e) => [e.fra, e.til].includes(i) && (e.so || e.is))
        ? 'Havn'
        : 'Land',
    i === maal ? 'guld' : '',
  ]);
  vis('Rigets 18 byer', '<small>◆ under din fane · Tryk på et navn for at vælge mål.</small>', liste, true);
}
function medKilder(tekst) {
  const felt = document.createElement('span');
  let start = 0;
  for (const fund of tekst.matchAll(/\[([^\]]+)\]\((https:\/\/[^\s)]+)\)/g)) {
    const link = document.createElement('a');
    link.href = fund[2];
    link.textContent = fund[1] + ' ↗';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    felt.append(tekst.slice(start, fund.index), link);
    start = fund.index + fund[0].length;
  }
  felt.append(tekst.slice(start));
  return felt.innerHTML;
}
function historien() {
  const b = byer[maal],
    tider = ['Vikingetid', 'Tidlig middelalder', 'Højmiddelalder og senere middelalder', 'Renæssance'];
  const nabo = visning.ruter
    .filter((e) => [e.fra, e.til].includes(maal))
    .map((e) => {
      const i = e.fra === maal ? e.til : e.fra;
      return [navn(i), () => vaelg(i), form(e) + ' · ' + e.tid + ' s'];
    });
  vis(
    b.navn + ' i fire aldre',
    '<p>Danernes Krønike · Stedet ændrer sig gennem tiden. På kortet bruges ét fælles navn.</p>' +
      b.aldre.map((a, i) => '<article><b>' + tider[i] + '</b>' + medKilder(a) + '</article>').join('') +
      '<p><a target="_blank" rel="noopener noreferrer" href="' +
      b.kilde +
      '">Læs byens kilde online ↗</a></p><strong>Forbindelser fra ' +
      b.navn +
      '</strong>',
    nabo,
  );
}
function ruter() {
  const v = plan();
  const ben = r.tur ? [r.tur.ben, ...r.vej] : r.vej.length ? r.vej : v.ben;
  const a = ben
    .map(
      (e) =>
        '<span>' +
        navn(e.fra) +
        ' → ' +
        navn(e.til) +
        ' · ' +
        form(e) +
        ' · ' +
        e.laengde +
        ' trin · <strong>' +
        e.tid +
        ' s</strong>' +
        (visning.handel.includes(e.id) ? ' · Handel' : '') +
        '</span>',
    )
    .join('');
  vis(
    'Vejen til ' + navn(maal),
    (a || 'Ingen etaper med det aktuelle valg.') +
      '<p>Fodfolk går ét trin i sekundet. En færge sejler to. Senere byggeri og kamp er ikke med i rejsetiden. Hæren standser ved første fremmede by.</p>' +
      (r.vej.length ? '<p>Du kan aflyse de næste etaper. Påbegyndte ordrer betales stadig.</p>' : ''),
    optaget()
      ? r.vej.length
        ? [['Aflys videre rejse', () => ordre('stop')]]
        : [['Luk']]
      : ['Land og sø', 'Kun til fods', 'Kun søveje'].map((n, i) => {
          const rute = (fyn7.aaben ? fyn7.vej(i) : JSON.parse(motor.vis(maal, i))).vej;
          return [
            n,
            () => {
              valg = i;
              laes();
              opdater();
              tegn();
            },
            rute ? rute.tid + ' s' : 'Ingen vej',
            valg === i ? 'guld' : '',
          ];
        }),
  );
}
function vaelgStart() {
  vis(
    'Vælg dit hjemsted',
    '<p>Begynd en ny kamp. Dit nuværende rige går tabt. Herskeren angiver startbyen. Denne kortprøve bruger fælles enheder og priser.</p>',
    visning.profil.map((t, i) => [t, () => start(i), navn(visning.start[i]), r.profil === i ? 'guld' : '']),
    true,
  );
}
function vejledning() {
  if (fyn7.aaben) return fyn7.hjaelp();
  if (dyst) return dystHjaelp();
  vis(
    'Saml Danmark',
    '<p>Du begynder i én by og vinder med alle 18. Kortet viser nutidige kystlinjer med tilpassede afstande. Byernes motiver er spiltegn.</p>' +
      '<p><strong>1 · Forbered hæren.</strong> Vælg Hverv to gange. Hver øksekriger koster 2 træ og 6 mad. Vælg Hent træ for at flytte en af fire bønder til skoven. Høsten falder fra 8 til 6 mad hvert 30. sekund.</p>' +
      '<p><strong>2 · Vælg en by.</strong> Tryk på kortet eller brug Bylisten. Guld viser dit mål, en blå fane viser dine byer. Vælg ruten for at sammenligne rejseformer. Ved et angreb skal hæren have 4 mad og holde torvet i 45 s.</p>' +
      '<p><strong>3 · Kryds vandet.</strong> Havne bygger automatisk de manglende færger for 10 træ og 10 s pr. skib. To soldater eller en portion mad fylder en færge. Du kan genbruge dem fra anløbsbyen. Gule stiplede linjer er handelsruter.</p>' +
      '<p><strong>Styring.</strong> Træk i kortet eller brug pilene. Zoom med fingrene, hjul eller + og −. Enter viser hele riget. B åbner bylisten, H viser hjælp, og mellemrum sætter på pause. Vinduer og højformat stopper uret.</p>' +
      '<p>Læs om de fire aldre ved at trykke på den valgte bys navn i sidepanelet.</p>',
    [['Tilbage til kortet'], ['Vælg en hersker', vaelgStart]],
  );
}
function aar() {
  vis(
    'Når Lillebælt fryser',
    '<p>Ved 08:00 varsles frost. Fra 08:20 til lige før 09:40 erstatter en isvej søvejen mellem Fredericia og Middelfart. Tø varsles ved 09:20. Det gentages hvert tiende minut.</p><p>Ved skift sættes folk på nærmeste bred. Midt på bæltet vender de tilbage til afgangsbyen. Storebælt og Østersøen kan altid krydses med skibe.</p><p>Aktuelt · ' +
      el('aarstid').textContent +
      '</p>',
    [
      [
        'Vis Lillebælt',
        () => {
          vaelg(7);
          z = 2;
          flyt(...punkter[7]);
          tegn();
        },
      ],
      ['Luk'],
    ],
  );
}
function beholdning() {
  if (fyn7.aaben) return fyn7.folk();
  if (dyst) return stilling();
  vis(
    'Dit rige',
    '<p>' +
      r.folk.length +
      ' øksekrigere · ' +
      r.folk.map((p) => p + '/14').join(' · ') +
      '</p>' +
      '<p>' +
      varer.map((v, i) => v + ' ' + r.lager[i]).join(' · ') +
      '</p><p>Fire bønder, en lærd og en spejder er med i forsørgelsen. Du skal betale ' +
      Math.ceil((6 + r.folk.length) / 4) +
      ' mad om ' +
      (60 - (r.tid % 60)) +
      ' s. Næste høst er om ' +
      (30 - (r.tid % 30)) +
      ' s.</p>' +
      '<p>Færger ved dine havne · ' +
      (r.by
        .map((b, i) => (b.egen && b.baade ? navn(i) + ' ' + b.baade : ''))
        .filter(Boolean)
        .join(', ') || 'Ingen') +
      '</p>' +
      '<strong>Seneste meldinger</strong>' +
      r.log.map(([t, l]) => '<small>' + ur(t) + ' · ' + l + '</small>').join(''),
    [['Tilbage']],
  );
}
function resultat() {
  vis(
    'Danmark er samlet',
    '<p>' +
      visning.profil[r.profil] +
      ' har samlet alle 18 byer på ' +
      ur(r.tid) +
      '. Du mistede ' +
      r.tab +
      ' øksekrigere på vejen.</p>',
    [['Se riget'], ['Ny kamp', vaelgStart]],
  );
}
function taktisk() {
  start86.luk();
  const b = el('bane');
  if (!b.hasAttribute('srcdoc')) b.srcdoc = aabnBane();
  el('slag').hidden = false;
  kortformat();
}
function menu() {
  if (fyn7.aaben) return fyn7.menu();
  if (dyst) return dystMenu();
  vis(
    'Danernes Tidsalder',
    '<p>Du er i gang med Saml Danmark. Kortet venter, mens du spiller Hold Helsingør. Slaget slutter, når du går tilbage til Danmarkskortet. Lukker du filen, forsvinder den igangværende kamp.</p>' +
      skaerm86.knap(),
    [
      ['Fortsæt på Danmarkskortet', null, visning.antal + '/18 byer', 'guld'],
      ['Ny kamp · Vælg hersker', vaelgStart, '10 hjemsteder'],
      ['Hold Helsingør', taktisk, 'Spil det taktiske slag'],
      ['Vælg kamp', spilvalg, 'Viden og rivaler'],
      ['Sådan spiller du', vejledning],
      ['Om kortet', omKortet],
    ],
  );
}
function omKortet() {
  vis(
    'Kort og kilder',
    '<p>Riget bruger 18 byer, 15 landveje og 11 søruter fra Spilleregler 1. De tre markerede handelsruter er vist som kortlag. Dette er Saml Danmark med en samlet hær og neutrale byer.</p>' +
      '<p>Forenklet geografi fra <a href="https://www.naturalearthdata.com/" target="_blank" rel="noopener">Natural Earth</a> og bypunkter fra <a href="https://www.geonames.org/" target="_blank" rel="noopener">GeoNames</a> under <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>. Projektet har ændret målestokken og forskudt tegn for at gøre dem læselige.</p>' +
      '<p>Stedernes historiske spor og kilder kommer fra Danernes Krønike. Vælg en by og tryk på bogen. Kildelinks kræver internet. Spillet virker offline.</p>',
    [['Luk']],
  );
}
async function klar() {
  skriv('opstart86', 'Indlæser kyster og byer …');
  el('vendland').src = el('jord').src;
  await Promise.all(
    ['jord', 'skibe', 'steder', 'kystland', 'ark6', 'eng6', 'ress6', 'kyst86'].map((i) => el(i).decode()),
  );
  el('lager').innerHTML = varer
    .map(
      (n, i) =>
        '<span title="' +
        n +
        '"><i class="vare" style="--pos:' +
        i * 20 +
        '%"></i><b id="v' +
        i +
        '"></b></span>',
    )
    .join('');
  start(0);
  kortformat();
  klik('pauseknap', skiftPause);
  klik('fortsaet', skiftPause);
  klik('tempo', () => {
    tempo = tempo === 16 ? 1 : tempo * 2;
    if (dyst) visDyst();
    else opdater();
  });
  klik('regler', vejledning);
  klik('menu', menu);
  klik('dinby', vaelgStart);
  klik('lager', beholdning);
  klik('hverv', () => ordre('hverv'));
  klik('skov', () => ordre('arbejde'));
  klik('afsted', () => {
    const t = el('afsted').dataset.ordre;
    if (t === 'liste') byliste();
    else if (t === 'resultat') resultat();
    else ordre(t);
  });
  klik('rute', ruter);
  klik('bynavn', historien);
  klik('byliste', byliste);
  klik('liste', byliste);
  klik('saeson', () => (dyst ? stilling() : aar()));
  klik('ud', () => zoom(z - 0.25));
  klik('ind', () => zoom(z + 0.25));
  klik('midt', nul);
  klik('lagvalg', () => {
    lag = !lag;
    el('lagvalg').setAttribute('aria-pressed', String(lag));
    tegn();
  });
  klik('tilbage', () => {
    el('slag').hidden = true;
    el('bane').removeAttribute('srcdoc');
    kortformat();
  });
  modal.addEventListener('close', () => (sidst = performance.now()));
  window.addEventListener('resize', kortformat);
  document.addEventListener('visibilitychange', () => (sidst = performance.now()));
  document.onkeydown = (e) => {
    if (start86.aktiv) return;
    if (vad6.aaben) return vad6.tast(e);
    if (!bred() || modal.open || kamp() || e.ctrlKey || e.altKey || e.metaKey) return;
    const t = e.key.toLowerCase();
    if (e.repeat && !t.startsWith('arrow')) return;
    if (dyst?.ting && t === 'k') {
      raad5(0);
      e.preventDefault();
      return;
    }
    if (dyst && t === 'f') {
      teknologi();
      e.preventDefault();
      return;
    }
    if (dyst?.land && ['1', '2', '3'].includes(t)) {
      gruppe(Number(t) - 1);
      e.preventDefault();
      return;
    }
    if (t === 'h') vejledning();
    else if (t === 'b') byliste();
    else if (t === ' ') skiftPause();
    else if (t === '+' || t === '=') zoom(z + 0.25);
    else if (t === '-') zoom(z - 0.25);
    else if (t === 'enter' && document.activeElement?.tagName !== 'BUTTON') nul();
    else if (t.startsWith('arrow')) {
      flyt(
        cx + (((t === 'arrowright') - (t === 'arrowleft')) * 120) / z,
        cy + (((t === 'arrowdown') - (t === 'arrowup')) * 100) / z,
      );
      tegn();
    } else return;
    e.preventDefault();
  };
  klargoerDyst();
  start86.vis();
  el('venter').hidden = true;
  kortformat();
  requestAnimationFrame(klokke);
}
klar().catch((e) => {
  indlaesningsfejl('Kunne ikke indlæse kortet. Åbn hele spilfilen i en browser.');
  throw e;
});
