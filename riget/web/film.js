// Filmens ur må hverken give ordrer eller sætte felttoget i gang.
function afspiller86({ billeder, indstillinger, kanSpille, hentLyd, hentBro }) {
  const el = (id) => document.getElementById(id);
  const panel = el('film86'),
    c = el('rejse86'),
    tekst = el('tekst86');
  const lag = document.createElement('canvas');
  lag.width = 1600;
  lag.height = 900;
  billeder.lag = lag;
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
    if (!lyd || !ctx || ctx.state !== 'running' || !aktiv || stoppet || !kanSpille() || document.hidden) return;
    for (const [fra, til, id, offset, styrke] of baelt86.spor) {
      const buffer = spor[id];
      if (!buffer || tid < fra || tid >= til || kilder.has(fra)) continue;
      // Årerne afkodes tit først. Giv kysten tid til at begynde, også på en langsom telefon.
      if (id === 'aarer' && spor.kyst === undefined && tid < 1.35) continue;
      const kilde = ctx.createBufferSource(),
        gain = ctx.createGain();
      const valg = indstillinger.valg;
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
        for (const id of ['kyst', 'aarer', 'tale']) {
          Promise.resolve()
            .then(() => hentLyd(id))
            .then((data) => ctx.decodeAudioData(data))
            .then((data) => {
              spor[id] = data;
            })
            .catch(() => {
              spor[id] = null;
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
    baelt86.tegn(c, tid, billeder, indstillinger.ro);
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
    billeder.bro = undefined;
  }
  function videre() {
    if (!aktiv) return;
    slut();
    bagefter();
  }
  function start(fn) {
    bagefter = fn;
    panel.hidden = false;
    aktiv = true;
    stoppet = false;
    tid = 0;
    lyd = indstillinger.valg.til;
    if (!lyd) tekster = true;
    if (!indstillinger.ro && !billeder.bro) {
      try {
        billeder.bro = anloebsbro(hentBro());
      } catch {
        // En manglende model må ikke blokere den første ordre.
      }
    }
    vaek();
    vis();
    foer = performance.now();
    el('spring86').focus({ preventScroll: true });
  }
  function ramme(t) {
    if (!aktiv || stoppet) return;
    tid += Math.max(0, (t - foer) / 1000);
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
    forberedLyd() {
      lyd = indstillinger.valg.til;
      vaek();
    },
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
}
