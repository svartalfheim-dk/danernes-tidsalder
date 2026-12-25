// Den samme lydstyrke og bevægelse i spillet og i forsidens introduktion.
function laesLydvalg() {
  const system = matchMedia('(prefers-reduced-motion: reduce)');
  const valg = { til: true, miljoe: 36, effekt: 65, varsel: 72, tale: 80, ro: system.matches, vejledning: true };
  const noegle = 'danernes-tidsalder.lyd.1';
  try {
    const fil = JSON.parse(localStorage.getItem(noegle));
    for (const [k, v] of Object.entries(valg)) {
      if (typeof fil?.[k] === typeof v && (typeof v === 'boolean' || (fil[k] >= 0 && fil[k] <= 100)))
        valg[k] = fil[k];
    }
  } catch {}
  return { valg, noegle };
}
