let spil,
  by,
  menu = 'haer',
  nr = 0,
  aktiv = false,
  pause = false,
  tempo = 1,
  del = 0,
  bevægelse = 0,
  senest = 0;
let planer = [],
  historik = [],
  timer,
  skjult = false;
const bred = () => innerWidth > innerHeight;
const vindue = el('vindue');
const klik = (id, fn) => el(id).addEventListener('click', fn);
const tekst = (id, t) => {
  if (el(id).textContent !== String(t)) el(id).textContent = String(t);
};
const svg = (id) => '<svg aria-hidden="true"><use href="#' + id + '"/></svg>';
const vare = (i) => '<span class="vare" aria-hidden="true" style="--pos:' + i * 20 + '%"></span>';
const varer = ['Træ', 'Mad', 'Sten', 'Sølv', 'Sild', 'Øl'];
const typer = {
  okse: 'Øksekriger',
  musketer: 'Musketer',
  spejder: 'Spejder',
  vagt: 'Vagtskib',
  faerge: 'Færge',
};
const tid = (t) => String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0');
const styrke = (art) => by.folk.filter((u) => u.art === art);
const hær = () => by.folk.filter((u) => ['okse', 'musketer'].includes(u.art) && !u.ombord);
const hjemme = () => hær().filter((u) => u.x === 0 && u.maal === 0);
const havn = () => styrke('faerge').some((u) => u.x === 0 && u.maal === 0 && u.last === 'tom');
const næste = () => 30 - (by.tid % 30);
function sig(t, fejl = false) {
  clearTimeout(timer);
  tekst('besked', t);
  el('besked').hidden = false;
  el('besked').classList.toggle('fejl', fejl);
  timer = setTimeout(() => (el('besked').hidden = true), fejl ? 4100 : 2750);
}
function læs() {
  by = JSON.parse(spil.laes());
  historik[by.tid] = by.rige.lager;
}
function start() {
  spil?.free();
  spil = new wasm_bindgen.Spil();
  nr = 0;
  menu = 'haer';
  aktiv = false;
  pause = false;
  del = 0;
  tempo = 1;
  planer = [];
  historik = [];
  forrige.clear();
  senest = performance.now();
  el('besked').hidden = true;
  el('tip').hidden = true;
  læs();
  gemPos();
  visMenu();
  opdater();
  ramme();
  nulstil();
}
function ordre(navn, id = 0) {
  el('tip').hidden = true;
  if (!bred() || vindue.open) return;
  if (by.slut !== null) return resultat();
  if (pause) {
    if (navn === 'aflys') {
      sig('Fortsæt spillet for at ændre køen.', true);
      return;
    }
    planer.push([navn, id]);
    opdater();
    sig('Planlagt til efter pausen.');
    return;
  }
  const svar = JSON.parse(spil.ordre(++nr, by.tid, navn, id));
  if (svar.Err) {
    sig(svar.Err, true);
    return;
  }
  if (!aktiv) senest = performance.now();
  aktiv = true;
  læs();
  opdater();
  tegn();
  sig(svar.Ok);
}
function sætPause() {
  if (!bred() || vindue.open) return;
  if (by.slut !== null) return resultat();
  pause = !pause;
  senest = performance.now();
  if (!pause) {
    const p = planer;
    planer = [];
    for (const [n, id] of p) ordre(n, id);
  }
  opdater();
}
function format() {
  const b = bred();
  el('vend').inert = b;
  for (const tag of ['main', 'header', 'footer']) document.querySelector(tag).inert = !b;
  tekst(
    'ventestatus',
    by?.slut != null
      ? 'Kampen er afgjort.'
      : aktiv
        ? 'Kampen er sat på pause.'
        : 'Kampen er klar, når du vender skærmen.',
  );
  if (!b && vindue.open) {
    skjult = true;
    vindue.close();
  }
  if (b && skjult) {
    skjult = false;
    vindue.showModal();
  }
  senest = performance.now();
  if (b) ramme();
}
function tik() {
  gemPos();
  spil.tik();
  læs();
  const ny = by.log.at(-1);
  if (ny?.[0] === by.tid) sig(ny[1]);
  opdater();
  if (by.slut !== null) {
    del = 0;
    forrige.clear();
    el('besked').hidden = true;
    resultat();
  }
}
let sidsteTegning = 0;
function rammetid(t) {
  const dt = klem((t - senest) / 1000, 0, 1);
  senest = t;
  if (bred() && !document.hidden && !vindue.open && !pause && by.slut === null) {
    bevægelse += dt * 1000;
    if (aktiv) {
      del += dt * tempo;
      while (del >= 1 - 1e-8 && by.slut === null) {
        del = Math.max(0, del - 1);
        tik();
      }
    }
    if (t - sidsteTegning >= 1000 / (aktiv ? 40 : 24) || by.slut !== null) {
      tegn();
      sidsteTegning = t;
    }
  }
  requestAnimationFrame(rammetid);
}
function mission() {
  const a = hjemme(),
    o = a.filter((u) => u.art === 'okse').length,
    m = a.length - o;
  const styrker = hær(),
    torv = by.torv;
  const vedByen = styrker.some((u) => u.maal === 16) || by.fod > 0;
  const klar = by.rige.koe[0].length;
  const fri = styrke('vagt').some((u) => u.x > 0);
  const fremme = styrke('faerge').some((u) => u.maal === 20 && u.last === 'folk');
  let trin = 1,
    raad,
    tekst = 'Klar i Sydhavn',
    tal = a.length,
    max = 5,
    forslag;
  if (torv.ejer === 0) {
    trin = 3;
    tekst = 'Næste købmand';
    tal = 30 - næste();
    max = 30;
    raad = by.spærret
      ? 'Bryd blokaden med vagtskibe, så købmanden kan betale told.'
      : 'Du ejer Helsingør. Hold sejlruten åben, indtil købmanden betaler told.';
    if (by.spærret) forslag = styrke('vagt').length ? 'eskorte' : 'vagt';
  } else if (!vedByen && !fremme) {
    if (fri && a.length && havn()) {
      raad = 'Flåden er på vej. Sæt øksekrigere i land, og følg op med mad.';
      forslag = 'folk';
    } else if (!torv.vaern && a.length && o) {
      raad = 'Værnet er nede. Ryk frem med 4 mad for at holde torvet.';
      forslag = 'togt';
    } else if (!o || (o < 3 && m < 2)) {
      raad = by.tal.tab
        ? 'Saml nye øksekrigere og musketerer i Sydhavn.'
        : 'Hverv to øksekrigere og to musketerer i Sydhavn.';
      forslag = o + by.rige.koe[0].filter((j) => j.art === 'okse').length < 3 ? 'okse' : 'musketer';
    } else if (m < 2) {
      raad = 'Hverv musketerer. De kan skyde på både værnet og vagtskibet.';
      forslag = 'musketer';
    } else {
      raad = 'Ryk frem over vadet. En øksekriger tager 4 mad med til torvet.';
      forslag = 'togt';
    }
    if (klar && a.length < 5) {
      const træning = by.rige.koe[0],
        økser = o + træning.filter((j) => j.art === 'okse').length;
      if (økser >= 3 && a.length + klar - økser >= 2) {
        raad = styrke('spejder').some((u) => u.maal === 8)
          ? 'Spejderen holder udkig. Lad de sidste soldater blive færdige.'
          : 'Vent på de sidste soldater. Send spejderen til vadet imens.';
        forslag = styrke('spejder').some((u) => !u.maal) ? 'spejd' : '';
      } else if (økser >= 3) {
        raad =
          a.length + klar - økser === 1
            ? 'Hverv en musketer mere som støtte mod vagtskibet.'
            : 'Hverv to musketerer som støtte mod vagtskibet.';
        forslag = 'musketer';
      }
    }
  } else {
    trin = 2;
    tal = torv.tid;
    tekst = 'Torvet';
    max = 45;
    if (fremme && !by.fod) raad = 'Færgen sejler mod kajen. Lige mange vagtskibe åbner for landgang.';
    else if (!by.fod && !styrker.some((u) => u.art === 'okse' && u.maal === 16)) {
      raad = 'Send øksekrigere. Kun fodfolk kan erobre torvet.';
      forslag = o ? 'togt' : 'okse';
    } else if (torv.vaern) {
      tekst = 'Brud på værnet';
      tal = 12 - torv.vaern;
      max = 12;
      raad = by.syn
        ? 'Bryder værnet. Send flere tropper, hvis hæren tager store tab.'
        : 'Hæren går mod Helsingør. Send spejderen frem for at se forsvaret.';
    } else if (by.fod && by.fod <= by.forsvar) {
      raad = 'Erobringen er nulstillet. Send flere øksekrigere for at få overtal.';
      forslag = o ? 'togt' : 'okse';
    } else if (by.fod && torv.mad === 0) {
      raad = 'Uret står stille. Vælg Færge og send 4 mad til torvet.';
      forslag = 'mad';
    } else if (by.fod && torv.mad < 45 - torv.tid) {
      raad = 'Kun ' + torv.mad + ' s mad tilbage. Send proviant, inden uret går i stå.';
      forslag = 'mad';
    } else if (by.fod) {
      raad =
        by.fod +
        ' mod ' +
        (by.forsvar ?? '?') +
        ' ved torvet. Hold overtallet i ' +
        (45 - tal) +
        ' s mere. Proviant til ' +
        torv.mad +
        ' s.';
    } else raad = 'Få øksekrigerne helt frem. Torvet kræver fodfolk med proviant.';
  }
  if (by.slut !== null) {
    raad = by.grund;
    tekst = 'Kampen er afgjort';
    forslag = '';
  }
  return { trin, raad, tekst, tal, max, forslag };
}
const pris = (i, t) => vare(i) + t;
const kortdata = {
  okse: [
    'Øksekriger',
    '2 træ og 6 mad · 10 s. Fodfolk bryder værnet og holder torvet.',
    0,
    pris(0, 2) + pris(1, 6) + ' · 10 s',
  ],
  musketer: [
    'Musketer',
    '6 mad og 6 sølv · 15 s. Skyder også på skibe. Tæller ikke med på torvet.',
    1,
    pris(1, 6) + pris(3, 6) + ' · 15 s',
  ],
  spejd: ['Spejd', 'Send spejderen til vadet. Herfra ser han helt til Helsingør.', 4, 'Vadet · 3 s'],
  spejdhjem: ['Hent spejder', 'Kald spejderen tilbage til Sydhavn.', 4, 'Sydhavn'],
  spejder: ['Spejder', 'Hverv en ny spejder i vagtstuen.', 4, pris(1, 4) + ' · 8 s'],
  togt: [
    'Ryk frem',
    'Alle klar i Sydhavn går til Helsingør. Én øksekriger bærer mad til 60 sekunder.',
    3,
    pris(1, 4) + ' · 16 s',
  ],
  vagt: ['Vagtskib', 'Beskytter færgen, skyder mod kysten og bryder blokader.', 6, pris(0, 12) + ' · 12 s'],
  faerge: ['Byg færge', 'Plads til to personer, fire mad eller to sild.', 5, pris(0, 10) + ' · 10 s'],
  eskorte: ['Eskorte', 'Send alle vagtskibe mod fjendens kaj og angrib synlige mål.', 3, 'Sundet · 7 s'],
  kaj: ['Hjemkald', 'Send vagtskibene tilbage til Sydhavn.', 6, 'Egen kaj'],
  folk: [
    'Sæt over',
    'Færgen sejler med op til to af de første soldater i Sydhavn og vender tom tilbage.',
    5,
    '1–2 folk · 10 s',
  ],
  mad: [
    'Proviant',
    '4 mad giver 60 sekunders proviant til egne fodfolk. Færgen venter, hvis ingen kan tage imod.',
    2,
    pris(1, 4) + ' · 10 s',
  ],
  sild: [
    'Sælg sild',
    'Sælg sild i handelsbyen for 6 sølv. Sildesalg tæller ikke som told.',
    7,
    pris(4, 2) + ' · 12 s',
  ],
  hjem: ['Vend om', 'Kald færgen hjem med sin nuværende last. Usolgte varer kommer tilbage.', 5, 'Med last'],
  skov: [
    'Til skoven',
    'Send en bonde fra gården til skoven. 8 s gang, derefter 2 træ pr. 5 s. Høsten falder med 2 mad.',
    8,
    '+2 træ / 5 s',
  ],
  gaard: ['Til gården', 'Kald en bonde hjem. Han skal være fremme før næste høst.', 9, '+2 mad / 30 s'],
  lager: ['Lager', 'Se indtægter, arbejdere, produktion og køer.', 2, 'Kø og høst'],
};
const genveje = {
  haer: [
    ['march', 'Uden mad', 'flag'],
    ['retur', 'Hjem', 'hjem'],
  ],
  flaade: [
    ['tilfaerge', 'Færge', 'skib'],
    ['lager', 'Køer', 'book'],
  ],
  faerge: [
    ['tilflaade', 'Flåde', 'skjold'],
    ['lager', 'Køer', 'book'],
  ],
  by: [
    ['journal', 'Journal', 'book'],
    ['tilhaer', 'Hær', 'sværd'],
  ],
};
function kortvalg() {
  return {
    haer: [
      'okse',
      'musketer',
      styrke('spejder').length
        ? styrke('spejder').some((u) => u.maal === 8)
          ? 'spejdhjem'
          : 'spejd'
        : 'spejder',
      'togt',
    ],
    flaade: ['vagt', 'eskorte', 'kaj', 'faerge'],
    faerge: ['folk', 'mad', 'sild', 'hjem'],
    by: ['skov', 'gaard', 'spejder', 'lager'],
  }[menu];
}
function tegnIkon(c, i) {
  const ctx = c.getContext('2d');
  if (i < 4) udsnit(ctx, 'udstyr', i, 0, 0, 128);
  else if (i === 4) {
    ctx.save();
    ctx.translate(57, 123);
    ctx.scale(2.78, 2.78);
    figur(ctx, 'spejder', false, 0, false, false);
    ctx.restore();
  } else if (i < 8) udsnit(ctx, 'skibe', i - 5, 0, 0, 128);
  else {
    const img = el('raadvarer');
    ctx.drawImage(img, (i - 8) * 64, 0, 64, 64, 0, 0, 128, 128);
  }
}
function visMenu() {
  el('tip').hidden = true;
  const o = el('ordrer');
  o.replaceChildren();
  for (const [i, n] of kortvalg().entries()) {
    const [navn, tip, ikon, fakta] = kortdata[n];
    const b = document.createElement('button');
    b.id = n;
    b.className = 'kort';
    b.setAttribute('aria-label', navn + '. ' + tip);
    b.innerHTML =
      '<kbd>' +
      (i + 1) +
      '</kbd><canvas width="128" height="128"></canvas><b>' +
      navn +
      '</b><small>' +
      fakta +
      '</small>';
    b.addEventListener('click', () => udfør(n));
    b.onpointerenter = (e) => {
      if (e.pointerType === 'mouse') {
        tekst('tip', tip);
        el('tip').hidden = false;
      }
    };
    b.onpointerleave = b.onblur = () => (el('tip').hidden = true);
    tegnIkon(b.querySelector('canvas'), ikon);
    o.appendChild(b);
  }
  const s = document.createElement('div');
  s.className = 'smaa';
  for (const [n, t, i] of genveje[menu]) {
    const b = document.createElement('button');
    b.id = 'lille-' + n;
    b.innerHTML = svg(i) + t;
    b.onclick = () => udfør(n);
    s.appendChild(b);
  }
  o.appendChild(s);
}
function udfør(n) {
  if (n.startsWith('til')) vælg(n.slice(3));
  else if (n === 'lager') lager();
  else if (n === 'journal') journal();
  else ordre(n);
}
function vælg(n) {
  if (!bred() || vindue.open) return;
  if (n === 'torv' || n === 'told' || n === 'værn') return status(n);
  if (n === 'vad') n = 'haer';
  menu = n;
  visMenu();
  opdater();
  tegn();
}
function opdater() {
  const r = by.rige;
  tekst('ur', tid(by.frist - by.tid));
  el('frist').classList.toggle('haster', by.tid >= 540);
  tekst('tempo', tempo + '×');
  tekst('beboere', by.plads + r.koe[0].length + '/' + by.loft);
  el('pauseknap')
    .querySelector('use')
    .setAttribute('href', pause ? '#play' : '#pause');
  el('pauseknap').setAttribute('aria-label', pause ? 'Fortsæt' : 'Pause');
  el('satpaa').hidden = !pause;
  el('resultatknap').hidden = by.slut === null;
  tekst('plan', planer.length ? 'Planlagte ordrer · ' + planer.length : '');
  for (let i = 0; i < 6; i++) tekst('vare' + i, r.lager[i]);
  const j = mission();
  tekst('trin', j.trin + ' / 3');
  tekst('raad', j.raad);
  tekst('maaltekst', j.tekst);
  tekst(
    'maaltal',
    by.slut !== null
      ? tid(by.tid)
      : j.trin === 3
        ? næste() + ' s'
        : j.tal + ' / ' + j.max + (j.max === 45 ? ' s' : ''),
  );
  el('maalbar').max = j.max;
  el('maalbar').value = by.slut === 0 ? j.max : j.tal;
  tekst('besoeg', by.slut !== null ? (by.passage.aaben ? '2 sølv' : 'Blokeret') : næste() + ' s');
  tekst(
    'vaern',
    by.torv.ejer === 0 ? 'Din by' : by.torv.vaern ? 'Værn ' + by.torv.vaern : 'Torv ' + by.torv.tid + '/45',
  );
  el('nord').classList.toggle('egen', by.torv.ejer === 0);
  const antal = r.boender.filter((b) => b.skov).length;
  tekst('arbejde', 4 - antal + ' på gårdene');
  const tal = {
    haer: hær().length,
    flaade: styrke('vagt').length,
    faerge: styrke('faerge').length,
    by: r.boender.length,
  };
  for (const b of el('valg').children) {
    const n = b.dataset.menu;
    b.setAttribute('aria-pressed', String(n === menu));
    b.querySelector('b').textContent = tal[n];
  }
  if (kortvalg()[2] !== el('ordrer').children[2]?.id) visMenu();
  const kan = {
    togt: hjemme().some((u) => u.art === 'okse') && r.lager[1] >= 4,
    mad: havn() && r.lager[1] >= 4,
    folk: havn() && hjemme().length > 0,
    sild: havn() && r.lager[4] >= 2,
    hjem: styrke('faerge').some((u) => u.maal !== 0),
    eskorte: styrke('vagt').some((u) => u.maal !== 20),
    kaj: styrke('vagt').some((u) => u.maal !== 0),
    gaard: antal > 0,
    skov: antal < 3 && r.trae > 0,
    okse: r.lager[0] >= 2 && r.lager[1] >= 6 && r.koe[0].length < 4,
    musketer: r.lager[1] >= 6 && r.lager[3] >= 6 && r.koe[0].length < 4,
    vagt: r.lager[0] >= 12 && r.koe[1].length < 4,
    faerge: r.lager[0] >= 10 && r.koe[1].length < 4,
  };
  const anbefalet = {
    haer: j.forslag,
    flaade: kan.eskorte ? 'eskorte' : 'vagt',
    faerge: j.forslag === 'mad' ? 'mad' : 'folk',
    by: 'skov',
  }[menu];
  for (const b of document.querySelectorAll('.kort')) {
    b.dataset.klar = kan[b.id] === false ? 'nej' : 'ja';
    b.classList.toggle('valgt', anbefalet === b.id && kan[b.id] !== false);
  }
  const køer = el('koeer');
  køer.hidden = r.koe.every((q) => !q.length);
  køer.replaceChildren();
  for (const [i, q] of r.koe.entries()) {
    if (!q.length) continue;
    const job = q[0],
      b = document.createElement('button');
    b.innerHTML =
      svg(i ? 'skib' : 'sværd') +
      typer[job.art] +
      ' · ' +
      job.rest +
      ' s' +
      (q.length > 1 ? ' &nbsp; +' + (q.length - 1) : '') +
      '<progress max="' +
      job.tid +
      '" value="' +
      (job.tid - job.rest) +
      '"></progress>';
    b.onclick = lager;
    køer.appendChild(b);
  }
}
function dialog(t, indhold, knapper = [['Tilbage til kampen']]) {
  tekst('dialogtitel', t);
  el('broed').innerHTML = indhold;
  el('svar').replaceChildren();
  el('tip').hidden = true;
  for (const [navn, fn] of knapper) {
    const b = document.createElement('button');
    b.textContent = navn;
    if (!el('svar').childElementCount) b.className = 'primær';
    b.onclick = () => {
      vindue.close();
      fn?.();
    };
    el('svar').appendChild(b);
  }
  if (!vindue.open) vindue.showModal();
  vindue.scrollTop = 0;
  el('luk').focus({ preventScroll: true });
}
function hjælp() {
  dialog(
    'Hold Helsingør',
    [
      '<p>Du er blå og begynder i Sydhavn. Tiden starter med din første ordre. Få <strong>2 sølv i told</strong> fra den neutrale købmand inden 10 minutter.</p>',
      '<p><strong>1 · Bryd værnet.</strong> Hverv to øksekrigere og to musketerer under Hær. Send spejderen til vadet. Når alle fem soldater står klar, vælg Ryk frem. De bruger 16 sekunder på turen og tager 4 mad med.</p>',
      '<p><strong>2 · Hold torvet.</strong> Hav flere øksekrigere end fjenden i 45 sekunder. Uafgjort nulstiller uret. Mangler du mad, går uret i stå. En portion rækker 60 sekunder, også mens I kæmper.</p>',
      '<p><strong>3 · Åbn sundet.</strong> En ny købmand forsøger passage hvert 30. sekund. Flere fjendtlige vagtskibe end egne ved kajen blokerer turen. Du kan vinde ved præcis 10:00.</p>',
      '<p><strong>Alternativ landgang.</strong> Sæt en bonde i skoven under Byen. Byg to vagtskibe under Flåde og send dem først. Færgen sejler to soldater, fire mad eller to sild ad gangen. Den vender selv hjem. Sild sælges for 6 sølv og giver ingen told.</p>',
      '<p>Tryk på kortet for at undersøge steder og enheder. Træk eller brug pilene til at flytte kortet, når du har zoomet ind. Zoom med to fingre, hjul eller + og −. Enter nulstiller kortet. Vælg en menu med Q, W, E eller R, og brug 1–4 til ordrer. Mellemrum sætter på pause. H åbner hjælpen.</p>',
      '<p>Dette er et fiktivt slag i renæssancen. Kortets afstande og toldregler er tilpasset spillet.</p>',
    ].join(''),
  );
}
function lager() {
  const r = by.rige;
  let s = '<table><tr><th>Vare</th><th>Lager</th><th>Ændring · ' + Math.min(60, by.tid) + ' s</th></tr>';
  r.lager.forEach((v, i) => {
    const d = v - historik[Math.max(0, by.tid - 60)][i];
    s += '<tr><td>' + varer[i] + '</td><td>' + v + '</td><td>' + (d > 0 ? '+' : '') + d + '</td></tr>';
  });
  const skov = r.boender.filter((b) => b.skov && !b.vej).length,
    gaarde = r.boender.filter((b) => !b.skov && !b.vej).length;
  s +=
    '</table><p>Gårde i drift <strong>' +
    gaarde +
    '/4</strong> · Næste høst om ' +
    næste() +
    ' s<br>Skov <strong>' +
    skov +
    '/3</strong> · ' +
    r.trae +
    ' træ tilbage · ' +
    (4 - skov - gaarde) +
    ' på vej</p>';
  s +=
    '<p>' +
    by.plads +
    ' personer og ' +
    r.koe[0].length +
    ' reserverede pladser af ' +
    by.loft +
    '. Forsørgelse koster ' +
    Math.ceil(by.plads / 4) +
    ' mad om ' +
    (60 - (by.tid % 60)) +
    ' s.</p>';
  if (r.sult) s += '<p>For lidt mad ved sidste betaling. Ny uddannelse kræver et fuldt betalt minut.</p>';
  for (const [i, q] of r.koe.entries()) {
    s += '<strong>' + (i ? 'Værft' : 'Vagtstue') + ' · ' + q.length + ' / 4</strong>';
    if (!q.length) s += '<p>Ingen bestillinger.</p>';
    for (const [j, l] of q.entries())
      s +=
        '<button class="post" data-aflys="' +
        (i * 4 + j) +
        '">' +
        typer[l.art] +
        ' · ' +
        l.rest +
        ' s <span>Aflys ' +
        (l.rest === l.tid ? 'med' : 'uden') +
        ' refusion</span></button>';
  }
  dialog('Lager og køer', s, [['Tilbage'], ['Journal', journal]]);
  for (const b of document.querySelectorAll('[data-aflys]'))
    b.onclick = () => {
      vindue.close();
      ordre('aflys', +b.dataset.aflys);
    };
}
function journal() {
  const nyt = by.log
    .slice()
    .reverse()
    .map(([t, s]) => '<p><strong>' + tid(t) + '</strong> · ' + s + '</p>')
    .join('');
  const spor = by.spor.map((s) => '<p>Sidst set ved ' + tid(s.tid) + ' · ' + typer[s.art] + '</p>').join('');
  dialog('Kampjournal', nyt + spor || '<p>Ingen hændelser endnu.</p>');
}
function status(n) {
  const b = by.torv;
  if (n === 'værn') {
    dialog(
      'Helsingørs værn',
      '<p>Værnet har <strong>' +
        by.torv.vaern +
        ' af 12 liv</strong>. Med et intakt værn får forsvarerne på torvet 1 ekstra dækning. Uret starter først, når værnet er brudt.</p><p>Musketerer og vagtskibe kan angribe fra afstand. Øksekrigere angriber i nærkamp og kan besætte torvet.</p>',
      [['Tilbage'], ['Se torvet', () => status('torv')]],
    );
  } else if (n === 'torv') {
    const navn = b.ejer ? 'Rød garnison' : 'Blå garnison';
    dialog(
      'Helsingør',
      '<p><strong>' +
        navn +
        '</strong> · Værn ' +
        b.vaern +
        '/12</p><p>Fodfolk ved torvet, blå mod rød &nbsp; <strong>' +
        by.fod +
        ' mod ' +
        (by.forsvar ?? 'ukendt') +
        '</strong></p><p>Erobring ' +
        b.tid +
        '/45 s · Proviant ' +
        b.mad +
        ' s</p><p>' +
        (by.syn
          ? 'Fjendtlige skibe ved kajen kan ramme tropper på torvet. Musketerer kan skyde tilbage.'
          : 'Send din spejder til vadet for at se fjendens tropper.') +
        '</p><p>Med flere øksekrigere end forsvareren kan du erobre byen, når værnet er faldet. Sæt mad i land, hvis uret står stille.</p>',
      [
        ['Hær', () => vælg('haer')],
        ['Færge', () => vælg('faerge')],
      ],
    );
  } else {
    const p = by.passage;
    dialog(
      'Øresundstold',
      '<p>Næste købmand om <strong>' +
        næste() +
        ' s</strong>. En åben passage betaler 2 sølv til ejeren af Helsingør. Ved lige mange vagtskibe er kajen åben.</p><p>' +
        (p
          ? 'Tur ' +
            p.tur +
            ' ved ' +
            tid(p.tid) +
            ' · ' +
            (!p.aaben ? 'Blokeret' : p.ejer ? 'Rød modtog 2 sølv.' : 'Blå modtog 2 sølv.')
          : 'Ingen passager endnu.') +
        '</p><p>Den neutrale købmand kommer uafhængigt af dit lager. Dine egne leveringer til handelsbyen og den fritagne partner Lübeck tæller aldrig med. Aftalen er en del af scenariet.</p>',
      [['Tilbage'], ['Flåde', () => vælg('flaade')]],
    );
  }
}
function resultat() {
  const v = by.slut === 0,
    t = by.tal;
  const grund = by.grund + ' <strong>' + tid(by.tid) + '</strong>';
  const trin = [
    ['Værnet faldt', t.brud ? tid(t.brud) : '—'],
    ['Byen skiftede ejer', by.torv.skift ? tid(by.torv.skift) : '—'],
    ['Leveret proviant', t.leveret * 4 + ' mad'],
    ['Mistet høst', t.hoesttab + ' mad'],
    ['Tabte soldater og skibe', t.tab + ' / ' + t.skibstab],
    ['Øresundstold', t.told + ' sølv'],
  ];
  dialog(
    v ? 'Sejr ved sundet' : 'Tiden er gået',
    '<p>' +
      grund +
      '</p><table>' +
      trin.map(([a, b]) => '<tr><td>' + a + '</td><td>' + b + '</td></tr>').join('') +
      '</table>',
    [['Spil igen', start], ['Se kortet'], ['Danernes Krønike', krønike]],
  );
}
// Frivilligt opslag efter kampen, baseret på den lokale kildeopgave H08.
function krønike() {
  dialog(
    'Hvornår begyndte tolden?',
    '<p><strong>Danernes Krønike · H08</strong></p>' +
      '<p>Historikere fører opkrævningen ved Krogen i Helsingør tilbage til omkring 1429. I Rigsarkivets liste begynder toldregnskaberne i 1497.</p>' +
      '<details><summary>Kan begge årstal være rigtige?</summary>' +
      '<p>Ja. Det første årstal gælder opkrævningen. Det andet fortæller, hvor langt den viste række af regnskaber går tilbage. Der kan have været betalinger før den første bevarede post.</p></details>' +
      '<p><strong>I spillet</strong> får ejeren to af seks sølv ved en åben passage. Beløbet og købmandens faste rejsetider er vores spilregler.</p>' +
      '<p><small>Kilder &nbsp;·&nbsp; Lex, Sundtolden &nbsp;·&nbsp; Rigsarkivet, Arkivalieronline, Øresundstoldregnskab.</small></p>',
    [['Se resultat', resultat], ['Se kortet']],
  );
}
function igen() {
  if (by.slut !== null) return start();
  dialog('Begynd forfra?', '<p>Den nuværende kamp går tabt.</p>', [['Fortsæt kampen'], ['Ny kamp', start]]);
}
function undersøg(x, y) {
  const fund = steder
    .filter((v) => Math.hypot(v.x - x, v.y - y) < v.r)
    .sort((a, b) => Math.hypot(a.x - x, a.y - y) - Math.hypot(b.x - x, b.y - y))[0];
  if (fund) {
    const u = fund.u;
    if (u.art === 'lærd') {
      sig('Lærd · Holder regnskab i Sydhavn. Tæller ikke på torvet.');
      return;
    }
    if (!u.ejer) vælg(u.art === 'faerge' ? 'faerge' : u.art === 'vagt' ? 'flaade' : 'haer');
    const hvor = u.venter
      ? ' · Venter ved kajen'
      : u.last === 'mad'
        ? ' · Medbringer 4 mad'
        : u.last === 'folk'
          ? ' · Tropper om bord'
          : '';
    sig((u.ejer ? 'Fjendtlig ' : '') + typer[u.art] + ' · ' + u.liv + '/' + liv[u.art] + ' liv' + hvor);
    return;
  }
  const [a, b] = verden(x, y);
  if (a > 0.66 && b < 0.58) status(b < 0.33 ? 'værn' : 'torv');
  else if (a < 0.165) vælg('by');
  else if (a < 0.34 && b < 0.53) vælg('haer');
  else if (b < 0.6) vælg('faerge');
  else vælg('haer');
}
const pegere = new Map();
let træk = 0,
  afstand = 0,
  basis = 1;
