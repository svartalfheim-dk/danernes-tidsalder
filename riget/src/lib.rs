//! Danernes Tidsalder. Danmarkskort med én hær, byer, ruteplan, vinter og erobring.
mod kort;
mod magt;
mod vad;
use bevy_ecs::prelude::*;
use danernes_tidsalder::arbejde::{Arbejde, Arbejdssted, afslut};
use kort::*;
use serde::Serialize;
use serde_json::json;
use std::collections::VecDeque;
use wasm_bindgen::prelude::*;

#[derive(Clone, Copy, Serialize)]
struct By {
    egen: bool,
    vaern: u16,
    vagt: u16,
    baade: usize,
    skov: u16,
}
#[derive(Serialize, Clone, Copy)]
struct Tur {
    ben: Etape,
    gaaet: u16,
    baade: usize,
    portion: bool,
}
#[derive(Serialize)]
struct Slag {
    fra: usize,
    til: usize,
    mad: u16,
    ur: u16,
    slag: u16,
}
#[derive(Resource, Serialize)]
struct Rige {
    tid: u32,
    profil: usize,
    sted: usize,
    by: [By; ANTAL],
    lager: [u32; 6],
    folk: Vec<u16>,
    tab: u32,
    uddannelse: VecDeque<u16>,
    byggeri: VecDeque<u16>,
    vej: VecDeque<Etape>,
    tur: Option<Tur>,
    slag: Option<Slag>,
    hugger: bool,
    arbejde: u16,
    gang: u16,
    sult: bool,
    log: VecDeque<(u32, String)>,
    sejr: bool,
}
impl Rige {
    fn ny(profil: usize) -> Self {
        let profil = profil.min(START.len() - 1);
        let sted = START[profil];
        let by = std::array::from_fn(|i| By {
            egen: i == sted,
            vaern: if i == sted { 0 } else { 12 },
            vagt: if i == sted { 0 } else { 14 },
            baade: 0,
            skov: if i <= 6 { 160 } else { 120 },
        });
        Self {
            tid: 0,
            profil,
            sted,
            by,
            lager: [24, 40, 12, 40, 4, 0],
            folk: vec![14],
            tab: 0,
            uddannelse: VecDeque::new(),
            byggeri: VecDeque::new(),
            vej: VecDeque::new(),
            tur: None,
            slag: None,
            hugger: false,
            arbejde: 0,
            gang: 0,
            sult: false,
            log: VecDeque::new(),
            sejr: false,
        }
    }
    fn antal(&self) -> usize {
        self.by.iter().filter(|b| b.egen).count()
    }
    fn sig(&mut self, tekst: impl Into<String>) {
        self.log.push_front((self.tid, tekst.into()));
        self.log.truncate(12);
    }
    fn optaget(&self) -> bool {
        self.tur.is_some() || self.slag.is_some() || !self.vej.is_empty()
    }
    fn egne(&self) -> [bool; ANTAL] {
        self.by.map(|b| b.egen)
    }
    fn skibe(&self, e: Etape) -> usize {
        if e.so {
            self.folk.len().div_ceil(2) + usize::from(!self.by[e.til].egen)
        } else {
            0
        }
    }
    fn plan(&self, til: usize, valg: u8) -> Option<Vej> {
        let mut v = vej(self.sted, til, self.tid, valg, &self.egne())
            .or_else(|| vej(self.sted, til, self.tid, valg, &[true; ANTAL]))?;
        // Ruten må ses i sin helhed, men en aktiv ordre stopper ved første fremmede by.
        if self.tur.is_some() || self.slag.is_some() {
            v.ben.clear();
        }
        Some(v)
    }
    fn giv(&mut self, knap: &str, til: usize, valg: u8) -> Result<&'static str, &'static str> {
        if self.sejr {
            return Err("Riget er samlet.");
        }
        if til >= ANTAL || valg > 2 {
            return Err("Ukendt destination.");
        }
        if knap == "arbejde" {
            if !self.hugger && self.skov().is_none() {
                return Err("Skovene er tømt.");
            }
            self.hugger = !self.hugger;
            self.gang = 4 - self.gang;
            self.arbejde = 0;
            return Ok(if self.hugger {
                "En bonde går til skoven."
            } else {
                "Bonden vender hjem til gården."
            });
        }
        if knap == "stop" && !self.vej.is_empty() {
            self.vej.clear();
            return Ok("Videre rejse er aflyst. En påbegyndt etape fortsætter.");
        }
        if self.optaget() {
            return Err("Hæren har allerede en ordre.");
        }
        if knap == "hverv" {
            if self.sult {
                return Err("Betal næste forsørgelse først.");
            }
            if self.uddannelse.len() >= 4 {
                return Err("Vagtstuen har fire pladser.");
            }
            if self.folk.len() + self.uddannelse.len() >= 14 {
                return Err("Langhus og gårde har ikke flere pladser.");
            }
            if self.lager[0] < 2 || self.lager[1] < 6 {
                return Err("Du skal bruge 2 træ og 6 mad.");
            }
            self.lager[0] -= 2;
            self.lager[1] -= 6;
            self.uddannelse.push_back(10);
            return Ok("Øksekriger bestilt. Uddannelse tager 10 s.");
        }
        if knap != "rejse" {
            return Err("Ukendt ordre.");
        }
        if self.folk.is_empty() {
            return Err("Hverv øksekrigere først.");
        }
        if !self.uddannelse.is_empty() || !self.byggeri.is_empty() {
            return Err("Vent på de sidste bestillinger.");
        }
        let v = self.plan(til, valg).ok_or("Ingen rute. Vælg land og sø.")?;
        let foerste = *v.ben.first().ok_or("Du står allerede her.")?;
        self.klar(foerste)?;
        for e in v.ben {
            self.vej.push_back(e);
            if !self.by[e.til].egen {
                break;
            }
        }
        self.afgang();
        Ok(if !self.byggeri.is_empty() {
            "Værftet bygger færger. Hæren sejler, når de er klar."
        } else if foerste.so {
            "Flåden har lagt fra kaj."
        } else {
            "Hæren er på vej."
        })
    }
    fn klar(&self, e: Etape) -> Result<(), &'static str> {
        if e.fra != self.sted || !self.by[e.fra].egen {
            return Err("Afgangsbyen mangler.");
        }
        if e.id == LILLE && e.is != frost(self.tid) {
            return Err("Forholdene ved Lillebælt er ændret. Vælg ruten igen.");
        }
        if !self.by[e.til].egen && self.lager[1] < 4 {
            return Err("Afvent høsten. Et angreb kræver 4 mad.");
        }
        let mangler = self.skibe(e).saturating_sub(self.by[self.sted].baade);
        if e.so && (!havn(e.fra) || !havn(e.til)) {
            return Err("Der mangler en havn.");
        }
        if self.lager[0] < 10 * mangler as u32 {
            return Err("Der mangler træ til færger. Send en bonde i skoven.");
        }
        Ok(())
    }
    fn afgang(&mut self) {
        if self.tur.is_some() || self.slag.is_some() || !self.byggeri.is_empty() {
            return;
        }
        let Some(&ben) = self.vej.front() else { return };
        if let Err(s) = self.klar(ben) {
            self.vej.clear();
            self.sig(s);
            return;
        }
        let baade = self.skibe(ben);
        let byg = baade.saturating_sub(self.by[self.sted].baade).min(4);
        if byg > 0 {
            self.lager[0] -= 10 * byg as u32;
            self.byggeri.extend(std::iter::repeat_n(10, byg));
            return;
        }
        self.vej.pop_front();
        let portion = !self.by[ben.til].egen;
        if portion {
            self.lager[1] -= 4;
        }
        self.by[self.sted].baade -= baade;
        self.tur = Some(Tur {
            ben,
            gaaet: 0,
            baade,
            portion,
        });
    }
    fn ankomst(&mut self, a: Tur, frem: bool) {
        self.tur = None;
        let til = if frem { a.ben.til } else { a.ben.fra };
        self.by[til].baade += a.baade;
        self.sted = til;
        if !frem && a.portion {
            self.lager[1] += 4;
        }
        if self.by[til].egen {
            if self.vej.is_empty() {
                self.sig(format!("Hæren står i {}.", NAVN[til]));
            }
        } else {
            self.slag = Some(Slag {
                fra: a.ben.fra,
                til,
                mad: 60,
                ur: 0,
                slag: 0,
            });
            self.sig(format!("Angriber {}. Proviant til 60 s.", NAVN[til]));
        }
    }
    fn skov(&self) -> Option<usize> {
        self.by.iter().position(|b| b.egen && b.skov > 0)
    }
}

