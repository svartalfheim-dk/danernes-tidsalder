// Rådet viser kun den offentlige og spillerens egen del af M5-tilstanden.
const navne5 = ['Harald Blåtand', 'Svend Tveskæg', 'Absalon', 'Margrete 1.'];
const veje5 = ['Militær', 'Handel', 'Valg'];
const symbol5 = ['sværd', 'skib', 'flag'];
const faner5 = ['Kronen', 'Handel', 'Tinget', 'Aftaler', 'Byer', 'Lager'];
let byValg5 = 0,
  side5 = 0;
const knop5 = (id, t, tip = '', stil = '', ikon = '') => valgknap('k-' + id, t, tip, ikon, stil, 'k-' + id);
const rest5 = (t) => Math.max(0, t - r.tid) + ' s';
const skyld5 = () => dyst.ting.frister.filter((f) => !f.p);
const antal5 = (h) => (h.frist ? h.nye : h.solgt).filter(Boolean).length;
const iTide5 = (t) => t > r.tid;
const status5 = (f) =>
  (f.p ? dyst.profiler[f.p] : 'Dig') +
  ' · ' +
  veje5[f.vej] +
  ' ' +
  f.tal +
  '/' +
  (f.vej === 1 ? 3 : 5) +
  ' · ' +
  rest5(f.d);
