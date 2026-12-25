//! Striden om Lillebælt. De to landsbyer har hver sin Bevy-verden.
//! Én varslet rute eller ét slag kan binde spilleren ad gangen.
use super::*;
mod forsvar;
mod forsyning;
mod raad;
#[cfg(test)]
mod tests;
use raad::Hoevding;
pub(super) const VERSION: &str = "DT-47df97887cfb89db-M8-1";
const DIN: usize = ANTAL;
const NEUTRAL: usize = ANTAL + 1;
const BYER: [usize; 4] = [3, 4, 5, 7];
const VARSEL: u32 = 25;
pub(in crate::vad) const FORSVAR: u32 = 150;
pub(super) const SEJR: &str = "Lillebælt er dit";

pub(super) struct Krig {
    ledere: [Hoevding; 2],
    // Kun fanerne er offentlige. Rivalers id er deres hjemby.
    egne: [usize; ANTAL],
    tog: Option<Tog>,
    tidligst: u32,
    haerby: usize,
    sidst: Option<usize>,
    forsvaret: bool,
    nummer: u32,
}
struct Tog {
    i: usize,
    til: usize,
    afgang: u32,
    folk: Vec<Folk>,
    sendt: bool,
}
impl Krig {
    pub fn ny() -> Self {
        let mut egne = [NEUTRAL; ANTAL];
        for i in [3, 7] {
            egne[i] = i;
        }
        for i in [4, 5] {
            egne[i] = DIN;
        }
        Self {
            ledere: [Hoevding::ny("Asger", 3, 4), Hoevding::ny("Sigrid", 7, 5)],
            egne,
            tog: None,
            tidligst: 0,
            haerby: STARTBY,
            sidst: None,
            forsvaret: false,
            nummer: 0,
        }
    }
    pub fn reservation(&self) -> Option<u32> {
        self.tog.as_ref().map(|a| a.afgang)
    }
    fn aktiv(&self, i: usize) -> bool {
        let hjem = self.ledere[i].hjem;
        self.egne[hjem] == hjem
    }
    // Beslutninger læser sidste færdige sekund. Der er intet fjendtligt
    // enhedsregister i input til planlæggeren.
    fn plan(&mut self, t: u32, ledig: bool, belejret: Option<usize>) {
        for i in 0..self.ledere.len() {
            let h = &self.ledere[i];
            if !self.aktiv(i) || belejret == Some(h.hjem) {
                continue;
            }
            if self.tog.as_ref().is_none_or(|a| a.i != i) {
                self.ledere[i].raad(t);
            }
        }
        if !ledig || self.tog.is_some() || !t.is_multiple_of(5) || t < self.tidligst {
            return;
        }
        // Den, der har ventet på sit første angreb, kommer før en genganger.
        let klar = self
            .ledere
            .iter()
            .enumerate()
            .filter(|(i, _)| self.aktiv(*i))
            .filter_map(|(i, h)| {
                let til = h.maal(t, &self.egne)?;
                h.klar(til, t, &self.egne).then_some((h.angreb, i, til))
            })
            .min();
        if let Some((_, i, til)) = klar {
            self.nummer += 1;
            self.tog = Some(Tog {
                i,
                til,
                afgang: t + VARSEL,
                folk: vec![],
                sendt: false,
            });
            self.ledere[i].meld(t, "Mobiliserer");
        }
    }
    fn arbejde(&mut self, tid: u32, belejret: Option<usize>) {
        for i in 0..self.ledere.len() {
            if !self.aktiv(i) {
                continue;
            }
            let h = &mut self.ledere[i];
            if belejret == Some(h.hjem) {
                h.by_mut().t = tid;
                continue;
            }
            let b = &mut h.landsby;
            b.sekund.run(&mut b.verden);
        }
    }
    // Brug kortets almindelige kontrol af pris, isvej, værft og rute.
    fn fremryk(&mut self, t: u32) -> bool {
        let Some(tog) = self.tog.as_mut() else {
            return false;
        };
        if t < tog.afgang {
            return false;
        }
        let h = &mut self.ledere[tog.i];
        let hjem = h.hjem;
        let lager = h.by().lager;
        h.rige_mut().lager[..3].copy_from_slice(&lager);
        if !tog.sendt {
            let trop = h
                .by()
                .folk
                .iter()
                .filter(|a| mobil(a))
                .map(|a| a.liv as u16)
                .collect();
            let r = h.rige_mut();
            r.sted = hjem;
            r.tid = t;
            r.folk = trop;
            for (i, b) in r.by.iter_mut().enumerate() {
                b.egen = self.egne[i] == hjem
            }
            if r.giv("rejse", tog.til, 0).is_err() {
                h.meld(t, "Afventer ny rute");
                self.tog = None;
                return false;
            }
            tog.folk = h.udtag();
            tog.sendt = true;
            h.angreb += 1;
        }
        let k = &mut h.kort;
        k.sekund.run(&mut k.verden);
        let lager = h.rige().lager;
        h.by_mut().lager.copy_from_slice(&lager[..3]);
        if h.rige_mut().slag.take().is_some() {
            return true;
        }
        if !h.rige().optaget() && h.rige().byggeri.is_empty() {
            // Fx brudt is. Ingen ny last eller hær skabes ved afbrydelsen.
            h.hjemtag(std::mem::take(&mut tog.folk));
            h.meld(t, "Vender hjem");
            self.tog = None;
            return false;
        }
        h.meld(
            t,
            if !h.rige().byggeri.is_empty() {
                "Bygger færger"
            } else if h.rige().tur.is_some_and(|x| x.ben.so) {
                "Sejler"
            } else {
                "Marcherer"
            },
        );
        false
    }
    pub fn syn(&self, t: u32) -> serde_json::Value {
        let ledere = self
            .ledere
            .iter()
            .enumerate()
            .map(|(i, h)| {
                let d = h.by();
                let talt = |s| d.huse.iter().filter(|a| a.slags == s && a.klar()).count();
                json!({"navn":h.navn,"by":h.hjem,"aktiv":self.aktiv(i),"gaarde":talt(Gaard),
             "stue":talt(Vagtstue)>0,"melding":if self.aktiv(i){h.melding}else{"Base erobret"},
             "tid":h.tid,"angreb":h.angreb})
            })
            .collect::<Vec<_>>();
        let trussel = self.tog.as_ref().map(|a| {
            let h = &self.ledere[a.i];
            let r = h.rige();
            let v = crate::kort::vej(h.hjem, a.til, t, 0, &self.egne.map(|n| n == h.hjem));
            let (ben, tid) = if a.sendt {
                (
                    r.tur.map(|b| b.ben).or_else(|| r.vej.front().copied()),
                    r.tur.map_or(0, |b| (b.ben.tid - b.gaaet) as u32)
                        + r.vej.iter().map(|b| b.tid as u32).sum::<u32>()
                        + r.byggeri.iter().map(|&x| x as u32).sum::<u32>(),
                )
            } else {
                let b = v.as_ref().and_then(|v| v.ben.first()).copied();
                let byg = b.filter(|b| b.so).map_or(0, |b| {
                    let behov = h.trop().div_ceil(2) + usize::from(self.egne[b.til] != h.hjem);
                    behov.saturating_sub(r.by[b.fra].baade) as u32 * 10
                });
                (
                    b,
                    a.afgang.saturating_sub(t) + v.map_or(0, |v| v.tid as u32) + byg,
                )
            };
            json!({"nr":self.nummer,"i":a.i,"fra":h.hjem,"til":a.til,"navn":h.navn,
                "folk":if a.sendt {a.folk.len()} else {h.trop()},"afgang":a.afgang,"rest":tid,
                "ben":ben,"tur":r.tur,"byg":r.byggeri.len(),"sendt":a.sendt})
        });
        json!({"ledere":ledere,"ejere":self.egne,"trussel":trussel,"byer":BYER,
            "antal": BYER.iter().filter(|&&i|self.egne[i]==DIN).count(),"forsvaret":self.forsvaret,
            "modstander":self.sidst.map(|i|self.ledere[i].navn)})
    }
}

