use super::*;
fn kort(f: &mut Felttog, n: &str, x: usize) {
    let s = f.kortordre(n, x, 0);
    assert!(s.contains("Ok"), "t={} {n} {x} {s}", f.bog.tid)
}
fn felt(f: &mut Felttog, n: &str, v: Vec<u32>, x: u32, p: P) {
    f.bud(Bud::Felt(Ordre {
        n: n.into(),
        v,
        x,
        p,
        q: false,
    }))
    .unwrap();
}
fn haer(f: &Felttog) -> Vec<u32> {
    f.dal()
        .folk
        .iter()
        .rev()
        .filter(|a| mobil(a))
        .map(|a| a.id)
        .collect()
}
fn vent(f: &mut Felttog, t: u32) {
    assert!(t >= f.bog.tid);
    while f.bog.tid < t {
        assert!(f.skridt(), "t={} {:?}", f.bog.tid, f.slut);
    }
}
fn afslut(f: &mut Felttog) {
    while f.skridt() {}
}
fn traen(f: &mut Felttog, n: u32) {
    kort(f, "landsby", 0);
    for _ in 0..n {
        felt(f, "okse", vec![], 13, HJEM)
    }
    kort(f, "kort", 0);
    vent(f, f.bog.tid + n * 10);
}
fn angrib(f: &mut Felttog, til: usize) {
    kort(f, "rejse", til);
    while f.front.is_none() {
        assert!(f.skridt());
    }
    assert!(!f.dal().forsvar);
    felt(f, "torv", haer(f), 0, TORV);
    afslut(f);
}

fn k(f: &Felttog) -> &Krig {
    f.krig.as_ref().unwrap()
}
fn samme(f: &Felttog) {
    let g = Felttog::hent(&f.gem()).unwrap();
    assert_eq!(f.gem(), g.gem());
    assert_eq!(f.oversigt(), g.oversigt());
    assert_eq!(f.vis(), g.vis());
    assert_eq!(f.laes(), g.laes());
    for (a, b) in k(f).ledere.iter().zip(&k(&g).ledere) {
        assert_eq!(a.by().syn(), b.by().syn());
        assert_eq!(a.kort.laes(), b.kort.laes());
    }
}

#[test]
fn egne_betalinger_og_fem_sekunder() {
    let mut h = Hoevding::ny("Prøve", 3, 4);
    let foer = h.by().syn();
    h.raad(24);
    assert_eq!(foer, h.by().syn());
    h.raad(25);
    assert!(h.by().folk.iter().any(|a| a.job == Skov));
    let mut f = Felttog::rivaler();
    vent(&mut f, 20);
    for h in &k(&f).ledere {
        assert_eq!(h.trop(), 0);
        assert!(
            h.by()
                .huse
                .iter()
                .any(|a| a.slags == Vagtstue && a.rest > 0)
        );
        assert!(h.by().rest[0] < 160);
        assert_eq!(h.by().lager, [8, 36, 4]);
    }
    vent(&mut f, 80);
    assert_eq!(f.alarm(), 0);
    for h in &k(&f).ledere {
        assert_eq!(
            h.by()
                .huse
                .iter()
                .filter(|a| a.slags == Gaard && a.klar())
                .count(),
            3
        );
        assert!(h.by().huse.iter().any(|a| a.slags == Vagtstue && a.klar()));
        assert_eq!(h.trop(), 4);
    }
    assert_eq!(k(&f).ledere[0].by().lager, [18, 22, 4]);
    assert_eq!(f.dal().lager, [36, 50, 8]);
    assert_eq!(f.rige().folk.len(), 4);
    // Mangel på mad hindrer march. En flåde kræver også træ til alle færger.
    let m = f.krig.as_mut().unwrap();
    m.ledere[0].by_mut().lager[1] = 0;
    assert!(!m.ledere[0].klar(4, 80, &m.egne));
    m.ledere[1].by_mut().lager[0] = 0;
    m.ledere[1].antal = 4;
    assert!(!m.ledere[1].klar(5, 80, &m.egne));
    m.plan(80, true, None);
    assert!(m.tog.is_none());
}

