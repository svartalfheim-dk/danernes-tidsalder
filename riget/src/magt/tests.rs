use super::*;
impl Dyst {
    fn gaa(&mut self, n: u32) {
        for _ in 0..n {
            self.tik();
        }
    }
    fn ok(&mut self, n: &str, h: usize, x: usize) {
        let s = self.ordre(n, h, x);
        assert!(s.contains("Ok"), "{n} {h} {x} ved {} {s}", self.spil().t);
    }
    fn mig(&self) -> &Hof {
        &self.spil().hof[0]
    }
}
#[test]
fn kysten_gennemfoert_i_begge_udgaver() {
    for bane in [0, 1] {
        let mut d = Dyst::new(bane, 0);
        d.ok("forsk", 0, 3);
        d.ok("sild", 0, 0);
        if bane == 1 {
            d.ok("vagt", 0, 0);
        }
        d.gaa(11);
        assert_eq!(d.mig().skole.levering, None);
        d.tik();
        assert_eq!(d.mig().skole.tid[3], Some(27));
        d.gaa(12);
        d.ok("sild", 0, 0);
        d.gaa(20);
        assert_eq!(d.mig().skole.tid[3], Some(59));
        d.tik();
        assert!(d.mig().skole.klar(3));
        assert!(d.giv("raad", 0, 0).is_err());
        assert!(d.giv("forsk", 0, 3).is_err());
        d.ok("forsk", 0, 2);
        d.gaa(75);
        assert_eq!(d.mig().havn.solgt, 2);
        assert_eq!(d.mig().lager[3], 24);
        d.ok("raad", 0, 0);
        assert_eq!(d.mig().lager[3], 4);
        d.gaa(44);
        assert!(d.spil().vinder.is_empty());
        d.tik();
        assert_eq!(d.spil().vinder, [0]);
        let slut = d.vis(0, 0);
        d.gaa(30);
        assert_eq!(d.vis(0, 0), slut);
    }
}
#[test]
fn betaling_pause_og_bavner() {
    let mut d = Dyst::new(1, 0);
    assert!(d.giv("gentag", 0, 0).is_err());
    d.ok("forsk", 0, 0);
    d.gaa(25);
    assert!(d.giv("forsk", 0, 1).is_err());
    d.ok("pause", 0, 0);
    d.gaa(10);
    assert_eq!(d.mig().skole.tid[0], Some(25));
    d.ok("forsk", 0, 0);
    assert_eq!(d.mig().lager[3], 20);
    d.gaa(35);
    assert_eq!(d.mig().alarm, None);
    d.gaa(10);
    assert_eq!(d.mig().alarm, Some((0, 90)));
    d.gaa(10);
    assert_eq!(d.mig().alarm, None);
    let mut c = Kamp::ny(0, 0);
    c.hof[0].skole.tid = [Some(60), Some(60), None, None];
    c.hof[0].lager[1] = 59;
    assert!(c.giv(0, "raad", 0, 0).is_err());
    c.hof[0].lager[1] = 60;
    c.giv(0, "raad", 0, 0).unwrap();
    c.by[3].ejer = 1;
    c.skole();
    assert_eq!(c.hof[0].skole.raad, Some(0));
    c.by[3].ejer = 0;
    c.skole();
    assert_eq!(c.hof[0].skole.raad, Some(1));
}
#[test]
fn blokade_ledingsliste_og_gentaget_rute() {
    let mut d = Dyst::new(1, 0);
    d.ok("forsk", 0, 1);
    d.gaa(30);
    d.ok("sild", 0, 0);
    d.gaa(30);
    assert_eq!(d.mig().havn.solgt, 0);
    d.ok("retur", 0, 0);
    d.gaa(11);
    assert_eq!(d.mig().lager[4], 4);
    d.ok("leding", 0, 0);
    assert_eq!(d.spil().gaarde(0), 0);
    d.gaa(19);
    assert_eq!(d.mig().havn.skjul, 0);
    d.ok("leding", 0, 0);
    assert_eq!(d.spil().gaarde(0), 4);
    let mut d = Dyst::new(0, 0);
    d.ok("forsk", 0, 2);
    d.gaa(60);
    d.ok("gentag", 0, 0);
    d.gaa(50);
    assert_eq!(d.mig().havn.solgt, 2);
    assert_eq!(d.mig().lager[4], 0);
}
#[test]
fn maalstreg_og_delt_sejr() {
    let mut d = Dyst::new(0, 0);
    d.gaa(500);
    assert_eq!(d.spil().vinder, [1]);
    let mut d = Dyst::new(0, 0);
    for h in &mut d.verden.resource_mut::<Kamp>().hof {
        h.skole.raad = Some(44);
    }
    d.tik();
    assert_eq!(d.spil().vinder, [0, 1]);
}
#[test]
fn udsyn_og_genafspilning() {
    let mut d = Dyst::new(2, 0);
    let start = d.vis(0, 0);
    d.verden.resource_mut::<Kamp>().hof[1].lager[1] += 100;
    d.verden.resource_mut::<Kamp>().by[0].vaern = 0;
    assert_eq!(d.vis(0, 0), start);
    let mut d = Dyst::new(2, 0);
    d.gaa(4);
    assert!(d.spil().hof[1].skole.aktiv.is_none());
    d.ok("rejse", 2, 2);
    d.ok("hverv", 0, 3);
    d.gaa(4);
    assert!(d.spil().hof[1].skole.aktiv.is_some());
    assert!(d.mig().minde[2].is_some());
    d.gaa(13);
    d.ok("rejse", 0, 2);
    d.gaa(3);
    let pakke = d.gem();
    let mut e = Dyst::hent(&pakke).unwrap();
    assert!(Dyst::hent(&pakke.replace(VERSION, "ukendt")).is_none());
    assert!(Dyst::hent(&pakke.replace("hverv", "ukendt")).is_none());
    assert!(Dyst::hent("{}").is_none());
    for _ in 0..110 {
        assert_eq!(d.vis(0, 2), e.vis(0, 2));
        d.tik();
        e.tik();
    }
    assert!(
        d.spil().hof[1..]
            .iter()
            .all(|r| r.skole.antal() > 0 && r.erobret > 0)
    );
}
#[test]
fn fire_af_fem_hele_perioden() {
    let mut s = Kamp::ny(2, 0);
    for x in [0, 8, 12, 13] {
        s.by[x].ejer = 0;
    }
    s.kronen();
    assert_eq!(s.varsel, Some((0, 90)));
    s.t = 89;
    s.kronen();
    assert!(s.vinder.is_empty());
    s.by[13].ejer = 1;
    s.t = 90;
    s.kronen();
    assert_eq!(s.varsel, None);
    s.by[14].ejer = 0;
    s.t = 91;
    s.kronen();
    s.t = 181;
    s.kronen();
    assert_eq!(s.vinder, [0]);
}
#[test]
fn kontrol_og_generobring() {
    let mut s = Kamp::ny(2, 0);
    let x = 3;
    s.folk[3].sted = x;
    s.by[x].mad[1] = 60;
    s.overtag();
    assert_eq!(s.by[x].ur, 0);
    s.folk[0].sted = 4;
    for _ in 0..44 {
        s.overtag();
    }
    assert_eq!(s.by[x].ejer, 0);
    s.by[x].mad[1] = 0;
    s.overtag();
    assert_eq!(s.by[x].ur, 44);
    s.by[x].mad[1] = 1;
    s.overtag();
    assert_eq!(s.by[x].ejer, 1);
    s.folk[0].sted = x;
    s.folk[3].sted = 12;
    s.by[x].mad[0] = 45;
    for _ in 0..45 {
        s.overtag();
    }
    assert_eq!(s.by[x].ejer, 0);
}
#[test]
fn selvstaendige_modstandere() {
    for x in 0..4 {
        let mut d = Dyst::new(2, x);
        d.ok("forsk", 0, 1);
        for _ in 0..15 {
            d.gaa(120);
            let k = d.spil();
            if !k.vinder.is_empty() {
                break;
            }
        }
        assert_eq!(d.spil().vinder.len(), 1);
        assert_ne!(d.spil().vinder[0], 0);
        let resultat = d.vis(0, 0);
        let gemt = Dyst::hent(&d.gem()).unwrap();
        assert_eq!(gemt.vis(0, 0), resultat);
        assert!(d.giv("skov", 0, 0).is_err());
        d.tik();
        assert_eq!(d.vis(0, 0), resultat);
    }
}
#[test]
fn kronen_fra_roskilde() {
    let mut d = Dyst::new(2, 1);
    d.ok("skov", 0, 0);
    d.ok("forsk", 0, 1);
    for _ in 0..3 {
        d.ok("hverv", 0, 12);
    }
    d.gaa(30);
    d.ok("rejse", 0, 13);
    for t in (30..850).step_by(5) {
        if !d.spil().vinder.is_empty() {
            break;
        }
        if t == 95 {
            d.ok("forsk", 0, 3);
        }
        for (k, x) in [(0, 0), (1, 8)] {
            let s = d.spil();
            let a = &s.folk[k];
            if a.optaget() {
                continue;
            }
            if !a.lever() || a.folk.len() < 3 && s.by[a.sted].ejer == 0 {
                if s.hof[0].lager[1] >= 10 {
                    let by = if a.lever() { a.sted } else { 12 };
                    d.ordre("hverv", k, by);
                }
            } else if s.by[a.sted].ejer != 0 {
                if s.by[a.sted].mad[0] == 0 {
                    d.ordre("forsyn", k, 0);
                }
            } else if s.by[x].ejer != 0 {
                d.ordre("rejse", k, x);
            }
        }
        d.gaa(5);
    }
    let s = d.spil();
    assert_eq!(s.t, 421);
    assert_eq!(s.vinder, [0]);
}