impl Felttog {
    pub(super) fn m8_start() -> Self {
        let mut f = Self::new();
        f.bog.version = LEVENDE.into();
        f.krig = Some(Krig::ny());
        let r = &mut *f.kort.verden.resource_mut::<Rige>();
        r.by[4].egen = true;
        for i in BYER {
            r.by[i].vaern = 12;
            r.by[i].vagt = 0;
        }
        f.byer.insert(4, by::bygdemark(4, 0, f.dal().nr));
        f
    }
    pub(super) fn rivaltrin(&mut self) -> bool {
        let Some(mut k) = self.krig.take() else {
            return false;
        };
        let t = self.bog.tid;
        let fri = self.front.is_none() && !self.rige().optaget() && self.rige().byggeri.is_empty();
        let belejret = self.front.as_ref().map(|f| f.til);
        k.plan(t, fri, belejret);
        let ankomst = k.fremryk(t);
        for h in &mut k.ledere {
            h.by_mut().rigsforsyning = self.dal().rigsforsyning;
        }
        k.arbejde(t + 1, belejret);
        self.krig = Some(k);
        if ankomst {
            // Spilleren får også det sidste arbejdssekund før kampen.
            self.kort.verden.resource_mut::<Rige>().tid = t + 1;
            self.felt.sekund.run(&mut self.felt.verden);
        }
        ankomst
    }

