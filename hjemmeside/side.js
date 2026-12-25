'use strict';
const find = (selector) => document.querySelector(selector);
const menu = find('#menu');
const hav = find('#hav');
const boelger = find('#boelger');
const vindue = find('#fremviser');
const film = find('video');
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
  else boelger.play().catch(() => { hav.hidden = true; });
});

const scener = [
  ['bonde', 'Fredericia', 'Ved skovbrynet', 'Bonden ved skoven i Fredericia'],
  ['plan', 'Fredericia', 'Ved vagtstuen', 'En øksekriger er bestilt under pause'],
  ['kolding', 'Lillebælt', 'Kolding er truet', 'Rivalen rykker frem mod Kolding på Danmarkskortet'],
];
const oversigt = ['fredericia', 'Lillebælt', 'Fredericia og Kolding', 'Danmarkskortet med Fredericia valgt'];
const ordrer = [...document.querySelectorAll('details')];
ordrer.forEach((valg) => {
  valg.addEventListener('toggle', () => {
    const [fil, by, tekst, alt] = scener[ordrer.findIndex((ordre) => ordre.open)] ?? oversigt;
    scene.src = billede.href = 'billeder/' + fil + '.webp';
    scene.alt = alt;
    find('#sted').replaceChildren(by + ' ', document.createElement('i'), ' ' + tekst);
  });
});

let genoptag = false;
function vis(e) {
  if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || !vindue.showModal) return;
  e.preventDefault();
  const intro = e.currentTarget === find('#intro');
  film.hidden = find('dialog a').hidden = !intro;
  stort.hidden = intro;
  vindue.setAttribute('aria-label', intro ? 'Introfilm' : scene.alt);
  if (!intro) {
    stort.src = scene.src;
    stort.alt = scene.alt;
  }
  vindue.showModal();
  if (intro) {
    genoptag = !boelger.paused;
    boelger.pause();
    film.currentTime = 0;
    film.play().catch(() => film.focus());
  }
}
find('#intro').addEventListener('click', vis);
billede.addEventListener('click', vis);
find('dialog button').addEventListener('click', () => vindue.close());
vindue.addEventListener('click', (e) => {
  if (e.target === vindue) vindue.close();
});
vindue.addEventListener('close', () => {
  film.pause();
  if (genoptag && !document.hidden) boelger.play().catch(lydstatus);
  genoptag = false;
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    film.pause();
    boelger.pause();
    genoptag = false;
  }
});
