// Brug hele dokumentet, så dialoger, øvelser og indlejrede slag bliver i samme visning.
const skaerm86 = (() => {
  const rod = document.documentElement;
  // En pc med berøringsskærm skal stadig kunne ændre vinduesstørrelse i fred.
  const mobil =
    navigator.maxTouchPoints > 0 &&
    ('orientation' in window ||
      navigator.userAgentData?.mobile ||
      /Android|Mobi|iPad/.test(navigator.userAgent));
  const app =
    navigator.standalone || matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches;
  const fuld = () => document.fullscreenElement || document.webkitFullscreenElement;
  const mulig =
    !!(rod.requestFullscreen || rod.webkitRequestFullscreen) &&
    (document.fullscreenEnabled ?? document.webkitFullscreenEnabled ?? true);
  const raad = el('skaermraad');
  const bredformat = () => innerWidth > innerHeight;
  let varBred = bredformat(),
    afventer = false,
    vedTryk = mobil && !app && !!mulig && varBred,
    fravalgt = false;

  function navn() {
    if (!mulig) return 'Mere plads';
    return fuld() ? 'Forlad fuldskærm' : 'Fuldskærm';
  }
  function knap() {
    if (app || (!mobil && !mulig)) return '';
    return '<button type="button" data-skaerm>' + navn() + '</button>';
  }
  function opdater() {
    for (const b of document.querySelectorAll('[data-skaerm]')) {
      b.textContent = navn();
      b.hidden = app || (!mulig && (!mobil || b.closest('#vend')));
    }
  }
  el('apptip').hidden = !mobil || app || mulig || !/iPhone|iPod/.test(navigator.userAgent);
  async function aabn(fra) {
    if (afventer || app || fuld()) return;
    vedTryk = false;
    afventer = true;
    try {
      if (mulig) {
        if (rod.requestFullscreen) await rod.requestFullscreen({ navigationUI: 'hide' });
        else await rod.webkitRequestFullscreen();
        return;
      }
    } catch {
      // Et skift til bredformat giver sjældent den brugerhandling, browseren kræver.
      vedTryk = fra === 'drej' && bredformat() && !fravalgt;
    } finally {
      afventer = false;
    }
    if (fra === 'knap' && bredformat() && !raad.open) raad.showModal();
  }
  function skift() {
    if (fuld() === rod) {
      // Chrome kan lægge dokumentet foran et åbent modalt vindue ved skiftet.
      const fokus = document.activeElement;
      for (const vindue of document.querySelectorAll('dialog[open]')) {
        const y = vindue.scrollTop;
        vindue.close();
        vindue.showModal();
        vindue.scrollTop = y;
      }
      fokus?.focus({ preventScroll: true });
    }
    fravalgt = !fuld();
    vedTryk = false;
    opdater();
  }
  document.addEventListener('fullscreenchange', skift);
  document.addEventListener('webkitfullscreenchange', skift);
  window.addEventListener('resize', () => {
    const bred = bredformat();
    if (bred === varBred) return;
    varBred = bred;
    if (!bred) {
      vedTryk = false;
      raad.close();
    } else if (mobil && !fravalgt && mulig) aabn('drej');
  });
  document.addEventListener('click', (e) => {
    const knap = e.target.closest('[data-skaerm]');
    if (knap) {
      if (!fuld()) return aabn('knap');
      const ud = document.exitFullscreen || document.webkitExitFullscreen;
      ud?.call(document)?.catch(opdater);
    } else if (
      vedTryk &&
      e.isTrusted &&
      bredformat() &&
      !e.target.closest(
        'a,input,form,#fil86,[data-valg="fil"],[data-fyn="fil"],#indstil86,#sprog86,dialog#modal,dialog#skaermraad',
      )
    ) {
      // Lad knappen udføre sin normale handling, herunder at vække lyd, først.
      aabn('tryk');
    }
  });
  opdater();
  return { knap };
})();
