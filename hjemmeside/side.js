'use strict';
const find = (selector) => document.querySelector(selector);
const menu = find('#menu');
const hav = find('#hav');
const boelger = find('#boelger');
const vindue = find('#fremviser');
const scene = find('#scene');
const billede = find('#forstoer-billede');
const stort = find('dialog img');

menu.hidden = false;
function lukMenu() {
  menu.setAttribute('aria-expanded', 'false');
}
menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', menu.getAttribute('aria-expanded') !== 'true');
});
document.addEventListener('click', (e) => {
  if (!menu.contains(e.target)) lukMenu();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    lukMenu();
    menu.focus();
  }
});
document.addEventListener('focusin', (e) => {
  if (!find('header').contains(e.target)) lukMenu();
});

hav.hidden = false;
boelger.volume = 0.4;
function lydstatus() {
  const fra = boelger.paused;
  hav.setAttribute('aria-pressed', !fra);
  hav.title = fra ? 'Slå havlyd til' : 'Slå havlyd fra';
  find('#toner').setAttribute('href', fra ? '#lukket' : '#aaben');
}
boelger.addEventListener('play', lydstatus);
boelger.addEventListener('pause', lydstatus);
hav.addEventListener('click', () => {
  if (!boelger.paused) boelger.pause();
  else
    boelger.play().catch(() => {
      hav.hidden = true;
    });
});

const scener = [
  ['bonde', 'Fredericia', 'Ved skovbrynet', 'Bonden ved skoven i Fredericia'],
  ['plan', 'Fredericia', 'En ubetalt plan', 'Ved vagtstuen kan du fortryde eller fortsætte og betale for træningen'],
  ['kolding', 'Lillebælt', 'Kolding er truet', 'Rivalen rykker frem mod Kolding på Danmarkskortet'],
];
const oversigt = ['fredericia', 'Lillebælt', 'Fredericia og Kolding', 'Danmarkskortet med Fredericia valgt'];
const ordrer = [...document.querySelectorAll('details')];
ordrer.forEach((valg) => {
  valg.addEventListener('toggle', () => {
    const [fil, by, tekst, alt] = scener[ordrer.findIndex((ordre) => ordre.open)] ?? oversigt;
    scene.src = billede.href = 'billeder/' + fil + '.webp?v=872';
    scene.alt = alt;
    find('#sted').replaceChildren(by + ' ', document.createElement('i'), ' ' + tekst);
  });
});

// Den samme afspiller som i spillet. Først et tryk på Se intro henter kort, bro og lyd.
const billeder = {};
const venter = find('#venter');
const indstillinger = {
  get ro() {
    return this.valg.ro;
  },
};
let genoptag = false,
  bro,
  visning = 0,
  ramme;
async function hent(sti) {
  const svar = await fetch(sti);
  if (!svar.ok) throw new Error(sti);
  return svar.arrayBuffer();
}
async function billedeTil(navn, sti) {
  const img = new Image();
  img.src = sti;
  await img.decode();
  billeder[navn] = img;
}
const intro = afspiller86({
  billeder,
  kanSpille: () => vindue.open,
  indstillinger,
  hentLyd: (id) => hent((id === 'tale' ? 'fortaeller' : id) + '.mp3?v=872'),
  hentBro: () => bro,
});
function tegn(t) {
  intro.ramme(t);
  if (intro.aktiv) ramme = requestAnimationFrame(tegn);
}
async function visIntro() {
  const nr = ++visning;
  genoptag = !boelger.paused;
  boelger.pause();
  stort.hidden = true;
  venter.textContent = 'Gør Lillebælt klar …';
  venter.hidden = false;
  vindue.setAttribute('aria-label', 'Vejen til kronen');
  vindue.showModal();
  indstillinger.valg = laesLydvalg().valg;
  intro.forberedLyd();
  try {
    await Promise.all([
      billedeTil('kyst', 'baeltet.webp'),
      billedeTil('kort', 'billeder/kort.webp'),
      billedeTil('steder', 'billeder/steder.webp'),
      indstillinger.ro ||
        bro ||
        hent('bro.bin')
          .then((data) => {
            bro = data;
          })
          .catch(() => {}),
    ]);
    if (!vindue.open || nr !== visning) return;
    venter.hidden = true;
    intro.start(() => vindue.close());
    if (document.hidden) intro.pause();
    ramme = requestAnimationFrame(tegn);
  } catch {
    if (!vindue.open || nr !== visning) return;
    venter.textContent = 'Kunne ikke hente introen. Luk og prøv igen.';
  }
}
find('#intro').addEventListener('click', visIntro);
billede.addEventListener('click', (e) => {
  if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || !vindue.showModal) return;
  e.preventDefault();
  stort.hidden = false;
  stort.src = scene.src;
  stort.alt = scene.alt;
  vindue.setAttribute('aria-label', scene.alt);
  vindue.showModal();
});
find('dialog button').addEventListener('click', () => vindue.close());
vindue.addEventListener('click', (e) => {
  if (e.target === vindue) vindue.close();
});
vindue.addEventListener('close', () => {
  ++visning;
  cancelAnimationFrame(ramme);
  intro.slut();
  venter.hidden = true;
  if (genoptag && !document.hidden) boelger.play().catch(lydstatus);
  genoptag = false;
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    boelger.pause();
    genoptag = false;
  }
});