function xy(e, c = kort) {
  const b = c.getBoundingClientRect();
  return [e.clientX - b.left, e.clientY - b.top];
}
function spænd() {
  const [a, b] = [...pegere.values()];
  return [Math.hypot(a[0] - b[0], a[1] - b[1]), (a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
}
kort.onpointerdown = (e) => {
  if (e.button !== 0 || !bred()) return;
  kort.setPointerCapture(e.pointerId);
  pegere.set(e.pointerId, xy(e));
  if (pegere.size === 1) træk = 0;
  else {
    træk = 20;
    afstand = Math.max(spænd()[0], 1);
    basis = zoom;
  }
};
kort.onpointermove = (e) => {
  const [x, y] = xy(e),
    p = pegere.get(e.pointerId);
  if (!p) return;
  pegere.set(e.pointerId, [x, y]);
  if (pegere.size > 1) {
    const [a, b, c] = spænd();
    forstoer((basis * a) / afstand, b, c);
  } else {
    træk += Math.hypot(x - p[0], y - p[1]);
    if (træk > 5) flytKamera(kx + (p[0] - x) / (w * zoom), ky + (p[1] - y) / (h * zoom));
  }
};
kort.onpointerup = (e) => {
  if (pegere.delete(e.pointerId) && træk < 6) undersøg(...xy(e));
};
kort.onlostpointercapture = kort.onpointercancel = (e) => pegere.delete(e.pointerId);
kort.oncontextmenu = (e) => {
  e.preventDefault();
  const [x, y] = verden(...xy(e));
  if (x > 0.64) ordre(menu === 'flaade' ? 'eskorte' : menu === 'faerge' ? 'folk' : 'togt');
  else if (x < 0.31)
    ordre(menu === 'flaade' ? 'kaj' : menu === 'faerge' ? 'hjem' : menu === 'by' ? 'skov' : 'retur');
  else if (y > 0.66) ordre('spejd');
};
kort.onwheel = (e) => {
  e.preventDefault();
  forstoer(zoom - Math.sign(e.deltaY) * 0.25, ...xy(e));
};
function kig(e) {
  if (zoom <= 1) forstoer(1.75);
  const [x, y] = xy(e, mini);
  flytKamera(x / mini.clientWidth, y / mini.clientHeight);
}
mini.onpointerdown = (e) => {
  mini.setPointerCapture(e.pointerId);
  kig(e);
};
mini.onpointermove = (e) => {
  if (mini.hasPointerCapture(e.pointerId)) kig(e);
};
document.onkeydown = (e) => {
  if (!bred() || vindue.open || e.altKey || e.ctrlKey || e.metaKey) return;
  const t = e.key.toLowerCase();
  if (e.repeat && !t.startsWith('arrow')) return;
  const faner = ['q', 'w', 'e', 'r'];
  if (faner.includes(t)) vælg(['haer', 'flaade', 'faerge', 'by'][faner.indexOf(t)]);
  else if (['1', '2', '3', '4'].includes(t)) udfør(kortvalg()[Number(t) - 1]);
  else if (t === ' ') sætPause();
  else if (t === 'h' || t === '?') hjælp();
  else if (t === 'escape') {
    planer = [];
    opdater();
    el('tip').hidden = true;
    el('besked').hidden = true;
  } else if (t === 'enter' && document.activeElement?.tagName !== 'BUTTON') nulstil();
  else if (t === '+' || t === '=') forstoer(zoom + 0.25);
  else if (t === '-') forstoer(zoom - 0.25);
  else if (t.startsWith('arrow'))
    flytKamera(
      kx + (((t === 'arrowright') - (t === 'arrowleft')) * 0.12) / zoom,
      ky + (((t === 'arrowdown') - (t === 'arrowup')) * 0.12) / zoom,
    );
  else return;
  e.preventDefault();
};
async function klar() {
  el('vendland').src = el('land').src;

  await Promise.all(['land', 'skibe', 'udstyr', 'raadvarer'].map((id) => el(id).decode()));
  start();
  format();
  for (const b of document.querySelectorAll('[data-menu]')) b.onclick = () => vælg(b.dataset.menu);
  klik('resultatknap', resultat);
  klik('varer', lager);
  klik('pauseknap', sætPause);
  klik('satpaa', sætPause);
  klik('tempo', () => {
    tempo = tempo === 8 ? 1 : tempo * 2;
    opdater();
  });
  klik('igen', igen);
  klik('hjaelp', hjælp);
  klik('plus', () => forstoer(zoom + 0.25));
  klik('minusknap', () => forstoer(zoom - 0.25));
  klik('midt', nulstil);
  vindue.addEventListener('close', () => {
    senest = performance.now();
  });
  window.addEventListener('resize', format);
  document.addEventListener('visibilitychange', () => {
    senest = performance.now();
  });
  el('venter').hidden = true;
  requestAnimationFrame(rammetid);
}
el('varer').innerHTML = varer
  .map((v, i) => '<span title="' + v + '">' + vare(i) + '<b id="vare' + i + '"></b></span>')
  .join('');
klar().catch((e) => {
  tekst('venter', 'Kunne ikke åbne spillet. Gem hele filen, og åbn den i en browser.');
  throw e;
});
