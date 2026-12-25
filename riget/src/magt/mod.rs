//! Kyst og landskort deler økonomi, forskning, ordreindgang og et helt sekund i Bevy.
use super::kort::*;
use bevy_ecs::prelude::*;
use serde::{Deserialize, Serialize};
use serde_json::{Value, json};
use std::collections::VecDeque;
use wasm_bindgen::prelude::*;
mod fragt;
mod krone;
mod kyst;
mod laerd;
mod land;
#[cfg(test)]
mod tests;
mod valg;
use kyst::Havn;
use laerd::Skole;
use land::{By, Haer, Spor, Sted};

type Svar = Result<&'static str, &'static str>;
const MODES: [&str; 4] = [
    "Fredelig kyst",
    "Truet kyst",
    "Rivaliserende kongeriger",
    "Kampen om kronen",
];
const PROFILER: [usize; 4] = [0, 1, 9, 6];
const NOEGLE: [usize; 5] = [0, 8, 12, 13, 14];
const VERSION: &str = "DT-47df97887cfb89db-M34-1";
fn version(bane: usize) -> &'static str {
    if bane == 3 {
        "DT-47df97887cfb89db-M5-1"
    } else {
        VERSION
    }
}
const INGEN: usize = 4;
#[derive(Clone, Serialize)]
struct Hof {
    profil: usize,
    lager: [u32; 6],
    skole: Skole,
    havn: Havn,
    fragt: Option<fragt::Fragt>,
    skov: bool,
    gang: u8,
    arbejde: u8,
    sult: bool,
    alarm: Option<(usize, u32)>,
    tab: u32,
    erobret: u32,
    boender: u32,
    kald: u32,
    mistet: u32,
    afbrudt: u32,
    hjem: usize,
    bud: VecDeque<(u32, String)>,
    #[serde(skip)]
    minde: [Option<Spor>; ANTAL],
    #[serde(skip)]
    spor: Vec<Sted>,
}
impl Hof {
    fn ny(profil: usize) -> Self {
        Self {
            profil,
            lager: [24, 40, 12, 40, 4, 0],
            skole: Skole::default(),
            havn: Havn::default(),
            fragt: None,
            skov: false,
            gang: 0,
            arbejde: 0,
            sult: false,
            alarm: None,
            tab: 0,
            erobret: 0,
            boender: 4,
            kald: 0,
            mistet: 0,
            afbrudt: 0,
            hjem: START[profil],
            bud: VecDeque::new(),
            minde: [None; ANTAL],
            spor: vec![],
        }
    }
    fn sig(&mut self, nu: u32, s: impl Into<String>) {
        self.bud.push_front((nu, s.into()));
        self.bud.truncate(12);
    }
    fn alarm(&mut self, nu: u32, x: usize) {
        if self.skole.klar(0) {
            self.alarm = Some((x, nu + 10));
            self.sig(nu, "Bavnerne brænder! Fjendtlig landgang.");
        }
    }
    fn betal(&mut self, trae: u32, mad: u32, soelv: u32) -> Result<(), &'static str> {
        if self.lager[0] < trae {
            return Err("Du mangler træ. Send en bonde i skoven.");
        }
        if self.lager[1] < mad {
            return Err("Du mangler mad. Afvent høsten.");
        }
        if self.lager[3] < soelv {
            return Err("Du mangler sølv. Næste skat kommer ved helt minut.");
        }
        self.lager[0] -= trae;
        self.lager[1] -= mad;
        self.lager[3] -= soelv;
        Ok(())
    }
}
#[derive(Resource)]
struct Kamp {
    bane: usize,
    t: u32,
    hof: Vec<Hof>,
    by: [By; ANTAL],
    folk: Vec<Haer>,
    varsel: Option<(usize, u32)>,
    vinder: Vec<usize>,
    grund: &'static str,
    ting: krone::Ting,
}

