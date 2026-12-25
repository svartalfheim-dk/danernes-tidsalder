// Klientens ur bestemmer kun, hvornår Rust får lov at tage næste hele skridt.
const navne = ['Asger', 'Sigrid', 'Toke', 'Inge'],
  varer = ['Træ', 'Mad', 'Sten', 'Sølv', 'Sild', 'Øl'];
const dialog = el('vindue'),
  hastigheder = [1, 2, 4],
  grupper = new Map();
const vaelgAlle = () => by.folk.filter((b) => valg & (1 << (b.id - 1)));
const placering = (i) => (i % 2) * 100 + '% ' + Math.floor(i / 2) * 100 + '%';
const ur = (t) => String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0');
const pris = (antal, sek) => '<i class="vare"></i>' + antal + ' · ' + sek + ' s';
const skriv = (id, tekst) => (el(id).textContent = tekst);
const klik = (id, fn) => el(id).addEventListener('click', fn);
let spil, by, valg, nr, fart, resttid, sidst, beskedUdlob, infoFor, modalsvar;
let lagerhistorik = [],
  sidstTegnet = -100;
function start() {
  if (spil) spil.free();
  spil = new wasm_bindgen.Spil();
  nr = 0;
  valg = 1;
  fart = 0;
  resttid = 0;
  sidst = performance.now();
  tidAnimation = 0;
  grupper.clear();
  lagerhistorik = [];
  forrigeMini = '';
  ramme = null;
  flyt = null;
  el('besked').hidden = true;
  el('gevinst').classList.remove('vis');
  fjernInfo();
  laes();
  opdater();
  format();
  nulstil();
  tegn();
}
function laes() {
  by = JSON.parse(spil.laes());
  lagerhistorik[by.tid % 61] = by.lager;
}
function sig(tekst) {
  el('besked').hidden = false;
  skriv('besked', tekst);
  beskedUdlob = performance.now() + 2650;
}
function job(b) {
  if (b.job === 'skov')
    return 'Henter træ · ' + (b.vej < 4 ? 4 - b.vej + ' s til skov' : 5 - b.aktiv + ' s til +2');
  if (b.job === 'hjem') return 'På vej hjem · ' + b.vej + ' s';
  if (b.job === 'bygger') return 'Bygger havn · ' + (12 - by.havn) + ' s';
  return b.vej === 0 ? 'Ledig i Sydhavn' : b.vej === 4 ? 'Ledig i skoven' : 'Ledig på stien';
}
function vaelg(mask, flere = false) {
  const ny = flere ? valg ^ mask : mask;
  if (ny === 0) return;
  valg = ny;
  opdater();
}
function raad() {
  const tra = by.lager[0],
    antal = by.folk.filter((b) => b.job === 'skov').length;
  let trin = 1,
    tekst,
    navn = 'Træ til havnen',
    tal = tra,
    max = 12,
    enhed = '';
  if (by.vundet) {
    trin = 3;
    tekst = 'Sydhavn har sin første færge. Du klarede opgaven på ' + ur(by.tid) + '.';
    navn = 'Færge søsat';
    tal = max = 1;
  } else if (by.koe.length) {
    trin = 3;
    tekst = 'Skibsbyggerne gør færgen klar til søsætning.';
    navn = 'Færge i kø · 1/4';
    tal = by.koe[0];
    max = 10;
    enhed = ' s';
  } else if (by.havn === 12) {
    trin = 3;
    navn = 'Træ til færgen';
    max = 10;
    tekst =
      tra >= 10
        ? 'Bestil en færge i den nye havn. Den er klar efter 10 sekunder.'
        : tra + by.skov < 10
          ? 'Der er for lidt træ tilbage. Start forfra for at prøve igen.'
          : antal
            ? 'Havnen er klar. Saml ' + (10 - tra) + ' træ mere til den første færge.'
            : 'Send en bonde efter træ til den første færge.';
  } else if (by.havn !== null) {
    trin = 2;
    navn = 'Havnen bygges';
    tal = by.havn;
    enhed = ' s';
    tekst =
      tra < 10
        ? 'Bygmesteren er i gang. Saml imens 10 træ til færgen.'
        : 'Du har træ nok til færgen. Bestil den, når havnen er klar.';
  } else if (tra >= 12) {
    trin = 2;
    tekst = spil.vurder('havn', 0).includes('hjem')
      ? 'Send en bonde hjem til byen for at bygge havnen.'
      : 'Byg havnen på stranden. En ledig bonde tager opgaven.';
  } else if (antal === 0) {
    tekst = by.startet
      ? 'Vælg en bonde, og send den til skoven for at hente mere træ.'
      : 'Send en bonde til skoven for at samle træ til havnen.';
  } else {
    tekst =
      antal === 3
        ? 'Alle tre skovpladser er i brug. Byg havnen, når du har 12 træ.'
        : 'Vælg endnu en bonde, og brug Hent træ for at samle hurtigere.';
  }
  skriv('trin', trin + ' / 3');
  skriv('vejledning', tekst);
  skriv('maalnavn', navn);
  skriv('tal', tal + ' / ' + max + enhed);
  el('maalbar').max = max;
  el('maalbar').value = tal;
}
function havnetekst() {
  let titel = by.havn === null ? 'Havnegrund' : by.havn < 12 ? 'Byggeplads' : 'Havn';
  if (h <= 620) {
    if (by.havn !== null && by.havn < 12) titel = 'Havn · ' + (12 - by.havn) + ' s';
    if (by.koe.length) titel = 'Kø 1/4 · ' + (10 - by.koe[0]) + ' s';
  }
  skriv('havnnavn', titel);
}
function opdater() {
  const valgte = vaelgAlle(),
    b = valgte[0],
    samlet = valgte.length > 1;
  const besk = by.koe.length > 0,
    byg = by.havn !== null && by.havn < 12;
  const ledige = by.folk.filter((f) => f.job === 'ledig').length;
  el('varer')
    .querySelectorAll('b')
    .forEach((v, i) => {
      v.textContent = by.lager[i];
    });
  el('befolkning').title = '4 bønder · ' + ledige + ' ledige · plads til 12';
  document.querySelector('time').textContent = ur(by.tid);
  skriv('rest', by.skov);
  skriv('navn', samlet ? valgte.length + ' bønder' : navne[b.id - 1] + ' · Bonde');
  skriv(
    'job',
    samlet
      ? valgte.every((f) => b.job === f.job)
        ? b.job === 'skov'
          ? 'Henter træ'
          : b.job === 'ledig'
            ? 'Ledige'
            : 'På vej'
        : 'Forskellige opgaver'
      : job(b),
  );
  el('portraet').style.setProperty('--plads', placering(b.id - 1));
  by.folk.forEach((f, i) => {
    const btn = el('bonde' + f.id);
    btn.setAttribute('aria-pressed', String(!!(valg & (1 << i))));
    btn.title = navne[i] + ' · ' + job(f) + ' (' + f.id + ')';
    btn.dataset.aktiv = f.job !== 'ledig';
  });
  skriv('tempo', hastigheder[fart] + '×');
  el('pauseknap')
    .querySelector('use')
    .setAttribute('href', by.pause ? '#play' : '#pause');
  el('pauseknap').setAttribute('aria-label', by.pause ? 'Fortsæt' : 'Pause');
  el('satpaa').hidden = !by.pause;
  havnetekst();
  el('produktion').hidden = (!byg && !besk) || by.vundet;
  if (!el('produktion').hidden) {
    const t = byg ? by.havn : by.koe[0],
      max = byg ? 12 : 10;
    skriv('arbejdstid', (byg ? 'Havn' : 'Færge · 1/4') + ' · ' + (max - t) + ' sek.');
    el('arbejdsbar').max = max;
    el('arbejdsbar').value = t;
  }
  el('havnpris').innerHTML = byg ? 12 - by.havn + ' s tilbage' : by.havn === 12 ? 'Færdig' : pris(12, 12);
  el('faergepris').innerHTML = by.vundet ? 'Søsat' : besk ? 10 - by.koe[0] + ' s tilbage' : pris(10, 10);
  el('faerge').querySelector('b').textContent = besk && !by.vundet ? 'Afbestil' : 'Byg færge';
  for (const id of ['skov', 'havn', 'faerge']) {
    const grund = besk && id === 'faerge' ? '' : spil.vurder(id, valg);
    el(id).dataset.fejl = !!grund;
    el(id).dataset.valg =
      !grund &&
      !besk &&
      !by.vundet &&
      (id === 'havn' || id === 'faerge' || (id === 'skov' && by.lager[0] < (by.havn === null ? 12 : 10)));
  }
  raad();
  if (infoFor) visInfo(infoFor);
}
function visInfo(id) {
  const beskrivelser = {
    skov: ['Hent træ · T', 'Op til 3 bønder. 4 sekunder fra byen, derefter 2 træ pr. 5 sekunder.'],
    havn: ['Byg havn · B', '12 træ og én ledig bonde i byen. Kajen er klar efter 12 sekunder.'],
    faerge: by.koe.length
      ? ['Afbestil færge', 'Tilbagebetaling inden første arbejdssekund.']
      : ['Byg færge · F', '10 træ og en færdig havn. Søsætningen tager 10 sekunder og afslutter opgaven.'],
    hjem: ['Gå hjem · H', 'Gå tilbage til Sydhavn. Uafsluttet arbejde går tabt.'],
    stop: ['Stop · S', 'Stands på stedet. Uafsluttet arbejde går tabt.'],
  };
  if (!beskrivelser[id]) return;
  infoFor = id;
  const [titel, tekst] = beskrivelser[id],
    fejl = by.koe.length && id === 'faerge' ? '' : spil.vurder(id, valg);
  skriv('infotitel', titel);
  skriv('infotekst', tekst + (fejl ? ' ' + fejl + '.' : ''));
  el('info').hidden = false;
}
function fjernInfo() {
  el('info').hidden = true;
  infoFor = null;
}
function ordre(type) {
  if (dialog.open || hoejformat()) return;
  if (by.vundet) return gennemfoert();
  fjernInfo();
  if (type === 'faerge' && by.koe.length && !by.vundet) {
    if (by.pause) return sig('Fortsæt spillet først');
    return vindue(
      'Afbestil færgen?',
      by.koe[0] === 0
        ? 'Du får alle 10 træ tilbage.'
        : 'Arbejdet er begyndt. De 10 træ bliver brugt, selv om du afbestiller.',
      'Afbestil',
      () => ordre('afbestil'),
      'Behold færgen',
    );
  }
  const fejl = spil.ordre(++nr, type, type === 'afbestil' ? 0 : valg);
  if (fejl) return sig(fejl);
  const startet = by.startet;
  laes();
  opdater();
  tegn();
  if (type === 'pause' || !startet) sidst = performance.now();
  el('besked').hidden = true;
  const svar = {
    skov: 'Henter træ',
    havn: 'Havnen bygges · 12 træ betalt',
    faerge: 'Færge bestilt · 10 træ betalt',
    stop: 'Stoppet',
    hjem: 'På vej hjem',
    afbestil: 'Færgen er afbestilt',
  };
  if (svar[type]) sig(svar[type]);
}
function vindue(overskrift, indhold, ja, fn, nej = 'Tilbage') {
  fjernInfo();
  modalsvar = fn;
  dialog.classList.toggle('vundet', by.vundet && !!ja);
  dialog.querySelector('h2').textContent = overskrift;
  el('indhold').innerHTML = indhold;
  skriv('luk', nej);
  el('ja').hidden = !ja;
  skriv('ja', ja);
  dialog.showModal();
}
function gennemfoert() {
  el('besked').hidden = true;
  vindue(
    'Færgen er søsat',
    '<p>Den første færge ligger nu ved kajen i Sydhavn.</p><p><b>' +
      ur(by.tid) +
      '</b> spilletid &nbsp; · &nbsp; <b>' +
      (60 - by.skov) +
      '</b> træ hentet</p><p>»Så mangler vi bare nogen, der kan huske, hvor vi lagde årerne.«</p>',
    'Spil igen',
    start,
    'Se havnen',
  );
}
function hjaelp() {
  vindue(
    'Fra skov til skib',
    '<p><b>1. Hent træ</b> med den valgte bonde. Der er plads til tre i skoven. Vælg flere med Skift eller ved at trække en ramme.</p><p><b>2. Byg havn</b> for 12 træ. En ledig bonde i Sydhavn bygger den. Brug Hjem, hvis alle er ude.</p><p><b>3. Byg færge</b> for 10 træ. Du vinder, når den ligger ved kajen.</p><p>Vælg bønder med <b>1–4</b> eller portrætterne. Brug <b>T, B, F</b> eller højreklik på målet. <b>S</b> stopper arbejdet, og <b>H</b> sender bonden hjem.</p><p>Knib med to fingre, brug hjulet eller tryk på <b>+/−</b> for at zoome. Brug pile, minikort, en finger eller midterknappen til at flytte kortet. <b>Enter</b> viser byen. <b>Mellemrum</b> sætter på pause. <b>X</b> skifter tempo.</p>',
    'Start forfra',
    ny,
    'Tilbage til spillet',
  );
}
function ny() {
  if (!by.startet || by.vundet) return start();
  vindue('Start forfra?', 'Din nuværende by bliver erstattet af en ny.', 'Start forfra', start, 'Fortsæt');
}
function tempo() {
  fart = (fart + 1) % 3;
  opdater();
}
function placeringGevinst() {
  const g = el('gevinst'),
    [x, y] = skaerm(404, 419);
  g.style.left = afgraens(x, 52, w - 58) + 'px';
  g.style.top = afgraens(y, topkant + 25, bundkant - 43) + 'px';
}
function gevinst(n) {
  const g = el('gevinst');
  placeringGevinst();
  g.textContent = '+' + n + ' træ';
  g.classList.remove('vis');
  void g.offsetWidth;
  g.classList.add('vis');
}
function frame(nu) {
  const delta = Math.max(0, Math.min((nu - sidst) / 1000, 1));
  sidst = nu;
  if (hoejformat()) return requestAnimationFrame(frame);
  if (w !== innerWidth || h !== innerHeight) {
    format();
    return requestAnimationFrame(frame);
  }
  if (nu > beskedUdlob) el('besked').hidden = true;
  if (!dialog.open && !by.pause && !by.vundet && !document.hidden) {
    tidAnimation += delta * Math.sqrt(hastigheder[fart]);
    if (by.startet) {
      resttid += delta * hastigheder[fart];
      while (resttid >= 1 && !by.vundet) {
        resttid -= 1;
        const lager = by.lager[0],
          havn = by.havn;
        spil.tik();
        laes();
        opdater();
        if (by.lager[0] > lager) gevinst(by.lager[0] - lager);
        if (havn !== 12 && by.havn === 12) sig('Havnen er klar');
        if (by.vundet) {
          resttid = 0;
          nulstil();
          centrer(1305, 505);
          tegn();
          gennemfoert();
        }
      }
    }
  }
  if (nu - sidstTegnet >= 1000 / 45 || flyt) {
    tegn();
    sidstTegnet = nu;
  }
  requestAnimationFrame(frame);
}

