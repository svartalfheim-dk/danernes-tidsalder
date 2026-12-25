//! Skriv spillerens syn efter ordrer ved t=0 og de næste 120 afsluttede sekunder.
//! Browserprøven bruger samme ordrer via knapperne på kortet.
use helsingoer_m2::Spil;

fn main() {
    let mut spil = Spil::new();
    for (n, ordre) in ["okse", "okse", "musketer", "musketer", "spejd"]
        .into_iter()
        .enumerate()
    {
        assert!(spil.ordre(n as u32 + 1, 0, ordre, 0).contains("Ok"));
    }
    for tid in 0..=120 {
        println!("{}", spil.laes());
        if tid == 50 {
            assert!(spil.ordre(6, tid, "togt", 0).contains("Ok"));
        }
        spil.tik();
    }
}
