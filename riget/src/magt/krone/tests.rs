use super::*;
type Ordre = (u32, &'static str, usize, usize);
fn koer(h: usize, ordrer: &[Ordre], indtil: u32) -> Dyst {
    let mut d = Dyst::new(3, h);
    for &(tid, n, g, x) in ordrer {
        while d.spil().t < tid && d.spil().vinder.is_empty() {
            d.tik();
        }
        let svar = d.ordre(n, g, x);
        assert!(
            svar.contains("Ok"),
            "{tid} {n} {x} {svar} {:?}",
            d.spil().hof[0].bud
        );
    }
    while d.spil().t < indtil && d.spil().vinder.is_empty() {
        d.tik();
    }
    d
}
const HAV: &[Ordre] = &[
    (0, "aftal", 0, 1),
    (0, "fiskeri", 0, 13),
    (0, "eksport", 0, 0),
    (0, "eksport", 0, 2),
    (38, "eksport", 0, 1),
    (48, "pant", 0, 0),
    (50, "patrulje", 0, 0),
    (58, "eksport", 0, 1),
    (78, "eksport", 0, 0),
    (98, "eksport", 0, 2),
];

const TING: &[Ordre] = &[
    (0, "aftal", 0, 1),
    (0, "aftal", 0, 2),
    (0, "aftal", 0, 3),
    (0, "opgave", 0, 0),
    (0, "opgave", 0, 2),
    (24, "opgave", 0, 4),
    (36, "valg", 0, 0),
];
const HAER: &[Ordre] = &[
    (0, "skov", 0, 0),
    (0, "forsk", 0, 1),
    (0, "hverv", 0, 11),
    (0, "hverv", 1, 11),
    (10, "hverv", 0, 11),
    (20, "hverv", 0, 11),
    (30, "rejse", 0, 13),
    (40, "hverv", 1, 11),
    (50, "hverv", 1, 11),
    (60, "rejse", 1, 12),
    (90, "rejse", 0, 13),
    (90, "rejse", 1, 8),
    (150, "hverv", 0, 13),
    (160, "rejse", 0, 14),
    (180, "rejse", 1, 8),
    (270, "hverv", 0, 11),
    (270, "rejse", 1, 8),
    (330, "hverv", 0, 11),
    (360, "hverv", 0, 11),
    (390, "hverv", 0, 11),
    (400, "rejse", 0, 0),
];
#[test]
fn alle_tre_veje_og_nederlag() {
    for (h, ordre, d, vej) in [
        (2, HAV, 138, "Handel"),
        (3, TING, 126, "Kongevalg"),
        (3, HAER, 422, "Fire nøglebyer"),
    ] {
        let mut a = koer(h, ordre, d - 1);
        assert!(a.spil().vinder.is_empty());
        a.tik();
        assert_eq!(a.spil().vinder, [0], "{vej} {:?}", a.spil().hof[0].bud);
        assert!(a.spil().grund.starts_with(vej));
        if d < 200 {
            assert_ne!(a.spil().by[14].ejer, 0);
        }
        let foer = a.vis(0, 0);
        a.tik();
        assert!(a.giv("skov", 0, 0).is_err());
        assert_eq!(a.vis(0, 0), foer);
    }
    for i in 0..4 {
        let a = koer(i, &[(0, "forsk", 0, 1)], 1200);
        assert!(!a.spil().vinder.is_empty() && !a.spil().vinder.contains(&0));
    }
}
#[test]
fn gem_i_soen_og_under_valg() {
    for (i, ordrer, t) in [(2, &HAV[..8], 63), (3, TING, 84)] {
        let mut a = koer(i, ordrer, t);
        let fil = a.gem();
        assert!(Dyst::hent(&fil.replace("M5-1", "M34-1")).is_none());
        let mut b = Dyst::hent(&fil).unwrap();
        for _ in 0..96 {
            assert_eq!(a.vis(1, 8), b.vis(1, 8));
            a.tik();
            b.tik();
        }
    }
}
#[test]
fn aftaler_og_fredsbrud() {
    let mut k = Kamp::ny(3, 1);
    assert!(k.giv(0, "handelspagt", 0, 2).is_err());
    k.giv(0, "aftal", 0, 2).unwrap();
    assert!(k.giv(0, "accepter", 0, 2).is_err());
    k.t = 30;
    assert!(k.giv(2, "accepter", 0, 0).is_err());
    k.vedligehold();
    k.giv(2, "aftal", 0, 0).unwrap();
    k.t = 59;
    k.giv(0, "accepter", 0, 2).unwrap();
    assert_eq!(k.pagt(2, 0).fred, 179);
    assert!(k.giv(0, "rejse", 0, 13).is_err());
    k.giv(0, "handelspagt", 0, 2).unwrap();
    k.giv(2, "accepter", 0, 0).unwrap();
    k.ting.mandater[3].kandidat = Some(0);
    k.giv(0, "bryd", 0, 2).unwrap();
    assert_eq!(k.stemmer(0), 0);
    assert!(!k.fred(2, 0));
    k.t = 88;
    assert!(k.giv(0, "aftal", 0, 2).is_err());
    k.t = 89;
    k.giv(0, "aftal", 0, 2).unwrap();
}
#[test]
fn gyldig_told_ny_ejer_og_hjemkald() {
    let mut k = Kamp::ny(3, 2);
    k.giv(0, "eksport", 0, 2).unwrap();
    for t in 1..12 {
        k.t = t;
        k.soefart();
    }
    assert_eq!(k.hof[0].lager[3], 40);
    k.giv(0, "aftal", 0, 1).unwrap();
    k.giv(1, "accepter", 0, 0).unwrap();
    k.giv(0, "handelspagt", 0, 1).unwrap();
    k.giv(1, "accepter", 0, 0).unwrap();
    k.by[14].ejer = 1;
    for t in 12..=24 {
        k.t = t;
        k.soefart();
    }
    assert_eq!(k.hof[1].lager[3], 42);
    assert_eq!(k.hof[0].lager[3], 45);
    assert_eq!(k.ting.lande[0].handel.solgt, [0, 0, 1]);
    k.giv(0, "eksport", 0, 0).unwrap();
    assert_eq!(k.hof[0].lager[3], 44);
    k.t = 25;
    k.soefart();
    k.giv(0, "hjemkald", 0, 0).unwrap();
    k.t = 26;
    k.soefart();
    assert_eq!(k.hof[0].lager[4], 2);
    assert_eq!(k.ting.lande[0].handel.solgt, [0, 0, 1]);
}
#[test]
fn blokade_holder_last_og_lige_styrke_aabner() {
    let mut k = Kamp::ny(3, 2);
    k.giv(0, "eksport", 0, 0).unwrap();
    k.ting.lande[1].handel.vagt[0].aktive = 1;
    for t in 1..=16 {
        k.t = t;
        k.soefart();
    }
    assert_eq!(k.hof[0].lager[3], 39);
    assert_eq!(k.ting.lande[0].handel.solgt, [0; 3]);
    assert!(k.ting.lande[0].handel.skibe[0].unwrap().last);
    k.ting.lande[0].handel.vagt[0].aktive = 1;
    k.soefart();
    assert_eq!(k.hof[0].lager[3], 46);
    k.ting.lande[1].handel.vagt[0].aktive = 2;
    for t in 17..=29 {
        k.t = t;
        k.soefart();
    }
    let lager = k.hof[0].lager;
    assert!(k.giv(0, "eksport", 0, 0).is_err());
    assert_eq!(k.hof[0].lager, lager);
}
#[test]
fn pant_sidste_sekund_og_tab() {
    for mangler in [true, false] {
        let mut k = Kamp::ny(3, 2);
        k.ting.lande[0].handel.solgt = [1, 1, 1];
        k.hof[0].lager[3] = 39;
        assert!(k.giv(0, "pant", 0, 0).is_err());
        k.hof[0].lager[3] = 40;
        k.giv(0, "pant", 0, 0).unwrap();
        assert!(k.giv(0, "pant", 0, 0).is_err());
        assert_eq!(k.ting.lande[0].handel.nye, [false; 3]);
        k.ting.lande[0].handel.nye = [true, true, false];
        k.t = 78;
        if !mangler {
            k.giv(0, "eksport", 0, 2).unwrap();
        }
        for t in 79..=90 {
            k.t = t;
            k.soefart();
            k.kendelse();
        }
        assert_eq!(k.ting.lande[0].handel.frist, None);
        if mangler {
            assert!(k.vinder.is_empty());
            assert_eq!(k.hof[0].lager[3], 0);
            assert_eq!(k.hof[0].afbrudt, 1);
        } else {
            assert_eq!(k.vinder, [0]);
        }
    }
}
#[test]
fn en_stemme_pr_by_og_udloeb_paa_valgdagen() {
    let mut k = Kamp::ny(3, 3);
    for p in [2, 0, 1] {
        k.giv(p, "opgave", 0, 0).unwrap();
    }
    k.t = 12;
    k.hjaelp();
    assert_eq!(k.stemmer(0), 1);
    assert_eq!(k.stemmer(1), 0);
    assert_eq!(k.ting.mandater[0].slut, 192);
    assert!(k.giv(2, "opgave", 0, 0).is_err());
    assert!(k.giv(0, "valg", 0, 0).is_err());
    for i in [1, 2] {
        k.ting.mandater[i] = Mandat {
            kandidat: Some(0),
            start: 1,
            slut: 200,
        };
    }
    k.t = 102;
    k.giv(0, "valg", 0, 0).unwrap();
    k.t = 120;
    k.ting.angreb[8] = true;
    k.afregn_krone();
    k.kendelse();
    assert_eq!(k.ting.lande[0].valg, Some(192));
    k.t = 130;
    k.giv(0, "opgave", 0, 4).unwrap();
    k.t = 142;
    k.hjaelp();
    assert_eq!(k.stemmer(0), 3);
    k.t = 192;
    k.afregn_krone();
    k.kendelse();
    assert_eq!(k.stemmer(0), 2);
    assert!(k.vinder.is_empty());
    assert_eq!(k.hof[0].afbrudt, 1);
}
#[test]
fn samtidig_gevinst_kun_en_gang_pr_rige() {
    let mut k = Kamp::ny(3, 1);
    k.t = 145;
    k.vinder = vec![2];
    k.grund = "Fire nøglebyer i 90 sekunder";
    for i in [2, 0] {
        let h = &mut k.ting.lande[i].handel;
        h.frist = Some(145);
        h.nye = [true; 3];
    }
    k.kendelse();
    assert_eq!(k.vinder, [0, 2]);
    assert_eq!(k.ting.udfald.len(), 3);
}

#[test]
fn fra_foerste_salg_til_fest_uden_genveje() {
    let d = koer(
        2,
        &[
            (0, "aftal", 0, 1),
            (0, "aftal", 0, 2),
            (0, "aftal", 0, 3),
            (0, "opgave", 0, 0),
            (0, "opgave", 0, 2),
            (0, "hoej", 0, 13),
            (0, "eksport", 0, 2),
            (0, "forsk", 0, 3),
            (45, "forsk", 0, 1),
            (120, "normal", 0, 13),
            (120, "raad", 0, 0),
            (165, "bryggeri", 0, 13),
            (175, "bryg", 0, 13),
            (195, "fest", 0, 13),
        ],
        195,
    );
    let k = d.spil();
    assert_eq!(k.t, 195);
    assert_eq!(k.hof[0].skole.alder, 2);
    assert_eq!(k.tingsyn()["byer"][0]["moral"], 6);
    assert_eq!(k.hof[0].lager[5], 0);
}
#[test]
fn fisk_bryggeri_og_hoej_skat() {
    let mut k = Kamp::ny(3, 2);
    assert!(k.giv(0, "bryggeri", 0, 13).is_err());
    k.giv(0, "fiskeri", 0, 13).unwrap();
    k.giv(0, "hoej", 0, 13).unwrap();
    k.hof[0].skole.alder = 2;
    for t in 1..=120 {
        k.t = t;
        k.byliv();
        k.afregn_krone();
        match t {
            17 => assert!(k.giv(0, "bryggeri", 0, 13).is_err()),
            18 => {
                k.giv(0, "bryggeri", 0, 13).unwrap();
            }
            28 => {
                k.giv(0, "bryg", 0, 13).unwrap();
                assert_eq!(k.hof[0].lager[1], 38);
            }
            37 => assert_eq!(k.hof[0].lager[4], 4),
            38 => assert_eq!(k.hof[0].lager[4], 6),
            47 => assert_eq!(k.hof[0].lager[5], 0),
            48 => assert_eq!(k.hof[0].lager[5], 1),
            _ => {}
        }
    }
    assert_eq!(k.hof[0].lager[3], 56);
    assert_eq!(k.tingsyn()["byer"][0]["by"]["varsel"], 150);
    k.giv(0, "fest", 0, 13).unwrap();
    assert_eq!(k.hof[0].lager[5], 0);
    assert_eq!(k.tingsyn()["byer"][0]["by"]["varsel"], 0);
    assert_eq!(k.tingsyn()["byer"][0]["by"]["uro"], 2);
    assert_eq!(k.ting.byer[13].moral(149), 6);
    assert_eq!(k.ting.byer[13].moral(150), 5);
    assert!(k.giv(0, "fest", 0, 13).is_err());
    k.t = 180;
    k.skat();
    k.t = 209;
    k.skat();
    assert_eq!(k.tingsyn()["byer"][0]["by"]["opror"], json!([0, 0]));
    k.t = 210;
    k.skat();
    assert_eq!(k.tingsyn()["byer"][0]["by"]["opror"], json!([8, 8]));
    let foer = k.hof[0].lager[3];
    k.t = 240;
    k.skat();
    assert_eq!(k.hof[0].lager[3], foer);
    for t in 241..260 {
        k.t = t;
        k.traef();
    }
    assert_eq!(k.tingsyn()["byer"][0]["by"]["opror"], json!([0, 0]));
}
#[test]
fn togt_og_tab_af_havn() {
    let mut k = Kamp::ny(3, 1);
    assert!(k.giv(0, "togt", 0, 12).is_err());
    k.by[14].ejer = 0;
    k.giv(0, "togt", 0, 14).unwrap();
    assert!(k.giv(0, "togt", 0, 14).is_err());
    k.by[14].ejer = 1;
    k.t = 106;
    k.byliv();
    assert_eq!(k.hof[0].lager[3], 40);
    k.by[15].ejer = 0;
    k.t = 107;
    k.byliv();
    k.t = 108;
    k.byliv();
    assert_eq!(k.hof[0].lager[3], 55);
}
#[test]
fn aftalt_hjaelp_med_en_oel() {
    let mut k = Kamp::ny(3, 0);
    k.hof[0].lager[5] = 1;
    k.giv(0, "opgave", 0, 1).unwrap();
    assert_eq!(k.gaarde(0), 3);
    assert_eq!(k.hof[0].lager[5], 0);
    assert_eq!(k.stemmer(0), 0);
    k.t = 12;
    k.hjaelp();
    assert_eq!(k.stemmer(0), 1);
    assert_eq!(k.hof[0].skole.levering, None);
    k.t = 24;
    k.hjaelp();
    assert_eq!(k.gaarde(0), 4);
    k.by[8].ejer = 0;
    k.giv(0, "hoej", 0, 8).unwrap();
    assert_eq!(k.stemmer(0), 0);
}