#[test]
fn egen_faerge_giver_viden_men_intet_salg() {
    let mut s = Kamp::ny(2, 1);
    for x in [13, 14] {
        s.by[x].ejer = 0;
    }
    let id = 22 - 15;
    assert!(s.giv(0, "pendul", 0, id).is_err());
    s.hof[0].skole.tid[2] = Some(60);
    s.giv(0, "pendul", 0, id).unwrap();
    assert_eq!(s.hof[0].lager[0], 14);
    for t in 1..=48 {
        s.t = t;
        s.fragttur();
    }
    assert_eq!(s.hof[0].skole.levering, Some(22));
    assert_eq!(s.hof[0].havn.solgt, 2);
    assert_eq!(s.hof[0].lager[3], 40);
    assert_eq!(s.hof[0].lager[4], 4);
    s.giv(0, "standse", 0, 0).unwrap();
    for _ in 0..12 {
        s.fragttur();
    }
    assert!(s.hof[0].fragt.is_none());
    assert_eq!(s.by[13].baade, 1);
}
#[test]
fn anden_alder_aabner_skytten_men_giver_ingen_gratis() {
    let mut s = Kamp::ny(2, 0);
    assert!(s.giv(0, "bue", 1, 3).is_err());
    s.hof[0].skole.tid = [Some(60), Some(60), None, None];
    s.hof[0].lager[1] = 80;
    s.giv(0, "raad", 0, 0).unwrap();
    for _ in 0..45 {
        s.skole();
    }
    assert!(!s.folk[1].lever());
    s.giv(0, "bue", 1, 3).unwrap();
    for t in 1..=12 {
        s.t = t;
        s.koeer();
    }
    assert!(s.folk[1].folk[0].bue);
    assert_eq!(s.folk[1].folk[0].liv, 9);
    s.folk[1].sted = 2;
    s.by[2].vaern = 0;
    s.by[2].vagt = 0;
    s.by[2].mad[0] = 60;
    for _ in 0..45 {
        s.overtag();
    }
    assert_eq!(s.by[2].ur, 0);
}
#[test]
fn bavner_giver_mulighed_for_enkeltindkaldelse() {
    let mut d = Dyst::new(1, 0);
    d.ok("forsk", 0, 0);
    d.gaa(80);
    assert!(d.mig().alarm.is_some());
    d.ok("ind", 0, 0);
    d.ok("ind", 0, 0);
    assert_eq!(d.spil().gaarde(0), 2);
    d.gaa(10);
    assert_eq!(d.mig().havn.skjul, 0);
    d.ok("hjem", 0, 0);
    d.ok("hjem", 0, 0);
    assert_eq!(d.spil().gaarde(0), 4);
}