    pub(super) fn kontrollér_rejse(&self, x: usize, valg: u8) -> Result<(), &'static str> {
        let Some(k) = &self.krig else { return Ok(()) };
        let Some(afgang) = k.reservation() else {
            return Ok(());
        };
        let r = self.rige();
        let v = r.plan(x, valg).ok_or("Ingen vej.")?;
        if v.ben.iter().any(|e| !r.by[e.til].egen) {
            return Err("Et angreb er varslet. Forsvar din by først.");
        }
        if self.bog.tid + u32::from(v.tid) > afgang
            || v.ben.iter().any(|&e| r.skibe(e) > r.by[e.fra].baade)
        {
            return Err("Hæren kan ikke nå frem inden fjendens afgang.");
        }
        Ok(())
    }

    pub(super) fn kald_vagt(&mut self, til: usize) {
        let Some(k) = self.krig.as_mut() else { return };
        k.sidst = None;
        k.forsvaret = false;
        // En tidligere base kan nu være besat af den anden høvdings felthær.
        if k.egne[til] == til
            && let Some(h) = k.ledere.iter_mut().find(|h| h.hjem == til)
        {
            let mut trop = h.udtag();
            for a in &mut trop {
                a.fjende = true
            }
            h.meld(self.bog.tid, "Forsvarer basen");
            self.vagter.insert(til, trop);
        }
    }

    pub(super) fn efter_angreb(&mut self, til: usize, vundet: bool) {
        let Some(mut k) = self.krig.take() else {
            return;
        };
        k.tidligst = self.bog.tid + 20;
        if k.egne[til] == til
            && let Some(h) = k.ledere.iter_mut().find(|h| h.hjem == til)
        {
            if vundet {
                // Bevar den virkelig udbyggede by. Ingen ny startlandsby eller bonuslager.
                let aktiv = self.dal_mut();
                let lager = aktiv.lager;
                let sult = aktiv.sult;
                let nr = aktiv.nr;
                let soldater = std::mem::take(&mut aktiv.folk);
                std::mem::swap(aktiv, h.by_mut());
                h.by_mut().lager = [0; 3];
                aktiv.lager = lager;
                if aktiv.rigsforsyning {
                    aktiv.sult = sult;
                }
                aktiv.nr = nr;
                ryd_ko(aktiv);
                aktiv.folk.extend(soldater.into_iter().filter(mobil));
            } else {
                h.hjemtag(self.vagter.remove(&til).unwrap_or_default());
                h.meld(self.bog.tid, "Samler styrker");
            }
        }
        if vundet {
            k.egne[til] = DIN
        }
        self.krig = Some(k);
        self.sejrstjek()
    }
    fn sejrstjek(&mut self) {
        let r = self.rige();
        if BYER.iter().all(|&i| r.by[i].egen) {
            self.slut = Some(SEJR)
        } else if !r.by[4].egen && !r.by[5].egen {
            self.slut = Some("Begge grænsebyer faldt")
        }
    }
}

fn ryd_ko(d: &mut Dal) {
    for h in &mut d.huse {
        h.ko.clear();
        if h.rest > 0 {
            h.liv = 0;
            h.rest = 0
        }
    }
    for a in &mut d.folk {
        a.ko.clear();
        a.proviant = false;
        if a.job != Mark || !d.huse.iter().any(|h| h.id == a.x && h.klar()) {
            a.ledig()
        }
    }
    d.log.clear();
    d.sidst.clear();
    d.traef.clear();
    d.fald.clear();
}
