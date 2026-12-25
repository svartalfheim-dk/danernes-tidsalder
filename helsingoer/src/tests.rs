use super::*;
use Type::*;

impl Spil {
    fn k(&self) -> &Kamp {
        self.verden.resource::<Kamp>()
    }
    fn kamp_mut(&mut self) -> Mut<'_, Kamp> {
        self.verden.resource_mut::<Kamp>()
    }
    fn go(&mut self, n: usize) {
        for _ in 0..n {
            self.tik()
        }
    }
    fn giv(&mut self, navn: &str) {
        self.kamp_mut().udfoer(A, navn, 0).unwrap();
    }
}
fn flyt(u: &mut Enhed, x: i16) {
    u.x = x;
    u.maal = x;
}

#[test]
fn start_og_kvittering() {
    let mut s = Spil::new();
    assert_eq!(s.k().personer(A), 7);
    assert_eq!(s.k().personer(B), 6);
    assert_eq!(s.k().riger[B].lager, VARER);
    let svar = s.ordre(1, 0, "okse", 0);
    assert!(svar.contains("Ok"));
    s.tik();
    assert_eq!(s.ordre(1, 0, "okse", 0), svar);
    assert!(s.ordre(1, 0, "vagt", 0).contains("Err"));
    let afslag = s.ordre(2, 0, "vagt", 0);
    assert!(afslag.contains("Err"));
    assert_eq!(s.ordre(2, 0, "vagt", 0), afslag);
    assert_eq!(s.k().riger[A].lager, [22, 34, 12, 40, 4, 0]);
    assert_eq!(s.k().riger[A].koe[0][0].rest, 9);
}

#[test]
fn betaling_koe_og_aflysning() {
    let mut s = Spil::new();
    for _ in 0..4 {
        s.giv("okse")
    }
    let foer = s.laes();
    assert!(s.kamp_mut().udfoer(A, "okse", 0).is_err());
    assert_eq!(s.laes(), foer);
    s.tik();
    s.kamp_mut().udfoer(A, "aflys", 3).unwrap();
    s.giv("aflys");
    assert_eq!(s.k().riger[A].lager, [18, 22, 12, 40, 4, 0]);
    s.kamp_mut().riger[A].lager[3] = 0;
    assert!(s.kamp_mut().udfoer(A, "musketer", 0).is_err());
    assert_eq!(s.k().riger[A].lager[1], 22);
}

#[test]
fn arbejde_ankomst_hoest_og_sult() {
    let mut s = Spil::new();
    s.giv("skov");
    s.go(12);
    assert_eq!(s.k().riger[A].lager[0], 24);
    s.tik();
    assert_eq!(s.k().riger[A].lager[0], 26);
    s.go(16);
    s.giv("gaard");
    s.tik();
    assert_eq!(s.k().riger[A].lager[1], 46);
    s.kamp_mut().riger[A].lager[1] = 0;
    s.go(30);
    assert_eq!(s.k().riger[A].lager[1], 6);
    assert_eq!(s.k().riger[A].lager[3], 46);
    assert_eq!(s.k().tal.hoesttab, 2);
}