function start5() {
  const typer = [
    ['Jelling', 'Byg tårne for tre sten og forsvar Jylland.', 'skjold'],
    ['Roskilde', 'Send langskibe på togt for 15 sølv.', 'sværd'],
    ['København', 'Få ét sølv ekstra ved salg. Begynd med Fiskeri.', 'skib'],
    ['Ringsted', 'Aftaler og adelsstemmer varer 30 sekunder længere.', 'flag'],
  ];
  opslag(
    'Kampen om kronen',
    '<p>Vælg en hersker. Hold fire nøglebyer, gentag tre eksportruter eller få tre adelsstemmer. Hver vej afgøres efter 90 sekunder.</p>' +
      '<div class="starter profil5">' +
      navne5
        .map((n, i) => knop5('hersker-' + i, n, typer[i][0] + ' · ' + typer[i][1], '', typer[i][2]))
        .join('') +
      '</div>' +
      '<small>Alternativ historie · Alle begynder i vikingetiden. Åbn Kronrådet for at se dine muligheder.</small>' +
      valgknap('valg', 'Alle kampformer', '', 'returikon'),
    'velkomst',
  );
}
function visKronraad() {
  const t = dyst.ting,
    h = t.handel;
  const tal = [dyst.land.kroner, antal5(h), t.stemmer];
  const forslag = t.pagter.filter((o) => o.pagt.tilbud?.[0] > 0).length;
  const fare = t.byer.find((o) => o.by.varsel || o.by.opror[1]);
  const blok = t.ruter.some((a, i) => a.blokade && h.skibe[i]?.last);
  const a = t.frister.map((f) => knop5(f.vej, status5(f), '', f.p ? 'modstander' : 'egen', symbol5[f.vej]));
  if (forslag) a.push(knop5(3, 'Nyt tilbud · ' + forslag, '', 'egen', 'book'));
  if (fare)
    a.push(
      knop5(
        4,
        'Oprør · ' + navn(fare.x) + (fare.by.varsel ? ' · ' + rest5(fare.by.varsel) : ''),
        '',
        'modstander',
        'house',
      ),
    );
  if (blok) a.push(knop5(1, 'Last i blokade', '', 'modstander', 'skib'));
  const frist = el('frister5');
  frist.hidden = r.sejr || !a.length;
  // Undgå dublerede id'er på kortet, hvor flere kan kræve kronen ad samme vej.
  tegning(
    'frister5',
    a
      .slice(0, 3)
      .join('')
      .replace(/id="k-\d+" /g, ''),
  );
  const genveje = veje5.map((n, i) => {
    const krav = skyld5().find((f) => f.vej === i);
    return valgknap(
      'k-' + i,
      n + ' · ' + tal[i] + '/' + (i === 1 ? 3 : 5),
      krav ? rest5(krav.d) : ['Nøglebyer', 'Ruter', 'Stemmer'][i],
      symbol5[i],
      krav ? 'igang' : '',
    );
  });
  tegning(
    'noeglebyer',
    '<div class="over">Tre veje til kronen<i></i></div><div class="maal5">' +
      genveje.join('') +
      '</div><div class="aabn5">' +
      valgknap('k-4', 'Byer', '', 'house') +
      valgknap('k-3', 'Aftaler' + (forslag ? ' · ' + forslag : ''), '', 'book') +
      '</div>',
  );
}
function frister5() {
  const t = dyst.ting;
  if (!t.frister.length) return '';
  return (
    '<div class="krav5">' +
    t.frister
      .map((f) => {
        const mangler =
          f.vej === 1
            ? t.ruter
                .filter((_, i) => !f.nye[i])
                .map(({ e }) => navn(e.til))
                .join(', ')
            : '';
        const svar =
          f.vej === 1
            ? f.tal === 3
              ? 'Alle nye salg er bekræftet.'
              : f.p
                ? 'Send vagtskibe til en af de manglende havne. Tilbage er ' + mangler + '.'
                : 'Sælg igen til ' + mangler + '.'
            : f.vej === 2
              ? f.p
                ? 'Angrib en by, der støtter kandidaten.'
                : f.tal < 3
                  ? 'Skaf et nyt tilsagn.'
                  : 'Hold øje med tilsagnenes udløb.'
              : f.p
                ? 'Generobr en nøgleby.'
                : 'Behold mindst fire byer.';
        return (
          '<div><b>' + status5(f) + '</b>' + meter(f.d - r.tid, 90) + '<small>' + svar + '</small></div>'
        );
      })
      .join('') +
    '</div>'
  );
}
function kronen5() {
  const l = dyst.land,
    t = dyst.ting;
  const vej = (i, tal, tip) => valgknap('k-' + i, veje5[i] + ' · ' + tal, tip, symbol5[i]);
  return (
    frister5() +
    '<div class="valg5">' +
    vej(
      0,
      l.kroner + '/5',
      'Tag fire nøglebyer, og behold dem i 90 sekunder. Vælg et mål nedenfor og send en hær.',
    ) +
    vej(
      1,
      antal5(t.handel) + '/3',
      'Fang sild i en havneby. Sælg på tre ruter, stil 40 sølv i pant og sælg på alle tre igen.',
    ) +
    vej(
      2,
      t.stemmer + '/5',
      'Send hjælp. Indkald til valg med tre stemmer. På valgdagen skal du stadig have flertal.',
    ) +
    '</div>' +
    '<div class="byvalg5">' +
    l.nogle
      .map((i) => valgknap('maal' + i, navn(i), ejerNavn(i), '', l.by[i]?.ejer === 0 ? 'faerdig' : ''))
      .join('') +
    '</div>' +
    '<p>Hverv øksekrigere, send træhuggere ud og forsyn hæren med mad. Hær II kan hverves i enhver egen by. Spejdere finder vagter bag krigstågen.</p>' +
    '<small>K åbner rådet · F viser forskning · B viser bylisten · 1–3 vælger en gruppe. I bredformat kan du trække og zoome kortet. Når du åbner rådet, står uret stille.</small>'
  );
}
function eksport5() {
  const t = dyst.ting,
    h = t.handel;
  const ruter = t.ruter
    .map(({ e, pris, lukket, blokade }, i) => {
      const f = h.skibe[i],
        v = h.vagt[i],
        segl = h.frist ? h.nye[i] : h.solgt[i] > 0;
      const vej = navn(e.fra) + ' → ' + navn(e.til);
      const adgang = lukket.length
        ? 'Aftal handel med ' + [...new Set(lukket)].map((p) => dyst.profiler[p]).join(' og ')
        : pris
          ? 'Leje 1 sølv'
          : 'Egen afgang';
      const tid = f
        ? f.retur
          ? 'Hjem om ' + f.frem + ' s'
          : f.vent
            ? 'Venter ved kaj'
            : 'Fremme om ' + (e.tid - f.frem) + ' s'
        : e.tid + ' s ud';
      const tekst = f ? (f.retur ? (f.last ? 'Usolgt last' : 'Tom retur') : 'Kald hjem') : 'Sælg 2 sild';
      const forsvar = v.klar
        ? 'Klar om ' + rest5(v.klar)
        : v.aktive
          ? v.aktive + ' på vagt · 12 træ'
          : '12 træ · ' + (12 + Math.ceil(e.laengde / 3)) + ' s';
      const problem = blokade ? 'Blokade ved køber' : adgang;
      return (
        '<div class="kontrakt5 ' +
        (segl ? 'klart5' : '') +
        '"><div class="segl5">' +
        (segl ? svg('check') : i + 1) +
        '</div><h3>' +
        vej +
        '</h3>' +
        '<div class="fart5"><small class="' +
        (blokade || lukket.length ? 'advar5' : '') +
        '">' +
        problem +
        '</small><small>' +
        tid +
        ' · ' +
        h.solgt[i] +
        ' solgt</small></div>' +
        (f ? meter(f.retur ? e.tid - f.frem : f.frem, e.tid) : '<div class="linie5"></div>') +
        (f?.retur
          ? '<div class="venter5">' + tekst + '</div>'
          : knop5((f ? 'hjemkald' : 'eksport') + '-' + i, tekst, '', f ? '' : 'guld')) +
        knop5('patrulje-' + i, v.aktive ? 'Ny vagt' : 'Vagtskib', forsvar, v.aktive ? 'faerdig' : '') +
        '</div>'
      );
    })
    .join('');
  const fisk = t.byer.find((o) => o.by.fisk || o.by.job?.[0] === 'Fiskeri') || t.byer.find((o) => o.havn);
  const tip = !fisk
    ? 'Erobr en havneby'
    : fisk.by.fisk
      ? '2 sild om ' + (20 - fisk.by.fangst) + ' s'
      : fisk.by.job?.[0] === 'Fiskeri'
        ? 'Klar om ' + rest5(fisk.by.job[1])
        : '12 træ · 18 s';
  return (
    '<div class="res5"><b>På lager · ' +
    dyst.mig.lager[4] +
    ' sild · ' +
    dyst.mig.lager[3] +
    ' sølv</b><span>' +
    (h.frist ? 'Nye salg · ' + antal5(h) + '/3 · ' + rest5(h.frist) : 'Første salg · ' + antal5(h) + '/3') +
    '</span></div>' +
    '<div class="ruter5">' +
    ruter +
    '</div><div class="par5">' +
    (fisk && !fisk.by.fisk && !fisk.by.job
      ? knop5('fiskeri-' + fisk.x, 'Fiskeri · ' + navn(fisk.x), tip, '', 'anchor')
      : valgknap('k-4', 'Fiskeri', tip, 'anchor')) +
    (h.frist
      ? '<div class="venter5">40 sølv i pant · ' + rest5(h.frist) + '</div>'
      : knop5(
          'pant-0',
          'Stil 40 sølv i pant',
          'Tre nye salg på 90 s',
          antal5(h) === 3 ? 'guld' : '',
          'krone',
        )) +
    '</div><p>Et skib pr. kontrakt. Få 6 sølv ved salg, Absalon får 7. På ruten til Helsingør får en anden hersker i byen 2 af dem i told. Tom retur giver intet.</p>' +
    '<small>Ved blokade kan du bestille vagtskibe eller slutte fred. Ved lige styrke er kajen åben. Fremmede havne kræver en handelsaftale. Vent til færgen er hjemme før næste ordre. Pantet går tabt ved for få salg.</small>' +
    frister5()
  );
}
function valgting5() {
  const t = dyst.ting;
  const kan = [
    '4 mad · Randers',
    '1 øl · Nyborg',
    '4 mad · Ringsted',
    '2 sild · Vordingborg',
    '4 mad · Frederiksborg',
  ];
  const liste = t.mandater
    .map((m, i) => {
      const b = t.bud[i];
      const ja = m.kandidat != null,
        ude = m.start > r.tid,
        sidst = !ja && r.tid + 12 >= m.slut;
      const ejer = ja
        ? dyst.profiler[m.kandidat]
        : ude
          ? 'Ny opgave om ' + rest5(m.start)
          : 'Ledig i ' + rest5(m.slut);
      const frist = ja
        ? t.valg && m.slut <= t.valg
          ? 'Udløber før optælling'
          : rest5(m.slut) + ' tilbage'
        : sidst || ude
          ? 'Vent på ny opgave'
          : '12 s til byen';
      return (
        '<div class="linje5 ' +
        (m.kandidat === 0 ? 'vores5' : '') +
        '"><div><b>' +
        navn(dyst.land.nogle[i]) +
        '</b><small>' +
        kan[i] +
        '</small></div><div><b>' +
        ejer +
        '</b><small class="' +
        (ja && t.valg && m.slut <= t.valg ? 'advar5' : '') +
        '">' +
        frist +
        '</small></div>' +
        (b
          ? '<div class="venter5">' +
            (r.tid < b.start + 12 ? 'Fremme om ' + rest5(b.start + 12) : 'Hjemme om ' + rest5(b.hjem)) +
            '</div>'
          : ja || ude || sidst
            ? '<div class="stemme5">' +
              (ja ? (m.kandidat === 0 ? 'Din stemme' : 'Afgivet') : 'Venter') +
              '</div>'
            : knop5('opgave-' + i, 'Send hjælp', '', '', 'people')) +
        '</div>'
      );
    })
    .join('');
  return (
    '<div class="res5"><b>' +
    t.stemmer +
    '/5 stemmer · ' +
    dyst.gaarde +
    ' på gårdene</b><span>' +
    dyst.mig.lager[1] +
    ' mad · ' +
    dyst.mig.lager[4] +
    ' sild · ' +
    dyst.mig.lager[5] +
    ' øl</span></div>' +
    (t.valg
      ? '<div class="venter5">Kongevalg om ' + rest5(t.valg) + ' · ' + t.stemmer + ' af fem støtter dig</div>'
      : knop5(
          'valg-0',
          'Indkald til kongevalg',
          'Tre stemmer nu og igen om 90 sekunder',
          t.stemmer >= 3 ? 'guld' : '',
          'krone',
        )) +
    liste +
    '<p>To bønder kan være ude ad gangen. Byens opgave giver adgang fra nabobyen. Den første levering vinder stemmen i 150 sekunder, Margrete i 180. Ved forgæves hjælp kommer varerne hjem.</p><small>Et angreb kan koste stemmen. Det kan høj skat i Odense eller brudt handel i København også. Søg ny støtte frem til afgørelsen.</small>' +
    frister5()
  );
}