fn frem(mut r: ResMut<Rige>) {
    let k = &mut *r;
    k.afgang();
    k.tid += 1;
    let cyklus = k.tid % 600;
    match cyklus {
        480 => k.sig("Frost om 20 s ved Lillebælt."),
        500 => k.sig("Lillebælt bærer nu fodfolk. Skibene må vente."),
        560 => k.sig("Isen på Lillebælt bryder op om 20 s."),
        580 => k.sig("Lillebælt er åbent for skibe igen."),
        _ => (),
    }
    if matches!(cyklus, 500 | 580) && k.vej.iter().any(|e| e.id == LILLE) {
        k.vej.clear();
        k.sig("Rejsen over Lillebælt er ændret. Vælg ruten igen.");
    }
    if let Some(mut a) = k.tur {
        if a.ben.id == LILLE && a.ben.is != frost(k.tid) {
            k.vej.clear();
            k.ankomst(a, a.gaaet * 2 > a.ben.tid);
            k.sig("Underlaget skiftede. Hæren blev sat på nærmeste bred.");
            return;
        }
        a.gaaet += 1;
        if a.gaaet == a.ben.tid {
            k.ankomst(a, true);
        } else {
            k.tur = Some(a);
        }
    }
}

fn kamp(mut r: ResMut<Rige>) {
    let k = &mut *r;
    let Some(s) = k.slag.as_mut() else { return };
    let by = &mut k.by[s.til];
    if s.slag.is_multiple_of(2) {
        let n = k.folk.len() as u16;
        if by.vagt > 0 {
            // Vagt og angribere rammer samtidigt. Dækningen forsvinder med værnet.
            by.vagt = by.vagt.saturating_sub(n * if by.vaern > 0 { 3 } else { 4 });
            k.folk[0] = k.folk[0].saturating_sub(4);
            if k.folk[0] == 0 {
                k.folk.remove(0);
                k.tab += 1;
            }
        } else {
            by.vaern = by.vaern.saturating_sub(2 * n);
        }
    }
    s.slag += 1;
    if k.folk.is_empty() {
        k.sted = s.fra;
        k.slag = None;
        k.vej.clear();
        k.sig("Angrebet blev slået tilbage. Hverv en større styrke.");
    }
}
fn byg(koe: &mut VecDeque<u16>) -> bool {
    if let Some(n) = koe.front_mut() {
        *n -= 1;
        if *n == 0 {
            koe.pop_front();
            return true;
        }
    }
    false
}
fn drift(mut r: ResMut<Rige>) {
    let k = &mut *r;
    if k.gang > 0 {
        k.gang -= 1;
    } else if k.hugger {
        if let Some(i) = k.skov() {
            k.arbejde += 1;
            if k.arbejde == 5 {
                k.arbejde = 0;
                let svar = afslut(
                    &Arbejde {
                        resource: "træ".into(),
                        workers: vec![1],
                    },
                    &Arbejdssted {
                        active: 5,
                        time: k.tid.into(),
                        remaining: k.by[i].skov.into(),
                        slots: 1,
                    },
                )
                .unwrap();
                k.lager[0] += svar.produced as u32;
                k.by[i].skov = svar.rest as u16;
            }
        } else {
            k.hugger = false;
            k.gang = 4;
            k.sig("Skovene er tømt. Bonden vender hjem.");
        }
    }
    if k.tid.is_multiple_of(30) {
        k.lager[1] += if k.hugger || k.gang > 0 { 6 } else { 8 };
    }
    if k.tid.is_multiple_of(60) {
        let kost = (k.folk.len() as u32 + 6).div_ceil(4);
        k.sult = k.lager[1] < kost;
        k.lager[1] = k.lager[1].saturating_sub(kost);
    }
    if k.tid.is_multiple_of(5) && k.slag.is_none() && k.tur.is_none() {
        for p in &mut k.folk {
            *p = (*p + 1).min(14)
        }
    }
    if byg(&mut k.uddannelse) {
        k.folk.push(14);
        k.sig("En ny øksekriger står klar.");
    }
    if byg(&mut k.byggeri) {
        k.by[k.sted].baade += 1;
        k.sig("En færge er færdig.");
    }
}
fn overtag(mut r: ResMut<Rige>) {
    let k = &mut *r;
    if let Some(s) = k.slag.as_mut() {
        let b = &mut k.by[s.til];
        if b.vaern > 0 || k.folk.len() <= usize::from(b.vagt > 0) {
            s.ur = 0
        } else if s.mad > 0 {
            s.ur += 1;
        }
        s.mad = s.mad.saturating_sub(1);
        if s.ur == 45 {
            b.egen = true;
            k.slag = None;
            k.sig(format!(
                "{} er nu din. {} af 18 byer.",
                NAVN[k.sted],
                k.antal()
            ));
        }
    }
    if k.tid.is_multiple_of(60) {
        k.lager[3] += 6 * k.antal() as u32;
    }
    k.sejr = k.antal() == ANTAL;
}