impl Kamp {
    fn ny(bane: usize, valgt: usize) -> Self {
        let mut profiler = if bane == 3 { [0, 1, 2, 3] } else { PROFILER };
        profiler.swap(0, valgt);
        let hof = profiler
            .iter()
            .take(if bane >= 2 { 4 } else { 2 })
            .map(|&p| Hof::ny(p))
            .collect::<Vec<_>>();
        let mut by = std::array::from_fn(By::ny);
        let mut folk = vec![];
        for (i, p) in hof.iter().enumerate() {
            let x = p.hjem;
            by[x].ejer = i;
            by[x].vaern = 0;
            by[x].vagt = 0;
            for k in 0..3 {
                folk.push(Haer::ny(i, k, x));
            }
        }
        let mut s = Self {
            bane,
            t: 0,
            hof,
            by,
            folk,
            varsel: None,
            vinder: vec![],
            grund: "",
            ting: krone::Ting::default(),
        };
        s.observer();
        s
    }
    fn kyst(&self) -> bool {
        self.bane < 2
    }
    fn m5(&self) -> bool {
        self.bane == 3
    }
    fn antal(&self, p: usize) -> usize {
        self.by.iter().filter(|b| b.ejer == p).count()
    }
    fn gaarde(&self, p: usize) -> u32 {
        if self.kyst() {
            return self.hof[p].havn.boender();
        }
        if self.antal(p) == 0 {
            return 0;
        }
        let h = &self.hof[p];
        h.boender
            - self.folk[p * 3..p * 3 + 2]
                .iter()
                .map(|a| a.indkaldte())
                .sum::<u32>()
            - u32::from(h.skov || h.gang > 0)
            - self.budfolk(p)
    }
    fn giv(&mut self, p: usize, navn: &str, h: usize, x: usize) -> Svar {
        if !self.vinder.is_empty() {
            return Err("Kampen er afgjort.");
        }
        if x >= ANTAL || h > 2 || p >= self.hof.len() {
            return Err("Ugyldigt mål.");
        }
        if self.antal(p) == 0 {
            return Err("Du har ingen byer.");
        }
        match navn {
            "forsk" | "pause" | "raad" => self.forsk(p, navn, x),
            _ if self.kyst() => self.kystordre(p, navn),
            "fragt" | "pendul" | "standse" => self.fragtordre(p, navn, x),
            _ if self.m5() => self.kongeordre(p, navn, h, x),
            _ => self.landordre(p, navn, h, x),
        }
    }
    fn indtaegt(&mut self) {
        for p in 0..self.hof.len() {
            let byer = self.antal(p);
            let kyst = self.kyst();
            let gaarde = self.gaarde(p);
            let h = &mut self.hof[p];
            if h.alarm.is_some_and(|(_, slut)| self.t >= slut) {
                h.alarm = None;
            }
            if byer == 0 {
                continue;
            }
            if !kyst {
                if h.gang > 0 {
                    h.gang -= 1;
                } else if h.skov {
                    if let Some(b) = self.by.iter_mut().find(|b| b.ejer == p && b.skov > 0) {
                        h.arbejde += 1;
                        if h.arbejde == 5 {
                            let m = b.skov.min(2);
                            h.lager[0] += m;
                            b.skov -= m;
                            h.arbejde = 0;
                        }
                    } else {
                        h.skov = false;
                        h.gang = 4;
                        h.arbejde = 0;
                    }
                }
            }
            if self.t.is_multiple_of(30) {
                h.lager[1] += gaarde * 2;
                h.mistet += (h.boender - gaarde) * 2;
            }
            if self.t.is_multiple_of(60) {
                let n = if kyst {
                    7
                } else {
                    2 + h.boender
                        + self.folk[p * 3..p * 3 + 2]
                            .iter()
                            .map(|a| a.faste())
                            .sum::<u32>()
                };
                h.kald = 0;
                let kost = n.div_ceil(4);
                h.sult = h.lager[1] < kost;
                h.lager[1] = h.lager[1].saturating_sub(kost);
            }
        }
    }
}

fn ordrer(mut v: ResMut<Kamp>) {
    let s = &mut *v;
    if s.t > 0 && s.t.is_multiple_of(5) {
        for p in 1..s.hof.len() {
            if s.kyst() {
                s.kystplan(p);
            } else if s.m5() {
                s.kongeplan(p);
            } else {
                s.plan(p);
            }
        }
    }
    s.t += 1;
}
fn bevaeg(mut v: ResMut<Kamp>) {
    if v.kyst() { v.farvand() } else { v.march() }
}
fn slag(mut v: ResMut<Kamp>) {
    if v.kyst() { v.raid() } else { v.traef() }
}
fn arbejde(mut v: ResMut<Kamp>) {
    v.indtaegt();
    if v.m5() {
        v.byliv()
    }
    if v.kyst() {
        v.loss()
    } else {
        v.fragttur();
        v.koeer()
    }
    v.skole();
}
fn ejere(mut v: ResMut<Kamp>) {
    if !v.kyst() {
        v.overtag()
    }
}
fn afregn(mut v: ResMut<Kamp>) {
    if v.m5() {
        v.afregn_krone();
        return;
    }
    if v.t.is_multiple_of(60) {
        for p in 0..v.hof.len() {
            let n = v.antal(p);
            v.hof[p].lager[3] += 6 * n as u32;
        }
    }
}
fn afslut(mut v: ResMut<Kamp>) {
    if v.kyst() {
        v.vinder = v
            .hof
            .iter()
            .enumerate()
            .filter(|(_, h)| h.skole.alder == 2)
            .map(|(i, _)| i)
            .collect();
        if !v.vinder.is_empty() {
            v.grund = "Først i tidlig middelalder";
        }
    } else {
        v.kronen();
        if v.m5() {
            v.kendelse();
        }
        v.observer();
    }
}