#[test]
fn skjult_baad_og_sidste_sikre_spor() {
    let mut s = Spil::new();
    let billede = s.laes();
    assert!(!billede.contains("vagt"));
    s.giv("spejd");
    s.go(3);
    assert!(s.laes().contains(r#""liv":16"#));
    s.giv("spejdhjem");
    s.tik();
    let v: serde_json::Value = serde_json::from_str(&s.laes()).unwrap();
    assert_eq!(v["fjender"], serde_json::json!([]));
    let spor = &v["spor"][1];
    assert_eq!(spor["art"], "vagt");
    assert_eq!(spor["tid"], 3);
    assert_eq!(spor.as_object().unwrap().len(), 3);
    assert!(!s.k().ser(B, Sted(false, 0)));
}

#[test]
fn salve_og_kyst() {
    let mut k = Kamp::ny();
    k.torv.vaern = 0;
    k.folk.retain(|u| u.art == Okse);
    flyt(&mut k.folk[0], 16);
    k.salve();
    assert_eq!(k.folk[0].liv, 10);
    k.tid = 1;
    k.salve();
    assert_eq!(k.folk[0].liv, 10);
    k.tid = 2;
    for u in &mut k.folk {
        u.liv = 4;
    }
    k.salve();
    assert!(k.folk.is_empty());
    k.opret(A, Okse);
    k.opret(B, Vagt);
    flyt(&mut k.folk[0], 16);
    k.salve();
    assert_eq!(k.folk[1].liv, 16);
    assert_eq!(k.folk[0].liv, 10);
}

#[test]
fn forlis_foer_losning_ingen_dobbelttab() {
    let mut s = Spil::new();
    s.giv("folk");
    {
        let mut k = s.kamp_mut();
        let f = &mut k.folk[1];
        f.x = 18;
        f.liv = 7;
    }
    s.go(2);
    assert_eq!(s.k().tal.tab, 1);
    assert_eq!(s.k().tal.skibstab, 1);
    assert_eq!(s.k().fodfolk(A), 0);
    assert_eq!(s.k().personer(A), 6);
}

#[test]
fn handelsby_retursejlads_og_neutral_passage() {
    let mut s = Spil::new();
    s.giv("sild");
    s.go(8);
    s.giv("hjem");
    s.go(8);
    assert_eq!(s.k().riger[A].lager, VARER);
    s.giv("sild");
    s.go(14);
    assert_eq!(s.k().tal.handel, 1);
    assert_eq!(s.k().riger[A].lager[3], 46);
    assert_eq!(s.k().riger[B].lager[3], 42);
    assert_eq!(s.k().tal.told, 0);
    assert_eq!(s.k().slut, None);
}

fn slutkamp(tid: u16, mad: u16, lige: bool) -> Spil {
    let mut s = Spil::new();
    {
        let mut k = s.kamp_mut();
        k.tid = tid;
        k.torv.tid = 44;
        k.torv.mad = mad;
        k.torv.vaern = 0;
        k.folk.retain(|u| u.art == Okse);
        k.opret(A, Okse);
        if lige {
            k.opret(B, Okse);
        }
        for u in &mut k.folk {
            flyt(u, 16);
            u.klar = 601;
        }
    }
    s
}
#[test]
fn tre_udfald_i_sekund_600() {
    for (mad, lige, vinder, ur, soelv) in [
        (1, false, A, 0, 2),
        (0, false, B, 44, 0),
        (60, true, B, 0, 0),
    ] {
        let kopi = slutkamp(599, mad, lige).k().clone();
        for vendt in [false, true] {
            let mut s = Spil::new();
            s.verden.insert_resource(kopi.clone());
            if vendt {
                s.kamp_mut().folk.reverse();
            }
            s.tik();
            let k = s.k();
            let grund = k.slutgrund().unwrap();
            assert!(grund.contains(if lige {
                "lige mange"
            } else if mad == 0 {
                "proviant"
            } else {
                "2 sølv"
            }));
            let p = k.sidste.as_ref().unwrap();
            assert_eq!(
                (k.slut, k.torv.ejer, k.torv.tid),
                (Some(vinder), vinder, ur)
            );
            assert_eq!((p.tur, p.ejer, p.told, p.rest), (20, vinder, 2, 4));
            assert_eq!(k.tal.told, soelv);
            let saldo = k.riger[vinder].lager;
            s.kamp_mut().passage(20);
            assert_eq!(s.k().riger[vinder].lager, saldo);
            let slut = s.laes();
            s.go(3);
            assert!(s.ordre(1, 600, "okse", 0).contains("Err"));
            assert_eq!(slut, s.laes());
        }
    }
}

#[test]
fn blokade_vurderes_for_den_nye_ejer() {
    let mut s = slutkamp(569, 1, false);
    s.kamp_mut().opret(B, Vagt);
    s.tik();
    assert_eq!(s.k().torv.ejer, A);
    assert_eq!(s.k().slut, None);
    assert!(!s.k().sidste.as_ref().unwrap().aaben);
    s.go(29);
    {
        let mut k = s.kamp_mut();
        k.opret(A, Vagt);
        flyt(k.folk.last_mut().unwrap(), 20);
    }
    s.tik();
    assert_eq!(s.k().slut, Some(A));
}

#[test]
fn mad_kan_genstarte_uret_men_kun_fodfolk_taeller() {
    let mut s = slutkamp(98, 0, false);
    s.tik();
    assert_eq!(s.k().torv.tid, 44);
    {
        let mut k = s.kamp_mut();
        k.opret(A, Faerge);
        let f = k.folk.last_mut().unwrap();
        f.x = 18;
        f.maal = 20;
        f.last = Last::Mad;
    }
    s.tik();
    assert_eq!(s.k().torv.skift, Some(100));
    let mut s = slutkamp(90, 1, false);
    {
        let mut k = s.kamp_mut();
        k.folk.retain(|u| u.ejer == B);
        for art in [Spejder, Musketer] {
            k.opret(A, art);
            flyt(k.folk.last_mut().unwrap(), 16);
        }
    }
    s.tik();
    assert_eq!((s.k().torv.mad, s.k().torv.tid), (0, 0));
}

#[test]
fn afventning_giver_nederlag() {
    let mut s = Spil::new();
    s.go(601);
    assert_eq!(s.k().slut, Some(B));
    assert_eq!(s.k().tid, 600);
}
#[test]
fn over_vadet_fra_ny_kamp_uanset_reaktionstid() {
    for t in 50..55 {
        let mut s = Spil::new();
        for navn in ["okse", "okse", "musketer", "musketer"] {
            s.giv(navn);
        }
        s.go(t);
        s.giv("togt");
        s.go(130);
        assert_eq!(s.k().slut, Some(A));
        assert_eq!(s.k().tid, 120);
        assert_eq!(s.k().tal.leveret, 1);
        assert_eq!(s.k().tal.told, 2);
    }
}

#[test]
fn landgang_og_separat_madlast_fra_ny_kamp() {
    let mut s = Spil::new();
    for navn in ["skov", "okse", "vagt"] {
        s.giv(navn);
    }
    s.go(13);
    s.giv("vagt");
    s.go(12);
    s.giv("eskorte");
    s.go(17);
    s.giv("folk");
    s.go(10);
    assert_eq!(s.k().fodfolk(A), 2);
    assert_eq!(s.k().torv.tid, 0);
    s.go(11);
    s.giv("mad");
    s.go(9);
    assert_eq!(s.k().torv.tid, 0);
    s.go(48);
    assert_eq!(s.k().torv.skift, Some(117));
    assert_eq!(s.k().slut, Some(A));
    assert_eq!(s.k().tal.leveret, 1);
}

#[test]
fn for_tidlig_told_kan_ikke_genaabnes_ved_skift() {
    let mut s = slutkamp(599, 1, false);
    // Bevidst ombytning uden for det rigtige Bevy-skema.
    s.kamp_mut().tid = 600;
    s.kamp_mut().passage(20);
    s.kamp_mut().tid = 599;
    s.tik();
    let k = s.k();
    assert_eq!(k.torv.ejer, A);
    assert_eq!(k.sidste.as_ref().unwrap().ejer, B);
    assert_eq!(k.riger[A].lager[3], 52);
    assert_eq!(k.slut, Some(B));
}

#[test]
fn ukendte_tropper_udloeser_ingen_ordre_foer_syn_og_ny_vurdering() {
    let mut s = Spil::new();
    s.giv("togt");
    s.go(9);
    assert!(!s.k().ser(B, Sted(false, 9)));
    s.tik();
    assert!(s.k().riger[B].koe[0].is_empty());
    assert!(s.k().ser(B, Sted(false, 10)));
    s.tik();
    assert_eq!(s.k().riger[B].koe[0][0].rest, 9);
    assert_eq!(s.k().riger[B].lager, [22, 34, 12, 40, 4, 0]);
}
