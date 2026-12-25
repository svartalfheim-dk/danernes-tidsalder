// M6. Valg, kamera og ur er lokale. Kun Rust afgør ordrer og kamp.
const navne6 = {
  bonde: 'Bonde',
  okse: 'Øksekriger',
  bue: 'Bueskytte',
  gaard: 'Gård',
  vagtstue: 'Vagtstue',
  taarn: 'Tårn',
  langhus: 'Langhus',
  vaern: 'Østtorvet',
};
const max6 = { bonde: 8, okse: 14, bue: 9, langhus: 30, gaard: 12, taarn: 20, vagtstue: 24, vaern: 18 };
const samme6 = (a, b) => a[0] === b[0] && a[1] === b[1];
const vad6 = (() => {
  const rod = el('vad6'),
    kort = slagmark6(peg),
    noegle = 'danernes-tidsalder.vadet.1';
  const job = {
    fri: 'Ledig',
    gaa: 'På vej',
    frem: 'Rykker frem',
    hold: 'Holder stillingen',
    skov: 'Hugger træ',
    sten: 'Bryder sten',
    mark: 'Dyrker mark',
    byg: 'Bygger',
    lap: 'Reparerer',
    kamp: 'Angriber',
    vagt: 'Tårnvagt',
  };
  const pris = {
    gaard: '4 træ · 8 s',
    vagtstue: '10 træ · 12 s',
    taarn: '8 træ + 4 sten · 12 s',
    okse: '2 træ + 6 mad · 10 s',
    bue: '4 træ + 4 mad · 12 s',
    bonde: '4 mad · 8 s',
  };
  let k, d, s, tidssvar;
  const ledige = () => d.folk.filter((f) => f.slags === 'bonde' && f.job === 'fri');
  function naermeste(p) {
    return ledige()
      .map((f) => [f, JSON.parse(k.sti(f.id, ...p)).length])
      .sort((a, b) => a[1] - b[1] || a[0].id - b[0].id)[0]?.[0];
  }
  function sammensat(v) {
    return [
      ['bonde', 'bonde', 'bønder'],
      ['okse', 'øksekriger', 'øksekrigere'],
      ['bue', 'skytte', 'skytter'],
    ]
      .map(([slags, en, flere]) => {
        const n = v.filter((a) => a.slags === slags).length;
        return n ? n + ' ' + (n === 1 ? en : flere) : '';
      })
      .filter(Boolean)
      .join(' · ');
  }
  const haer = () => d.folk.filter((f) => f.slags !== 'bonde' && f.job !== 'vagt').reverse();
  const mine = () => s.valgte.map((id) => d.folk.find((a) => a.id === id)).filter(Boolean);
  const valgtHus = () => d.huse.find((a) => a.id === s.hus);
  const besat = (h, n) => d.folk.find((a) => a.job === n && a.x === h.id);
  const titel = (a) => navne6[a.slags] + ' ' + a.id;
  const opgave = (a) =>
    a.proviant ? 'Bærer 4 mad' : a.vej.length ? 'På vej · ' + a.vej.length + ' felter' : job[a.job];
  const knap = (n, t, l = '', stil = '', hint = '') =>
    `<button data-vad="${n}" class="${stil}" ${hint ? 'aria-label="' + hint + '" title="' + hint + '"' : ''}><span>${t}${l ? '<small>' + l + '</small>' : ''}</span></button>`;
  const bygn = (n) => {
    if (n === 'okse' && d.m8)
      return knap(n, s.pause ? 'Planlæg' : 'Hverv nu', 'Øksekriger · ' + pris[n], 'guld');
    return knap(n, n === 'vagtstue' ? 'Byg vagtstue' : navne6[n], pris[n]);
  };
  const vagt = () => d.huse.find((h) => h.slags === 'vagtstue' && !h.rest && !h.fjende);
  function visHus(h) {
    if (!h) return;
    if (oevelse86.nr === 2) kort.fokus(h.p);
    else kort.centrer(h.p);
    vaelg([], h.id);
    if (!oevelse86.aktiv) fokus87(el('felt6').querySelector('[data-vad=okse]'));
  }
  const ikon = (n, i, t) => knap(n, svg(i), '', 'ikon6', t);
  const raekke = (a, b) => `<div class="par6"><b>${a}</b><span>${b}</span></div>`;
  function gemt() {
    try {
      return localStorage.getItem(noegle);
    } catch {
      return null;
    }
  }
  function svar(t, fejl = false) {
    clearTimeout(tidssvar);
    skriv('svar6', t);
    el('svar6').classList.toggle('fejl6', fejl);
    el('svar6').hidden = false;
    tidssvar = setTimeout(() => (el('svar6').hidden = true), fejl ? 4100 : 2450);
  }
  function fortryd() {
    Object.assign(s, { ordre: '', placering: null, grunde: null, sti: null, ramme: false });
  }
  function vaelg(v = [], hus = 0, plus = false) {
    fortryd();
    s.valgte = plus ? [...new Set([...s.valgte, ...v])] : v;
    s.hus = hus;
    s.ko = false;
    s.plus = false;
    el('felt6').scrollTop = 0;
    el('svar6').hidden = true;
    panel();
  }
  function laes() {
    const foer = d?.tid;
    d = JSON.parse(k.vis());
    if (d.tid !== foer) s.spillet = new Set();
    s.valgte = mine().map((a) => a.id);
    if (!s.valgte.length && !valgtHus()) fortryd();
    if (s.grunde) s.grunde = JSON.parse(k.grunde());
  }
  function send(n, f = {}) {
    const data = JSON.stringify({ n, v: s.valgte, ...f });
    if (oevelse86.aktiv && !oevelse86.tilladt(JSON.parse(data), s.pause, d)) {
      svar(el('raad86').textContent);
      return false;
    }
    if (s.pause) {
      s.ko = false;
      fortryd();
      const besked = plan85.tilfoej(() => udfoer(data), n === 'okse');
      panel();
      if ((!oevelse86.aktiv && n !== 'okse') || plan85.antal === 32) svar(besked);
      else el('svar6').hidden = true;
      return true;
    }
    return udfoer(data) === true;
  }
  function udfoer(data) {
    const res = JSON.parse(k.ordre(data));
    liv85.ordre(!res.Err);
    if (res.Err) {
      svar(res.Err, true);
      return res.Err;
    }
    if (!s.aktiv) sidst = performance.now();
    s.ko = false;
    s.aktiv = true;
    fortryd();
    laes();
    panel();
    if (oevelse86.aktiv) {
      el('svar6').hidden = true;
      oevelse86.ordre(JSON.parse(data), d);
    } else svar(res.Ok);
    return true;
  }
  function peg({ o, p, højre, skift, valgte }) {
    if (!k || d.slut || modal.open || !bred()) return;
    if (oevelse86.nr === 2) {
      if (oevelse86.traener || plan85.antal) return;
      if (o?.slags === 'vagtstue' && !o.fjende) return visHus(o);
      kort.fokus(vagt().p);
      return svar(valgtHus() ? el('raad86').textContent : 'Vælg huset med skiltet Vagtstue.');
    }
    const plus = skift || s.plus;
    if (valgte) {
      vaelg(valgte, 0, plus);
      return;
    }
    const q = skift || s.ko;
    if (s.grunde) {
      if (!s.grunde.some((g) => samme6(g, p))) return svar('Vælg en lys prik på vestbredden.', true);
      s.placering = p;
      s.sti = [mine()[0].p, ...JSON.parse(k.sti(s.valgte[0], ...p))];
      el('svar6').hidden = true;
      panel();
      return;
    }
    if (s.ordre === 'moede') return send('moede', { p, x: s.hus });
    if (s.ordre === 'lap' || s.ordre === 'vagt' || s.ordre === 'mark')
      return send(s.ordre, { x: o?.id || 0 });
    if (s.ordre) return send(s.ordre, { p, q });
    if (o?.fjende) return send('angrib', { x: o.id });
    if (o?.slags === 'vaern') {
      if (mine().some((a) => a.slags !== 'bonde')) return send('torv');
      return maal();
    }
    if (o?.ress != null) return send(o.ress ? 'sten' : 'skov');
    if (o && !højre) {
      if (o.job) {
        if (plus && s.valgte.includes(o.id)) return vaelg(s.valgte.filter((i) => i !== o.id));
        return vaelg([o.id], 0, plus);
      }
      return vaelg([], o.id);
    }
    if (s.valgte.length) return send('gaa', { p, q });
    vaelg();
  }
  function titelblok(a, t, l) {
    return `<div class="navn6">${a ? '<canvas id="portraet6" width="136" height="136"></canvas>' : svg('flag')}<div><strong>${t}</strong><small>${l}</small></div></div>`;
  }
  function handlinger() {
    const v = mine(),
      a = v[0],
      h = valgtHus(),
      antal = v.length;
    let b = '',
      top = '',
      type = '';
    if (oevelse86.aktiv) {
      let ordrer = '';
      if (oevelse86.nr === 1 && !s.pause) {
        if (antal === 1 && a.slags === 'bonde') {
          ordrer = a.job === 'skov' ? knap('stop', 'Stop') : knap('skov', 'Hug træ', '+2 træ', 'guld');
        }
      } else if (
        oevelse86.nr === 2 &&
        h?.slags === 'vagtstue' &&
        !plan85.antal &&
        !h.ko.length &&
        s.pause === oevelse86.plan
      )
        ordrer = bygn('okse');
      else if (d.forsvar && !oevelse86.forsvarer && antal && v.every((f) => f.slags !== 'bonde') && !s.pause)
        ordrer = knap('beskyt', 'Forsvar torvet', 'Ved langhuset', 'guld');
      const navn = d.forsvar
        ? 'Kolding · Forsvar torvet'
        : oevelse86.nr === 1
          ? 'Fredericia · Hent træ'
          : oevelse86.traener ? 'Fredericia · Krigeren træner'
          : plan85.antal ? 'Fredericia · Din plan'
          : oevelse86.plan ? 'Fredericia · Hverv med pause' : 'Fredericia · Hverv straks';
      skriv('navn87', navn);
      return [ordrer];
    }
    if (d.slut) return [titelblok(null, d.slut, 'Slaget er afgjort') + knap('slut', 'Se udfald', '', 'guld')];
    if (s.ordre) {
      type = s.grunde ? s.ordre : h?.slags || a?.slags;
      const ord = {
        frem: 'Ryk frem',
        gaa: 'Gå til',
        vagt: 'Bemand tårn',
        mark: 'Vælg en gård',
        lap: 'Reparer',
        moede: 'Samlingspunkt',
      };
      top = titelblok(type, ord[s.ordre] || navne6[type], s.grunde ? pris[type] : 'Vælg et mål på kortet');
      const tip = {
        frem: 'Vælg et felt. Dine soldater kæmper undervejs.',
        gaa: 'Vælg en destination på land eller ved en overgang.',
        mark: 'Tryk på en ledig gård.',
        lap: 'Tryk på en skadet bygning. Fem liv koster ét træ.',
        vagt: 'Tryk på et tomt tårn.',
        moede: 'Nye folk går til det felt, du vælger.',
      };
      b = `<p>${s.grunde ? (s.placering ? 'Bonden går ' + (s.sti.length - 1) + ' felter før byggestart. Tryk på en ny prik for at flytte grunden.' : 'Vælg en lys prik på vestbredden. Byggeriet betales ved bekræftelse.') : tip[s.ordre]}</p>`;
      if (s.placering) b += knap('bekraeft', 'Byg her', '', 'guld');
      return [top + b + knap('fortryd', 'Fortryd'), type];
    }
    if (h) {
      type = h.slags;
      top = titelblok(
        type,
        navne6[type],
        h.liv + '/' + max6[type] + ' liv' + (h.rest ? ' · ' + h.rest + ' s tilbage' : ''),
      );
      if (h.rest) b = knap('bygger', 'Vælg bygger');
      else if (type === 'langhus' || type === 'vagtstue') {
        if (plan85.antal)
          b += '<b class="planlagt87" role="status">' + plan85.antal + ' planlagt · Intet betalt</b>';
        if (type === 'vagtstue' && d.m8) b += bygn('okse') + bygn('bue');
        else
          b += `<div class="liste6">${type === 'langhus' ? bygn('bonde') : bygn('okse') + bygn('bue')}</div>`;
        if (!plan85.antal || h.ko.length)
          b += raekke(
            'Kø ' + h.ko.length + '/4',
            h.ko.length ? navne6[h.ko[0].slags] + ' · ' + h.ko[0].tid + ' s' : 'Ledig',
          );
        if (h.ko.length > 1)
          b +=
            '<small>' +
            h.ko
              .slice(1)
              .map((a) => navne6[a.slags])
              .join(' · ') +
            '</small>';
        b += `<div class="liste6">${knap('moede', 'Samlingspunkt', h.moede.join(' · '))}${h.ko.length ? knap('annuller', 'Aflys sidste') : ''}</div>`;
      } else {
        const t = type === 'taarn',
          f = besat(h, t ? 'vagt' : 'mark');
        b += raekke(t ? 'Tårnvagt' : 'Mark', f ? titel(f) : 'Ledig');
        b += f
          ? knap('frigiv', 'Frigiv ' + titel(f).toLowerCase())
          : knap(
              'bemand',
              t ? 'Send en soldat' : 'Send en ledig bonde',
              t ? 'Rækkevidde 6 felter' : '2 mad pr. høst',
              'guld',
            );
      }
      if (!h.rest && h.liv < max6[type])
        b += knap('reparer', 'Hent ledig bonde', 'Reparer · 1 træ pr. 5 liv');
    } else if (a) {
      type = a.slags;
      top = titelblok(
        type,
        antal === 1 ? titel(a) : antal + ' valgt',
        antal === 1 ? a.liv + '/' + max6[type] + ' liv · ' + opgave(a) : sammensat(v),
      );
      const soldater = v.every((a) => a.slags !== 'bonde');
      if (antal === 1 && type === 'bonde') {
        if (a.job === 'byg') b += knap('byggeplads', 'Se byggeplads');
        else
          b +=
            '<div class="liste6">' +
            knap('skov', 'Hug træ', '+2 træ / 5 s', !s.aktiv ? 'guld' : '') +
            knap('sten', 'Bryd sten', '+1 sten / 5 s') +
            bygn('gaard') +
            bygn('vagtstue') +
            bygn('taarn') +
            knap('mark', 'Dyrk mark', 'Vælg gård') +
            '</div>';
        if (d.huse.some((h) => !h.rest && h.liv < max6[h.slags]))
          b += knap('lap', 'Reparer', '1 træ pr. 5 liv');
      }
      if (soldater) {
        if (d.forsvar) b += knap('beskyt', 'Forsvar torvet', 'Saml ved langhuset', 'guld');
        else if (!d.m7 || d.m7.maal)
          b += knap(
            'torv',
            d.m7 ? 'Tag ' + d.m7.maal : 'Tag østtorvet',
            d.mad
              ? 'Forsynet i ' + d.mad + ' s'
              : v.some((a) => a.proviant)
                ? 'Proviant er med'
                : v.some((a) => a.slags === 'okse' && a.p[0] <= 14)
                  ? 'Medbring 4 mad'
                  : 'Uden ny proviant',
            'guld',
          );
        b += '<div class="liste6">' + knap('frem', 'Ryk frem') + knap('hold', 'Hold felt') + '</div>';
        if (antal === 1 && d.huse.some((h) => h.slags === 'taarn' && !h.rest))
          b += knap('vagt', 'Bemand tårn');
      }
      b +=
        '<div class="liste6">' +
        knap('gaa', 'Gå til') +
        knap('stop', v.some((f) => f.job === 'byg') ? 'Opgiv byggeri' : 'Stop') +
        '</div>';
      if (v.some((a) => a.vej.length))
        b += knap('ko', 'Tilføj vejpunkt' + (s.ko ? ' ✓' : ''), '', s.ko ? 'guld' : '');
    } else {
      top = titelblok(null, 'Vælg dine folk', 'Tryk på kortet eller åbn listen.');
      b = knap('folk', 'Folk og bygninger', '', 'guld');
    }
    return [top + b, type];
  }

  function raad() {
    if (d.forsvar)
      return d.ur
        ? 'Fjenden tager byen. Saml øksekrigerne helt tæt på langhuset.'
        : 'Hold torvet ved langhuset. Du kan hverve flere i vagtstuen.';
    if (d.m7 && !d.m7.maal)
      return 'Byg og hverv her. Åbn Danmarkskortet for at sende hæren af sted. Bønder, bygninger og tårnvagter bliver i byen.';
    if (d.m7 && !d.ur && d.folk.some((a) => a.proviant))
      return 'Portionen er betalt. Før bæreren til ' + d.m7.maal + ' med resten af hæren.';
    if (!s.aktiv) return 'Start med Hug træ. Vælg derefter en ledig bonde og byg en vagtstue.';
    if (d.sult) return 'Der mangler mad. Byg gårde og sæt én bonde på hver mark.';
    if (d.ur)
      return d.mad
        ? 'Hold øksekrigerne på torvet.'
        : 'Uret står stille. Send en ny øksekriger med mad fra vest.';
    if (d.vaern === 0) return 'Værnet er brudt. Hold overtal med øksekrigere og send mad fra vest.';
    if (d.folk.some((a) => a.proviant))
      return 'Beskyt bæreren med den gyldne madpose. Tag torvet, før næste angreb når hjem.';
    if (!d.huse.some((a) => a.slags === 'vagtstue'))
      return 'Brug en ledig bonde til at bygge en vagtstue tæt ved langhuset.';
    if (haer().length < 5) return 'Vælg vagtstuen og hverv øksekrigere. Lad dem tage det første angreb.';
    return 'Vælg Hær og Tag ' + (d.m7?.maal || 'østtorvet') + '. Lad gerne en vagt blive hjemme.';
  }
  function panel(fraUr = false) {
    const troep = haer(),
      frie = ledige(),
      angreb = d.tog != null && d.tog - d.tid <= 15;
    const her = d.fjender.filter((a) => a.p[0] <= 17).length;
    const t = el('trussel6');
    t.classList.toggle('fejl6', angreb || her > 0);
    skriv(
      'trussel6',
      her
        ? her + ' på vej ind'
        : angreb
          ? (d.boelge % 2 ? 'Vad' : 'Bro') + ' · ' + (d.tog - d.tid) + ' s'
          : d.tog
            ? 'Angreb om ' + ur(d.tog - d.tid)
            : 'Sidste bølge',
    );
    if (d.m8 && !her) skriv('trussel6', d.forsvar ? 'Vis torvet' : 'Vis målet');
    if (d.m7 && !d.m7.maal) skriv('trussel6', 'Til kortet');
    t.classList.toggle('guld', !!d.m7 && !d.m7.maal);
    tegning(
      'valg6',
      knap('ledig', 'Ledig · ' + frie.length) +
        knap('haer', svg('sværd') + ' Hær · ' + troep.length) +
        knap('folk', 'Folk') +
        (d.m8 && !d.m7.maal && vagt() && !s.ordre && !oevelse86.aktiv ? knap('hus', 'Vagtstue') : ''),
    );
    tegning(
      'greb6',
      knap('minus', '−', '', 'ikon6', 'Zoom ud') +
        ikon('hjem', 'target', 'Vis hele kortet') +
        knap('plus', '+', '', 'ikon6', 'Zoom ind') +
        knap('ramme', 'Ramme', '', s.ramme ? 'guld' : '') +
        knap('tilvalg', '+ Valg', '', s.plus ? 'guld' : ''),
    );
    for (let i = 0; i < 3; i++) skriv('vare6' + i, d.lager[i]);
    skriv('bef6', d.antal + '/' + d.loft);
    skriv('tid6', ur(d.frist - d.tid));
    tegning(
      'ur6',
      knap('tempo', s.tempo + '×', '', 'ikon6', 'Skift hastighed') +
        (oevelse86.aktiv
          ? knap('pause', s.pause ? 'Fortsæt' : 'Pause')
          : ikon(
              'pause',
              s.pause || !s.aktiv ? 'play' : 'pause',
              s.pause || !s.aktiv ? 'Start uret' : 'Pause',
            )),
    );
    el('fort6').hidden = !s.pause || !!d.slut;
    el('plan87').hidden = el('fort6').hidden;
    rod.classList.toggle('venter87', s.pause);
    rod.classList.toggle('plan87', !!plan85.antal);
    if (oevelse86.aktiv) {
      const folk = mine(),
        hus = valgtHus();
      rod.classList.toggle(
        'samlet87',
        d.forsvar && folk.length > 0 && folk.every((a) => a.slags !== 'bonde'),
      );
      rod.classList.toggle('bonde87', folk.length === 1 && folk[0].slags === 'bonde');
      rod.classList.toggle(
        'bestiller87',
        oevelse86.plan && hus?.slags === 'vagtstue' && !s.pause && !hus.ko.length,
      );
    }
    if (d.m7) tegning('maal6', fyn7.overskrift(d));
    else
      tegning(
        'maal6',
        `<button data-vad="maal">${svg('flag')}<span>Indtag østtorvet</span><b>${d.ur}/45 s</b></button>${meter(d.ur, 45)}<div class="par6"><span>Værn ${d.vaern == null ? 'ukendt' : d.vaern + '/18'}</span><span>Proviant ${d.mad} s</span></div>`,
      );
    const [tekst, type] = handlinger();
    // Et nyt sekund må ikke fjerne en knap mellem nedtryk og klik.
    if (el('felt6')._tekst !== tekst && !(fraUr && el('felt6').querySelector('button:active'))) {
      const valgt = el('felt6').contains(document.activeElement) && document.activeElement.dataset.vad;
      tegning('felt6', tekst);
      if (valgt && d.m8) fokus87(el('felt6').querySelector('[data-vad="' + valgt + '"]'));
      const c = el('portraet6');
      if (c) malBrik6(c.getContext('2d'), type, 68, 132, 129);
    }
    tegning(
      'raad6',
      '<button data-vad="varsel"><b>' +
        (s.aktiv ? 'Slagets gang' : 'Første ordre') +
        '</b><span>' +
        (d.log.length && d.tid - d.log[0][0] < 10 ? d.log[0][1] : raad()) +
        '</span></button>',
    );
    kort.billede(d, s);
  }
  function maal() {
    if (d.m7) return fyn7.hjaelp();
    vis(
      'Indtag østtorvet',
      `<p>Hold langhuset i live og tag det røde torv inden 10 minutter.</p><p><b>1. Hverv en hær.</b> Byg en vagtstue med en bonde. Hold øksekrigere hjemme ved første angreb. Et tårn kræver en soldat.</p><p><b>2. Før proviant frem.</b> Vælg Hær og Tag østtorvet. En øksekriger på vestbredden tager 4 mad med, når der mangler proviant. Skytter hjælper i kamp.</p><p><b>3. Hold torvet i 45 sekunder.</b> Knus værnet. Hav flere øksekrigere end fjenden på eller lige ved torvet. Lige styrke nulstiller. Uden mad standser uret. Send en ny bærer fra vest. Forlader alle dine øksekrigere torvet, mister du provianten.</p>`,
      [
        ['Vis torvet', () => kort.centrer(d.torv)],
        ['Betjening', hjaelp],
      ],
    );
  }
  function hjaelp() {
    vis(
      'Før dine folk',
      `<p>${d.m7 ? 'I landsbyen går felttogets ur. I et slag viser uret den resterende kamptid.' : 'Den første ordre starter tiden.'} Du kan give ordrer i pause. Vælg en person, og tryk på jorden for at gå eller på fjenden for at angribe. Vælg langhuset for flere bønder. Ledig skifter mellem ledige bønder.</p>
 <p><b>Byg.</b> Vælg én bonde og en bygning. Tryk på en lys prik og bekræft. Gårde giver plads til to. Sæt en bonde på marken for at høste. Skov og sten har hver tre pladser.</p>
 <p><b>Grupper.</b> Brug + Valg eller Skift for at føje én til valget. Træk med musen eller vælg Ramme før du trækker med fingeren. Skift og tryk på jorden føjer en etape til ruten. Ctrl og 1–9 gemmer en gruppe, tallet vælger den igen.</p>
 <p><b>Kamera.</b> Knib eller rul for at zoome. Tryk på minikortet for at flytte udsnittet eller på et aktivt varsel for at finde angrebet. Træk med en finger, højre museknap eller brug piletasterne. Mellemrum holder pause. H vælger hæren. Esc afbryder et valg.</p>
 <p>En blå ring viser dine folk. En rød ring viser en fjende. Et gråt spørgsmålstegn viser sidste kendte sted. Kortet er en fiktiv kamp i tidlig middelalder.</p>`,
      [['Sådan vinder du', maal], ['Tilbage']],
    );
  }
  function varsel() {
    vis(
      'Slagets gang',
      raekke('Langhus', (d.huse.find((a) => a.slags === 'langhus')?.liv || 0) + '/30 liv') +
        raekke('Næste angreb', d.tog ? ur(d.tog) : 'Ingen flere') +
        '<p>' +
        raad() +
        '</p>' +
        d.log.map(([tid, t]) => '<p><b>' + ur(tid) + '</b> · ' + t + '</p>').join(''),
      [['Vis langhuset', () => kort.centrer(d.hjem)], ['Tilbage']],
    );
  }
  function oversigt() {
    const l = (a) =>
      knap(
        'find-' + a.id,
        titel(a),
        a.job ? opgave(a) : a.rest ? 'Under bygning' : a.liv + ' liv',
        s.valgte.includes(a.id) || s.hus === a.id ? 'guld' : '',
      );
    opslag(
      'Folk og bygninger',
      '<div class="starter">' +
        d.folk.map(l).join('') +
        '</div><div class="starter">' +
        d.huse.map(l).join('') +
        '</div>',
    );
  }
  function fil() {
    const u = URL.createObjectURL(new Blob([k.gem()], { type: 'application/json' })),
      a = document.createElement('a');
    a.href = u;
    a.download = 'Slaget-ved-vadet-' + d.tid + '.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(u), 2000);
  }
  function slut() {
    const sejr = d.ur === 45;
    vis(
      sejr ? 'Sejr · ' + d.slut : 'Nederlag · ' + d.slut,
      '<p>' +
        (sejr
          ? 'Dine folk holder handelspladsen på østbredden.'
          : d.huse.some((h) => h.slags === 'langhus')
            ? 'Tiden løb ud. Hverv flere øksekrigere tidligt.'
            : 'Saml øksekrigere ved langhuset før første angreb. Et bemandet tårn kan dække broen.') +
        '</p>' +
        raekke('Spilletid', ur(d.tid)) +
        raekke('Tab på egen side', d.tab[0]) +
        raekke('Fjender faldet', d.tab[1]) +
        raekke('Torvet holdt', d.ur + ' / 45 s'),
      [
        ['Nyt slag', () => begynd(), '', 'guld'],
        ['Hent kopi', fil],
        ['Alle kampformer', tilbage],
      ],
    );
  }
  function tilbage() {
    luk();
    start(0);
    kortformat();
    spilvalg();
  }
  function menu6() {
    opslag(
      'Slaget ved vadet',
      '<p>Klokken er standset. Kun udførte ordrer gemmes.</p><div class="starter">' +
        plan85.menu +
        skaerm86.knap() +
        knap('gem', 'Gem slag', 'På denne enhed', 'guld') +
        knap('download', 'Hent kopi', 'Gem som fil') +
        (gemt() ? knap('hent', 'Fortsæt gemt slag') : '') +
        valgknap('fil', 'Åbn spilfil') +
        knap('hjaelp', 'Betjening') +
        knap('varsel', 'Slagets gang') +
        knap('maal', 'Sådan vinder du') +
        knap('igen', 'Nyt slag') +
        knap('ud', 'Alle kampformer') +
        '</div>',
    );
  }
  function ord(n) {
    if (!k || !bred()) return;
    if (n === 'slet' && !plan85.antal) return;
    if (oevelse86.aktiv && ['gem', 'download', 'hent', 'igen', 'ud'].includes(n)) return;
    if (modal.open) modal.close();
    if (d.m7 && n === 'menu') return fyn7.menu();
    if (d.forsvar && n === 'beskyt') return send('gaa', { p: d.hjem });
    if (d.m7 && n === 'trussel' && !d.m7.maal) return fyn7.ordre('kort');
    if (d.m8 && n === 'trussel') return kort.centrer(d.forsvar ? d.hjem : d.torv);
    if (n === 'menu') return menu6();
    if (n === 'slut') return slut();
    if (n === 'hjaelp') return hjaelp();
    if (n === 'varsel') return varsel();
    if (n === 'trussel') {
      const afstand = (a) => Math.abs(a.p[0] - d.hjem[0]) + Math.abs(a.p[1] - d.hjem[1]);
      const fjende = d.fjender
        .filter((a) => a.p[0] <= 17)
        .sort((a, b) => afstand(a) - afstand(b) || a.id - b.id)[0];
      if (fjende) return kort.centrer(fjende.p);
      if (d.tog && d.tog - d.tid <= 15) return kort.centrer([16, d.pas[d.boelge % 2]]);
      return varsel();
    }
    if (n === 'maal') return maal();
    if (n === 'gem') {
      try {
        localStorage.setItem(noegle, k.gem());
        svar('Slaget er gemt ved ' + ur(d.tid) + '.');
      } catch {
        fil();
        svar('Brug den hentede fil for at fortsætte.');
      }
      return;
    }
    if (n === 'download') return fil();
    if (n === 'hent') return aabnGem(gemt() || '');
    if (n === 'igen' || n === 'ud')
      return vis(
        n === 'igen' ? 'Start forfra?' : 'Til alle kampformer?',
        '<p>Du mister ændringer siden sidste gemning.</p>',
        [['Tilbage'], ['Fortsæt', n === 'igen' ? () => begynd() : tilbage]],
      );
    if (n === 'hjem') return kort.nul();
    if (n === 'minus' || n === 'plus') return kort.zoom(n === 'plus' ? 0.25 : -0.25);
    if (d.slut) return slut();
    const v = mine(),
      h = valgtHus();
    if (n === 'folk') return oversigt();
    if (n === 'hus') return visHus(vagt());
    if (n === 'slet') {
      plan85.ryd();
      el('svar6').hidden = true;
      return panel();
    }
    if (n.startsWith('find-')) {
      const id = Number(n.slice(5));
      if (oevelse86.nr === 2 && id === vagt().id) return visHus(vagt());
      return d.huse.some((h) => h.id === id) ? vaelg([], id) : vaelg([id], 0, s.plus);
    }
    if (n === 'ledig') {
      const a = ledige();
      if (!a.length) return svar('Alle bønder er optaget. Vælg Folk.');
      const i = (1 + a.findIndex((a) => a.id === v[0]?.id)) % a.length;
      return vaelg([a[i].id]);
    }
    if (n === 'haer')
      return haer().length ? vaelg(haer().map((a) => a.id)) : svar('Ingen soldater uden for tårnene.');
    if (n === 'byggeplads') return vaelg([], v[0].x);
    if (n === 'bygger') return vaelg(d.folk.filter((a) => a.job === 'byg' && a.x === h.id).map((a) => a.id));
    if (n === 'stop' && v.some((f) => f.job === 'byg'))
      return vis('Opgiv byggeriet?', '<p>Pladsen ryddes. Materialerne går tabt.</p>', [
        ['Fortryd'],
        ['Opgiv', () => send('stop')],
      ]);
    if (n === 'frigiv') return send('stop', { v: [besat(h, h.slags === 'taarn' ? 'vagt' : 'mark').id] });
    if (n === 'bemand' || n === 'reparer') {
      const t = h.slags === 'taarn' && n === 'bemand',
        a = t
          ? haer().sort((x, y) => Number(y.slags === 'bue') - Number(x.slags === 'bue'))[0]
          : naermeste(h.p);
      if (!a) return svar(t ? 'Ingen ledig soldat.' : 'Vælg eller skaf en ledig bonde.', true);
      return send(t ? 'vagt' : n === 'reparer' ? 'lap' : 'mark', { v: [a.id], x: h.id });
    }
    if (['bonde', 'okse', 'bue', 'annuller'].includes(n)) return send(n, { x: h.id });
    if (n === 'bekraeft') return send(s.ordre, { p: s.placering });
    if (['gaard', 'vagtstue', 'taarn', 'frem', 'gaa', 'vagt', 'mark', 'lap', 'moede'].includes(n)) {
      fortryd();
      s.ordre = n;
      el('svar6').hidden = true;
      if (pris[n]) {
        s.grunde = JSON.parse(k.grunde());
        kort.nul();
      }
    } else if (n === 'fortryd') fortryd();
    else if (n === 'ramme') s.ramme = !s.ramme;
    else if (n === 'ko') s.ko = !s.ko;
    else if (n === 'tilvalg') s.plus = !s.plus;
    else if (n === 'tempo') s.tempo = s.tempo === 8 ? 1 : s.tempo * 2;
    else if (n === 'pause') {
      s.pause = s.aktiv && !s.pause;
      s.aktiv = true;
      if (!s.pause) plan85.udfoer();
      if (!k) return;
      liv85.ramme();
      sidst = performance.now();
    } else return send(n);
    panel();
  }

  function tast(e) {
    if (!bred() || modal.open || e.altKey || e.metaKey) return;
    if (e.key === ' ' && e.target.closest?.('button:focus-visible')) return;
    const t = e.key.toLowerCase(),
      pil = { arrowleft: [-1, 0], arrowright: [1, 0], arrowup: [0, -1], arrowdown: [0, 1] }[t];
    if (/^[1-9]$/.test(t)) {
      if (e.ctrlKey) {
        s.grupper[t] = [...s.valgte];
        svar('Gruppe ' + t + ' gemt.');
      } else if (s.grupper[t]) vaelg(s.grupper[t].filter((id) => d.folk.some((a) => a.id === id)));
    } else if (e.ctrlKey) return;
    else if (pil) kort.pil(...pil);
    else if (e.repeat) return;
    else if (t === 'escape') s.ordre ? ord('fortryd') : vaelg();
    else if (t === ' ') ord('pause');
    else if (t === 'h') ord('haer');
    else if (t === 'b') ord('ledig');
    else return;
    e.preventDefault();
  }
  function format() {
    if (k) {
      kort.format();
      kort.billede(d, s);
    }
  }
  function luk() {
    plan85.ryd();
    if (el('top6').parentNode !== rod) {
      rod.prepend(el('top6'));
      el('mark6').append(el('plan87'));
      el('slut86').before(el('raad86'));
      el('vej87').hidden = true;
    }
    el('hus87').hidden = true;
    el('spil').inert = !bred();
    if (!d?.m7) k?.free();
    k = d = null;
    rod.hidden = true;
    el('svar6').hidden = true;
  }
  function begynd(f = null, syv = null) {
    start86.luk();
    luk();
    if (!syv) afslutDyst();
    aktiv = false;
    k = f || new wasm_bindgen.Vad();
    s = {
      tempo: 1,
      aktiv: !!f,
      pause: syv ? syv.pause : !!f,
      nu: 0,
      spillet: new Set(),
      del: 0,
      hus: 0,
      valgte: f ? [] : [5],
      plus: false,
      ko: false,
      grupper: {},
      pan: false,
    };
    fortryd();
    laes();
    s.indlaest = d.tid;
    if (syv) {
      s.tempo = Math.min(syv.tempo, 8);
      if (d.forsvar && !haer().length) s.hus = d.huse.find((h) => h.slags === 'vagtstue')?.id || 1;
      else if (d.m7.maal) s.valgte = haer().map((a) => a.id);
      else if (syv.hus) s.hus = d.huse.find((h) => h.slags === 'vagtstue')?.id || 1;
      else
        s.valgte = ledige()
          .slice(0, 1)
          .map((a) => a.id);
    }
    kort.glem();
    if (oevelse86.aktiv) {
      el('slut86').before(el('top6'));
      el('vej87').append(el('raad86'));
      el('vej87').hidden = false;
      el('side6').append(el('plan87'));
      if (oevelse86.nr === 2) {
        s.valgte = [];
        kort.fokus(vagt().p);
      } else if (d.forsvar) kort.centrer([10, d.hjem[1]]);
      else kort.centrer([8, 9]);
    }
    rod.hidden = false;
    el('signal').hidden = true;
    const sted = d.m7 ? (d.m7.maal ? 'Slaget om ' + d.m7.maal : d.m7.by) : 'Slaget ved vadet';
    rod.setAttribute('aria-label', sted);
    el('flade6').setAttribute(
      'aria-label',
      oevelse86.aktiv
        ? sted + '. Brug knapperne til den viste opgave.'
        : sted + '. Træk en ramme om egne folk. Højreklik giver en ordre.',
    );
    tegning(
      'top6',
      `<strong>${svg('sværd')}${sted}</strong><div id="varer6">${varer
        .slice(0, 3)
        .map(
          (a, i) =>
            '<span title="' +
            a +
            '"><i class="vare" style="--pos:' +
            i * 20 +
            '%"></i><b id="vare6' +
            i +
            '"></b></span>',
        )
        .join(
          '',
        )}<span title="Folk og reserveret plads">${svg('people')}<b id="bef6"></b></span></div><div id="klok6" title="Tid tilbage">${svg('clock')}<b id="tid6"></b></div><div id="ur6"></div>${ikon('hjaelp', 'help', 'Hjælp')}${knap('menu', '☰ <span>Menu</span>', '', '', 'Menu')}`,
    );
    panel();
    kortformat();
    if (d.m8 && !oevelse86.aktiv) fokus87(s.pause ? el('fort6') : el('flade6'));
    sidst = performance.now();
    if (d.slut) slut();
  }
  function frem(dt, billedtid = dt) {
    if (!bred() || modal.open || document.hidden) return;
    // Lad kun omgivelser og vejrtrækning leve under en læsepause.
    if (!s.pause && !d.slut) s.nu += billedtid * 1000;
    if (s.aktiv && !s.pause && !d.slut) {
      s.del += dt * s.tempo;
      if (s.del >= 1 - 1e-8) {
        const t = d.tid;
        while (s.del >= 1 - 1e-8) {
          const varslet = d.m8?.trussel?.nr;
          const landsby = d.m8 && !d.m7.maal;
          liv85.slag(d, s);
          if (k.tik() === false && d.m7) return fyn7.udfald();
          laes();
          s.del = Math.max(0, s.del - 1);
          if (oevelse86.aktiv && oevelse86.leveret(d)) {
            panel();
            return;
          }
          if (landsby) {
            if (k.forsvar()) return fyn7.indfald();
            if (d.m8.trussel && d.m8.trussel.nr !== varslet) {
              s.del = 0;
              panel();
              return rival8.varsel(d.m8.trussel, true);
            }
          }
        }
        liv85.slag(d, s);
        panel(true);
        // Vis den nye køtid i både guiden og verden på samme billede.
        if (oevelse86.aktiv) oevelse86.trin();
        if (d.slut) return slut();
        if (!oevelse86.aktiv && d.log[0]?.[0] > t) svar(d.log[0][1]);
        return;
      }
    }
    liv85.slag(d, s);
    kort.billede(d, s);
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-vad]');
    if (b) ord(b.dataset.vad);
  });
  return {
    start: begynd,
    get tempo() {
      return s.tempo;
    },
    get pause() {
      return s.pause;
    },
    get enkelt() {
      return s.valgte.length === 1 ? s.valgte[0] : null;
    },
    svar,
    opfrisk: () => panel(),
    get vagt() {
      return valgtHus()?.slags === 'vagtstue';
    },
    hjaelp,
    luk,
    format,
    tast,
    gemt,
    ur: frem,
    get aaben() {
      return !!k;
    },
    get data() {
      return d;
    },
    punkt: kort.punkt,
  };
})();
