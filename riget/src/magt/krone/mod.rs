//! M5. Rigsrådet behandler kontrakter, mandater og fælles frister i samme kamp.
use super::*;
mod aftaler;
mod byliv;
mod handel;
mod modspil;
#[cfg(test)]
mod tests;
use aftaler::{Aftale, Mandat, Sendebud};
use byliv::Byliv;
use handel::Handel;

#[derive(Default)]
pub(super) struct Ting {
    pub(super) byer: [Byliv; ANTAL],
    pub(super) angreb: [bool; ANTAL],
    lande: [Rige; 4],
    pagter: [[Aftale; 4]; 4],
    mandater: [Mandat; 5],
    tur_id: u32,
    udfald: Vec<(usize, &'static str)>,
}
#[derive(Default)]
struct Rige {
    handel: Handel,
    valg: Option<u32>,
    bud: [Option<Sendebud>; 5],
    togt: Option<(usize, u32)>,
    langskib: bool,
    sidste: VecDeque<[u32; 6]>,
    stemmetal: u32,
    udgaaet: bool,
    log: VecDeque<String>,
}
impl Ting {
    pub(super) fn fred(&self, p: usize, q: usize, t: u32) -> bool {
        q < INGEN && p != q && self.pagter[p.min(q)][p.max(q)].fred > t
    }
    fn nummer(&mut self) -> u32 {
        self.tur_id += 1;
        self.tur_id
    }
}
impl Kamp {
    pub(super) fn fred(&self, p: usize, q: usize) -> bool {
        self.m5() && self.ting.fred(p, q, self.t)
    }
    fn skriv(&mut self, p: usize, tekst: String) {
        self.hof[p].sig(self.t, &tekst);
        let log = &mut self.ting.lande[p].log;
        log.push_front(format!("{:02}:{:02} · {}", self.t / 60, self.t % 60, tekst));
        log.truncate(18);
    }
    pub(super) fn kongeordre(&mut self, p: usize, n: &str, h: usize, x: usize) -> Svar {
        match n {
            "eksport" | "hjemkald" | "patrulje" | "pant" => self.handelsordre(p, n, x),
            "aftal" | "handelspagt" | "bryd" | "accepter" | "afvis" => self.forhandling(p, n, x),
            "opgave" | "valg" => self.valgordre(p, n, x),
            "lav" | "normal" | "hoej" | "fiskeri" | "bryggeri" | "bryg" | "fest" | "kirke"
            | "taarn" | "togt" => self.byordre(p, n, x),
            _ => self.landordre(p, n, h, x),
        }
    }
    pub(super) fn afregn_krone(&mut self) {
        // Ejerskifte er afsluttet. Aftaler og mandater er kun gyldige før udløbstiden.
        self.skat();
        self.vedligehold();
        self.soefart();
        self.hjaelp();
        self.ting.angreb.fill(false);
        for p in 0..4 {
            let r = &mut self.ting.lande[p];
            r.sidste.truncate(60);
            r.sidste.push_front(self.hof[p].lager);
            if !r.udgaaet
                && self.antal(p) == 0
                && !self.folk[p * 3..p * 3 + 2].iter().any(Haer::lever)
            {
                self.udtraed(p);
            }
        }
    }
    fn udtraed(&mut self, p: usize) {
        self.ting.lande[p] = Rige {
            udgaaet: true,
            ..Default::default()
        };
        for q in 0..4 {
            self.ting.pagter[p.min(q)][p.max(q)] = Aftale::default();
        }
        for m in &mut self.ting.mandater {
            if m.kandidat == Some(p) {
                m.aabn(self.t);
            }
        }
    }
    pub(super) fn kendelse(&mut self) {
        let mut udfald = self
            .vinder
            .iter()
            .map(|&p| (p, self.grund))
            .collect::<Vec<_>>();
        for p in 0..4 {
            let n = self.stemmer(p);
            let r = &mut self.ting.lande[p];
            if r.handel.frist == Some(self.t) {
                r.handel.frist = None;
                if r.handel.nye.iter().all(|&x| x) {
                    self.hof[p].lager[3] += 40;
                    udfald.push((p, "Handel · tre nye eksportleverancer"));
                } else {
                    self.hof[p].afbrudt += 1;
                    self.hof[p].sig(self.t, "Handelsforsøget udløb. Du mistede 40 sølv i pant.");
                }
            }
            if r.valg == Some(self.t) {
                r.valg = None;
                if n >= 3 {
                    udfald.push((p, "Kongevalg · flertal på tinge"));
                } else {
                    self.hof[p].afbrudt += 1;
                    self.hof[p].sig(self.t, "Valget endte uden flertal. Søg ny støtte.");
                }
            }
        }
        if !udfald.is_empty() {
            udfald.sort_by_key(|s| s.0);
            self.vinder = udfald.iter().map(|v| v.0).collect();
            self.vinder.dedup();
            self.grund = if self.vinder.len() > 1 {
                "Flere riger vandt i samme sekund"
            } else {
                udfald[0].1
            };
            self.ting.udfald = udfald;
        }
    }
    // Kun offentlige forsøg, egne bud, egne laster og egne byer vises.
    pub(super) fn tingsyn(&self) -> Value {
        let r = &self.ting.lande[0];
        let h = &self.hof[0];
        let fra = r.sidste.get(60).copied().unwrap_or([24, 40, 12, 40, 4, 0]);
        let netto: Vec<_> = (0..6)
            .map(|i| i64::from(h.lager[i]) - i64::from(fra[i]))
            .collect();
        let mut bundet = [0u32; 6];
        bundet[3] = if r.handel.frist.is_some() { 40 } else { 0 };
        for f in r.handel.skibe.iter().flatten() {
            if f.last {
                bundet[4] += 2;
            }
        }
        for b in r.bud.iter().flatten() {
            if b.last {
                bundet[b.vare] += b.antal;
            }
        }
        if let Some(f) = &h.fragt
            && f.last
        {
            bundet[4] += 2;
        }
        let byer: Vec<_> = (0..ANTAL)
            .filter(|&x| self.by[x].ejer == 0)
            .map(|x| {
                let b = &self.ting.byer[x];
                if b.oel > 0 {
                    bundet[1] += 2;
                }
                json!({"x":x,"havn":havn(x),"by":b,"moral":b.moral(self.t)})
            })
            .collect();
        let mut frister = vec![];
        if let Some((p, d)) = self.varsel {
            frister.push(json!({"p":p,"d":d,"vej":0,"tal":self.noegler(p)}));
        }
        for (p, s) in self.ting.lande.iter().enumerate() {
            if let Some(d) = s.handel.frist {
                frister.push(json!({"p":p,"d":d,"vej":1,"tal":s.handel.nye.iter().filter(|&&x|x).count(),"nye":s.handel.nye}));
            }
            if let Some(d) = s.valg {
                frister.push(json!({"p":p,"d":d,"vej":2,"tal":self.stemmer(p)}));
            }
        }
        frister.sort_by_key(|v| v["d"].as_u64());
        let pagter: Vec<_> = (1..4)
            .map(|q| json!({"p":q,"pagt":self.pagt(0,q),"ude":self.ting.lande[q].udgaaet}))
            .collect();
        json!({"frister":frister,"handel":r.handel,"ruter":self.handelsblik(),"stemmer":self.stemmer(0),
            "togt":r.togt,"langskib":r.langskib,
            "mandater":self.ting.mandater,"bud":r.bud,"valg":r.valg,"pagter":pagter,"byer":byer,"log":r.log,
            "bundet":bundet,"netto":netto,"udfald":self.ting.udfald,"stotte":r.stemmetal})
    }
}
