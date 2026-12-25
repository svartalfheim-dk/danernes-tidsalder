// Filmens ur må hverken give ordrer eller sætte felttoget i gang.
const film86 = (() => {
  const panel = el('film86'),
    c = el('rejse86'),
    tekst = el('tekst86');
  const lag = document.createElement('canvas');
  lag.width = 1600;
  lag.height = 900;
  const billeder = { kyst: el('kyst86'), kort: bag, steder: el('steder'), bro: [], lag };
  let ctx,
    aktiv = false,
    stoppet = false,
    foer = 0,
    tid = 0,
    bagefter,
    lyd = true,
    tekster = true;
  const kilder = new Map(),
    spor = {};
  const cc = 'danernes-tidsalder.tekst.1';
  try {
    tekster = localStorage.getItem(cc) !== 'fra';
  } catch {}
  function skiftTekst() {
    tekster = !tekster;
    try {
      localStorage.setItem(cc, tekster ? 'til' : 'fra');
    } catch {}
    el('sprog86')?.setAttribute('aria-pressed', String(tekster));
    if (aktiv) vis();
  }
  function stille() {
    for (const node of kilder.values()) node.stop();
    kilder.clear();
  }
  function opdaterLyd() {
    if (!lyd || !ctx || ctx.state !== 'running' || !aktiv || stoppet || !bred() || document.hidden) return;
    for (const [fra, til, id, offset, styrke] of baelt86.spor) {
      const buffer = spor[id];
      if (!buffer || tid < fra || tid >= til || kilder.has(fra)) continue;
      const kilde = ctx.createBufferSource(),
        gain = ctx.createGain();
      const valg = liv85.valg;
      gain.gain.value = (styrke * (id === 'tale' ? valg.tale : valg.miljoe)) / 100;
      kilde.buffer = buffer;
      kilde.loop = id !== 'tale';
      kilde.connect(gain).connect(ctx.destination);
      kilde.start(0, (offset + tid - fra) % buffer.duration, til - tid);
      kilder.set(fra, kilde);
    }
  }
  function vaek() {
    if (!lyd) return;
    try {
      if (!ctx) {
        ctx = new AudioContext();
        for (const [id, m] of Object.entries({ kyst: lydklip.kyst, aarer: lydklip.aarer, tale: stemme86 })) {
          if (!m) {
            tekster = true;
            continue;
          }
          ctx
            .decodeAudioData(Uint8Array.from(atob(m), (k) => k.charCodeAt(0)).buffer)
            .then((data) => {
              spor[id] = data;
            })
            .catch(() => {
              tekster = true;
            });
        }
      }
      ctx.resume().catch(() => {
        tekster = true;
      });
    } catch {
      tekster = true;
    }
  }
  function vis() {
    baelt86.tegn(c, tid, billeder, liv85.ro);
    const linje = tekster && baelt86.linjer.find(([a, b]) => tid >= a && tid < b);
    if (tekst.textContent !== (linje?.[2] || ''))
      tekst.innerHTML = linje ? '<span>' + linje[2] + '</span>' : '';
    el('forloeb86').value = tid;
    el('cc86').setAttribute('aria-pressed', String(tekster));
    el('stop86').textContent = stoppet ? 'Fortsæt' : 'Pause';
    el('lyd86').textContent = lyd ? 'Slå lyd fra' : 'Slå lyd til';
  }
  function pause() {
    if (!aktiv) return;
    stille();
    stoppet = true;
    vis();
  }
  function slut() {
    stille();
    aktiv = false;
    panel.hidden = true;
    billeder.bro = [];
  }
  function videre() {
    if (!aktiv) return;
    slut();
    bagefter();
  }
  function start(fn) {
    bagefter = fn;
    el('forside86').hidden = true;
    panel.hidden = false;
    aktiv = true;
    stoppet = false;
    tid = 0;
    foer = performance.now();
    lyd = liv85.valg.til;
    if (!lyd) tekster = true;
    if (!liv85.ro)
      billeder.bro = kaj86.map((k) => {
        const b = new Image();
        b.src = 'data:image/webp;base64,' + k;
        return b;
      });
    vaek();
    vis();
    el('spring86').focus();
  }
  function ramme(t) {
    if (stoppet) return;
    if (foer) tid += Math.max(0, (t - foer) / 1000);
    foer = t;
    if (tid >= 18) return videre();
    opdaterLyd();
    vis();
  }
  el('stop86').onclick = () => {
    if (!stoppet) return pause();
    foer = performance.now();
    stoppet = false;
    vaek();
    vis();
  };
  el('cc86').onclick = skiftTekst;
  el('lyd86').onclick = () => {
    lyd = !lyd;
    stille();
    if (!lyd) tekster = true;
    vaek();
    vis();
  };
  el('spring86').onclick = videre;
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) pause();
  });
  addEventListener('pagehide', pause);
  return {
    start,
    pause,
    slut,
    videre,
    ramme,
    skiftTekst,
    get aktiv() {
      return aktiv;
    },
    get tekster() {
      return tekster;
    },
  };
})();
