use super::*;
// Kontraktens skib kan først benyttes igen efter hjemkomst. Uden lovlig
// adgang bliver det liggende med lasten, indtil vejen åbnes eller det kaldes hjem.
#[derive(Clone, Copy, Serialize)]
pub(super) struct Kontrakt {
    id: u32,
    frem: u16,
    retur: bool,
    pub(super) last: bool,
    vent: bool,
}
#[derive(Default, Copy, Clone, Serialize)]
pub(super) struct Vagt {
    pub(super) aktive: u16,
    pub(super) klar: u32,
}
#[derive(Default, Serialize)]
pub(super) struct Handel {
    pub(super) skibe: [Option<Kontrakt>; 3],
    pub(super) vagt: [Vagt; 3],
    pub(super) solgt: [u32; 3],
    pub(super) frist: Option<u32>,
    pub(super) nye: [bool; 3],
    salg: u32,
    told: u32,
    betalt: u32,
    sidste: [u32; 3],
}
impl Kamp {
    pub(super) fn adgang(&self, p: usize, x: usize) -> bool {
        let q = self.by[x].ejer;
        q == p || q == INGEN || self.pagt(p, q).handel > self.t
    }
    pub(super) fn spaerret(&self, p: usize, i: usize) -> bool {
        let tal = |q: usize| u32::from(self.ting.lande[q].handel.vagt[i].aktive);
        let fjender: u32 = (0..4)
            .filter(|&q| q != p && !self.fred(p, q))
            .map(tal)
            .sum();
        fjender > tal(p)
    }
    pub(super) fn handelsordre(&mut self, p: usize, n: &str, i: usize) -> Svar {
        let a = &self.ting.lande[p].handel;
        if n == "pant" {
            if a.frist.is_some() {
                return Err("Dit pant er allerede bundet.");
            }
            if a.solgt.contains(&0) {
                return Err("Levér sild på alle tre ruter før du stiller pant.");
            }
            if self.hof[p].lager[3] < 40 {
                return Err("Du skal have 40 sølv i pant.");
            }
            self.hof[p].betal(0, 0, 40)?;
            let a = &mut self.ting.lande[p].handel;
            a.frist = Some(self.t + 90);
            a.nye = [false; 3];
            let navn = PROFIL[self.hof[p].profil];
            self.hof[0].sig(self.t, format!("{} kræver kronen gennem handel.", navn));
            return Ok("40 sølv i pant. Sælg igen på hver af de tre ruter inden 90 sekunder.");
        }
        let Some(&j) = HANDEL.get(i) else {
            return Err("Vælg en eksportkontrakt.");
        };
        let e = net(self.t)[j];
        if n == "hjemkald" {
            let f = self.ting.lande[p].handel.skibe[i]
                .as_mut()
                .ok_or("Skibet ligger allerede hjemme.")?;
            if f.retur {
                return Err("Skibet er på vej hjem.");
            }
            f.retur = true;
            f.vent = false;
            return Ok("Usolgte sild kommer tilbage ved hjemkomst.");
        }
        if n == "patrulje" {
            if a.vagt[i].klar != 0 {
                return Err("Vagtskibet er bestilt.");
            }
            if !self.adgang(p, e.fra) {
                return Err("Få adgang til afsenderhavnen først.");
            }
            self.hof[p].betal(12, 0, 0)?;
            self.ting.lande[p].handel.vagt[i].klar = self.t + 12 + u32::from(e.laengde.div_ceil(3));
            return Ok("Vagtskib bestilt. Det beskytter dine anløb og spærrer fjendens.");
        }
        if a.skibe[i].is_some() {
            return Err("Vent på kontraktskibets hjemkomst.");
        }
        if !self.adgang(p, e.fra) || !self.adgang(p, e.til) {
            return Err("Skaf en handelsaftale med havnens ejer under Aftaler.");
        }
        if self.spaerret(p, i) {
            return Err("Blokade ved køberen. Send et vagtskib eller slut fred.");
        }
        if self.hof[p].lager[4] < 2 {
            return Err("Lasten kræver to sild. Vælg Fiskeri ved en egen havn.");
        }
        let pris = u32::from(self.by[e.fra].ejer != p);
        self.hof[p].betal(0, 0, pris)?;
        self.hof[p].lager[4] -= 2;
        let id = self.ting.nummer();
        self.ting.lande[p].handel.skibe[i] = Some(Kontrakt {
            id,
            frem: 0,
            retur: false,
            last: true,
            vent: false,
        });
        Ok("Færgen er afgået med to sild.")
    }
    pub(super) fn soefart(&mut self) {
        let net = net(self.t);
        for (i, &j) in HANDEL.iter().enumerate() {
            let e = net[j];
            for r in &mut self.ting.lande {
                let v = &mut r.handel.vagt[i];
                if v.klar == self.t && v.klar > 0 {
                    v.klar = 0;
                    v.aktive += 1;
                }
            }
            // Én losning pr. ankomstkaj pr. sekund. Første ankomst og derefter tur-id.
            let mut ko = vec![];
            for p in 0..4 {
                let Some(mut f) = self.ting.lande[p].handel.skibe[i] else {
                    continue;
                };
                if f.retur {
                    f.frem = f.frem.saturating_sub(1);
                    if f.frem == 0 {
                        if f.last {
                            self.hof[p].lager[4] += 2;
                        }
                        self.ting.lande[p].handel.skibe[i] = None;
                        continue;
                    }
                } else {
                    f.frem = (f.frem + 1).min(e.tid);
                    if f.frem == e.tid {
                        ko.push((f.id, p));
                    }
                }
                self.ting.lande[p].handel.skibe[i] = Some(f);
            }
            ko.sort_unstable();
            let mut losset = false;
            for (id, p) in ko {
                if losset || self.spaerret(p, i) || !self.adgang(p, e.til) {
                    let f = self.ting.lande[p].handel.skibe[i].as_mut().unwrap();
                    if !f.vent {
                        f.vent = true;
                        self.hof[p].sig(self.t, format!("Skibet venter ved {}.", NAVN[e.til]));
                    }
                    continue;
                }
                let f = self.ting.lande[p].handel.skibe[i].as_mut().unwrap();
                f.vent = false;
                f.retur = true;
                f.last = false;
                self.salg(p, i, id, e.til);
                losset = true;
            }
        }
    }
    fn salg(&mut self, p: usize, i: usize, id: u32, til: usize) {
        let ejer = self.by[til].ejer;
        let told = if til == 14 && ejer != INGEN && ejer != p {
            2
        } else {
            0
        };
        if told > 0 {
            self.hof[ejer].lager[3] += told;
            self.ting.lande[ejer].handel.told += told;
            self.skriv(ejer, format!("Tur {id} gav 2 sølv i Øresundstold."));
        }
        let pris = 6 - told + u32::from(self.hof[p].profil == 2);
        self.hof[p].lager[3] += pris;
        self.hof[p].skole.levering.get_or_insert(self.t);
        let h = &mut self.ting.lande[p].handel;
        h.solgt[i] += 1;
        h.salg += pris;
        h.betalt += told;
        h.sidste[i] = id;
        if h.frist.is_some_and(|d| d - 90 < self.t && self.t <= d) {
            h.nye[i] = true;
        }
        self.skriv(
            p,
            format!("Tur {id} til {} gav {pris} sølv. Told {told}.", NAVN[til]),
        );
    }
    pub(super) fn handelsblik(&self) -> Vec<Value> {
        let net = net(self.t);
        HANDEL.iter().enumerate().map(|(i,&j)|{
            let e=net[j];
            let lukket=[e.fra,e.til].into_iter().filter(|&x|!self.adgang(0,x)).map(|x|self.by[x].ejer).collect::<Vec<_>>();
            json!({"e":e,"pris":u32::from(self.by[e.fra].ejer!=0),"lukket":lukket,"blokade":self.spaerret(0,i)})
        }).collect()
    }
}