#[wasm_bindgen]
pub struct Danmark {
    verden: World,
    sekund: Schedule,
}
#[wasm_bindgen]
impl Danmark {
    #[wasm_bindgen(constructor)]
    pub fn new(profil: usize) -> Self {
        let mut verden = World::new();
        verden.insert_resource(Rige::ny(profil));
        let mut sekund = Schedule::default();
        sekund.add_systems((frem, kamp, drift, overtag).chain());
        Self { verden, sekund }
    }
    pub fn tik(&mut self) {
        if !self.verden.resource::<Rige>().sejr {
            self.sekund.run(&mut self.verden);
        }
    }
    pub fn ordre(&mut self, knap: &str, til: usize, valg: u8) -> String {
        serde_json::to_string(&self.verden.resource_mut::<Rige>().giv(knap, til, valg)).unwrap()
    }
    pub fn laes(&self) -> String {
        let k = self.verden.resource::<Rige>();
        json!({"rige":k,"ruter":net(k.tid),"antal":k.antal(),"is":frost(k.tid),"handel":HANDEL,"profil":PROFIL,"start":START,"navne":NAVN}).to_string()
    }
    pub fn vis(&self, til: usize, valg: u8) -> String {
        let k = self.verden.resource::<Rige>();
        let r = k.plan(til, valg);
        let skibe = r
            .as_ref()
            .and_then(|v| v.ben.first())
            .map_or(0, |&e| k.skibe(e));
        json!({"vej":r,"skibe":skibe,"mangler":skibe.saturating_sub(k.by[k.sted].baade)})
            .to_string()
    }
}
#[cfg(test)]
mod tests;