#[derive(Deserialize, Serialize)]
#[serde(deny_unknown_fields)]
struct Gem {
    version: String,
    bane: usize,
    valgt: usize,
    tid: u32,
    antal: usize,
    ordrer: Vec<(u32, String, usize, usize)>,
}
#[wasm_bindgen]
pub struct Dyst {
    verden: World,
    sekund: Schedule,
    gemt: Gem,
}
impl Dyst {
    fn spil(&self) -> &Kamp {
        self.verden.resource::<Kamp>()
    }
    fn giv(&mut self, n: &str, h: usize, x: usize) -> Svar {
        self.verden.resource_mut::<Kamp>().giv(0, n, h, x)
    }
    fn fra(g: Gem) -> Option<Self> {
        if g.version != version(g.bane)
            || g.bane >= MODES.len()
            || g.valgt >= 4
            || g.antal != g.ordrer.len()
            || g.tid > 86400
            || g.antal > 50000
        {
            return None;
        }
        let mut d = Self::new(g.bane, g.valgt);
        for (t, n, h, x) in &g.ordrer {
            if *t < d.spil().t || *t > g.tid {
                return None;
            }
            while d.spil().t < *t {
                if !d.spil().vinder.is_empty() {
                    return None;
                }
                d.tik();
            }
            d.giv(n, *h, *x).ok()?;
        }
        while d.spil().t < g.tid {
            if !d.spil().vinder.is_empty() {
                return None;
            }
            d.tik();
        }
        d.gemt = g;
        Some(d)
    }
}
#[wasm_bindgen]
impl Dyst {
    #[wasm_bindgen(constructor)]
    pub fn new(bane: usize, valgt: usize) -> Self {
        let (bane, valgt) = (bane.min(MODES.len() - 1), valgt.min(3));
        let mut verden = World::new();
        verden.insert_resource(Kamp::ny(bane, valgt));
        let mut sekund = Schedule::default();
        sekund.add_systems((ordrer, bevaeg, slag, arbejde, ejere, afregn, afslut).chain());
        Self {
            verden,
            sekund,
            gemt: Gem {
                version: version(bane).into(),
                bane,
                valgt,
                tid: 0,
                antal: 0,
                ordrer: vec![],
            },
        }
    }
    pub fn tik(&mut self) {
        if self.spil().vinder.is_empty() {
            self.sekund.run(&mut self.verden);
            self.gemt.tid = self.spil().t;
        }
    }
    pub fn ordre(&mut self, n: &str, h: usize, x: usize) -> String {
        let svar = self.giv(n, h, x);
        if svar.is_ok() {
            self.gemt.ordrer.push((self.spil().t, n.into(), h, x));
            self.gemt.antal += 1;
        }
        serde_json::to_string(&svar).unwrap()
    }
    pub fn gem(&self) -> String {
        serde_json::to_string(&self.gemt).unwrap()
    }
    pub fn hent(data: &str) -> Option<Dyst> {
        Self::fra(serde_json::from_str(data).ok()?)
    }
    pub fn vis(&self, h: usize, x: usize) -> String {
        let s = self.spil();
        let mut v = json!({"bane":s.bane,"navn":MODES[s.bane],"tid":s.t,"mig":s.hof[0],"vinder":s.vinder,
            "grund":s.grund,"profiler":s.hof.iter().map(|r|PROFIL[r.profil]).collect::<Vec<_>>(),
            "gaarde":s.gaarde(0),"forsker":s.laerd(0),"raad":s.raad(0)});
        if s.kyst() {
            v["kyst"] = s.kystsyn();
        } else {
            v["land"] = s.landsyn(h.min(2), x.min(17));
            if s.m5() {
                v["ting"] = s.tingsyn();
            }
        }
        v.to_string()
    }
}
