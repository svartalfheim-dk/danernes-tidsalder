// Kun klienten har kladder. Hver ordre får sine egne værdier ved trykket.
// Motoren er også ved genoptagelse den eneste, der kan trække varer og ændre verden.
const plan85 = (() => {
  const liste = [];
  let hverver = false;
  function visAntal() {
    const n = liste.length;
    const betaling = n === 1 && hverver;
    skriv('fort6', betaling ? 'Fortsæt og betal' : n ? `Fortsæt · ${n} planlagt` : 'Fortsæt spillet');
    el('slet87').hidden = !n;
    skriv('slet87', n === 1 ? 'Fortryd' : 'Ryd plan');
    skriv('fortsaet', n ? `▶ Fortsæt · ${n} planlagt` : '▶ Fortsæt spillet');
  }
  function ryd() {
    liste.length = 0;
    visAntal();
  }
  return {
    ryd,
    get antal() {
      return liste.length;
    },
    get menu() {
      return liste.length
        ? `<button data-ryd85><span>Ryd plan · ${liste.length}<small>Kun udførte ordrer gemmes</small></span></button>`
        : '';
    },
    tilfoej(fn, kriger = false) {
      if (liste.length >= 32) return 'Planen er fuld. Ryd den i Menu, eller fortsæt.';
      hverver = kriger;
      liste.push(fn);
      visAntal();
      return `Planlagt · ${liste.length}. Fortsæt for at udføre. Ryd i Menu.`;
    },
    udfoer() {
      const plan = liste.splice(0);
      if (!plan.length) return;
      visAntal();
      let afvist = '';
      const lokal = vad6.aaben;
      for (const ordre of plan) {
        const fejl = ordre();
        if (lokal && !vad6.aaben) break; // Et tilbagetog afslutter slagets plan.
        if (typeof fejl === 'string') afvist ||= fejl;
      }
      if (afvist) (vad6.aaben ? vad6.svar : sig)(afvist, true);
    },
  };
})();

