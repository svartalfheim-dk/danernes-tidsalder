use super::*;
fn ordre(n: &str, v: &[u32], p: P, x: u32) -> Ordre {
    Ordre {
        n: n.into(),
        v: v.to_vec(),
        p,
        x,
        q: false,
    }
}
fn til(d: &mut Vad, t: u32) {
    while d.dal().t < t && d.dal().slut.is_none() {
        d.tik();
    }
}
fn opland() -> Vad {
    let mut d = Vad::new();
    for (n, v, p) in [
        ("skov", 5, SKOV),
        ("sten", 7, BRUD),
        ("vagtstue", 6, [11, 8]),
    ] {
        d.giv(ordre(n, &[v], p, 0)).unwrap();
    }
    til(&mut d, 19);
    for _ in 0..4 {
        d.giv(ordre("okse", &[], HJEM, 13)).unwrap();
    }
    d
}
#[test]
fn fra_bonde_til_torv_og_genoptag() {
    let mut d = opland();
    til(&mut d, 103);
    assert_eq!(d.dal().tab[1], 2);
    let hold = d
        .dal()
        .folk
        .iter()
        .rev()
        .filter(|a| !a.fjende && a.slags != Bonde)
        .map(|a| a.id)
        .collect::<Vec<_>>();
    d.giv(ordre("torv", &hold, TORV, 0)).unwrap();
    til(&mut d, 114);
    let mut b = Vad::hent(&d.gem()).unwrap();
    for _ in 114..173 {
        assert_eq!(d.vis(), b.vis());
        assert_eq!(d.dal().slut, None);
        d.tik();
        b.tik();
    }
    assert_eq!(b.dal().slut, Some("Torvet er dit"));
    assert_eq!(b.vis(), d.vis());
    let slut = d.vis();
    d.tik();
    assert!(d.giv(ordre("stop", &[4], HJEM, 0)).is_err());
    assert_eq!(d.vis(), slut);
}
#[test]
fn forsvar_og_nederlag() {
    let mut d = Vad::new();
    til(&mut d, 123);
    assert_eq!(d.dal().slut, None);
    d.tik();
    assert_eq!(d.dal().slut, Some("Langhuset faldt"));
    let mut d = Vad::new();
    d.giv(ordre("sten", &[6], BRUD, 0)).unwrap();
    til(&mut d, 14);
    assert_eq!(d.dal().lager[2], 4);
    d.giv(ordre("taarn", &[5], [11, 8], 0)).unwrap();
    assert_eq!(d.dal().lager, [12, 36, 0]);
    til(&mut d, 32);
    d.giv(ordre("vagt", &[9], HJEM, 13)).unwrap();
    til(&mut d, 41);
    assert!(d.dal().hoj(13));
    til(&mut d, 125);
    assert_eq!(d.dal().slut, None);
}
#[test]
fn kun_to_passager() {
    for a in [[1, 1], [7, 9], [15, 4], [16, 13], [25, 8], [31, 17]] {
        for x in 1..=31 {
            for y in 1..=17 {
                let b = [x, y];
                if !land(b) {
                    continue;
                }
                let v = rute(a, b);
                assert_eq!(v.len(), afstand(a, b) as usize);
                assert!(v.iter().all(|&p| land(p)));
                assert_eq!(v.back().copied().unwrap_or(a), b);
            }
        }
    }
}
#[test]
fn rejse_arbejde_og_afbrudt_hoest() {
    let mut d = Vad::new();
    d.giv(ordre("skov", &[5], SKOV, 0)).unwrap();
    til(&mut d, 8);
    assert_eq!(d.dal().lager[0], 20);
    d.tik();
    assert_eq!(d.dal().lager[0], 22);
    til(&mut d, 13);
    d.giv(ordre("stop", &[5], HJEM, 0)).unwrap();
    til(&mut d, 29);
    d.giv(ordre("sten", &[4], BRUD, 0)).unwrap();
    d.tik();
    assert_eq!(d.dal().lager, [22, 36, 2]);
    assert_eq!(d.dal().rest, [158, 120]);
}
#[test]
fn pris_bygger_og_grund() {
    let mut d = Vad::new();
    let sti = [10, 13];
    let ny = ordre("gaard", &[7], sti, 0);
    d.giv(ny).unwrap();
    let foer = d.vis();
    for o in [
        ordre("gaard", &[6], sti, 0),
        ordre("taarn", &[5], [11, 8], 0),
        ordre("skov", &[7], SKOV, 0),
        ordre("gaard", &[5], [16, 6], 0),
    ] {
        assert!(d.giv(o).is_err());
        assert_eq!(foer, d.vis());
    }
    til(&mut d, 12);
    assert_eq!(d.dal().loft(), 14);
    assert_eq!(d.dal().huse[3].liv, 1);
    d.tik();
    assert_eq!(d.dal().loft(), 16);
    assert_eq!(d.dal().huse[3].liv, 12);
    d.giv(ordre("mark", &[7], HJEM, 13)).unwrap();
    assert!(d.giv(ordre("mark", &[5], HJEM, 13)).is_err());
    til(&mut d, 30);
    assert_eq!(d.dal().lager, [16, 40, 2]);
}
#[test]
fn bestil_annuller_og_frigiv() {
    let mut d = opland();
    assert_eq!(d.dal().antal(), 10);
    let foer = d.dal().lager;
    assert!(d.giv(ordre("okse", &[], HJEM, 13)).is_err());
    assert_eq!(foer, d.dal().lager);
    for _ in 0..3 {
        d.giv(ordre("annuller", &[], HJEM, 13)).unwrap();
    }
    assert_eq!(d.dal().antal(), 7);
    assert_eq!(d.dal().lager[1], 30);
    d.tik();
    assert!(d.giv(ordre("annuller", &[], HJEM, 13)).is_err());
    d.giv(ordre("moede", &[], [11, 7], 13)).unwrap();
    til(&mut d, 29);
    assert_eq!(d.dal().folk.last().unwrap().p, [11, 8]);
    d.tik();
    assert_eq!(d.dal().folk.last().unwrap().p, [11, 7]);
}
#[test]
fn ugyldig_fil_og_skjult_maal() {
    let mut d = opland();
    let foer = d.vis();
    assert!(!foer.contains("\"fjende\":true"));
    for o in [
        ordre("angrib", &[8], TORV, 10),
        ordre("torv", &[8, 10], TORV, 0),
        ordre("gaa", &[9, 9], TORV, 0),
        ordre("gaa", &[8], [16, 6], 0),
    ] {
        assert!(d.giv(o).is_err());
        assert_eq!(d.vis(), foer);
    }
    assert!(Vad::hent(&d.gem().replace("M6-1", "M6-0")).is_none());
    assert!(Vad::hent(&d.gem().replace("vagtstue", "usynlig")).is_none());
    assert!(Vad::hent(&d.gem().replace("\"tid\":19", "\"tid\":5")).is_none());
}
#[test]
fn samtidig_skade_og_nedkoeling() {
    let mut d = Vad::new();
    {
        let mut s = d.verden.resource_mut::<Dal>();
        s.folk.retain(|a| [8, 10].contains(&a.id));
        for f in &mut s.folk {
            f.p = [9, 9];
            f.liv = 8;
        }
    }
    d.tik();
    assert_eq!(d.dal().folk[0].liv, 4);
    d.tik();
    assert_eq!(d.dal().folk[1].liv, 4);
    d.tik();
    assert!(d.dal().folk.is_empty());
    assert_eq!(d.dal().tab, [1, 1]);
}
#[test]
fn ingen_mad_eller_flertal() {
    let mut d = Vad::new();
    {
        let mut s = d.verden.resource_mut::<Dal>();
        s.huse[2].liv = 0;
        s.folk.retain(|a| !a.fjende);
        s.folk[4].p = TORV;
        s.ur = 43;
    }
    d.tik();
    assert_eq!(d.dal().ur, 43);
    d.verden.resource_mut::<Dal>().folk[4].proviant = true;
    d.tik();
    assert_eq!((d.dal().ur, d.dal().mad), (44, 59));
    let mut s = d.verden.resource_mut::<Dal>();
    s.foed(Okse, TORV, true);
    d.tik();
    assert_eq!(d.dal().ur, 0);
    d.verden.resource_mut::<Dal>().folk[4].p = HJEM;
    d.tik();
    assert_eq!(d.dal().mad, 0);
}
#[test]
fn taarnet_kraever_en_vagt() {
    let mut d = Vad::new();
    {
        let mut s = d.verden.resource_mut::<Dal>();
        s.folk.retain(|a| [8, 10].contains(&a.id));
        s.huse.push(Hus::ny(13, Taarn, [11, 4]));
        s.folk[0].p = [11, 4];
        s.folk[1].p = [17, 4];
    }
    d.tik();
    assert_eq!(d.dal().folk[1].liv, 14);
    d.giv(ordre("vagt", &[8], HJEM, 13)).unwrap();
    d.tik();
    assert_eq!(d.dal().folk[1].liv, 11);
    d.tik();
    assert_eq!(d.dal().folk[1].liv, 11);
    d.tik();
    assert_eq!(d.dal().folk[1].liv, 8);
}

