//! En by gemmer kun sine lokale folk, bygninger, reserver og opgaver.
//! Lager og mobile soldater findes kun hos den aktive by.
use super::*;

pub(super) fn mobil(a: &Folk) -> bool {
    !a.fjende && a.slags != Bonde && a.job != Vagt
}

pub(super) fn oversigt(d: &Dal, uro: u32) -> serde_json::Value {
    let huse: Vec<_> = d
        .huse
        .iter()
        .filter(|a| a.slags != Vaern && a.liv > 0)
        .collect();
    json!({
        "huse": huse,
        "uro": uro,
        "folk": d.folk.iter().filter(|a| !a.fjende && !mobil(a)).count(),
        "vagt": d.folk.iter().filter(|a| a.garnison()).count(),
        "rest": d.rest
    })
}

pub(super) fn bygdemark(by: usize, tid: u32, nr: u32) -> Dal {
    let mut d = Dal::ny();
    d.folk.retain(|a| a.slags == Bonde);
    d.nr = nr;
    d.t = tid;
    d.start = None;
    d.lager = [0; 3];
    d.rest = if by <= 6 { [160, 120] } else { [120, 80] };
    d.huse[2].liv = 0;
    d.huse.push(Hus::ny(13, Vagtstue, [11, 8]));
    d.boelge = TOG.len();
    d
}

// Flyt hele personen. Liv, id og frist for næste træffer følger med.
pub(super) fn hjem(a: &mut Folk, i: usize, tid: u32) {
    let pladser = [
        [10, 9],
        [10, 11],
        [9, 8],
        [9, 12],
        [12, 10],
        [11, 12],
        [12, 7],
        [9, 6],
        [12, 5],
        [12, 13],
    ];
    a.p = pladser[i % pladser.len()];
    a.proviant = false;
    a.ko.clear();
    a.ledig();
    a.flyttet = false;
    a.saaret = tid;
}

pub(super) fn forsvar(i: usize) -> Vec<Type> {
    match i {
        7 => vec![Okse, Okse],
        8 | 12 | 14 => vec![Okse, Okse, Bue],
        9 | 13 => vec![Okse, Okse, Bue, Bue],
        _ => vec![Okse],
    }
}
impl Felttog {
    pub(super) fn skift_by(&mut self, fra: usize, til: usize) {
        let tid = self.rige().tid;
        let d = self.dal_mut();
        let mut soldater = Vec::new();
        let mut lokale = Vec::new();
        for mut a in d.folk.drain(..) {
            if mobil(&a) {
                hjem(&mut a, soldater.len(), tid);
                soldater.push(a);
            } else {
                lokale.push(a)
            }
        }
        d.folk = lokale;
        let nr = d.nr;
        let lager = std::mem::take(&mut d.lager);
        let sult = d.sult;
        let mut ny = self
            .byer
            .remove(&til)
            .unwrap_or_else(|| bygdemark(til, tid, nr));
        ny.t = tid;
        ny.nr = nr;
        ny.sult = sult;
        ny.lager = lager;
        ny.folk.extend(soldater);
        // Sluk gamle varsler. Opgaver og deres aktive arbejdstid bevares.
        ny.log.clear();
        let gammel = std::mem::replace(self.dal_mut(), ny);
        self.byer.insert(fra, gammel);
    }
    pub(super) fn indled(&mut self, fra: usize, til: usize, baade: usize) {
        let r = self.rige();
        let tid = r.tid;
        let vaern = u32::from(r.by[til].vaern);
        let start = Front {
            fra,
            til,
            tid,
            baade,
            folk: r.folk.len(),
            lager: [r.lager[0], r.lager[1] + 4, r.lager[2]],
        };
        self.kald_vagt(til);
        let vagter = self.vagter.remove(&til);
        let boelge = if self.krig.is_some() { TOG.len() } else { 0 };
        let d = self.dal_mut();
        d.start = Some(tid);
        d.boelge = boelge;
        d.huse[2].liv = vaern;
        d.tab = [0; 2];
        d.log.clear();
        if let Some(vagter) = vagter {
            d.folk.extend(vagter);
        } else {
            for slags in forsvar(til) {
                d.foed(slags, TORV, true)
            }
        }
        let pladser = [[25, 9], [26, 8], [27, 9], [26, 10]];
        for (i, a) in d.folk.iter_mut().filter(|a| a.fjende).enumerate() {
            a.p = pladser[i % 4];
            a.ledig();
        }
        for (i, a) in d.folk.iter_mut().filter(|a| mobil(a)).enumerate() {
            hjem(a, i, tid)
        }
        // Afgang har allerede betalt præcis én portion.
        let baerer = d
            .folk
            .iter_mut()
            .rev()
            .find(|a| mobil(a) && a.slags == Okse)
            .expect("Øksekriger ved afgang");
        baerer.proviant = true;
        d.sig(format!(
            "{} har sendt 4 mad. Bryd værnet i {}.",
            NAVN[fra], NAVN[til]
        ));
        self.front = Some(start);
        self.lokal = true;
    }
    pub(super) fn afgoer(&mut self, udfald: &'static str) {
        if self.dal().forsvar {
            return self.efter_forsvar(udfald);
        }
        let Some(front) = self.front.take() else {
            return;
        };
        let Front {
            fra, til, baade, ..
        } = front;
        let vundet = udfald == "Torvet er dit";
        let d = self.dal_mut();
        let vaern = d.huse[2].liv as u16;
        let tab = d.tab;
        let mut vagter = Vec::new();
        let mut egne = Vec::new();
        for mut f in d.folk.drain(..) {
            if f.fjende {
                if f.job != Angreb {
                    vagter.push(f)
                }
                continue;
            }
            f.proviant = false;
            f.ko.retain(|etape| etape.p[0] <= 14);
            if mobil(&f) || f.p[0] > 14 || f.maal[0] > 14 {
                hjem(&mut f, egne.len(), d.t);
            }
            egne.push(f)
        }
        d.folk = egne;
        let rest = d.folk.iter().filter(|a| mobil(a)).count();
        let tid = d.t;
        let lager = d.lager;
        let ur = d.ur;
        d.huse[2].liv = 0;
        d.start = None;
        d.boelge = TOG.len();
        d.ur = 0;
        d.mad = 0;
        d.sidst.clear();
        d.traef.clear();
        d.fald.clear();
        d.slut = None;
        d.log.clear();
        let r = &mut *self.kort.verden.resource_mut::<Rige>();
        r.tab += tab[0];
        r.by[til].vaern = vaern;
        r.by[til].vagt = if vundet {
            0
        } else {
            vagter.iter().map(|f| f.liv as u16).sum()
        };
        if vundet {
            r.by[til].egen = true;
            r.sted = til;
            r.sig(format!("{} er din. Felthæren er rykket ind.", NAVN[til]));
            self.skift_by(fra, til);
        } else {
            r.sted = fra;
            r.by[til].baade -= baade;
            r.by[fra].baade += baade;
            r.sig(format!("{} er stadig på fjendens hænder.", NAVN[til]));
            self.vagter.insert(til, vagter);
        }
        self.lokal = false;
        self.rapport = Some(Rapport {
            front,
            udfald,
            vundet,
            tid,
            tab,
            lager,
            rest,
            ur,
            vaern,
        });
        if self.krig.is_some() {
            self.efter_angreb(til, vundet);
        } else if udfald == "Langhuset faldt" {
            self.slut = Some("Langhuset faldt")
        } else if self.fyn() == 3 {
            self.slut = Some("Fyn er dit")
        }
        self.synk();
    }
}
