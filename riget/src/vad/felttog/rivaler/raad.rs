//! En høvding får sin egen landsby og de offentlige byfaner.
//! Mål er byer. Enkeltpersoner findes først af det lokale kampsystem inden for syn.
use super::*;

pub(super) struct Hoevding {
    pub navn: &'static str,
    pub hjem: usize,
    pub antal: usize,
    pub landsby: Vad,
    pub kort: Danmark,
    pub melding: &'static str,
    pub tid: u32,
    pub angreb: u32,
}

impl Hoevding {
    pub fn ny(navn: &'static str, hjem: usize, antal: usize) -> Self {
        let mut landsby = Vad::new();
        // Adskilte id-rum gør soldatens identitet stabil, også ved en generobring.
        let mut d = by::bygdemark(hjem, 0, (hjem as u32) * 100_000);
        d.huse.retain(|h| h.slags != Vagtstue);
        d.lager = [16, 36, 4];
        landsby.verden.insert_resource(d);
        let mut kort = Danmark::new(0);
        kort.sekund = Schedule::default();
        kort.sekund.add_systems((frem, vaerft).chain());
        let r = &mut *kort.verden.resource_mut::<Rige>();
        r.sted = hjem;
        r.folk.clear();
        for (i, b) in r.by.iter_mut().enumerate() {
            b.egen = i == hjem;
        }
        Self {
            navn,
            hjem,
            antal,
            landsby,
            kort,
            melding: "Anlægger marker",
            tid: 0,
            angreb: 0,
        }
    }
    pub fn by(&self) -> &Dal {
        self.landsby.dal()
    }
    pub fn by_mut(&mut self) -> &mut Dal {
        self.landsby.verden.resource_mut::<Dal>().into_inner()
    }
    pub fn rige(&self) -> &Rige {
        self.kort.verden.resource::<Rige>()
    }
    pub fn rige_mut(&mut self) -> &mut Rige {
        self.kort.verden.resource_mut::<Rige>().into_inner()
    }
    pub fn meld(&mut self, t: u32, tekst: &'static str) {
        if self.melding != tekst {
            self.melding = tekst;
            self.tid = t;
        }
    }
    pub fn trop(&self) -> usize {
        self.by().folk.iter().filter(|a| mobil(a)).count()
    }
    pub fn udtag(&mut self) -> Vec<Folk> {
        let mut styrke = Vec::new();
        let d = self.by_mut();
        let mut lokale = Vec::new();
        for a in d.folk.drain(..) {
            if mobil(&a) {
                styrke.push(a)
            } else {
                lokale.push(a)
            }
        }
        d.folk = lokale;
        styrke
    }
    pub fn hjemtag(&mut self, folk: Vec<Folk>) {
        let tid = self.by().t;
        for (i, mut a) in folk.into_iter().enumerate() {
            a.fjende = false;
            by::hjem(&mut a, i, tid);
            self.by_mut().folk.push(a)
        }
    }

    // Bestil højst én handling pr. beslutning. Dal::giv reserverer selv pris, plads og tid.
    pub fn raad(&mut self, t: u32) {
        if !t.is_multiple_of(5) {
            return;
        }
        let d = self.by();
        let bonde = d.folk.iter().find(|a| a.slags == Bonde && a.job == Fri);
        let ledig = bonde.map(|a| vec![a.id]).unwrap_or_default();
        let ledig_mark = d.huse.iter().find(|h| {
            h.slags == Gaard && h.klar() && !d.folk.iter().any(|a| a.job == Mark && a.x == h.id)
        });
        let gaarde = d
            .huse
            .iter()
            .filter(|h| h.slags == Gaard && h.liv > 0)
            .count();
        let stue = d.huse.iter().find(|h| h.slags == Vagtstue && h.liv > 0);
        let trop = self.trop();
        let (ordre, tekst) = if let (Some(a), Some(h)) = (bonde, ledig_mark) {
            (
                Ordre {
                    n: "mark".into(),
                    v: vec![a.id],
                    x: h.id,
                    ..Default::default()
                },
                "Bemander en mark",
            )
        } else if bonde.is_some() && d.lager[1] < 8 && gaarde < 3 {
            (
                Ordre {
                    n: "gaard".into(),
                    v: ledig,
                    p: if gaarde == 1 { [10, 13] } else { [3, 9] },
                    ..Default::default()
                },
                "Bygger gård",
            )
        } else if bonde.is_some() && !d.folk.iter().any(|a| a.job == Skov) && d.rest[0] > 0 {
            (
                Ordre {
                    n: "skov".into(),
                    v: ledig,
                    ..Default::default()
                },
                "Fælder træ",
            )
        } else if bonde.is_some() && gaarde == 1 {
            (
                Ordre {
                    n: "gaard".into(),
                    v: ledig,
                    p: [10, 13],
                    ..Default::default()
                },
                "Bygger gård",
            )
        } else if bonde.is_some() && stue.is_none() {
            (
                Ordre {
                    n: "vagtstue".into(),
                    v: ledig,
                    p: [11, 8],
                    ..Default::default()
                },
                "Bygger vagtstue",
            )
        } else if bonde.is_some() && gaarde < 3 && stue.is_some() {
            (
                Ordre {
                    n: "gaard".into(),
                    v: ledig,
                    p: [3, 9],
                    ..Default::default()
                },
                "Bygger gård",
            )
        } else if let Some(h) =
            stue.filter(|h| h.klar() && trop + h.ko.len() < self.antal && h.ko.len() < 2)
        {
            let bue = trop + h.ko.len() == 2 && d.folk.iter().any(|f| f.slags == Okse);
            (
                Ordre {
                    n: if bue { "bue" } else { "okse" }.into(),
                    x: h.id,
                    ..Default::default()
                },
                "Uddanner soldater",
            )
        } else {
            if trop >= self.antal {
                self.meld(t, "Hæren er klar")
            }
            return;
        };
        if self.by_mut().giv(&ordre).is_ok() {
            self.meld(t, tekst)
        } else if self.by().lager[1] < 8 {
            self.meld(t, "Venter på høsten")
        } else {
            self.meld(t, "Samler forsyninger")
        }
    }
    // Ingen adgang til menneskets lager, hærstørrelse eller ordrer.
    pub fn maal(&self, t: u32, ejere: &[usize; ANTAL]) -> Option<usize> {
        let egen = ejere.map(|x| x == self.hjem);
        (0..ANTAL)
            .filter(|&i| ejere[i] == DIN)
            .filter_map(|i| {
                let v = crate::kort::vej(self.hjem, i, t, 0, &egen)?;
                Some((v.tid, i))
            })
            .min()
            .map(|(_, i)| i)
    }
    pub fn klar(&self, til: usize, t: u32, ejere: &[usize; ANTAL]) -> bool {
        if self.trop() < self.antal
            || self.by().lager[1] < 8
            || !self.by().folk.iter().any(|a| a.slags == Okse)
        {
            return false;
        }
        let egen = ejere.map(|x| x == self.hjem);
        let Some(v) = crate::kort::vej(self.hjem, til, t, 0, &egen) else {
            return false;
        };
        let pris = v
            .ben
            .iter()
            .filter(|e| e.so)
            .map(|e| {
                let n = self.trop().div_ceil(2) + usize::from(!egen[e.til]);
                n.saturating_sub(self.rige().by[e.fra].baade) * 10
            })
            .sum::<usize>();
        self.by().lager[0] as usize >= pris
    }
}
