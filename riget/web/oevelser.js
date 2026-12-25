// Der findes højst ét aktivt felttog. Vi beholder en verificeret kopi i hukommelsen,
// så der aldrig skal skrives til en gemmeplads for at øve sig.
const oevelse86 = (() => {
  const guide = el('guide86'),
    titler = ['', 'Hent træ', 'Hverv en kriger', 'Forsvar Kolding'];
  let nr = 0,
    delB,
    harPlanlagt,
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
    harPlanlagt = false;
    document.body.dataset.oevelse = n;
    bonde = uddanner = sendt = opstillet = faerdig = null;
    document.body.classList.add('traener86');
    guide.hidden = false;
    skriv('trin86', n === 2 ? (delB ? 'Øvelse 2B' : 'Øvelse 2A') : 'Øvelse ' + n + ' / 3');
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
    const id = nr === 1 ? 'leveret' : nr === 2 ? (delB ? 'klar' : 'nyplan') : '';
    faerdig = () =>
      vis(t, '<p data-hjaelp="' + id + '">' + besked + '</p>', [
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
          : 'Du betalte straks. I næste del begynder du med et nyt lager. Vælg <b>Prøv med pause</b> for at lære at fortryde en ordre.',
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
  // Spilleren styrer tempoet. Et trin afhænger af spiltilstanden, aldrig af lydens længde.
  const gentag = el('gentag');
  function raad(trin, id, tekst, maal, vent = true) {
    const antal = nr === 3 ? 7 : nr === 2 && delB ? 5 : 3;
    if (trin) skriv('skridt', 'Trin ' + trin + ' af ' + antal);
    const felt = el('raad86');
    if (felt.dataset.linje !== tekst) {
      felt.dataset.linje = tekst;
      felt.innerHTML = tekst.replace(/«([^»]+)»/g, '<strong>$1</strong>');
    }
    markering(maal);
    vejleder.vaelg(id);
    return vent;
  }
  function dialog() {
    const valg = modal.querySelector('[data-hjaelp]')?.dataset.hjaelp;
    const guld = modal.querySelector('#indhold .svar .guld');
    if (valg) {
      const trin = { vis: 1, march: 3, forsvar: 5 }[valg];
      return raad(trin, valg, trin ? 'Vælg «' + guld.querySelector('i').textContent + '».' : 'Opgaven er løst.', guld);
    }
    if (faerdig) return raad(7, '', 'Forsvaret er afgjort.', guld);
    const id = nr === 1 ? bonde?.id : vad6.data?.huse.find((h) => h.slags === 'vagtstue')?.id;
    const find = modal.querySelector('#indhold [data-vad="find-' + id + '"]');
    if (find && nr === 1 && !vad6.pause) return raad(2, 'find', 'Vælg din første bonde.', find);
    // En åben menu skal være stille. Undlad at gentage samme besked ved lukning.
    vejleder.stands();
    markering(find || guld);
    return true;
  }
  function trin() {
    if (!bred() || document.hidden) {
      vejleder.stands();
      return true;
    }
    if (modal.open) {
      if (gentag.parentNode !== modal) modal.append(gentag);
      return dialog();
    }
    if (gentag.parentNode !== guide) el('fremskridt').after(gentag);
    if (faerdig) {
      faerdig();
      return true;
    }
    const d = vad6.data;
    const vis = (n, id, tekst, sel, vent) =>
      raad(n, id, tekst, sel ? document.querySelector(sel) : null, vent);
    if (plan85.antal) {
      if (nr !== 2) return vis(0, '', 'Vælg «Fortsæt» for at udføre planen.', d ? '#fort6' : '#fortsaet');
      harPlanlagt = true;
      return vis(4, 'betal', 'Intet betalt. «Fortsæt og betal» bruger 2 træ og 6 mad.', '#fort6');
    }
    if ((!d && pause) || (d && vad6.pause && (nr !== 2 || !delB || uddanner != null)))
      return vis(0, '', 'Vælg «Fortsæt spillet» for at gå videre.', d ? '#fort6' : '#fortsaet');
    if (nr < 3 && !d) return vis(1, 'landsby', 'Vælg «Åbn landsby» i Fredericia.', '#landsby7');
    if (nr === 1) {
      if (bonde) {
        const f = d.folk.find((a) => a.id === bonde.id);
        if (f.job === 'skov')
          return vis(3, 'henter',
            (f.vej.length ? 'Bonden henter træ.' : 'Bonden hugger træ.') +
            ' Vent på levering · ' + d.lager[0] + ' → ' + (d.lager[0] + 2) + '.', '#vare60', false);
        const vent = !d.folk.some((a) => a.job === 'skov' && !a.leveret_trae);
        if (vad6.enkelt === bonde.id && document.querySelector('[data-vad=skov]'))
          return vis(2, 'igen', 'Ordren blev afbrudt. Vælg «Hug træ» igen.', '[data-vad=skov]', vent);
        return vis(2, 'folk', 'Vælg «Folk» for at finde bonde ' + bonde.id + ' igen.', '[data-vad=folk]', vent);
      }
      if (!document.querySelector('[data-vad=skov]'))
        return vis(2, 'ledig', 'Vælg «Ledig» for at finde en bonde.', '[data-vad=ledig]');
      return vis(2, 'hug', 'Bonden er valgt. Tryk på «Hug træ».', '[data-vad=skov]');
    }
    if (nr === 2) {
      if (uddanner != null)
        return vis(delB ? 5 : 3, 'traener',
          'Betalt · 34 træ og 42 mad tilbage. Klar om ' + (10 - d.tid + uddanner) + ' s.',
          '#varer6', false);
      if (!vad6.vagt)
        return vis(1, delB ? (vad6.pause ? 'vagtfoer' : 'vagtplan') : 'vagt',
          delB ? 'Ny plan. Vælg «Vagtstue» ved åen.' : 'Tryk på det gyldne skilt «Vagtstue» ved åen.', '#hus87');
      if (!delB)
        return vis(2, 'hverv', 'Vælg «Hverv nu». Du betaler med det samme.', '[data-vad=okse]');
      if (!vad6.pause)
        return vis(2, 'pause', 'Vælg «Pause» øverst for at planlægge.', '#ur6 [data-vad=pause]');
      return vis(3, harPlanlagt ? 'omvalg' : 'plan',
        harPlanlagt ? 'Varerne er stadig dine. Vælg «Planlæg» igen.' : 'Tiden står stille. Vælg «Planlæg».', '[data-vad=okse]');
    }
    if (d) {
      if (opstillet) return vis(7, 'hold', 'Hold stand. Følg slaget ved langhuset.', null, false);
      if (!document.querySelector('[data-vad=beskyt]'))
        return vis(6, 'haer', 'Vælg «Hær» for at samle soldaterne.', '[data-vad=haer]');
      return vis(6, 'torv', 'Vælg «Forsvar torvet» ved langhuset.', '[data-vad=beskyt]');
    }
    if (r.tur?.ben.til === 4 || r.sted === 4) {
      sendt = true;
      if (r.sted === 4) return vis(4, 'fremme', 'Hæren er fremme. Vent på angrebet.', null, false);
      return vis(4, 'vej', 'Hæren marcherer. Følg ruten til Kolding.', '#gang7', false);
    }
    if (!fyn7.data.m8.trussel) return vis(1, '', 'Hæren er klar. Vent på et varsel.', null, false);
    if (maal !== 4) return vis(1, 'by', 'Vælg «Kolding» i bylisten.', '[data-fyn=by4]');
    return vis(2, 'flyt', 'Vælg «Flyt til Kolding».', '#angrib7');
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
