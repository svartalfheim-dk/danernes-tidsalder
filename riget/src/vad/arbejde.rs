use super::*;
use danernes_tidsalder::arbejde::{Arbejde, Arbejdssted, afslut};
impl Dal {
    pub(super) fn maaltid(&mut self, antal: usize) {
        let pris = antal.div_ceil(4) as u32;
        self.sult = self.lager[1] < pris;
        self.lager[1] = self.lager[1].saturating_sub(pris);
    }
    pub(super) fn betal(&mut self, pris: [u32; 3]) -> Result<(), &'static str> {
        for (i, k) in pris.iter().enumerate() {
            if self.lager[i] < *k {
                return Err([
                    "Du mangler træ. Vælg en bonde og skoven.",
                    "Du mangler mad. Sæt en bonde på en gård.",
                    "Du mangler sten. Sæt en bonde ved bruddet.",
                ][i]);
            }
        }
        for (r, k) in self.lager.iter_mut().zip(pris) {
            *r -= k;
        }
        Ok(())
    }
    pub(super) fn byggegrund(&self, [x, y]: P) -> bool {
        (2..=13).contains(&x)
            && (2..=16).contains(&y)
            && self
                .huse
                .iter()
                .filter(|h| h.liv > 0)
                .map(|h| h.p)
                .chain([SKOV, BRUD])
                .all(|[a, b]| (x - a).abs().max((y - b).abs()) >= 3)
    }
    pub(super) fn byg(&mut self, o: &Ordre) -> Svar {
        let i = self.valg(&o.v)?[0];
        let f = &self.folk[i];
        if o.v.len() != 1 || f.slags != Bonde || f.job == Byg {
            return Err("Vælg en bonde, som ikke bygger.");
        }
        let slags = match o.n.as_str() {
            "gaard" => Gaard,
            "taarn" => Taarn,
            _ => Vagtstue,
        };
        if !self.byggegrund(o.p) {
            return Err("Vælg en fri, markeret grund på vestbredden.");
        }
        if self
            .folk
            .iter()
            .any(|a| a.fjende && (a.p == o.p || afstand(a.p, HJEM) <= 1))
        {
            return Err("Fjender spærrer for byggeriet.");
        }
        if self
            .huse
            .iter()
            .filter(|h| h.liv > 0 && h.slags == slags)
            .count()
            >= if slags == Gaard { 4 } else { 1 }
        {
            return Err("Byen har allerede det tilladte antal.");
        }
        let (pris, tid, _) = slags.data();
        self.betal(pris)?;
        self.nr += 1;
        let mut h = Hus::ny(self.nr, slags, o.p);
        h.liv = 1;
        h.rest = tid;
        self.huse.push(h);
        let a = &mut self.folk[i];
        a.ko.clear();
        a.saet(Byg, o.p, self.nr);
        Ok("Grunden er reserveret. Bonden bygger ved ankomst.")
    }
    pub(super) fn koordre(&mut self, o: &Ordre) -> Svar {
        let i = self.hus(o.x).ok_or("Vælg en bygning.")?;
        let h = &self.huse[i];
        if !h.klar() || !matches!(h.slags, Langhus | Vagtstue) {
            return Err("Vælg et færdigt langhus eller en vagtstue.");
        }
        let slags = match o.n.as_str() {
            "moede" if land(o.p) => {
                self.huse[i].moede = o.p;
                return Ok("Nye folk går til mødestedet.");
            }
            "annuller" => {
                let a = h.ko.back().ok_or("Køen er tom.")?;
                let (pris, tid, _) = a.slags.data();
                if a.tid < tid {
                    return Err("Uddannelsen er allerede begyndt.");
                }
                self.huse[i].ko.pop_back();
                for (r, k) in self.lager.iter_mut().zip(pris) {
                    *r += k;
                }
                return Ok("Sidste bestilling annulleret. Varerne er tilbage.");
            }
            "bonde" if h.slags == Langhus => Bonde,
            "okse" if h.slags == Vagtstue => Okse,
            "bue" if h.slags == Vagtstue => Bue,
            _ => return Err("Ugyldig ordre til bygningen."),
        };
        if self.sult {
            return Err("Forsyn først folkene ved næste minut.");
        }
        if h.ko.len() >= 4 {
            return Err("Alle fire pladser i køen er optaget.");
        }
        if self.antal() >= self.loft() {
            return Err("Byg en gård for at få to nye pladser.");
        }
        let (pris, tid, _) = slags.data();
        self.betal(pris)?;
        self.huse[i].ko.push_back(Uddannelse { slags, tid });
        Ok("Betalt og sat i kø.")
    }
}
pub(super) fn drift(mut d: ResMut<Dal>) {
    let d = &mut *d;
    let mut beskeder = vec![];
    for a in &mut d.folk {
        if a.flyttet || a.fjende || a.p != a.maal {
            continue;
        }
        match a.job {
            Skov | Sten => {
                let j = usize::from(a.job == Sten);
                if d.rest[j] == 0 {
                    a.ledig();
                    continue;
                }
                a.arbejde += 1;
                if a.arbejde == 5 {
                    let ud = if j == 0 {
                        afslut(
                            &Arbejde {
                                resource: "træ".into(),
                                workers: vec![a.id.into()],
                            },
                            &Arbejdssted {
                                time: d.t.into(),
                                active: 5,
                                remaining: d.rest[0].into(),
                                slots: 3,
                            },
                        )
                        .unwrap()
                        .produced as u32
                    } else {
                        1
                    };
                    d.lager[j * 2] += ud;
                    if a.job == Skov {
                        a.leveret_trae += ud;
                    }
                    d.rest[j] -= ud;
                    a.arbejde = 0;
                    if d.rest[j] == 0 {
                        a.ledig();
                        beskeder.push(["Skoven er tømt.", "Bruddet er tømt."][j]);
                    }
                }
            }
            Mark if d.t.is_multiple_of(30) => {
                d.lager[1] += 2;
            }
            Byg | Lap => {
                let Some(h) = d.huse.iter_mut().find(|h| h.id == a.x && h.liv > 0) else {
                    a.ledig();
                    continue;
                };
                if a.job == Byg {
                    h.rest -= 1;
                    if h.rest == 0 {
                        h.liv = h.slags.liv();
                        a.ledig();
                        beskeder.push(match h.slags {
                            Gaard => "Gården er klar. Sæt en bonde på marken.",
                            Vagtstue => "Vagtstuen er klar. Vælg den for at hverve.",
                            _ => "Tårnet er klar. Send en soldat op i det.",
                        });
                    }
                } else {
                    a.arbejde += 1;
                    if h.liv == h.slags.liv() || d.lager[0] == 0 {
                        a.ledig();
                    } else if a.arbejde == 5 {
                        h.liv = (h.liv + 5).min(h.slags.liv());
                        d.lager[0] -= 1;
                        a.arbejde = 0;
                        if h.liv == h.slags.liv() {
                            a.ledig();
                        }
                    }
                }
            }
            _ => {}
        }
    }
    let mut foedte = vec![];
    for h in &mut d.huse {
        if !h.klar() {
            continue;
        }
        if let Some(q) = h.ko.front_mut() {
            q.tid -= 1;
            if q.tid == 0 {
                foedte.push((h.p, q.slags, h.moede));
                h.ko.pop_front();
            }
        }
    }
    for (p, k, m) in foedte {
        d.foed(k, p, false);
        if p != m {
            d.folk.last_mut().unwrap().saet(Gaa, m, 0);
        }
        beskeder.push(match k {
            Bonde => "En ny bonde er klar.",
            Okse => "En ny øksekriger er klar.",
            _ => "En ny bueskytte er klar.",
        });
    }
    if !d.rigsforsyning && d.t.is_multiple_of(60) {
        let antal = d.folk.iter().filter(|f| !f.fjende).count();
        d.maaltid(antal);
        if d.sult {
            beskeder.push("Madmangel. Uddannelse kræver forsyning ved næste minut.")
        }
    }
    for b in beskeder {
        d.sig(b);
    }
}
