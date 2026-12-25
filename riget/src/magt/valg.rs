use super::*;
// Kun indbyrdes kontakt på samme torv giver et slag i den strategiske opstilling.
impl Kamp {
    pub(super) fn traef(&mut self) {
        let mut skade = [0u16; 12];
        let mut vagt = [0u16; ANTAL];
        let mut vaern = [0u16; ANTAL];
        let mut angreb = [false; 12];
        for (i, a) in self.folk.iter().enumerate() {
            if a.folk.is_empty() || a.ben.is_some() || a.klar > self.t {
                continue;
            }
            let x = a.sted;
            let b = self.by[x];
            let fjende = self
                .folk
                .iter()
                .position(|f| f.p != a.p && !self.fred(a.p, f.p) && f.paa(x) && !f.folk.is_empty());
            let (maal, panser) = if let Some(j) = fjende {
                let m = &self.folk[j];
                (
                    &mut skade[j],
                    u16::from(!m.folk[0].bonde && !m.folk[0].bue)
                        + u16::from(b.ejer == m.p && b.vaern > 0),
                )
            } else if b.vagt > 0 {
                (&mut vagt[x], 1 + u16::from(b.vaern > 0))
            } else if b.ejer != a.p && !self.fred(a.p, b.ejer) && b.vaern > 0 {
                (&mut vaern[x], 3)
            } else {
                continue;
            };
            for m in &a.folk {
                let styrke: u16 = if m.bonde {
                    3
                } else if m.bue {
                    4
                } else if fjende.is_some_and(|j| self.folk[j].folk[0].bue) {
                    7
                } else {
                    5
                };
                *maal += styrke.saturating_sub(panser).max(1);
            }
            angreb[i] = true;
        }
        for (x, b) in self.by.iter_mut().enumerate() {
            if b.vagt > 0
                && self.t % 2 == 1
                && let Some(i) = self
                    .folk
                    .iter()
                    .position(|a| !a.folk.is_empty() && a.paa(x))
            {
                skade[i] += if self.folk[i].folk[0].bonde || self.folk[i].folk[0].bue {
                    5
                } else {
                    4
                };
            }
            b.vagt = b.vagt.saturating_sub(vagt[x].min(255) as u8);
            b.vaern = b.vaern.saturating_sub(vaern[x].min(255) as u8);
        }
        if self.m5() {
            self.oprorsslag(&mut skade, &mut angreb);
        }
        for (i, a) in self.folk.iter_mut().enumerate() {
            if angreb[i] {
                a.klar = self.t + 2;
            }
            if skade[i] == 0 {
                continue;
            }
            let m = &mut a.folk[0];
            m.liv = m.liv.saturating_sub(skade[i].min(255) as u8);
            if m.liv == 0 {
                let h = &mut self.hof[a.p];
                if m.bonde {
                    h.boender -= 1;
                }
                a.folk.remove(0);
                h.tab += 1;
                if a.folk.is_empty() {
                    h.sig(
                        self.t,
                        format!("Hær {} faldt ved {}.", a.h + 1, NAVN[a.sted]),
                    );
                    a.vej.clear();
                }
            }
        }
    }
    pub(super) fn overtag(&mut self) {
        for (x, b) in self.by.iter_mut().enumerate() {
            let mut n = [0usize; 4];
            for a in &self.folk {
                if a.paa(x) {
                    n[a.p] += a.folk.iter().filter(|m| !m.bue).count();
                }
            }
            let antal = n.iter().sum::<usize>() + usize::from(b.vagt > 0);
            let ny = (0..4)
                .find(|&p| {
                    p != b.ejer
                        && n[p] * 2 > antal
                        && b.vaern == 0
                        && (self.bane != 3 || !self.ting.fred(p, b.ejer, self.t))
                })
                .unwrap_or(INGEN);
            if ny != b.udfordrer {
                b.udfordrer = ny;
                b.ur = 0;
                if ny != INGEN && b.ejer != INGEN {
                    self.hof[b.ejer].sig(self.t, format!("{} er under angreb!", NAVN[x]));
                }
            }
            if ny != INGEN && b.mad[ny] > 0 {
                b.ur += 1;
            }
            for (p, t) in b.mad.iter_mut().enumerate() {
                *t = if n[p] > 0 { t.saturating_sub(1) } else { 0 };
            }
            if b.ur == 45 {
                let gammel = b.ejer;
                if self.bane == 3 {
                    self.ting.byer[x].ny_ejer();
                }
                if gammel != INGEN {
                    self.hof[gammel].sig(self.t, format!("{} er tabt.", NAVN[x]));
                }
                for a in &mut self.folk {
                    if a.sted == x && a.ben.is_none() && a.p == gammel {
                        a.vej.clear();
                        a.byg = 0;
                        a.koe = 0;
                        a.traen = 0;
                        a.typer.clear();
                        a.bue = false;
                    }
                }
                b.ejer = ny;
                b.udfordrer = INGEN;
                b.ur = 0;
                b.mad = [0; 4];
                self.hof[ny].erobret += 1;
                self.hof[ny].sig(self.t, format!("{} er nu din.", NAVN[x]));
            }
        }
    }
    pub(super) fn noegler(&self, p: usize) -> usize {
        NOEGLE.iter().filter(|&&x| self.by[x].ejer == p).count()
    }
    pub(super) fn kronen(&mut self) {
        if let Some((p, d)) = self.varsel {
            if self.noegler(p) < 4 {
                self.hof[p].afbrudt += 1;
                self.varsel = None;
                self.hof[0].sig(self.t, "Kravet på kronen er brudt.");
            } else if self.t >= d {
                self.vinder.push(p);
                self.grund = "Fire nøglebyer i 90 sekunder";
                return;
            }
        }
        if self.varsel.is_none()
            && let Some(p) = (0..4).find(|&p| self.noegler(p) >= 4)
        {
            self.varsel = Some((p, self.t + 90));
            let navn = PROFIL[self.hof[p].profil];
            self.hof[0].sig(
                self.t,
                format!("{navn} kræver kronen! 90 sekunder tilbage."),
            );
        }
        let aktive = (0..4)
            .filter(|&p| self.antal(p) > 0 || self.folk[p * 3..p * 3 + 2].iter().any(Haer::lever))
            .collect::<Vec<_>>();
        if aktive.len() == 1 {
            self.grund = "Sidste rige tilbage";
            self.vinder = aktive;
        }
    }
    fn syn(&self, p: usize, x: usize) -> bool {
        self.by[x].ejer == p
            || self.folk[p * 3..p * 3 + 3]
                .iter()
                .any(|a| a.afstand(x) <= a.syn())
    }
    fn ser(&self, p: usize, s: &Sted) -> bool {
        let Some(e) = s.ben else {
            return self.syn(p, s.sted);
        };
        for (x, d) in [(e.fra, s.gaaet), (e.til, e.laengde - s.gaaet)] {
            if self.by[x].ejer == p && d <= 6 {
                return true;
            }
            for a in &self.folk[p * 3..p * 3 + 3] {
                if a.afstand(x).saturating_add(d) <= a.syn() {
                    return true;
                }
                if let Some(b) = a.ben
                    && b.id == e.id
                {
                    let pos = if b.fra == e.fra {
                        a.gaaet
                    } else {
                        e.laengde - a.gaaet
                    };
                    if pos.abs_diff(s.gaaet) <= a.syn() {
                        return true;
                    }
                }
            }
        }
        false
    }
    pub(super) fn observer(&mut self) {
        for p in 0..self.hof.len() {
            let mut nye = vec![];
            for (i, a) in self.folk.iter().enumerate() {
                if a.p == p {
                    continue;
                }
                let s = a.spor(self.t);
                if a.lever() && self.ser(p, &s) {
                    nye.push(s);
                } else if let Some(&g) = self.hof[p].spor.iter().find(|g| g.id == i)
                    && !self.ser(p, &g)
                {
                    nye.push(g);
                }
            }
            self.hof[p].spor = nye;
            for x in 0..ANTAL {
                if self.syn(p, x) {
                    self.hof[p].minde[x] = Some(Spor {
                        ejer: self.by[x].ejer,
                        t: self.t,
                    });
                } else if self.hof[p].minde[x].is_some_and(|s| s.ejer == p) {
                    self.hof[p].minde[x] = None;
                }
            }
        }
    }
    pub(super) fn landsyn(&self, h: usize, x: usize) -> Value {
        let p = 0;
        let r = &self.hof[p];
        let by=(0..ANTAL).map(|i|{
            let b=self.by[i];
            if self.syn(p,i){
                json!({"ejer":b.ejer,"t":self.t,"vaern":b.vaern,"vagt":b.vagt,"ur":b.ur,"udfordrer":b.udfordrer,
                "mad":b.mad[p],"baade":if b.ejer==p{Some(b.baade)}else{None}})
            }else{json!(r.minde[i])}
        }).collect::<Vec<_>>();
        let mut folk = vec![];
        for s in &r.spor {
            folk.push(json!({"spor":s,"antal":(s.t==self.t).then(||self.folk[s.id].folk.len())}));
        }
        json!({"by":by,"fjender":folk,"egne":&self.folk[..3],"varsel":self.varsel,"nogle":NOEGLE,"antal":self.antal(p),
          "havne":self.havne(p),"kroner":self.noegler(p),"ruter":net(self.t),"handel":HANDEL,"vej":self.rejse(h,x),
          "slut":(!self.vinder.is_empty()).then(||(0..4).map(|i|(self.antal(i),self.noegler(i),self.hof[i].erobret,self.hof[i].skole.alder)).collect::<Vec<_>>())})
    }
    // Beslutninger bruger kun egne byer, kendte bynavne, observationer og det offentlige varsel.
    pub(super) fn plan(&mut self, p: usize) {
        if self.antal(p) == 0 {
            return;
        }
        let egne = self.egne(p);
        let side = |k: usize| &self.folk[p * 3 + k];
        let front = (0..ANTAL)
            .filter(|&x| egne[x] && self.by[x].ur > 0)
            .max_by_key(|&x| self.by[x].ur);
        let frist = self.varsel.filter(|&(q, _)| q != p).is_some();
        let base = self.raad(p).unwrap();
        let ordre = if let Some(x) = front.filter(|_| !frist) {
            (0..2)
                .find(|&k| {
                    side(k).lever() && !side(k).optaget() && egne[side(k).sted] && side(k).sted != x
                })
                .map(|k| ("rejse", k, x))
        } else {
            None
        };
        if let Some((n, k, x)) = ordre
            && self.giv(p, n, k, x).is_ok()
        {
            return;
        }
        let h = &self.hof[p];
        if !frist && h.lager[1] < 8 {
            if h.skov {
                let _ = self.giv(p, "skov", 0, 0);
            }
            return;
        }
        if !frist && h.skole.aktiv.is_none() && h.skole.antal() < 2 && h.lager[3] >= 20 {
            let i = if !h.skole.klar(1) {
                1
            } else if h.profil == 6 || h.profil == 1 {
                3
            } else {
                0
            };
            if self.giv(p, "forsk", 0, i).is_ok() {
                return;
            }
        }
        let h = &self.hof[p];
        if h.lager[1] >= 60
            && h.lager[3] >= 20
            && h.skole.antal() >= 2
            && h.skole.alder == 1
            && h.skole.raad.is_none()
            && !frist
        {
            let _ = self.giv(p, "raad", 0, 0);
            return;
        }
        if !h.skov && h.lager[0] < 50 && h.lager[1] >= 12 {
            let _ = self.giv(p, "skov", 0, 0);
            return;
        }
        if h.skov && h.lager[0] >= 70 {
            let _ = self.giv(p, "skov", 0, 0);
            return;
        }
        for k in 0..2 {
            let a = &self.folk[p * 3 + k];
            let r = &self.hof[p];
            if a.optaget() {
                continue;
            }
            if a.lever() && !egne[a.sted] {
                if self.by[a.sted].mad[p] == 0 {
                    let _ = self.giv(p, "forsyn", k, 0);
                }
                continue;
            }
            if k == 1 && self.antal(p) < 2 {
                continue;
            }
            let sted = if a.lever() { a.sted } else { base };
            let styrke = if k == 0 { 3 } else { 2 };
            if a.folk.len() < styrke && r.lager[1] >= 10 && self.giv(p, "hverv", k, sted).is_ok() {
                return;
            }
            let a = &self.folk[p * 3 + k];
            let r = &self.hof[p];
            if a.folk.len() < 2 || r.lager[1] < 4 {
                continue;
            }
            let mut maal = vec![];
            for (x, &ejet) in egne.iter().enumerate() {
                if ejet {
                    continue;
                }
                let Some(v) = self.rejse(p * 3 + k, x) else {
                    continue;
                };
                if v.pris > r.lager[0]
                    || (self.m5() && r.minde[v.stop].is_some_and(|s| self.fred(p, s.ejer)))
                {
                    continue;
                }
                let b = &self.folk[p * 3 + 1 - k];
                let ledig = !b.paa(v.stop)
                    && b.vej.back().map(|e| e.til).or_else(|| b.ben.map(|e| e.til)) != Some(v.stop);
                let afstand = vej(sted, x, self.t, 0, &[true; 18]).unwrap().tid;
                let fokus = if self.m5() && self.valgmaal(p, x) {
                    0
                } else if NOEGLE.contains(&x) {
                    1
                } else {
                    2
                };
                maal.push((!ledig, fokus, afstand, x, v.stop));
            }
            maal.sort_unstable();
            if let Some(&(_, _, _, x, y)) = maal.first() {
                let spejder = &self.folk[p * 3 + 2];
                if !self.syn(p, y)
                    && spejder.sted == sted
                    && !spejder.optaget()
                    && self.rejse(p * 3 + 2, y).is_some_and(|v| v.pris == 0)
                    && self.giv(p, "rejse", 2, y).is_ok()
                {
                    return;
                }
                if self.giv(p, "rejse", k, x).is_ok() {
                    return;
                }
            }
        }
    }
}
