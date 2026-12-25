//! Venstre bred er den angrebne by. Hæren flytter kun ved en rigtig rejse.
//! Et skift af udsnit flytter det fælles lager og uret, ingen soldater.
use super::*;

impl Felttog {
    fn fokus(&mut self, fra: usize, til: usize) {
        if fra == til {
            return;
        }
        let mut ny = self.byer.remove(&til).expect("egen by har et bagland");
        let d = self.dal_mut();
        ny.lager = std::mem::take(&mut d.lager);
        ny.nr = d.nr;
        ny.t = d.t;
        ny.sult = d.sult;
        let foer = std::mem::replace(d, ny);
        self.byer.insert(fra, foer);
    }

    pub(in crate::vad::felttog) fn indfald(&mut self, tid: u32) {
        let ude = self.rige().sted;
        let k = self.krig.as_mut().unwrap();
        let tog = k.tog.take().unwrap();
        let h = &mut k.ledere[tog.i];
        let by = tog.til;
        k.haerby = ude;
        k.sidst = Some(tog.i);
        k.forsvaret = true;
        h.meld(tid, "Angriber");
        let fra = h.hjem;
        let baade = h.rige().by[by].baade;
        self.fokus(ude, by);
        let vaern = self.rige().by[by].vaern;
        let d = self.dal_mut();
        d.start = Some(tid);
        d.forsvar = true;
        d.huse[2].p = HJEM;
        d.huse[2].liv = vaern.into();
        d.tab = [0; 2];
        d.ur = 0;
        d.mad = 0;
        d.log.clear();
        let front = Front {
            fra,
            til: by,
            tid,
            baade,
            folk: d.folk.iter().filter(|a| mobil(a)).count(),
            lager: d.lager,
        };
        let mut baerer = false;
        for (i, mut a) in tog.folk.into_iter().enumerate() {
            a.fjende = true;
            a.p = [25 + (i / 3) as i16, if i % 2 == 0 { 5 } else { 13 }];
            a.proviant = !baerer && a.slags == Okse;
            baerer |= a.proviant;
            a.saet(Angreb, HJEM, 0);
            d.folk.push(a);
        }
        d.sig(format!(
            "Forsvar {}. Stands bæreren, eller slå hæren tilbage.",
            NAVN[by]
        ));
        self.front = Some(front);
        self.lokal = true;
    }

    pub(in crate::vad::felttog) fn efter_forsvar(&mut self, udfald: &'static str) {
        let front = self.front.take().unwrap();
        let til = front.til;
        let tabt = udfald == "Byen faldt";
        let d = self.dal_mut();
        let vaern = d.huse[2].liv as u16;
        let tid = d.t;
        let ur = d.ur;
        let lager = d.lager;
        let tab = d.tab;
        let mut fjender = vec![];
        let mut egne = vec![];
        for mut a in d.folk.drain(..) {
            if a.fjende {
                a.ledig();
                a.proviant = false;
                fjender.push(a)
            } else {
                if mobil(&a) || a.p[0] > 14 || a.maal[0] > 14 || (tabt && a.job == Vagt) {
                    by::hjem(&mut a, egne.len(), tid)
                }
                egne.push(a);
            }
        }
        let rest = egne.iter().filter(|a| mobil(a)).count();
        d.folk = egne;
        d.forsvar = false;
        d.huse[2].p = TORV;
        d.huse[2].liv = 0;
        d.mad = 0;
        d.ur = 0;
        d.slut = None;
        d.start = None;
        d.log.clear();
        d.sidst.clear();
        d.traef.clear();
        d.fald.clear();
        if tabt {
            ryd_ko(d)
        }
        let k = self.krig.as_mut().unwrap();
        let ude = k.haerby;
        let h = &mut k.ledere[k.sidst.unwrap()];
        k.tidligst = tid + 25;
        let r = &mut *self.kort.verden.resource_mut::<Rige>();
        r.tab += tab[0];
        r.by[til].vaern = vaern;
        if tabt {
            r.by[til].egen = false;
            r.by[til].vagt = fjender.iter().map(|a| a.liv as u16).sum();
            k.egne[til] = h.hjem;
            self.vagter.insert(til, fjender);
            h.meld(tid, "Har taget en by");
            r.sig(format!("{} har taget {}.", h.navn, NAVN[til]));
            if let Some(retur) = if ude != til {
                Some(ude)
            } else {
                [4, 5].into_iter().find(|&i| r.by[i].egen)
            } {
                r.sted = retur;
                self.skift_by(til, retur);
            }
        } else {
            let hjem = h.hjem;
            h.rige_mut().by[til].baade -= front.baade;
            h.rige_mut().by[hjem].baade += front.baade;
            h.hjemtag(fjender);
            h.meld(tid, "Slået tilbage");
            r.sig(format!("{} holdt stand.", NAVN[til]));
            self.fokus(til, ude);
        }
        self.lokal = false;
        self.rapport = Some(Rapport {
            front,
            udfald,
            vundet: !tabt,
            tid,
            tab,
            lager,
            rest,
            ur,
            vaern,
        });
        self.sejrstjek();
    }
}