function aftaler5() {
  const liste = dyst.ting.pagter
    .map(({ p, pagt: a, ude }) => {
      const forslag = a.tilbud;
      const fred = iTide5(a.fred),
        handel = iTide5(a.handel),
        venter = iTide5(a.karantaene);
      let ord = '',
        status = ude
          ? 'Udtrådt'
          : venter
            ? 'Brud · vent ' + rest5(a.karantaene)
            : handel
              ? 'Handel · ' + rest5(a.handel)
              : fred
                ? 'Fred · ' + rest5(a.fred)
                : 'I krig';
      if (!ude && !venter) {
        if (forslag) {
          status =
            (forslag[0] ? 'Tilbud om ' : 'Sendt forslag om ') +
            (forslag[1] ? 'handel' : 'fred') +
            ' · ' +
            rest5(forslag[2]);
          if (forslag[0]) ord = knop5('accepter-' + p, 'Acceptér', '', 'guld') + knop5('afvis-' + p, 'Afvis');
        } else if (!handel) {
          ord = knop5((fred ? 'handelspagt' : 'aftal') + '-' + p, fred ? 'Tilbyd handel' : 'Tilbyd fred');
        }
        if (fred && !forslag) ord += knop5('bryd-' + p, 'Bryd aftale', '', 'fare5');
      }
      return (
        '<div class="linje5 pagt5"><div><b style="color:' +
        farver[p] +
        '">' +
        dyst.profiler[p] +
        '</b><small>' +
        status +
        '</small></div>' +
        ord +
        '</div>'
      );
    })
    .join('');
  return (
    '<div class="res5"><b>Udsendinge fra ' +
    dyst.profiler[0] +
    '</b><span>Tilbud gælder 30 s</span></div>' +
    liste +
    '<p>Slut fred før du tilbyder handel. Rivalkongen svarer, når uret går igen. Fred standser indbyrdes angreb. Handel åbner begge rigers havne og fornyer freden.</p>' +
    '<small>Aftaler gælder 120 sekunder, med Margrete 150. Efter et brud skal I vente 30 sekunder. En rival kan afvise tilbud, når du gør krav på kronen.</small>' +
    frister5()
  );
}
function byer5() {
  const t = dyst.ting;
  if (!t.byer.length) return '<p>Du har mistet alle dine byer.</p>';
  const { x, havn, moral, by: b } = t.byer.find((o) => o.x === byValg5) || t.byer[0];
  byValg5 = x;
  const byer = t.byer
    .map((o) =>
      knop5(
        'by-' + o.x,
        navn(o.x) + (o.by.varsel || o.by.opror[1] ? ' !' : ''),
        '',
        o.x === x ? 'valgt' : '',
      ),
    )
    .join('');
  const skat = ['lav', 'normal', 'hoej']
    .map((n, i) =>
      knop5(
        n + '-' + x,
        ['Lav', 'Normal', 'Høj'][i] + ' · ' + [4, 6, 8][i] + ' sølv',
        ['−1 uro', 'Uændret', '+2 uro'][i],
        i === b.skat ? 'valgt' : '',
      ),
    )
    .join('');
  const byknap = (n, t, tip, bygget = false, oplys = 'Opført') =>
    bygget ? '<div class="venter5">' + t + ' · ' + oplys + '</div>' : knop5(n + '-' + x, t, tip);
  const bygge = b.job
    ? '<div class="venter5">' + b.job[0] + ' klar om ' + rest5(b.job[1]) + '</div>'
    : (havn
        ? byknap(
            'fiskeri',
            'Fiskeri',
            'Kaj og båd · 12 træ · 18 s',
            b.fisk,
            '2 sild om ' + (20 - b.fangst) + ' s',
          )
        : '') +
      byknap('taarn', 'Tårn', '8 træ · ' + (dyst.mig.profil === 0 ? 3 : 4) + ' sten · 12 s', b.taarn) +
      byknap('bryggeri', 'Bryggeri', 'II · 8 træ · 2 sten · 10 s', b.bryggeri) +
      byknap('kirke', 'Kirke', 'II · 8 træ · 8 sten · 20 s', b.kirke, '−1 uro pr. minut');
  const fare = b.opror[1]
    ? 'Oprør. Send hæren til byen for at få skatteindtægten igen.'
    : b.varsel
      ? 'Oprør om ' + rest5(b.varsel) + '. Sænk skatten eller hold fest.'
      : 'Ved høj skat og mindst 4 uro får du 30 sekunder til at afværge et oprør.';
  const togt = t.togt
    ? '<div class="venter5">Togt · ' + (t.togt[1] > r.tid ? rest5(t.togt[1]) : 'Afventer havn') + '</div>'
    : havn
      ? knop5(
          'togt-' + x,
          'Vikingetogt',
          t.langskib ? '4 mad · 90 s' : 'Med langskib · 16 træ · 8 mad · 106 s',
        )
      : '';
  return (
    '<div class="byvalg5">' +
    byer +
    '</div><div class="res5"><b>' +
    navn(x) +
    ' · ' +
    (havn ? 'Havneby' : 'Indland') +
    '</b><span>Moral ' +
    moral +
    ' · Uro ' +
    b.uro +
    '/6 · Skat om ' +
    (60 - (r.tid % 60)) +
    ' s</span></div>' +
    '<div class="skat5">' +
    skat +
    '</div><small class="' +
    (b.varsel || b.opror[1] ? 'advar5' : '') +
    '">' +
    fare +
    '</small>' +
    '<div class="par5">' +
    bygge +
    (b.bryggeri ? byknap('bryg', 'Bryg øl', '2 mad · 20 s', !!b.oel, 'Klar om ' + rest5(b.oel)) : '') +
    byknap(
      'fest',
      'Hold fest',
      '1 øl · −2 uro · +1 moral',
      iTide5(b.fest),
      'Næste fest om ' + rest5(b.fest),
    ) +
    togt +
    '</div><small>Byg tårne for at styrke værnet. En kirke dæmper uro. En fest løfter moralen i 30 sekunder. Et togt giver ' +
    (dyst.mig.profil === 1 ? 15 : 12) +
    ' sølv ved hjemkomst. I indlandet skal du erobre en havn for at fiske og sejle på togt.</small>'
  );
}
function lager5() {
  const t = dyst.ting,
    h = t.handel;
  const rækker = varer
    .map(
      (v, i) =>
        '<tr><th>' +
        v +
        '</th><td>' +
        dyst.mig.lager[i] +
        '</td><td>' +
        t.bundet[i] +
        '</td><td>' +
        (t.netto[i] > 0 ? '+' : '') +
        t.netto[i] +
        '</td></tr>',
    )
    .join('');
  const skat = t.byer.reduce((a, { by: b }) => a + (b.opror[1] ? 0 : 4 + b.skat * 2), 0);
  return (
    '<table class="lager5"><thead><tr><th>Vare</th><th>Ledig</th><th>Bundet</th><th>Seneste 60 s</th></tr></thead><tbody>' +
    rækker +
    '</tbody></table>' +
    '<small>Bundet i pant, bryg og laster ude af huset. Næste høst om ' +
    (30 - (r.tid % 30)) +
    ' s giver ' +
    2 * dyst.gaarde +
    ' mad. Næste skat om ' +
    (60 - (r.tid % 60)) +
    ' s giver ' +
    skat +
    ' sølv ved uændret styre.</small>' +
    '<div class="res5"><b>Eksport ' +
    h.salg +
    ' sølv</b><span>Told ind ' +
    h.told +
    ' · ud ' +
    h.betalt +
    '</span></div>' +
    '<div class="log5">' +
    dyst.mig.bud
      .slice(0, 7)
      .map(([tid, l]) => '<small>' + ur(tid) + ' · ' + l + '</small>')
      .join('') +
    '</div>' +
    '<details><summary>Indenrigsfart og færger</summary>' +
    havneruter() +
    '</details>'
  );
}
function raad5(i, feedback = '', fejl = false) {
  side5 = i;
  const sider = [kronen5, eksport5, valgting5, aftaler5, byer5, lager5];
  const faner = faner5.map((n, j) => knop5(j, n, '', j === i ? 'valgt' : '')).join('');
  const besked =
    feedback ||
    (pause
      ? 'Vælg Fortsæt spillet på kortet for at give ordrer.'
      : r.sejr
        ? 'Kampen er afgjort.'
        : 'Tiden står stille, mens du er i rådet.');
  opslag(
    'Kronrådet',
    '<div class="faner5">' +
      faner +
      '</div><div id="raadsal5">' +
      sider[i]() +
      '</div>' +
      '<div class="svar5"><span role="status" id="raadsvar" class="' +
      (fejl ? 'advar5' : '') +
      '">' +
      besked +
      '</span>' +
      valgknap('tilkort', 'Til kortet', ur(r.tid), 'play', 'guld', 'raadluk') +
      '</div>',
    'raad5',
  );
}
function klik5(n) {
  const [, ordre, arg] = n.split('-');
  if (ordre === 'start') return start5();
  if (ordre === 'hersker') {
    modal.close();
    begyndDyst(new wasm_bindgen.Dyst(3, Number(arg)), false);
    sig('Åbn Kronrådet for at handle, søge støtte eller udvikle din by.');
    return;
  }
  if (!dyst?.ting) return;
  if (arg == null) {
    if (+ordre === 4) {
      const u = dyst.ting.byer.find((v) => v.by.opror[1] || v.by.varsel);
      byValg5 = u?.x ?? maal;
    }
    return raad5(Number(ordre));
  }
  if (ordre === 'by') {
    byValg5 = +arg;
    return raad5(4);
  }
  const top = el('raadsal5').scrollTop;
  const ok = send(ordre, +arg);
  const tekst = r.sejr ? 'Kampen er afgjort.' : el('signal').textContent;
  raad5(side5, tekst, !ok);
  el('raadsal5').scrollTop = ordre === 'valg' ? 0 : top;
}
function kroneResultat() {
  const t = dyst.ting,
    h = t.handel;
  return (
    '<p>' +
    h.solgt.reduce((a, b) => a + b, 0) +
    ' salg · ' +
    h.salg +
    ' sølv i salg · ' +
    h.told +
    ' sølv i told · ' +
    t.stotte +
    ' vundne tilsagn</p>' +
    (t.udfald.length > 1
      ? t.udfald.map(([p, s]) => '<small>' + dyst.profiler[p] + ' · ' + s + '</small>').join('')
      : '') +
    '<details><summary>Handel og tilsagn</summary><div class="log5">' +
    t.log.map((l) => '<small>' + l + '</small>').join('') +
    '</div></details>'
  );
}
function visHandel(s) {
  const t = dyst.ting,
    h = t.handel;
  function visTur(e, f, baad, indhold, farve) {
    const l = dyst.land.ruter[e.id],
      u = hold(f, 0.12, 0.88);
    const [x, y] = sk(punkt(sti(l), l.fra === e.fra ? u : 1 - u));
    const d = Math.max(22, s * 0.85);
    g.save();
    if (baad) billede(g, baad, x, y, d, 'skibe', 2);
    else kriger(x, y, d * 0.7, 0, true);
    const rad = Math.max(7, d * 0.22);
    ring(g, x + d * 0.27, y + d * 0.17, rad, farve, '#f2d794', 1.4);
    g.fillStyle = 'white';
    g.font = 'bold ' + Math.floor(rad * 1.35) + 'px Arial';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(indhold, x + d * 0.27, y + d * 0.17);
    g.restore();
    rammer.push([x - d * 0.5, y - d * 0.5, d, d]);
  }
  t.ruter.forEach(({ e, blokade }, i) => {
    const f = h.skibe[i];
    if (f)
      visTur(
        e,
        (f.frem + (f.vent ? 0 : f.retur ? -del : del)) / e.tid,
        2,
        f.vent ? '!' : f.last ? String(i + 1) : '↩',
        f.vent ? '#992e20' : '#006e6e',
      );
    if (h.vagt[i].aktive || blokade) visTur(e, 0.67, 3, blokade ? '!' : '✓', blokade ? '#9b3b20' : '#386441');
  });
  for (const b of t.bud) {
    if (!b) continue;
    const e = dyst.land.ruter.find(
      (v) => (v.fra === b.fra && v.til === b.til) || (v.til === b.fra && v.fra === b.til),
    );
    const f = 1 - Math.abs(1 - (r.tid + del - b.start) / 12);
    if (e) visTur({ ...e, fra: b.fra }, f, e.so ? 2 : 0, b.last ? '◆' : '↩', '#995015');
  }
}