// Lyd afledes af den frigivne tilstand. Ingen lydtråd, timer eller billedserie
// kalder Rust. Kun det aktuelle sekund kan udløse et anslag.
const liv85 = (() => {
  const { valg, noegle } = laesLydvalg();
  const optagelser = new Map(),
    spor = new Map(),
    aktive = new Map(),
    senest = new Map();
  let ctx,
    aktivt = false,
    alarm = 0,
    boks = '',
    fejl = false;
  const raad = 'Fjenden nærmer sig. Gør klar til forsvar!';
  function styrke() {
    for (const [navn, g] of spor)
      g.gain.setTargetAtTime(valg.til ? valg[navn] / 100 : 0, ctx.currentTime, 0.02);
  }
  function vaek() {
    if (!aktivt || !valg.til) return;
    try {
      if (!ctx) {
        ctx = new AudioContext();
        const ud = ctx.createDynamicsCompressor();
        ud.threshold.value = -12;
        ud.ratio.value = 5;
        ud.connect(ctx.destination);
        for (const n of ['miljoe', 'effekt', 'varsel', 'tale']) {
          const g = ctx.createGain();
          g.connect(ud);
          spor.set(n, g);
        }
        styrke();
        for (const [id, fil] of Object.entries(lydklip)) {
          const data = Uint8Array.from(atob(fil), (c) => c.charCodeAt(0));
          ctx.decodeAudioData(
            data.buffer,
            (b) => optagelser.set(id, b),
            () => {
              fejl = true;
            },
          );
        }
      }
      if (ctx.state !== 'running')
        ctx.resume().catch(() => {
          fejl = true;
        });
    } catch {
      fejl = true;
    }
  }
  function stop(valgt = () => true) {
    for (const [k, s] of aktive)
      if (valgt(s, k)) {
        aktive.delete(k);
        s.kilde.stop();
      }
  }
  function spil(id, gruppe, vol = 1, tempo = 1, pause = 0, key = id, loop = false) {
    if (
      !aktivt ||
      !valg.til ||
      !valg[gruppe] ||
      !optagelser.has(id) ||
      ctx.state !== 'running' ||
      document.hidden ||
      !bred() ||
      aktive.has(key)
    )
      return;
    if (gruppe === 'effekt' && aktive.size >= 6) return;
    const kilde = ctx.createBufferSource(),
      gain = ctx.createGain();
    kilde.buffer = optagelser.get(id);
    kilde.playbackRate.value = tempo;
    kilde.loop = loop;
    gain.gain.value = vol;
    kilde.connect(gain).connect(spor.get(gruppe));
    aktive.set(key, { kilde, gruppe });
    kilde.onended = () => {
      if (aktive.get(key)?.kilde === kilde) aktive.delete(key);
    };
    kilde.start(ctx.currentTime + pause);
  }
  function slut() {
    vejleder.vaelg('');
    stop();
    aktivt = false;
    alarm = 0;
    boks = '';
    senest.clear();
  }
  function begynd(m) {
    slut();
    if (!m) return;
    aktivt = true;
    alarm = m.trussel?.nr || 0;
    vaek();
  }
  function varsel(a) {
    if (!aktivt || a.nr <= alarm) return;
    alarm = a.nr;
    stop();
    boks = 'varsel';
    spil('horn', 'varsel', 0.86, 0.8);
    spil('raad', 'tale', 1, 1, 1.42);
  }
  function udfald(a, forsvar) {
    if (!aktivt || !a) return;
    stop();
    boks = 'udfald';
    spil('horn', 'varsel', 0.58, a.vundet ? 1.12 : 0.59);
    if (a.vundet) spil('ja', 'varsel', 0.5, 1.12, 0.93);
    if (forsvar) spil(a.vundet ? 'holdt' : 'tabt', 'tale', 1, 1, a.vundet ? 1.12 : 1.75);
  }
  function ordre(ok) {
    spil(ok ? 'ja' : 'nej', 'effekt', ok ? 0.6 : 0.74, ok ? 1 : 0.75);
  }
  // Stabil identitet inden for et forløb. Billedskift og genlæsning kan ikke
  // genstarte klip. Ved høj fart samles nærliggende anslag af samme type.
  function slag(d, s) {
    if (!d.m8 || s.pause || d.slut || modal.open) return;
    function anslag(nr, id, tid, vol) {
      if (s.del < tid || s.spillet.has(nr)) return;
      s.spillet.add(nr);
      const art = id.startsWith('hug') ? 'hug' : id;
      if (s.nu - (senest.get(art) ?? -Infinity) < 170 && s.nu >= senest.get(art)) return;
      senest.set(art, s.nu);
      spil(id, 'effekt', vol);
    }
    if (d.tid !== s.indlaest) {
      d.traef.forEach(([, , bue], i) =>
        anslag('slag' + i, bue ? 'pil' : 'jern', bue ? 0.25 : 0.38, bue ? 0.76 : 0.6),
      );
    }
    const skov = d.folk.find((a) => a.job === 'skov' && !a.vej.length);
    if (skov) anslag('arbejde', (d.tid + skov.id) % 2 ? 'hug1' : 'hug2', 0.6, 0.6);
    else stop((s, k) => k.startsWith('hug'));
  }
  function ramme() {
    if (!aktivt) return;
    const felt = vad6.aaben;
    const afproever = modal.open && boks === 'proeve' && el('lyd85');
    if (oevelse86.aktiv) {
      // Lad Marsken tale ud i varslet. Lukker spilleren det, gælder næste ordre straks.
      if (boks === 'varsel' && !modal.open)
        stop((s) => s.gruppe === 'varsel' || s.gruppe === 'tale');
      vejleder.ramme(ctx, spor.get('tale'), valg, aktive.has('raad') || aktive.has('horn'));
    }
    if (document.hidden || !bred() || !valg.til || (!afproever && (felt ? vad6.pause : pause))) {
      stop();
      return;
    }
    if (modal.open) {
      stop((s) => !boks || (s.gruppe !== 'varsel' && s.gruppe !== 'tale'));
      return;
    }
    boks = '';
    if (fyn7.data.slut || fyn7.data.rapport) {
      stop();
      return;
    }
    const sted = !felt ? 'kyst' : vad6.data.m7.maal ? null : 'gaard';
    stop((s, k) => (k === 'kyst' || k === 'gaard') && k !== sted);
    if (sted) spil(sted, 'miljoe', 1, 1, 0, sted, true);
    if (!felt && (r.tur?.ben.so || fyn7.data.m8?.trussel?.tur?.ben.so))
      spil('aarer', 'miljoe', 1, 1, 0, 'aarer', true);
    else stop((s, k) => k === 'aarer');
  }
  function gemValg() {
    try {
      localStorage.setItem(noegle, JSON.stringify(valg));
    } catch {}
  }
  function indstil(forside = false) {
    function felt(id, navn) {
      return `<label>${navn}<input aria-label="${navn}" type="range" min="0" max="100" data-lyd="${id}" value="${valg[id]}"><output>${valg[id]} %</output></label>`;
    }
    function knap(id, t) {
      return `<button data-valg="${id}" aria-pressed="${valg[id]}">${t}<b>${valg[id] ? 'Til' : 'Fra'}</b></button>`;
    }
    vis(
      'Lyd og bevægelse',
      `<div id="lyd85">
    <div class="lydknapper">${knap('til', 'Spillyd')}${knap('vejledning', 'Talt hjælp')}${knap('ro', 'Reduceret bevægelse')}</div>
    ${felt('miljoe', 'Omgivelser')}${felt('effekt', 'Arbejde og kamp')}${felt('varsel', 'Varsler')}${lydklip.raad ? felt('tale', forside ? 'Fortæller og rådgiver' : 'Rådgiver') : ''}
    <p>${fejl ? 'Nogle lyde er utilgængelige i denne browser. ' : ''}Du kan altid læse alle varsler. Dine valg gælder på denne enhed.</p></div>`,
      [
        ['Prøv hornet', null],
        [forside ? 'Tilbage' : 'Tilbage til spillet', null, '', 'guld'],
      ],
    );
    const test = el('indhold').querySelector('.svar button');
    test.onclick = () => {
      vaek();
      boks = 'proeve';
      stop();
      spil('horn', 'varsel', 0.86, 0.8);
    };
    function gem() {
      gemValg();
      if (!valg.til) stop();
      vaek();
      styrke();
    }
    el('lyd85').oninput = (e) => {
      const k = e.target.dataset.lyd;
      if (!k) return;
      valg[k] = Number(e.target.value);
      e.target.nextElementSibling.textContent = valg[k] + ' %';
      gem();
    };
    el('lyd85').onclick = (e) => {
      const b = e.target.closest('[data-valg]');
      if (!b) return;
      const k = b.dataset.valg;
      valg[k] = !valg[k];
      b.setAttribute('aria-pressed', String(valg[k]));
      b.lastElementChild.textContent = valg[k] ? 'Til' : 'Fra';
      gem();
    };
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
  });
  addEventListener('pagehide', () => stop());
  document.addEventListener('pointerdown', vaek, { passive: true });
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-ryd85]')) {
      plan85.ryd();
      el('modal').close();
      if (vad6.aaben) vad6.opfrisk();
    }
  });
  return {
    begynd,
    slut,
    varsel,
    udfald,
    ordre,
    slag,
    ramme,
    indstil,
    skiftVejledning() {
      valg.vejledning = !valg.vejledning;
      gemValg();
    },
    get valg() {
      return { ...valg };
    },
    raad,
    get ro() {
      return valg.ro;
    },
    get klar() {
      return optagelser.size;
    },
  };
})();
