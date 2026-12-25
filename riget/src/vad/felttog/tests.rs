use super::*;
// Kør præcis samme log til det sidste arkiverede sekund med de gamle regler.
pub(super) fn historisk(f: &Felttog) -> Felttog {
    let mut b: Bog = serde_json::from_str(&f.gem()).unwrap();
    b.gammel_til = None;
    b.version = if f.krig.is_some() {
        rivaler::VERSION
    } else {
        VERSION7
    }
    .into();
    Felttog::gendan(b).unwrap()
}
fn kort(f: &mut Felttog, n: &str, x: usize) {
    f.bud(Bud::Kort {
        n: n.into(),
        x,
        valg: 0,
    })
    .unwrap();
}
fn felt(f: &mut Felttog, n: &str, v: &[u32], x: u32, p: P) {
    f.bud(Bud::Felt(Ordre {
        n: n.into(),
        v: v.to_vec(),
        x,
        p,
        q: false,
    }))
    .unwrap();
}
fn vent(f: &mut Felttog, t: u32) {
    for _ in 0..t {
        assert!(f.skridt(), "{}", f.oversigt())
    }
}
fn ankom(f: &mut Felttog, til: usize) {
    kort(f, "rejse", til);
    for _ in 0..120 {
        if f.front.is_some() {
            return;
        }
        f.skridt();
    }
    panic!("Ingen kamp ved {til}")
}
fn angrib(f: &mut Felttog) {
    let h = f
        .dal()
        .folk
        .iter()
        .rev()
        .filter(|a| mobil(a))
        .map(|a| a.id)
        .collect::<Vec<_>>();
    felt(f, "torv", &h, 0, TORV)
}
fn status(f: &Felttog) -> (String, String, String) {
    (f.laes(), f.oversigt(), f.vis())
}

