// Kun den aktuelle besked må starte. En forsinket afkodning fylder blot lageret.
const vejleder = (() => {
  const lager = new Map(), knap = el('gentag');
  let valgt = '', venter = false, kilde;
  function stands() {
    venter = false;
    if (kilde) {
      kilde.onended = null;
      kilde.stop();
      kilde = null;
    }
    knap.classList.remove('taler');
  }
  function vaelg(navn, igen = false) {
    if (navn === valgt && !igen) return;
    const valg = liv85.valg;
    knap.hidden = !navn || !valg.til || !valg.tale || !valg.vejledning || lager.get(navn) === false;
    stands();
    valgt = navn;
    venter = !!navn;
  }
  function ramme(ctx, ud, valg, varsel) {
    const tilladt = valg.til && valg.vejledning && valg.tale > 0;
    const skjul = !valgt || !tilladt || !ctx || lager.get(valgt) === false ||
      (modal.open && !modal.querySelector('[data-hjaelp]') &&
        !(valgt === 'find' && modal.querySelector('.tip86[data-vad^="find-"]')));
    if (knap.hidden !== skjul) knap.hidden = skjul;
    if (!venter && !kilde) return;
    if (skjul || !bred() || document.hidden) return stands();
    if (!venter || varsel || ctx.state !== 'running') return;
    const id = valgt;
    if (!lager.has(id)) {
      lager.set(id, null);
      Promise.resolve()
        .then(() => ctx.decodeAudioData(binaer86(replikker[id])))
        .then((buffer) => lager.set(id, buffer))
        .catch(() => lager.set(id, false));
      return;
    }
    const buffer = lager.get(id);
    if (!buffer) return;
    venter = false;
    kilde = ctx.createBufferSource();
    kilde.buffer = buffer;
    kilde.connect(ud);
    kilde.onended = () => {
      knap.classList.remove('taler');
      kilde = null;
    };
    knap.classList.add('taler');
    kilde.start();
  }
  knap.onclick = () => vaelg(valgt, true);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stands();
  });
  addEventListener('pagehide', stands);
  return { vaelg, ramme, stands };
})();