function maal(id) {
  if (by.vundet) return gennemfoert();
  if (id === 'skov') ordre('skov');
  if (id === 'hus') ordre('hjem');
  if (id === 'havn') {
    if (by.koe.length) sig('Færgen er klar om ' + (10 - by.koe[0]) + ' sekunder');
    else if (by.havn !== null && by.havn < 12) sig('Havnen er klar om ' + (12 - by.havn) + ' sekunder');
    else ordre(by.havn === null ? 'havn' : 'faerge');
  }
}
function peg(x, y) {
  const [u, v] = lokalt(x, y);
  let afstand = Infinity,
    bonde = 0;
  folkXY.forEach(([a, b], i) => {
    const [sx, sy] = skaerm(a, b),
      r = Math.max(16, 35 * skala());
    const d = Math.hypot(sx - x, (sy - y - r) * 0.67);
    if (d < afstand && d < r * 1.12) {
      afstand = d;
      bonde = 1 << i;
    }
  });
  if (bonde) return bonde;
  if (u >= 0 && u < 400 && v > 150 && v < 620) return 'skov';
  if (u > 500 && u < 1100 && v > 110 && v < 445) return 'hus';
  if (u > 1140 && u < 1510 && v > 370 && v < 680) return 'havn';
  return null;
}
function inspicer(id) {
  if (id === 'skov')
    sig(
      'Skov · ' + by.skov + ' træ · ' + by.folk.filter((b) => b.job === 'skov').length + '/3 pladser i brug',
    );
  if (id === 'hus') sig('Langhus · ' + by.folk.filter((b) => b.job === 'ledig').length + ' ledige bønder');
  if (id === 'havn')
    sig(
      by.havn === null
        ? 'Havnegrund · 12 træ · 12 sekunder'
        : by.havn < 12
          ? 'Havn under opførelse'
          : 'Havn · ' + by.koe.length + '/4 køpladser i brug',
    );
}
function kortinput() {
  el('spillefelt').addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      zoom(-Math.sign(e.deltaY), e.clientX, e.clientY);
    },
    { passive: false },
  );
  el('spillefelt').oncontextmenu = (e) => e.preventDefault();
  document.querySelectorAll('.sted').forEach((sted) => {
    sted.onclick = () => maal(sted.dataset.sted);
    sted.oncontextmenu = (e) => {
      e.preventDefault();
      maal(sted.dataset.sted);
    };
  });
  function toFingre() {
    const [[a, b], [c, d]] = fingre.values();
    return { x: (a + c) / 2, y: (b + d) / 2, afstand: Math.max(1, Math.hypot(a - c, b - d)) };
  }
  verden.onpointerdown = (e) => {
    if (e.pointerType === 'touch') {
      fingre.set(e.pointerId, [e.clientX, e.clientY]);
      verden.setPointerCapture(e.pointerId);
      if (fingre.size === 2) {
        const { x, y, afstand } = toFingre();
        knib = { afstand, z: camera.z, anker: lokalt(x, y) };
        flyt = ramme = null;
      }
      if (fingre.size > 1) return;
    }
    if (flyt) return;
    const x = e.clientX,
      y = e.clientY;
    flyt = {
      x,
      y,
      px: camera.x,
      py: camera.y,
      id: e.pointerId,
      pan: e.button === 1 || e.pointerType === 'touch' || e.altKey,
      traek: false,
    };
    verden.setPointerCapture(e.pointerId);
  };
  verden.onpointermove = (e) => {
    const x = e.clientX,
      y = e.clientY;
    if (fingre.has(e.pointerId)) {
      fingre.set(e.pointerId, [x, y]);
      if (knib && fingre.size >= 2) {
        const nu = toFingre();
        camera.z = afgraens(Math.round((4 * knib.z * nu.afstand) / knib.afstand) / 4, 0.5, 3);
        centrer(knib.anker[0] - (nu.x - w / 2) / skala(), knib.anker[1] - (nu.y - centrum) / skala());
        return;
      }
    }
    if (!flyt) {
      verden.style.cursor = peg(x, y) ? 'pointer' : 'default';
      return;
    }
    if (e.pointerId !== flyt.id) return;
    if (Math.hypot(x - flyt.x, y - flyt.y) < 6 && !flyt.traek) return;
    flyt.traek = true;
    if (flyt.pan) centrer(flyt.px + (flyt.x - x) / skala(), flyt.py + (flyt.y - y) / skala());
    else ramme = [flyt.x, flyt.y, x, y];
  };
  verden.onpointercancel = () => {
    flyt = ramme = knib = null;
    fingre.clear();
  };
  verden.onpointerup = (e) => {
    fingre.delete(e.pointerId);
    if (knib) {
      if (fingre.size < 2) knib = null;
      return;
    }
    if (!flyt || flyt.id !== e.pointerId) return;
    const x = e.clientX,
      y = e.clientY;
    if (ramme) {
      let gruppe = 0;
      folkXY.forEach(([a, b], i) => {
        const [u, v] = skaerm(a, b - 32);
        if ((u - x) * (u - flyt.x) <= 0 && (v - y) * (v - flyt.y) <= 0) gruppe |= 1 << i;
      });
      if (gruppe) vaelg(gruppe, e.shiftKey);
    } else if (!flyt.traek && e.button !== 1) {
      const o = peg(x, y);
      if (typeof o === 'number') vaelg(o, e.shiftKey);
      else if (o && (e.button === 2 || e.pointerType === 'touch')) maal(o);
      else if (o) inspicer(o);
    }
    flyt = ramme = null;
  };
  function minikort(e) {
    const b = mini.getBoundingClientRect();
    centrer(((e.clientX - b.left) / b.width) * bredde, ((e.clientY - b.top) / b.height) * hoejde);
  }
  mini.onpointerdown = (e) => {
    mini.setPointerCapture(e.pointerId);
    if (camera.z <= 1) camera.z = 1.5;
    minikort(e);
  };
  mini.onpointermove = (e) => {
    if (mini.hasPointerCapture(e.pointerId)) minikort(e);
  };
  klik('plus', () => zoom(1));
  klik('minusknap', () => zoom(-1));
  klik('midt', nulstil);
  klik('portraet', () => {
    camera.z = Math.max(1.5, camera.z);
    centrer(...folkXY[vaelgAlle()[0].id - 1]);
  });
}
function tast(e) {
  if (hoejformat() || dialog.open || e.altKey || e.metaKey) return;
  const k = e.key.toLowerCase(),
    tal = Number(k),
    spring = 90 / skala();
  if (e.ctrlKey) {
    if (/^[0-9]$/.test(k)) {
      e.preventDefault();
      grupper.set(k, valg);
      sig('Gruppe ' + k + ' gemt');
    }
    return;
  }
  const taster = {
    ' ': () => ordre('pause'),
    t: () => ordre('skov'),
    b: () => ordre('havn'),
    f: () => ordre('faerge'),
    h: () => ordre('hjem'),
    s: () => ordre('stop'),
    x: tempo,
    '?': hjaelp,
    '+': () => zoom(1),
    '=': () => zoom(1),
    '-': () => zoom(-1),
    enter: nulstil,
    escape: () => {
      fjernInfo();
      el('besked').hidden = true;
      ramme = flyt = null;
    },
    arrowleft: () => centrer(camera.x - spring, camera.y),
    arrowright: () => centrer(camera.x + spring, camera.y),
    arrowup: () => centrer(camera.x, camera.y - spring),
    arrowdown: () => centrer(camera.x, camera.y + spring),
  };
  if (k === 'enter' && document.activeElement?.matches('button:focus-visible')) return;
  if (!e.repeat && grupper.has(k)) vaelg(grupper.get(k), e.shiftKey);
  else if (!e.repeat && tal >= 1 && tal <= 4) vaelg(1 << (tal - 1), e.shiftKey);
  else if (taster[k]) {
    e.preventDefault();
    if (!e.repeat || k.startsWith('arrow')) taster[k]();
  }
}
async function klar() {
  el('vendland').src = land.src;
  await Promise.all([land, bro, redskaber].map((b) => b.decode()));
  document
    .querySelectorAll('.redskab')
    .forEach((ikon) => (ikon.style.backgroundImage = 'url("' + redskaber.src + '")'));
  varer.forEach((v, i) => {
    const felt = document.createElement('div');
    felt.innerHTML = '<i class="vare" style="background-position:' + i * 20 + '% center"></i><b></b>';
    felt.title = v;
    felt.setAttribute('aria-label', v);
    felt.onclick = () => {
      const diff = by.lager[i] - lagerhistorik[Math.max(0, by.tid - 60) % 61][i];
      sig(
        v +
          ' · ' +
          by.lager[i] +
          ' på lager · 0 bundet · ' +
          (diff > 0 ? '+' : '') +
          diff +
          ' på ' +
          Math.min(60, by.tid) +
          ' s',
      );
    };
    el('varer').append(felt);
  });
  navne.forEach((navn, i) => {
    const knap = document.createElement('button');
    knap.id = 'bonde' + (i + 1);
    knap.innerHTML = '<b>' + (i + 1) + '</b>';
    knap.setAttribute('aria-label', navn);
    knap.style.setProperty('--plads', placering(i));
    knap.onclick = (e) => vaelg(1 << i, e.shiftKey);
    el('vaelg').append(knap);
  });
  ['skov', 'havn', 'faerge', 'stop', 'hjem'].forEach((id) => {
    klik(id, () => ordre(id));
    el(id).onpointerenter = (e) => {
      if (e.pointerType === 'mouse') visInfo(id);
    };
    el(id).onpointerleave = fjernInfo;
  });
  klik('pauseknap', () => ordre('pause'));
  klik('satpaa', () => ordre('pause'));
  klik('tempo', tempo);
  klik('hjaelp', hjaelp);
  klik('ny', ny);
  klik('luk', () => dialog.close());
  klik('ja', () => {
    const fn = modalsvar;
    dialog.close();
    fn();
  });
  dialog.onclose = () => {
    sidst = performance.now();
  };
  window.addEventListener('keydown', tast);
  window.addEventListener('resize', format);
  staaende.addEventListener('change', format);
  dialog.addEventListener('cancel', (e) => {
    if (hoejformat()) e.preventDefault();
  });
  document.addEventListener('visibilitychange', () => {
    sidst = performance.now();
  });
  kortinput();
  start();
  el('venter').hidden = true;
  requestAnimationFrame(frame);
}
klar().catch((e) => {
  skriv('venter', 'Sydhavn kunne ikke indlæses. Åbn filen i en nyere browser.');
  console.error(e);
});
