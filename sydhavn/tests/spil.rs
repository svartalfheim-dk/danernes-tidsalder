use sydhavn_m1::{Job, Spil};

fn til(s: &mut Spil, t: u32) {
    for _ in s.by().tid..t {
        s.tik();
    }
    assert_eq!(s.by().tid, t);
}

fn maal(s: &Spil, lager: u64, skov: u64, havn: Option<u8>, koe: &[u8]) {
    assert_eq!(s.by().lager, [lager, 12, 0, 0, 0, 0]);
    assert_eq!(
        (s.by().skov, s.by().havn, s.by().koe.as_slice()),
        (skov, havn, koe)
    );
}

fn ordre(s: &mut Spil, nr: u32, navn: &str, valg: u8) {
    let foer = s.laes();
    assert_eq!(s.vurder(navn, valg), "");
    assert_eq!(s.laes(), foer);
    assert_eq!(s.ordre(nr, navn, valg), "");
}

fn afslag(s: &mut Spil, nr: u32, navn: &str, valg: u8, grund: &str) {
    let foer = s.laes();
    assert!(s.vurder(navn, valg).contains(grund));
    assert!(s.ordre(nr, navn, valg).contains(grund));
    assert_eq!(foer, s.laes());
}

#[test]
fn fra_skov_til_skib_med_begge_modproever() {
    let mut s = Spil::ny();
    s.tik();
    assert_eq!(s.by().tid, 0);
    ordre(&mut s, 1, "skov", 1);
    assert_eq!(s.by().folk[0].job, Job::Skov);
    maal(&s, 3, 60, None, &[]);
    til(&mut s, 4);
    assert_eq!((s.by().folk[0].vej, s.by().folk[0].aktiv), (4, 0));
    til(&mut s, 8);
    assert_eq!(s.by().folk[0].aktiv, 4);
    maal(&s, 3, 60, None, &[]);
    til(&mut s, 9);
    maal(&s, 5, 58, None, &[]);
    til(&mut s, 28);
    afslag(&mut s, 2, "havn", 0, "Mangler 1 træ");
    maal(&s, 11, 52, None, &[]);
    til(&mut s, 29);
    assert_eq!(s.ordre(2, "havn", 0), "Mangler 1 træ");
    maal(&s, 13, 50, None, &[]);
    ordre(&mut s, 3, "havn", 0);
    assert_eq!(s.ordre(3, "havn", 0), "");
    assert_ne!(s.ordre(3, "faerge", 0), "");
    assert_eq!(s.by().folk[1].job, Job::Bygger);
    maal(&s, 1, 50, Some(0), &[]);
    afslag(&mut s, 4, "havn", 0, "optaget");
    afslag(&mut s, 5, "skov", 6, "optaget");
    til(&mut s, 40);
    afslag(&mut s, 6, "faerge", 0, "først");
    til(&mut s, 41);
    assert_eq!(s.by().folk[1].job, Job::Ledig);
    maal(&s, 5, 46, Some(12), &[]);
    til(&mut s, 53);
    afslag(&mut s, 7, "faerge", 0, "Mangler 1 træ");
    maal(&s, 9, 42, Some(12), &[]);
    til(&mut s, 54);
    ordre(&mut s, 8, "stop", 1);
    ordre(&mut s, 9, "faerge", 0);
    maal(&s, 1, 40, Some(12), &[0]);
    til(&mut s, 63);
    assert!(!s.by().vundet);
    til(&mut s, 64);
    assert!(s.by().vundet);
    maal(&s, 1, 40, Some(12), &[]);
    let slut = s.laes();
    s.tik();
    afslag(&mut s, 10, "skov", 2, "søsat");
    assert_eq!(slut, s.laes());
}

#[test]
fn stop_bevarer_vej_men_sletter_ufuldendt_arbejde() {
    let mut s = Spil::ny();
    afslag(&mut s, 1, "skov", 16, "bonde");
    ordre(&mut s, 2, "skov", 1);
    til(&mut s, 2);
    ordre(&mut s, 3, "stop", 1);
    til(&mut s, 5);
    assert_eq!(s.by().folk[0].vej, 2);
    ordre(&mut s, 4, "skov", 1);
    til(&mut s, 11);
    ordre(&mut s, 5, "stop", 1);
    ordre(&mut s, 6, "skov", 1);
    til(&mut s, 15);
    maal(&s, 3, 60, None, &[]);
    ordre(&mut s, 7, "pause", 0);
    for _ in 0..50 {
        s.tik();
    }
    assert_eq!(s.by().tid, 15);
    afslag(&mut s, 8, "stop", 1, "Fortsæt");
    ordre(&mut s, 9, "pause", 0);
    til(&mut s, 16);
    maal(&s, 5, 58, None, &[]);
    ordre(&mut s, 10, "hjem", 1);
    til(&mut s, 20);
    assert_eq!((s.by().folk[0].job, s.by().folk[0].vej), (Job::Ledig, 0));
}

#[test]
fn forskudte_arbejdere_fuld_skov_og_tom_kilde() {
    let mut s = Spil::ny();
    ordre(&mut s, 1, "skov", 1);
    til(&mut s, 2);
    afslag(&mut s, 2, "skov", 14, "tre");
    ordre(&mut s, 3, "skov", 12);
    til(&mut s, 9);
    maal(&s, 5, 58, None, &[]);
    til(&mut s, 11);
    maal(&s, 9, 54, None, &[]);
    til(&mut s, 60);
    assert!(s.by().folk.iter().all(|b| b.job == Job::Ledig));
    afslag(&mut s, 4, "skov", 2, "tom");
    til(&mut s, 120);
    maal(&s, 63, 0, None, &[]);
    ordre(&mut s, 5, "havn", 0);
    til(&mut s, 132);
    for i in 6..10 {
        ordre(&mut s, i, "faerge", 0);
    }
    afslag(&mut s, 10, "faerge", 0, "fuld");
    ordre(&mut s, 11, "afbestil", 3);
    maal(&s, 21, 0, Some(12), &[0, 0, 0]);
    til(&mut s, 133);
    ordre(&mut s, 12, "afbestil", 0);
    maal(&s, 21, 0, Some(12), &[0, 0]);
    til(&mut s, 143);
    maal(&s, 21, 0, Some(12), &[0]);
    assert!(s.by().vundet);
}

#[test]
fn tre_arbejdere_kan_naa_maalet_hurtigere() {
    let mut s = Spil::ny();
    ordre(&mut s, 1, "skov", 13);
    til(&mut s, 14);
    maal(&s, 15, 48, None, &[]);
    ordre(&mut s, 2, "havn", 0);
    til(&mut s, 26);
    maal(&s, 15, 36, Some(12), &[]);
    ordre(&mut s, 3, "faerge", 0);
    til(&mut s, 36);
    assert!(s.by().vundet);
    maal(&s, 17, 24, Some(12), &[]);
}
