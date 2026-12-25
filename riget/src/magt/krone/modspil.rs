use super::*;
// Kommandøren ser egne lagre, tilgængelige kontrakter, åbne stemmer og varsler.
// Hvert femte sekund gives højst én accepteret ordre på samme vilkår som mennesket.
impl Kamp {
    pub(in super::super) fn valgmaal(&self, p: usize, x: usize) -> bool {
        NOEGLE.iter().position(|&y| y == x).is_some_and(|i| {
            self.ting.mandater[i]
                .kandidat
                .is_some_and(|q| q != p && !self.fred(p, q) && self.ting.lande[q].valg.is_some())
        })
    }
    fn handelspolitik(&mut self, p: usize) -> bool {
        let r = &self.ting.lande[p].handel;
        if r.frist.is_none() && !r.solgt.contains(&0) && self.hof[p].lager[3] >= 43 {
            return self.giv(p, "pant", 0, 0).is_ok();
        }
        let net = net(self.t);
        for (i, &j) in HANDEL.iter().enumerate() {
            let r = &self.ting.lande[p].handel;
            if r.frist.is_some() && r.nye[i] {
                continue;
            }
            if r.frist.is_none()
                && r.solgt[i] > 0
                && (r.solgt.contains(&0) || self.hof[p].lager[3] >= 43)
            {
                continue;
            }
            if self.spaerret(p, i) {
                if r.vagt[i].klar == 0 && self.giv(p, "patrulje", 0, i).is_ok() {
                    return true;
                }
                continue;
            }
            if r.skibe[i].is_some() {
                continue;
            }
            for x in [net[j].fra, net[j].til] {
                if !self.adgang(p, x) {
                    let q = self.by[x].ejer;
                    let a = self.pagt(p, q);
                    if a.tilbud.is_none()
                        && self
                            .giv(
                                p,
                                if a.fred > self.t {
                                    "handelspagt"
                                } else {
                                    "aftal"
                                },
                                0,
                                q,
                            )
                            .is_ok()
                    {
                        return true;
                    }
                }
            }
            if self.giv(p, "eksport", 0, i).is_ok() {
                return true;
            }
        }
        false
    }
    pub(in super::super) fn kongeplan(&mut self, p: usize) {
        if self.antal(p) == 0 {
            return;
        }
        let profil = self.hof[p].profil;
        for q in 0..4 {
            if q == p {
                continue;
            }
            let a = self.pagt(p, q);
            let andet = &self.ting.lande[q];
            let leder = andet.handel.frist.is_some()
                || andet.valg.is_some()
                || self.varsel.is_some_and(|(k, _)| k == q);
            if let Some((fra, _, _)) = a.tilbud
                && fra == q
            {
                let ordre = if leder && self.ting.lande[p].handel.frist.is_none() {
                    "afvis"
                } else {
                    "accepter"
                };
                if self.giv(p, ordre, 0, q).is_ok() {
                    return;
                }
            }
            let andet = &self.ting.lande[q];
            if andet.handel.frist.is_some() && profil == 0 && a.fred <= self.t {
                let v = self.ting.lande[p].handel.vagt[0];
                if v.aktive == 0
                    && v.klar == 0
                    && !andet.handel.nye[0]
                    && self.giv(p, "patrulje", 0, 0).is_ok()
                {
                    return;
                }
            }
        }
        if self.stemmer(p) >= 3
            && self.ting.lande[p].valg.is_none()
            && self.giv(p, "valg", 0, 0).is_ok()
        {
            return;
        }
        if self.ting.lande[p].handel.frist.is_some() && self.handelspolitik(p) {
            return;
        }
        let modkrav = self.varsel.is_some_and(|(q, _)| q != p)
            || self
                .ting
                .lande
                .iter()
                .enumerate()
                .any(|(q, r)| q != p && !self.fred(p, q) && r.valg.is_some());
        if modkrav || self.by.iter().any(|b| b.ejer == p && b.ur > 0) {
            self.plan(p);
            return;
        }
        if !self.hof[p].skov
            && self.hof[p].lager[0] < 20
            && self.hof[p].lager[1] >= 12
            && self.giv(p, "skov", 0, 0).is_ok()
        {
            return;
        }
        if profil == 2 {
            if let Some(x) =
                (0..ANTAL).find(|&x| self.by[x].ejer == p && havn(x) && !self.ting.byer[x].fisk)
                && self.giv(p, "fiskeri", 0, x).is_ok()
            {
                return;
            }
            if self.handelspolitik(p) {
                return;
            }
        }
        if profil == 3 && self.t >= 30 && self.stemmer(p) < 3 {
            for i in [3, 0, 4, 2, 1] {
                if self.giv(p, "opgave", 0, i).is_ok() {
                    return;
                }
            }
        }
        if matches!(profil, 2 | 3) && self.t < 100 {
            if self.folk[p * 3].folk.len() < 3 {
                let _ = self.giv(p, "hverv", 0, self.hof[p].hjem);
            }
            return;
        }
        self.plan(p);
    }
}