#[test]
fn tag_fyn_og_genoptag_mellem_udsnit() {
    let mut f = Felttog::new();
    for (i, (by, til, frist)) in [(7, 36, 103), (8, 135, 204), (9, 236, 303)]
        .into_iter()
        .enumerate()
    {
        kort(&mut f, "landsby", 0);
        let lager = f.dal().lager;
        for _ in 0..2 {
            felt(&mut f, "okse", &[], 13, HJEM)
        }
        assert_eq!(f.dal().lager[1], lager[1] - 12);
        vent(&mut f, 20);
        kort(&mut f, "kort", 0);
        let trop = f.rige().folk.clone();
        let lager = f.dal().lager;
        ankom(&mut f, by);
        assert_eq!(f.bog.tid, til);
        assert_eq!(trop, f.rige().folk);
        assert_eq!(f.dal().lager[1], lager[1] - 4);
        assert_eq!(f.dal().lager[0], lager[0] - if i == 0 { 10 } else { 0 });
        assert_eq!(f.dal().folk.iter().filter(|a| a.proviant).count(), 1);
        let foer = f.dal().lager;
        angrib(&mut f);
        assert_eq!(f.dal().lager, foer);
        vent(&mut f, 14);
        let mut g = Felttog::hent(&f.gem()).unwrap();
        while f.bog.tid < frist {
            assert_eq!(status(&g), status(&f));
            assert!(!f.rige().by[by].egen);
            assert!(f.skridt() && g.skridt());
            if f.bog.tid == frist - 1 {
                assert_eq!(f.dal().ur, 44)
            }
        }
        assert_eq!(status(&f), status(&g));
        assert_eq!(f.fyn(), i + 1);
        assert_eq!(f.rige().sted, by);
        assert!(f.rige().by[by].egen);
        assert_eq!(f.dal().ur, 0);
        assert_eq!(f.dal().mad, 0);
        let rapport = f.rapport.as_ref().unwrap();
        assert_eq!(rapport.rest, f.rige().folk.len());
        assert_eq!(rapport.ur, 45);
        assert_eq!(rapport.tid, frist);
        let data = status(&f);
        assert!(!f.skridt());
        assert_eq!(data, status(&f));
        let g = Felttog::hent(&f.gem()).unwrap();
        assert_eq!(data, status(&g));
        if i < 2 {
            kort(&mut f, "fortsaet", 0);
            let foer = f.gem();
            assert!(f.kortordre("fortsaet", 0, 0).contains("Err"));
            assert_eq!(foer, f.gem())
        }
    }
    assert_eq!(f.slut, Some("Fyn er dit"));
    assert!(f.rige().sejr);
    assert_eq!(f.rige().folk.len(), 7);
    assert_eq!(f.rige().tab, 3);
    assert_eq!(historisk(&f).dal().lager, [14, 2, 8]);
    // t=240 og 300. 21 og 19 personer kræver 6 og 5 mad. Kun 3 og 4 på lager.
    assert_eq!(f.dal().lager, [14, 0, 8]);
    assert!(f.dal().sult);
    assert_eq!(f.uro[5], 2);
    let foer = status(&f);
    assert!(f.kortordre("rejse", 10, 0).contains("Err"));
    assert_eq!(status(&f), foer);
}
#[test]
fn rejse_retur_og_ingen_dobbelt_mad() {
    let mut f = Felttog::new();
    let opr = status(&f);
    assert!(f.kortordre("rejse", 7, 1).contains("Err"));
    assert!(f.kortordre("rejse", 100, 0).contains("Err"));
    assert!(f.ordre(r#"{"n":"okse","x":13}"#).contains("Err"));
    assert_eq!(opr, status(&f));
    kort(&mut f, "rejse", 9);
    assert_eq!(f.rige().tur.unwrap().ben.til, 7);
    vent(&mut f, 3);
    let mut g = Felttog::hent(&f.gem()).unwrap();
    vent(&mut g, 3);
    vent(&mut f, 3);
    assert_eq!(status(&g), status(&f));
    assert_eq!(f.fase(), "slag");
    assert_eq!(f.front.as_ref().unwrap().baade, 3);
    assert!(f.kortordre("rejse", 8, 0).contains("Err"));
    assert!(f.kortordre("kort", 0, 0).contains("Err"));
    let foer = f.dal().lager;
    angrib(&mut f);
    vent(&mut f, 22);
    assert_eq!(f.dal().lager, foer);
    // Afvent en faktisk træffer på værnet. En mark høstes ved sekund 30.
    while f.dal().huse[2].liv == 12 && f.bog.tid < 40 {
        assert!(f.skridt());
    }
    let efter = f.dal().lager;
    assert_eq!(efter[1], 44 + 2 * (f.bog.tid / 30));
    let liv = f.rige().folk.clone();
    let vaern = f.dal().huse[2].liv;
    assert!(vaern < 12);
    kort(&mut f, "tilbagetog", 0);
    assert_eq!(f.fyn(), 0);
    assert_eq!(f.rige().sted, 5);
    assert_eq!(f.rige().by[5].baade, 3);
    assert_eq!(f.rige().by[7].baade, 0);
    assert_eq!(f.rige().folk, liv);
    assert_eq!(f.rige().by[7].vaern as u32, vaern);
    assert_eq!(f.dal().lager, efter);
    assert!(f.kortordre("tilbagetog", 0, 0).contains("Err"));
    kort(&mut f, "fortsaet", 0);
    ankom(&mut f, 7);
    assert_eq!(f.dal().lager, [36, efter[1] - 4, 8]);
    assert_eq!(f.dal().huse[2].liv, vaern);
    assert_eq!(f.dal().ur, 0);
    assert_eq!(f.rige().folk, liv);
}
#[test]
fn landsbyen_arbejder_en_gang_og_vagten_bliver() {
    let mut f = Felttog::new();
    kort(&mut f, "landsby", 0);
    let foer = status(&f);
    assert!(f.ordre(r#"{"n":"torv","v":[14]}"#).contains("Err"));
    assert_eq!(status(&f), foer);
    felt(&mut f, "skov", &[6], 0, SKOV);
    felt(&mut f, "taarn", &[5], 0, [13, 4]);
    felt(&mut f, "okse", &[], 13, HJEM);
    kort(&mut f, "kort", 0);
    assert!(f.kortordre("rejse", 7, 0).contains("Err"));
    vent(&mut f, 25);
    kort(&mut f, "landsby", 0);
    let id = f.dal().huse[4].id;
    assert!(f.dal().huse[4].klar());
    felt(&mut f, "vagt", &[15], id, HJEM);
    vent(&mut f, 12);
    assert!(f.dal().hoj(id));
    let lager = f.dal().lager;
    assert_eq!(lager, [38, 44, 4]);
    for _ in 0..5 {
        kort(&mut f, "kort", 0);
        kort(&mut f, "landsby", 0)
    }
    assert_eq!(f.dal().lager, lager);
    kort(&mut f, "kort", 0);
    ankom(&mut f, 7);
    assert_eq!(f.front.as_ref().unwrap().folk, 4);
    assert!(f.dal().hoj(id));
    angrib(&mut f);
    while f.skridt() {}
    assert_eq!(f.rige().sted, 7);
    assert!(!f.dal().hoj(id));
    assert!(f.byer[&5].hoj(id));
    let lager = f.dal().lager;
    let rest = f.byer[&5].rest;
    kort(&mut f, "fortsaet", 0);
    kort(&mut f, "rejse", 5);
    vent(&mut f, 6);
    assert_eq!(f.rige().sted, 5);
    assert_eq!(f.fase(), "kort");
    assert!(f.dal().hoj(id));
    assert_eq!(f.dal().rest, rest);
    assert_eq!(f.dal().lager, lager);
    assert_eq!(status(&Felttog::hent(&f.gem()).unwrap()), status(&f));
}
#[test]
fn tab_af_langhus_og_afvist_fil() {
    let mut f = Felttog::new();
    ankom(&mut f, 7);
    assert!(Felttog::hent(&f.gem().replace("M7-2", "M6-1")).is_none());
    assert!(Felttog::hent(&f.gem().replace("rejse", "tilbagetog")).is_none());
    assert!(Felttog::hent(&f.gem().replace("\"tid\":6", "\"tid\":3601")).is_none());
    // Send hæren uden for landsbyen og lad angrebet nå langhuset.
    felt(&mut f, "gaa", &[14, 15, 16, 17], 0, [2, 16]);
    while f.skridt() {}
    assert_eq!(f.slut, Some("Langhuset faldt"));
    assert!(!f.rige().sejr);
    assert!(!f.rige().by[7].egen);
    assert_eq!(f.fyn(), 0);
    assert_eq!(status(&Felttog::hent(&f.gem()).unwrap()), status(&f));
}
#[test]
fn skift_til_is_og_slutfrist() {
    let mut f = Felttog::new();
    vent(&mut f, 500);
    kort(&mut f, "rejse", 7);
    assert_eq!(f.rige().tur.unwrap().baade, 0);
    vent(&mut f, 12);
    assert_eq!(f.fase(), "slag");
    kort(&mut f, "tilbagetog", 0);
    kort(&mut f, "fortsaet", 0);
    vent(&mut f, TIME - 512);
    assert_eq!(f.slut, Some("Spiltimen udløb"));
    assert!(!f.rige().sejr);
    assert!(!f.skridt());
}

#[test]
fn forsvar_uden_erobring_giver_lokalt_tidsudloeb() {
    let mut f = Felttog::new();
    kort(&mut f, "landsby", 0);
    for _ in 0..4 {
        felt(&mut f, "bue", &[], 13, HJEM);
    }
    vent(&mut f, 48);
    kort(&mut f, "kort", 0);
    ankom(&mut f, 7);
    let ankomst = f.bog.tid;
    let v = f
        .dal()
        .folk
        .iter()
        .filter(|a| mobil(a))
        .map(|a| a.id)
        .collect::<Vec<_>>();
    felt(&mut f, "gaa", &v, 0, HJEM);
    while f.skridt() {}
    let rapport = f.rapport.as_ref().unwrap();
    assert_eq!(rapport.udfald, "Tiden udløb");
    assert_eq!(rapport.tid, ankomst + FRIST);
    assert_eq!(f.fase(), "rapport");
    assert_eq!(f.fyn(), 0);
    assert_eq!(f.rige().sted, 5);
    assert_eq!(f.rige().by[5].baade, 5);
    assert_eq!(status(&f), status(&Felttog::hent(&f.gem()).unwrap()));
    kort(&mut f, "fortsaet", 0);
    assert_eq!(f.fase(), "kort");
    assert!(f.skridt());
}

#[test]
fn sidste_sekund_under_kamp_kan_ikke_gentages() {
    let mut f = Felttog::new();
    vent(&mut f, TIME - 12);
    ankom(&mut f, 7);
    assert_eq!(f.bog.tid, TIME - 6);
    angrib(&mut f);
    vent(&mut f, 6);
    assert_eq!(f.slut, Some("Spiltimen udløb"));
    assert!(!f.rige().sejr);
    assert_eq!(f.rige().sted, 5);
    assert_eq!(f.rige().by[5].baade, 3);
    assert_eq!(f.rige().by[7].baade, 0);
    assert_eq!(f.fyn(), 0);
    let g = status(&f);
    assert!(!f.skridt());
    assert!(f.kortordre("fortsaet", 0, 0).contains("Err"));
    assert_eq!(status(&f), g);
    assert_eq!(status(&Felttog::hent(&f.gem()).unwrap()), g);
}
