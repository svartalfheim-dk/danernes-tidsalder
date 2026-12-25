use super::*;
use std::collections::BTreeSet;

impl Danmark {
    fn k(&self) -> &Rige {
        self.verden.resource::<Rige>()
    }
    fn go(&mut self, n: usize) {
        for _ in 0..n {
            self.tik()
        }
    }
    fn ordre_ok(&mut self, navn: &str, x: usize) {
        let svar = self.ordre(navn, x, 0);
        assert!(svar.contains("Ok"), "{svar}");
    }
}
#[test]
fn alle_byer_og_profiler() {
    let n = net(0);
    assert_eq!(ANTAL, 18);
    assert_eq!(n.len(), 26);
    assert_eq!(n.iter().filter(|e| e.so).count(), 11);
    assert_eq!(NAVN.into_iter().collect::<BTreeSet<_>>().len(), 18);
    for a in 0..ANTAL {
        for b in 0..ANTAL {
            let vej = vej(a, b, 0, 0, &[true; 18]).unwrap();
            let mut x = a;
            for e in vej.ben {
                assert_eq!(x, e.fra);
                x = e.til;
            }
            assert_eq!(x, b);
        }
    }
    for (p, &x) in START.iter().enumerate() {
        let r = Rige::ny(p);
        assert_eq!(r.sted, x);
        assert_eq!(r.antal(), 1);
        assert_eq!(
            r.by.iter()
                .filter(|b| b.vagt == 14 && b.vaern == 12)
                .count(),
            17
        );
    }
}
#[test]
fn kun_forbindelserne_i_kapitel_to() {
    let ruter = net(0);
    let mut antal = 0;
    for (so, linje) in [
        (false, "Aalborg Randers Aarhus Jelling Kolding Fredericia"),
        (false, "Jelling Ribe"),
        (false, "Middelfart Odense Nyborg"),
        (false, "Korsør Ringsted Roskilde København Helsingør"),
        (false, "Ringsted Vordingborg"),
        (false, "Roskilde Frederiksborg Helsingør"),
        (
            true,
            "Aalborg Aarhus Fredericia Middelfart Nyborg Korsør Vordingborg København Helsingør",
        ),
        (true, "Aarhus Helsingør"),
        (true, "København Rønne"),
        (true, "Vordingborg Rønne"),
    ] {
        let byer: Vec<_> = linje.split_whitespace().collect();
        for par in byer.windows(2) {
            antal += 1;
            let e = ruter
                .iter()
                .find(|e| e.so == so && [NAVN[e.fra], NAVN[e.til]] == par)
                .unwrap_or_else(|| panic!("Ruten {par:?} mangler"));
            let trin = match par {
                ["Fredericia", "Middelfart"] => 12,
                ["Nyborg", "Korsør"] => 20,
                [_, "Rønne"] => 48,
                _ if so => 24,
                _ => 12,
            };
            assert_eq!(e.laengde, trin);
            assert_eq!(e.tid, if so { trin / 2 } else { trin });
        }
    }
    assert_eq!(ruter.len(), antal);
    assert_eq!(
        HANDEL.map(|i| (NAVN[ruter[i].fra], NAVN[ruter[i].til])),
        [
            ("Aarhus", "Fredericia"),
            ("Nyborg", "Korsør"),
            ("København", "Helsingør")
        ]
    );
}
#[test]
fn baelter_og_oeer() {
    let alle = &[true; ANTAL];
    for t in [0, 479, 480, 499, 500, 560, 579, 580, 600, 1100] {
        let is = (500..580).contains(&(t % 600));
        assert_eq!(frost(t), is);
        assert_eq!(vej(5, 7, t, 1, alle).is_some(), is);
        assert_eq!(net(t)[LILLE].so, !is);
        assert!(vej(9, 10, t, 1, alle).is_none());
        assert_eq!(vej(10, 9, t, 2, alle).unwrap().tid, 10);
        assert_eq!(vej(14, 13, t, 1, alle).unwrap().afstand, 12);
        assert_eq!(vej(14, 13, t, 2, alle).unwrap().afstand, 24);
        for a in 0..17 {
            assert!(vej(a, 17, t, 1, alle).is_none());
        }
        assert_eq!(
            net(t).iter().filter(|e| e.til == 17 || e.fra == 17).count(),
            2
        );
        for a in [13, 15] {
            assert_eq!(vej(a, 17, t, 2, alle).unwrap().tid, 24);
        }
    }
}
#[test]
fn tvunget_i_land_ved_frost_og_toe() {
    for t in [499, 579] {
        for over in [false, true] {
            let mut s = Danmark::new(0);
            {
                let mut r = s.verden.resource_mut::<Rige>();
                r.tid = t;
                r.sted = 5;
                r.by[5].egen = true;
                r.by[7].egen = true;
                let ben = net(t)[LILLE];
                r.tur = Some(Tur {
                    ben,
                    gaaet: ben.tid / 2 + u16::from(over),
                    baade: usize::from(ben.so),
                    portion: false,
                });
            }
            s.tik();
            assert_eq!(s.k().sted, if over { 7 } else { 5 });
            assert!(s.k().tur.is_none());
            assert_eq!(s.k().by[s.k().sted].baade, usize::from(t == 499));
        }
    }
}
#[test]
fn last_pris_og_ventetid() {
    let mut s = Danmark::new(8);
    assert!(s.ordre("rejse", 13, 1).contains("Err"));
    s.ordre_ok("hverv", 13);
    s.go(10);
    s.ordre_ok("rejse", 13);
    assert_eq!(s.k().byggeri.len(), 2);
    assert_eq!(s.k().lager[0], 2);
    assert_eq!(s.k().lager[1], 34);
    s.go(20);
    assert_eq!(s.k().by[17].baade, 2);
    assert_eq!(s.k().lager[1], 34 + 8); // Høsten ved 30 ligger før afgangen.
    s.tik();
    assert_eq!(s.k().tur.unwrap().baade, 2);
    assert_eq!(s.k().lager[1], 34 + 8 - 4);
    s.go(23);
    assert_eq!(s.k().sted, 13);
    assert_eq!(s.k().by[13].baade, 2);
}
#[test]
fn en_neutral_by_stopper_rejsen() {
    let mut s = Danmark::new(0);
    s.ordre_ok("rejse", 0);
    assert_eq!(s.k().tur.unwrap().ben.til, 2);
    assert!(s.k().vej.is_empty());
    s.go(30);
    assert_eq!(s.k().sted, 3);
    assert!(s.k().folk.is_empty());
    assert!(!s.k().by[2].egen);
}
#[test]
fn hele_riget_kan_samles_fra_hvert_hjemsted() {
    for profil in 0..START.len() {
        gennemspil(profil);
    }
}
fn gennemspil(profil: usize) {
    let mut s = Danmark::new(profil);
    s.ordre_ok("arbejde", 0);
    s.ordre_ok("hverv", 0);
    s.ordre_ok("hverv", 0);
    s.go(20);
    for x in [3, 6, 4, 5, 7, 8, 9, 10, 11, 15, 12, 16, 14, 13, 17, 2, 1, 0] {
        if s.k().by[x].egen {
            continue;
        }
        assert!(!s.k().sejr);
        for _ in 0..ANTAL {
            if s.k().by[x].egen {
                break;
            }
            s.go(35);
            if s.k().folk.len() < 3 {
                s.ordre_ok("hverv", 0);
                s.go(10)
            }
            while s.k().lager[0] < 30 && s.k().skov().is_some() {
                s.go(5)
            }
            s.ordre_ok("rejse", x);
            s.go(300);
            assert!(!s.k().optaget());
        }
        assert!(s.k().by[x].egen, "{} mangler {}", PROFIL[profil], NAVN[x]);
    }
    assert!(s.k().sejr);
    assert_eq!(s.k().antal(), 18);
    let slut = s.laes();
    s.go(60);
    assert_eq!(slut, s.laes());
}