#[test]
fn skjulte_folk_aendrer_ikke_rivalens_plan() {
    let mut a = Felttog::rivaler();
    let mut b = Felttog::rivaler();
    traen(&mut a, 2);
    vent(&mut a, 85);
    vent(&mut b, 85);
    assert_ne!(a.dal().lager, b.dal().lager);
    assert_ne!(haer(&a), haer(&b));
    assert_eq!(k(&a).syn(85), k(&b).syn(85));
    kort(&mut a, "landsby", 0);
    let foer = a.gem();
    assert!(a.ordre(r#"{"n":"hold","v":[300004]}"#).contains("Err"));
    assert_eq!(foer, a.gem());
}

#[test]
fn landangreb_fra_betalt_haer_til_besaettelse() {
    let mut f = Felttog::rivaler();
    kort(&mut f, "landsby", 0);
    vent(&mut f, 81);
    assert_eq!(f.alarm(), 105);
    assert_eq!(k(&f).tog.as_ref().unwrap().til, 4);
    samme(&f);
    kort(&mut f, "kort", 0);
    let foer = f.gem();
    assert!(f.kortordre("rejse", 7, 0).contains("Err"));
    assert_eq!(foer, f.gem());
    vent(&mut f, 105);
    let h = &k(&f).ledere[0];
    let ids = h
        .by()
        .folk
        .iter()
        .filter(|a| mobil(a))
        .map(|a| a.id)
        .collect::<Vec<_>>();
    let mad = h.by().lager[1];
    vent(&mut f, 106);
    assert_eq!(k(&f).ledere[0].by().lager[1], mad - 4);
    assert_eq!(k(&f).ledere[0].trop(), 0);
    samme(&f);
    vent(&mut f, 117);
    assert_eq!(f.fase(), "slag");
    assert!(f.forsvar());
    assert!(haer(&f).is_empty());
    assert_eq!(f.byer[&5].folk.iter().filter(|a| mobil(a)).count(), 4);
    assert_eq!(
        f.dal()
            .folk
            .iter()
            .filter(|a| a.fjende)
            .map(|a| a.id)
            .collect::<Vec<_>>(),
        ids
    );
    assert_eq!(f.dal().folk.iter().filter(|a| a.proviant).count(), 1);
    assert!(f.kortordre("tilbagetog", 0, 0).contains("Err"));
    vent(&mut f, 151);
    let mut g = Felttog::hent(&f.gem()).unwrap();
    while f.bog.tid < 192 {
        assert_eq!(f.vis(), g.vis());
        assert!(f.rige().by[4].egen);
        if f.bog.tid == 191 {
            assert_eq!(f.dal().ur, 44)
        }
        assert!(f.skridt() && g.skridt());
    }
    assert_eq!(f.oversigt(), g.oversigt());
    assert!(!f.rige().by[4].egen);
    assert_eq!(k(&f).egne[4], 3);
    assert_eq!(f.rige().sted, 5);
    assert_eq!(haer(&f).len(), 4);
    assert_eq!(f.vagter[&4].iter().map(|a| a.id).collect::<Vec<_>>(), ids);
    samme(&f);
    assert!(!f.skridt());
    kort(&mut f, "fortsaet", 0);
    assert!(f.kortordre("fortsaet", 0, 0).contains("Err"));
    traen(&mut f, 2);
    angrib(&mut f, 4);
    assert_eq!(f.bog.tid, 290);
    assert_eq!(k(&f).egne[4], DIN);
    assert_eq!(f.rapport.as_ref().unwrap().ur, 45);
    assert!(!f.vagter.contains_key(&4));
    samme(&f);
}

#[test]
fn anden_rival_betaler_faerger_og_tager_sidste_by() {
    let mut f = Felttog::rivaler();
    afslut(&mut f);
    kort(&mut f, "fortsaet", 0);
    vent(&mut f, 221);
    assert_eq!(f.alarm(), 245);
    let tog = k(&f).tog.as_ref().unwrap();
    assert_eq!((tog.i, tog.til), (1, 5));
    vent(&mut f, 245);
    let trae = k(&f).ledere[1].by().lager[0];
    vent(&mut f, 246);
    let h = &k(&f).ledere[1];
    assert_eq!(h.by().lager[0], trae - 40);
    assert_eq!(h.rige().byggeri.len(), 4);
    assert_eq!(h.trop(), 0);
    assert_eq!(k(&f).tog.as_ref().unwrap().folk.len(), 5);
    samme(&f);
    vent(&mut f, 285);
    let mad = k(&f).ledere[1].by().lager[1];
    vent(&mut f, 286);
    assert_eq!(k(&f).ledere[1].by().lager[1], mad - 4);
    assert_eq!(k(&f).ledere[1].rige().tur.unwrap().baade, 4);
    samme(&f);
    vent(&mut f, 291);
    assert_eq!(f.dal().folk.iter().filter(|a| a.fjende).count(), 5);
    assert!(f.forsvar());
    afslut(&mut f);
    assert_eq!(f.bog.tid, 366);
    assert_eq!(f.slut, Some("Begge grænsebyer faldt"));
    assert!(!f.rige().sejr);
    assert_eq!((k(&f).egne[4], k(&f).egne[5]), (3, 7));
    let foer = f.gem();
    assert!(!f.skridt());
    assert!(f.kortordre("fortsaet", 0, 0).contains("Err"));
    assert_eq!(foer, f.gem());
    assert!(Felttog::hent(&foer.replace("M8-1", "M8-0")).is_none());
    samme(&f);
}

#[test]
fn tag_middelfart_forsvar_kolding_og_vind_i_jelling() {
    let mut f = Felttog::rivaler();
    traen(&mut f, 2);
    kort(&mut f, "rejse", 7);
    vent(&mut f, 36);
    let gaarde = |d: &Dal| {
        d.huse
            .iter()
            .filter(|h| h.slags == Gaard && h.klar())
            .map(|h| h.id)
            .collect::<Vec<_>>()
    };
    let by = k(&f).ledere[1].by();
    let foer = gaarde(by);
    // Én ny gård er færdig, og en anden har stadig en byggeordre.
    assert!(foer.len() > 1 && by.huse.iter().any(|h| h.slags == Gaard && h.rest > 0));
    let a = haer(&f);
    felt(&mut f, "torv", a, 0, TORV);
    afslut(&mut f);
    assert_eq!(f.bog.tid, 102);
    assert_eq!(f.rige().sted, 7);
    assert!(!k(&f).aktiv(1));
    assert_eq!(gaarde(f.dal()), foer);
    assert!(f.dal().huse.iter().all(|h| h.ko.is_empty()));
    kort(&mut f, "fortsaet", 0);
    kort(&mut f, "rejse", 4);
    vent(&mut f, 120);
    assert_eq!(f.rige().sted, 4);
    vent(&mut f, 162);
    assert!(f.forsvar());
    assert_eq!(haer(&f).len(), 6);
    samme(&f);
    let a = haer(&f);
    felt(&mut f, "gaa", a, 0, HJEM);
    afslut(&mut f);
    assert_eq!(f.bog.tid, 187);
    assert_eq!(f.rapport.as_ref().unwrap().udfald, "Angrebet afværget");
    assert_eq!(k(&f).egne[4], DIN);
    kort(&mut f, "fortsaet", 0);
    traen(&mut f, 2);
    angrib(&mut f, 3);
    assert_eq!(f.slut, Some(SEJR));
    assert!(f.rige().sejr);
    assert_eq!(f.bog.tid, 288);
    assert_eq!(f.rige().folk.len(), 4);
    assert_eq!(f.dal().lager, [18, 16, 8]);
    assert!(
        BYER.iter()
            .all(|&i| f.rige().by[i].egen && k(&f).egne[i] == DIN)
    );
    assert!(!f.skridt());
    samme(&f);
}

#[test]
fn forsvar_kraever_baerer_og_overtal_i_hele_det_sidste_sekund() {
    let mut f = Felttog::rivaler();
    vent(&mut f, 117);
    let d = f.dal_mut();
    for a in &mut d.folk {
        a.proviant = false
    }
    assert!(f.skridt());
    assert_eq!(f.rapport.as_ref().unwrap().udfald, "Angrebet afværget");
    assert!(f.rige().by[4].egen);
    let mut f = Felttog::rivaler();
    vent(&mut f, 191);
    let d = f.dal_mut();
    d.mad = 0;
    for a in &mut d.folk {
        a.proviant = false
    }
    assert!(f.skridt());
    assert_eq!(f.rapport.as_ref().unwrap().ur, 44);
    assert!(f.rige().by[4].egen);
    let mut f = Felttog::rivaler();
    vent(&mut f, 191);
    let d = f.dal_mut();
    // Isolér overtal efter kamp. Ellers dræber de fire angribere en
    // forsvarer, og opstillingen er ikke længere tre mod tre ved optælling.
    for a in &mut d.folk {
        a.klar = d.t + 2;
    }
    for _ in 0..3 {
        d.foed(Okse, HJEM, false)
    }
    assert!(f.skridt());
    assert_eq!(f.dal().ur, 0);
    assert_eq!(f.fase(), "slag");
    assert!(f.rige().by[4].egen);
}

#[test]
fn forstaerkning_paa_sidste_mulige_sekund() {
    let mut f = Felttog::rivaler();
    vent(&mut f, 93);
    let mut sen = Felttog::hent(&f.gem()).unwrap();
    vent(&mut sen, 94);
    let foer = sen.gem();
    assert!(sen.kortordre("rejse", 4, 0).contains("ikke nå frem"));
    assert_eq!(foer, sen.gem());
    let id = haer(&f);
    kort(&mut f, "rejse", 4);
    vent(&mut f, 105);
    assert_eq!(f.rige().sted, 4);
    assert_eq!(f.alarm(), 105);
    vent(&mut f, 117);
    assert_eq!(haer(&f), id);
    assert_eq!(f.dal().syn()["fjender"], json!([]));
    let mut set = false;
    for _ in 0..28 {
        if !f.skridt() {
            break;
        }
        let d = f.dal();
        let baerer = d.folk.iter().find(|a| a.fjende && a.proviant && d.ser(a.p));
        let syn = d.syn();
        let markeret = syn["fjender"]
            .as_array()
            .unwrap()
            .iter()
            .find(|a| a["proviant"] == true);
        assert_eq!(
            baerer.map(|a| json!(a.id)),
            markeret.map(|a| a["id"].clone())
        );
        set |= markeret.is_some();
    }
    assert!(set);
    samme(&f);
}

#[test]
fn besat_base_har_den_nye_ejers_vagter() {
    // Sigrid er slået ud. Asger har senere besat Middelfart.
    let mut f = Felttog::rivaler();
    vent(&mut f, 80);
    let krig = f.krig.as_mut().unwrap();
    krig.egne[7] = 3;
    let mut trop = krig.ledere[0].udtag();
    for a in &mut trop {
        a.fjende = true
    }
    let id = trop[0].id;
    f.vagter.insert(7, trop);
    f.kald_vagt(7);
    assert_eq!(f.vagter[&7][0].id, id);
    f.efter_angreb(7, false);
    assert_eq!(f.vagter[&7][0].id, id);
    assert_eq!(k(&f).egne[7], 3);
}