#[test]
fn reparation_efter_fem_hele_sekunder() {
    let mut spil = Vad::new();
    spil.verden.resource_mut::<Dal>().huse[0].liv = 23;
    spil.giv(ordre("lap", &[5], HJEM, 1)).unwrap();
    til(&mut spil, 7);
    assert_eq!((spil.dal().huse[0].liv, spil.dal().lager[0]), (23, 20));
    spil.tik();
    assert_eq!((spil.dal().huse[0].liv, spil.dal().lager[0]), (28, 19));
    til(&mut spil, 16);
    assert_eq!((spil.dal().huse[0].liv, spil.dal().lager[0]), (30, 18));
    assert!(spil.giv(ordre("lap", &[5], HJEM, 1)).is_err());
}
#[test]
fn sidste_trae_og_ledige_pladser() {
    let mut spil = Vad::new();
    spil.verden.resource_mut::<Dal>().rest[0] = 2;
    for id in 5..=7 {
        spil.giv(ordre("skov", &[id], SKOV, 0)).unwrap();
    }
    assert!(spil.giv(ordre("skov", &[4], SKOV, 0)).is_err());
    til(&mut spil, 19);
    assert_eq!(spil.dal().rest[0], 0);
    assert_eq!(spil.dal().lager[0], 22);
    assert!(spil.giv(ordre("skov", &[4], SKOV, 0)).is_err());
    assert!(!spil.dal().folk.iter().any(|a| a.job == Skov));
}
#[test]
fn kost_og_reserveret_plads() {
    let mut spil = Vad::new();
    spil.giv(ordre("stop", &[4], HJEM, 0)).unwrap();
    spil.verden.resource_mut::<Dal>().lager[1] = 1;
    til(&mut spil, 60);
    assert!(spil.dal().sult);
    spil.verden.resource_mut::<Dal>().lager[1] = 10;
    assert!(spil.giv(ordre("bonde", &[], HJEM, 1)).is_err());
    // Isolér næste forsyning fra det første angreb.
    spil.verden.resource_mut::<Dal>().boelge = 6;
    til(&mut spil, 120);
    assert!(!spil.dal().sult);
    assert_eq!(spil.dal().lager[1], 8);
    spil.giv(ordre("bonde", &[], HJEM, 1)).unwrap();
    assert_eq!(spil.dal().antal(), 7);
    for _ in 0..7 {
        spil.verden.resource_mut::<Dal>().foed(Bonde, HJEM, false);
    }
    assert_eq!(spil.dal().antal(), spil.dal().loft());
    assert!(spil.giv(ordre("bonde", &[], HJEM, 1)).is_err());
    assert_eq!(spil.dal().lager[1], 4);
}
#[test]
fn etaper_og_frist() {
    let mut spil = Vad::new();
    spil.giv(ordre("gaa", &[8, 9], [20, 13], 0)).unwrap();
    let mut q = ordre("gaa", &[8, 9], [19, 12], 0);
    q.q = true;
    spil.giv(q).unwrap();
    til(&mut spil, 16);
    assert!(
        spil.dal()
            .folk
            .iter()
            .filter(|a| matches!(a.id, 8 | 9))
            .all(|a| a.p == [19, 12] && a.ko.is_empty())
    );
    spil.verden.resource_mut::<Dal>().boelge = 6;
    til(&mut spil, 599);
    assert_eq!(spil.dal().slut, None);
    spil.tik();
    assert_eq!(spil.dal().slut, Some("Tiden udløb"));
}
