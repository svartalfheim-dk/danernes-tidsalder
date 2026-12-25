// Der findes højst ét aktivt felttog. Vi beholder en verificeret kopi i hukommelsen,
// så der aldrig skal skrives til en gemmeplads for at øve sig.
const oevelse86 = (() => {
  const guide = el('guide86'),
    titler = ['', 'Hent træ', 'Hverv en kriger', 'Forsvar Kolding'];
  let nr = 0,
    delB,
    retur,
    bonde,
    uddanner,
    soldater,
    sendt,
    opstillet,
    faerdig,
    tip;
  function vaelg() {
    vis(
      'Lær at spille',
      '<p>Kom tilbage til dit felttog på pause. Dine gemte spil er urørte.</p>',
      [1, 2, 3].map((n) => [n + '. ' + titler[n], () => begynd(n)]),
      true,
    );
  }
  function markering(ny) {
    if (tip === ny) return;
    tip?.classList.remove('tip86');
    tip = ny;
    if (!tip) return;
    if (tip.tagName === 'BUTTON') {
      tip.classList.add('tip86');
      fokus87(tip);
    }
    if (tip.closest('#felt6, #fyn7, #indhold')) tip.scrollIntoView({ block: 'nearest' });
  }
  function begynd(n, medPause = false) {
    if (!nr && fyn7.aaben) {
      if (plan85.antal) return;
      retur = wasm_bindgen.Felttog.hent(fyn7.kopi());
      if (!retur) return;
    }
    nr = n;
    delB = medPause;
    document.body.dataset.oevelse = n;
    bonde = uddanner = sendt = opstillet = faerdig = null;
    document.body.classList.add('traener86');
    guide.hidden = false;
    skriv('trin86', 'Øvelse ' + n + (n === 2 ? (delB ? 'B' : 'A') : ' / 3'));
    const k = wasm_bindgen.Felttog.rivaler();
    if (n === 3) for (let i = 0; i < 78; i++) k.tik();
    fyn7.start(k, true);
    if (n === 2) fyn7.ordre('landsby');
    if (n === 3) tempo = 2;
    trin();
    tip?.focus({ preventScroll: true });
  }
  function slut(spil = false) {
    if (!nr) return;
    nr = 0;
    delete document.body.dataset.oevelse;
    markering(null);
    guide.hidden = true;
    document.body.classList.remove('traener86');
    if (retur) {
      const k = retur;
      retur = null;
      return fyn7.start(k);
    }
    if (spil) return fyn7.start(wasm_bindgen.Felttog.rivaler(), true);
    fyn7.luk();
    start(0);
    kortformat();
    start86.vis(true);
  }
  function menu() {
    vis(
      'Øvelse ' + nr + ' · ' + titler[nr],
      plan85.menu + skaerm86.knap() + '<p>Din øvelse gemmes ikke.</p>',
      [
        ['Tilbage'],
        ['Lyd og bevægelse', () => liv85.indstil()],
        ['Begynd forfra', () => begynd(nr, delB)],
        [retur ? 'Til dit felttog' : 'Afslut øvelse', () => slut()],
      ],
      true,
    );
  }
  function resultat(t, besked, vundet = true) {
    faerdig = () =>
      vis(t, '<p>' + besked + '</p>', [
        ...(nr === 2 && !delB
          ? [['Prøv med pause', () => begynd(2, true), 'Ny øvestilling · Samme pris', 'guld']]
          : vundet && nr < 3
            ? [['Næste øvelse', () => begynd(nr + 1), titler[nr + 1], 'guld']]
            : []),
        ...(vundet && !retur && nr === 3 ? [['Start felttog', () => slut(true), null, 'guld']] : []),
        ['Prøv igen', () => begynd(nr, delB)],
        [retur ? 'Til dit felttog' : 'Afslut øvelse', () => slut()],
      ]);
    markering(null);
    faerdig();
    return true;
  }
  // Kontroller både den accepterede ordre og dens virkning i den filtrerede visning.
  function kort(n, by) {
    if (nr !== 3) return n === 'landsby';
    return n === 'rejse' && !sendt && by === 4 && !!fyn7.data.m8.trussel && !r.tur;
  }
  function tilladt(o, stille, d) {
    if (plan85.antal || faerdig) return false;
    if (nr === 1) {
      if (o.n === 'stop') return o.v.every((id) => d.folk.find((a) => a.id === id)?.job === 'skov');
      const f = d.folk.find((a) => a.id === o.v[0]);
      return o.n === 'skov' && o.v.length === 1 && f?.slags === 'bonde' && f.job === 'fri';
    }
    if (nr === 2) return stille === delB && uddanner == null && o.n === 'okse';
    return (
      !opstillet &&
      d.forsvar &&
      o.n === 'gaa' &&
      samme6(o.p, d.hjem) &&
      o.v.length > 0 &&
      o.v.every((id) => d.folk.some((a) => a.id === id && a.slags !== 'bonde'))
    );
  }
  function ordre(o, d) {
    if (nr === 1) {
      if (o.n === 'skov' && !bonde) {
        const f = d.folk.find((a) => a.id === o.v[0]);
        bonde = { id: f.id, foer: f.leveret_trae };
      }
    }
    if (nr === 2 && o.n === 'okse') {
      uddanner = d.tid;
      soldater = d.folk.filter((a) => a.slags === 'okse').length;
    }
    if (nr === 3 && d.forsvar && o.n === 'gaa' && o.v.length) {
      opstillet = true;
      vad6.opfrisk();
    }
    trin();
  }
  function leveret(d) {
    if (nr === 1 && bonde) {
      const a = d.folk.find((f) => f.id === bonde.id);
      if (a?.leveret_trae >= bonde.foer + 2)
        return resultat(
          'Træet er i hus',
          'Din bonde har leveret to træ. Der ligger nu ' +
            d.lager[0] +
            ' træ på lageret. Bonden fortsætter, indtil skoven er tom.',
        );
    }
    if (
      nr === 2 &&
      uddanner != null &&
      d.tid - uddanner >= 10 &&
      d.folk.filter((a) => a.slags === 'okse').length > soldater
    )
      return resultat(
        'En ny øksekriger',
        delB
          ? 'Da du fortsatte, betalte du 2 træ og 6 mad. Din hær har nu en ekstra kriger. Næste øvelse begynder med en ny hær.'
          : 'Du betalte 2 træ og 6 mad med det samme. Nu er krigeren klar. Prøv at lægge en ordre, du kan fortryde før betaling.',
      );
    return false;
  }
  function forsvar(a) {
    if (nr === 3 && sendt && opstillet && a?.front.til === 4 && a.vundet && r.by[4].egen)
      return resultat(
        'Kolding holder stand',
        'Hæren nåede frem fra Fredericia. Du har forsvaret Kolding, og vejen til kronen ligger åben.',
      );
    return resultat(
      'Prøv forsvaret igen',
      'Saml hæren ved langhuset. Fjenden må ikke holde torvet i 45 sekunder.',
      false,
    );
  }
  function trin() {
    if (!bred() || document.hidden) return true;
    if (modal.open) {
      const id = nr === 1 ? bonde?.id : vad6.data?.huse.find((h) => h.slags === 'vagtstue')?.id;
      markering(modal.querySelector('#indhold [data-vad="find-' + id + '"]') || modal.querySelector('.guld'));
      return true;
    }
    if (faerdig) {
      faerdig();
      return true;
    }
    const d = vad6.data;
    const visTip = (tekst, sel, vent = true) => {
      if (el('raad86').textContent !== tekst) skriv('raad86', tekst);
      markering(sel ? document.querySelector(sel) : null);
      return vent;
    };
    if (plan85.antal)
      return visTip(
        nr === 2 ? 'Intet betalt. Fortryd eller betal 2 træ og 6 mad.' : 'Fortsæt for at udføre planen.',
        d ? '#fort6' : '#fortsaet',
      );
    if (!d && pause) return visTip('Fortsæt spillet for at gå videre.', '#fortsaet');
    if (nr < 3 && !d) return visTip('Vælg Åbn landsby i Fredericia for at hente træ.', '#landsby7');
    if (d && vad6.pause && (nr !== 2 || !delB || uddanner != null))
      return visTip('Fortsæt spillet for at gå videre.', '#fort6');
    if (nr === 1) {
      if (bonde) {
        const f = d.folk.find((a) => a.id === bonde.id);
        if (f.job === 'skov')
          return visTip(
            (f.vej.length ? 'Bonden henter træ' : 'Bonden hugger træ') +
              ' · Lager ' +
              d.lager[0] +
              ' → ' +
              (d.lager[0] + 2) +
              '.',
            '#vare60',
            false,
          );
        const vent = !d.folk.some((a) => a.job === 'skov' && !a.leveret_trae);
        if (vad6.enkelt === bonde.id && document.querySelector('[data-vad=skov]'))
          return visTip('Ordren blev afbrudt. Vælg Hug træ igen.', '[data-vad=skov]', vent);
        return visTip('Find din første bonde (' + bonde.id + ') under Folk.', '[data-vad=folk]', vent);
      }
      if (!document.querySelector('[data-vad=skov]'))
        return visTip('Vælg en ledig bonde.', '[data-vad=ledig]');
      return visTip('Vælg Hug træ. Bonden henter 2 træ.', '[data-vad=skov]');
    }
    if (nr === 2) {
      if (uddanner != null)
        return visTip(
          'Betalt · 34 træ og 42 mad tilbage. Klar om ' + (10 - d.tid + uddanner) + ' s.',
          '#varer6',
          false,
        );
      if (!vad6.vagt) return visTip('Vælg Vagtstue ved åen. Her træner du soldater.', '#hus87');
      if (delB && !vad6.pause)
        return visTip('Vælg Pause for at planlægge uden at betale.', '#ur6 [data-vad=pause]');
      return visTip(
        delB ? 'Vælg Planlæg. Du kan stadig fortryde.' : 'Vælg Hverv nu. Varerne trækkes straks.',
        '[data-vad=okse]',
      );
    }
    if (d) {
      if (opstillet) return visTip('Hold torvet ved langhuset. Følg slaget.', null, false);
      if (!document.querySelector('[data-vad=beskyt]'))
        return visTip('Vælg Hær for at samle soldaterne.', '[data-vad=haer]');
      return visTip('Vælg Forsvar torvet ved dit langhus.', '[data-vad=beskyt]');
    }
    if (r.tur?.ben.til === 4 || r.sted === 4) {
      sendt = true;
      return visTip(
        r.sted === 4 ? 'Du er fremme. Gør klar til forsvar.' : 'Hæren marcherer til Kolding. Følg ruten.',
        '#gang7',
        false,
      );
    }
    if (!fyn7.data.m8.trussel)
      return visTip('Din nye hær står i Fredericia. Vent på et varsel.', null, false);
    if (maal !== 4) return visTip('Find Kolding på kortet eller i bylisten.', '[data-fyn=by4]');
    return visTip('Vælg Flyt til Kolding. Bekræft med Marchér.', '#angrib7');
  }
  el('slut86').onclick = () => slut();
  el('forfra86').onclick = () => begynd(nr, delB);
  return {
    begynd,
    vaelg,
    menu,
    trin,
    kort,
    tilladt,
    ordre,
    leveret,
    forsvar,
    get nr() {
      return nr;
    },
    get plan() {
      return nr === 2 && delB;
    },
    get forsvarer() {
      return !!opstillet;
    },
    get traener() {
      return nr === 2 && uddanner != null;
    },
    get aktiv() {
      return nr > 0;
    },
  };
})();
