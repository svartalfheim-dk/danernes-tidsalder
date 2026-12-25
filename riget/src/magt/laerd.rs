use super::*;
const NAVNE: [&str; 4] = ["Bavner", "Ledingsliste", "Færgeleje", "Søkort"];
#[derive(Clone, Serialize)]
pub(super) struct Skole {
    pub alder: u8,
    pub tid: [Option<u8>; 4],
    pub aktiv: Option<usize>,
    pub sted: usize,
    pub raad: Option<u8>,
    pub levering: Option<u32>,
    pub brugt: bool,
    pub foerste: Option<usize>,
}
impl Default for Skole {
    fn default() -> Self {
        Self {
            alder: 1,
            tid: [None; 4],
            aktiv: None,
            sted: 0,
            raad: None,
            levering: None,
            brugt: false,
            foerste: None,
        }
    }
}
impl Skole {
    pub fn klar(&self, i: usize) -> bool {
        self.tid[i] == Some(60)
    }
    pub fn antal(&self) -> usize {
        self.tid.iter().filter(|&&t| t == Some(60)).count()
    }
}
impl Kamp {
    pub(super) fn raad(&self, p: usize) -> Option<usize> {
        let hjem = self.hof[p].hjem;
        if self.by[hjem].ejer == p {
            Some(hjem)
        } else {
            self.by.iter().position(|b| b.ejer == p)
        }
    }
    pub(super) fn laerd(&self, p: usize) -> Option<usize> {
        if self.kyst() {
            return Some(self.hof[p].hjem);
        }
        (0..ANTAL)
            .find(|&x| self.by[x].ejer == p && havn(x))
            .or_else(|| self.raad(p))
    }
    fn egnet(&self, p: usize, x: usize, i: usize) -> bool {
        self.by[x].ejer == p && (self.kyst() || i == 1 || havn(x))
    }
    pub(super) fn forsk(&mut self, p: usize, n: &str, i: usize) -> Svar {
        let sted = self.laerd(p).ok_or("En lærd skal have en by.")?;
        let r = &mut self.hof[p];
        match n {
            "pause" => {
                if r.skole.aktiv.take().is_none() {
                    return Err("Ingen forskning i gang.");
                }
                Ok("Forskningen er sat på pause. Dit arbejde bevares.")
            }
            "raad" => {
                if r.skole.alder != 1 {
                    return Err("Du har gennemført prøvens aldersskift.");
                }
                if r.skole.raad.is_some() {
                    return Err("Rådet er allerede samlet.");
                }
                if r.skole.antal() < 2 {
                    return Err("Færdiggør to forskellige grene først.");
                }
                r.betal(0, 60, 20)?;
                r.skole.raad = Some(0);
                Ok("Rådet er samlet. 45 sekunder til næste alder.")
            }
            "forsk" if i < 4 => {
                if r.skole.klar(i) {
                    return Err("Denne viden er allerede din.");
                }
                if r.skole.aktiv.is_some() {
                    return Err("Sæt den lærde på pause først.");
                }
                if !self.egnet(p, sted, i) {
                    return Err("Erobr en havneby først. Ledingsliste kræver kun en gård.");
                }
                let r = &mut self.hof[p];
                if r.skole.tid[i].is_none() {
                    r.betal(0, 0, 20)?;
                    r.skole.tid[i] = Some(0);
                }
                r.skole.foerste.get_or_insert(i);
                r.skole.sted = sted;
                r.skole.aktiv = Some(i);
                Ok("Den lærde er i arbejde.")
            }
            _ => Err("Ukendt projekt."),
        }
    }
    pub(super) fn skole(&mut self) {
        for p in 0..self.hof.len() {
            let sted = self.laerd(p);
            if let Some(i) = self.hof[p].skole.aktiv {
                let x = self.hof[p].skole.sted;
                if !self.egnet(p, x, i) {
                    if let Some(y) = sted.filter(|&y| self.egnet(p, y, i)) {
                        self.hof[p].skole.sted = y;
                    }
                } else {
                    let r = &mut self.hof[p];
                    let s = &mut r.skole;
                    let bonus = if i == 3 && !s.brugt && s.levering.is_some() {
                        s.brugt = true;
                        15
                    } else {
                        0
                    };
                    let t = s.tid[i].get_or_insert(0);
                    *t = (*t + 1 + bonus).min(60);
                    if *t == 60 {
                        s.aktiv = None;
                        r.sig(self.t, format!("{} er færdigforsket.", NAVNE[i]));
                    }
                }
            }
            if self.raad(p).is_some() {
                let r = &mut self.hof[p];
                if let Some(t) = &mut r.skole.raad {
                    *t += 1;
                    if *t == 45 {
                        r.skole.alder = 2;
                        r.skole.raad = None;
                        r.sig(self.t, "Rådet har åbnet tidlig middelalder.");
                    }
                }
            }
        }
    }
}
