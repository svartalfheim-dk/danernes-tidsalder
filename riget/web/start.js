// Titlen er adskilt fra kampuret. Undermenuerne ligger oven på dette vindue.
const start86 = (() => {
  const port = el('port86'),
    side = el('forside86');
  const krone = `<svg viewBox="0 0 196 42" class="segl86" aria-hidden="true">
    <g stroke-width="1"><path d="M1 22h68m58 0h68M35 25h29m68 0h29"/>
    <path d="M70 22l4-3 4 3-4 3zm48 0 4-3 4 3-4 3z" fill="currentColor"/></g>
    <path d="m81 12 9 8 8-15 8 15 9-8-4 16H85zM86 32h24m-20 4h16" stroke-width="2.1"/>
    <path d="m98 16 3 6-3 3-3-3z" fill="currentColor"/>
    <circle cx="80" cy="10" r="1.4"/><circle cx="116" cy="10" r="1.4"/>
    </svg>`;
  let aktiv = false,
    lektier = false,
    sidst = -1;
  function knap(id, ikon, navn, klasse = '', ekstra = '') {
    return `<button id="${id}" class="${klasse}">${svg(ikon)}<span>${navn}${ekstra ? '<small>' + ekstra + '</small>' : ''}</span></button>`;
  }
  function gemning() {
    const data = fyn7.gemt(true);
    if (!data) return;
    let kamp;
    try {
      // Et ugyldigt lokalt slot må ikke blokere titlen eller starte et nyt spil.
      kamp = wasm_bindgen.Felttog.hent(data);
      if (kamp && JSON.parse(kamp.oversigt()).m8) return { data, tid: JSON.parse(data).tid };
    } catch {
    } finally {
      kamp?.free();
    }
  }
  function vis(laer = false) {
    aktiv = true;
    lektier = laer;
    const gem = !laer && gemning();
    const menu = laer
      ? `
      <h2>Lær at spille</h2>
      <p class="motto86">Tre øvelser · Dit felttog er i sikkerhed</p>
      ${knap('oev1', 'leaf', '1. Hent træ', 'hoved86', 'Giv din første ordre')}
      ${knap('oev2', 'skjold', '2. Hverv en kriger', '', 'Først direkte, så med pause')}
      ${knap('oev3', 'flag', '3. Forsvar Kolding', '', 'Før hæren til torvet')}
      ${knap('hjem86', 'returikon', 'Tilbage', 'let86')}`
      : `
      <h1>Danernes<br>Tidsalder</h1>
      <p class="motto86">Ét land. Mange herskere. Én krone.</p>
      ${gem ? knap('fortsaet8', 'play', 'Fortsæt · ' + ur(gem.tid), 'hoved86', 'Striden om Lillebælt') : ''}
      ${knap('laer86', 'book', 'Lær at spille', gem ? '' : 'hoved86')}
      ${knap('rivalspil', 'sværd', 'Spil nu')}
      <div class="par86">${knap('andre86', 'skjold', 'Andre spil')}${knap('fil86', 'returikon', 'Åbn spilfil')}</div>`;
    side.innerHTML = `<div class="startvalg86">${krone}${menu}</div>
      <div class="titelvalg86">
        ${skaerm86.knap()}
        <button id="sprog86" aria-pressed="${film86.tekster}" aria-label="Undertekster" title="Undertekster">CC</button>
        <button id="indstil86"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h7m4 0h7M3 12h1m4 0h13M3 18h11m4 0h3"/><circle cx="12" cy="6" r="2"/><circle cx="6" cy="12" r="2"/><circle cx="16" cy="18" r="2"/></svg>Lyd og bevægelse</button>
      </div>
      ${laer ? `<div class="felttekst86 laer">
        <span>Din vejleder</span><h2>Marsken viser vej</h2>
        <p id="raadStart"></p>
        <div class="laervalg">
          ${knap('filmvalg86', 'play', 'Se intro', 'let86')}
          <button id="taltHjaelp" type="button"></button>
        </div>
      </div>` : `<div class="felttekst86"><span>Opdigtet felttog</span><h2>Striden om Lillebælt</h2>
        <p>Hold alle fire byer inden en time. Mister du både Kolding og Fredericia, taber du.</p>
        ${knap('filmvalg86', 'play', 'Se intro og begynd', 'let86')}</div>`}
      <div class="udgave86">M8.7.2 &nbsp; ◆ &nbsp; Lær at spille med Marsken</div>`;
    el('forside86').hidden = false;
    el('film86').hidden = true;
    sidst = -1;
    format();
    const bind = (id, fn) => {
      const b = side.querySelector('#' + id);
      if (b) b.onclick = fn;
    };
    bind('sprog86', () => film86.skiftTekst());
    function visValg() {
      if (!el('taltHjaelp')) return;
      const { til, tale, vejledning } = liv85.valg;
      const lyd = til && tale > 0;
      el('taltHjaelp').setAttribute('aria-pressed', String(lyd && vejledning));
      skriv('taltHjaelp', lyd ? 'Talt hjælp · ' + (vejledning ? 'Til' : 'Fra') : 'Indstil lyd');
      skriv('raadStart', lyd && vejledning
        ? 'Følg den gyldne markering. Tryk på højttaleren for at høre et trin igen.'
        : 'Følg den gyldne markering. Du kan læse hvert trin på skærmen.');
    }
    bind('taltHjaelp', () => {
      if (!liv85.valg.til || !liv85.valg.tale) return el('indstil86').click();
      liv85.skiftVejledning();
      visValg();
    });
    visValg();
    bind('indstil86', () => {
      liv85.begynd({});
      liv85.indstil(true);
      modal.addEventListener(
        'close',
        () => {
          if (aktiv) liv85.slut();
          visValg();
          sidst = -1;
        },
        { once: true },
      );
    });
    bind('filmvalg86', () => {
      side.hidden = true;
      film86.start(() => oevelse86.begynd(1));
    });
    if (laer) {
      for (const n of [1, 2, 3]) bind('oev' + n, () => oevelse86.begynd(n));
      bind('hjem86', () => vis());
    } else {
      bind('fortsaet8', () => aabnGem(gem.data));
      bind('laer86', () => vis(true));
      bind('rivalspil', () => fyn7.start(wasm_bindgen.Felttog.rivaler(), true));
      bind('andre86', spilvalg);
      bind('fil86', () => el('indlaes').click());
    }
    side.querySelector('.hoved86').focus({ preventScroll: true });
  }
  function luk() {
    if (!aktiv) return;
    aktiv = false;
    film86.slut();
    port.close();
    side.replaceChildren();
    liv85.slut();
  }
  function format() {
    if (!aktiv) return;
    if (bred()) {
      if (!port.open) port.showModal();
      sidst = -1;
      tegn(performance.now());
    } else {
      film86.pause();
      port.close();
    }
  }
  function tegn(t) {
    if (bred() !== port.open) return format();
    if (!port.open || document.hidden || modal.open) return;
    if (film86.aktiv) return film86.ramme(t);
    if (sidst >= 0 && (liv85.ro || t - sidst < 40)) return;
    const hav = el('hav86');
    if (sidst < 0) {
      hav.width = Math.min(innerWidth * devicePixelRatio, 1920);
      hav.height = Math.round((hav.width * innerHeight) / innerWidth);
    }
    sidst = t;
    baelt86.kyst(hav, el('kyst86'), liv85.ro ? 0 : t / 1000);
  }
  port.oncancel = (e) => {
    e.preventDefault();
    if (film86.aktiv) film86.videre();
    else if (lektier) vis();
  };
  return {
    vis,
    luk,
    format,
    tegn,
    get aktiv() {
      return aktiv;
    },
  };
})();
