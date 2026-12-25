//! M2. Kun afsluttede kampsekunder og den lokale spillers udsyn når webklienten.
mod enheder;
mod ordrer;
mod sekund;
mod syn;

use bevy_ecs::prelude::*;
use enheder::*;
use serde::Serialize;
use std::collections::BTreeMap;
use wasm_bindgen::prelude::*;

const A: usize = 0;
const B: usize = 1;
const FRIST: u16 = 600;
const VARER: [u16; 6] = [24, 40, 12, 40, 4, 0];
type Svar = Result<&'static str, &'static str>;

#[derive(Clone, Serialize, Default)]
struct Torv {
    ejer: usize,
    vaern: u16,
    tid: u16,
    mad: u16,
    skift: Option<u16>,
}

#[derive(Clone, Default, Serialize)]
struct Tal {
    tab: u16,
    skibstab: u16,
    handel: u16,
    leveret: u16,
    hoesttab: u16,
    brud: Option<u16>,
    told: u16,
}

#[derive(Clone, Serialize)]
struct Passage {
    tur: u16,
    tid: u16,
    ejer: usize,
    aaben: bool,
    told: u16,
    rest: u16,
}

#[derive(Clone, Resource)]
struct Kamp {
    tid: u16,
    slut: Option<usize>,
    torv: Torv,
    sidste_ur: u16,
    riger: [Rige; 2],
    folk: Vec<Enhed>,
    naeste: u32,
    tur: u32,
    log: Vec<(u16, String)>,
    tal: Tal,
    sidste: Option<Passage>,
    // Spillederen tildeler A og B hvert sit nummerspor.
    svar: BTreeMap<u32, (u16, String, u32, Svar)>,
    spor: BTreeMap<u32, syn::Spor>,
    slag: Vec<(u32, u32, u16)>,
}

impl Kamp {
    fn ny() -> Self {
        let mut k = Self {
            tid: 0,
            slut: None,
            sidste_ur: 0,
            torv: Torv {
                ejer: B,
                vaern: 12,
                ..Default::default()
            },
            riger: [Rige::ny(1), Rige::ny(5)],
            folk: vec![],
            naeste: 9,
            tur: 0,
            log: vec![],
            tal: Tal::default(),
            sidste: None,
            svar: BTreeMap::new(),
            spor: BTreeMap::new(),
            slag: vec![],
        };
        use Type::*;
        for (e, t) in [(A, Okse), (A, Faerge), (A, Spejder), (B, Okse), (B, Vagt)] {
            k.opret(e, t);
        }
        k
    }
    fn opret(&mut self, ejer: usize, art: Type) {
        let id = self.naeste;
        self.naeste += 1;
        let x = if ejer == A {
            0
        } else if art.skib() {
            20
        } else {
            16
        };
        self.folk.push(Enhed {
            id,
            ejer,
            art,
            x,
            maal: x,
            liv: art.data().liv,
            klar: 0,
            ombord: None,
            last: Last::Tom,
            tur: 0,
            ro: 0,
            venter: false,
        });
    }
    fn besked(&mut self, s: impl Into<String>) {
        self.log.push((self.tid, s.into()));
        if self.log.len() > 12 {
            self.log.remove(0);
        }
    }
    fn personer(&self, e: usize) -> u16 {
        // Fire gårde og en lærd. Ved ejerskifte stanser arbejdet.
        5 + self
            .folk
            .iter()
            .filter(|u| u.ejer == e && !u.art.skib())
            .count() as u16
    }
    fn fodfolk(&self, e: usize) -> usize {
        self.folk
            .iter()
            .filter(|u| u.ejer == e && u.art == Type::Okse && u.ombord.is_none() && u.x >= 15)
            .count()
    }
    fn spærret(&self, e: usize, x: i16) -> bool {
        let mut vagt = [0, 0];
        for u in &self.folk {
            if u.art == Type::Vagt && u.x.abs_diff(x) <= 3 {
                vagt[u.ejer] += 1;
            }
        }
        vagt[1 - e] > vagt[e]
    }
}

#[wasm_bindgen]
pub struct Spil {
    verden: World,
    sekund: Schedule,
}

impl Default for Spil {
    fn default() -> Self {
        Self::new()
    }
}

#[wasm_bindgen]
impl Spil {
    #[wasm_bindgen(constructor)]
    pub fn new() -> Self {
        let mut verden = World::new();
        verden.insert_resource(Kamp::ny());
        let mut sekund = Schedule::default();
        use sekund::*;
        sekund.add_systems((modspil, flyt, kamp, drift, belejring, afregn, resultat).chain());
        Self { verden, sekund }
    }

    pub fn laes(&self) -> String {
        self.verden.resource::<Kamp>().udsnit()
    }

    pub fn ordre(&mut self, nr: u32, tid: u16, navn: &str, id: u32) -> String {
        let mut k = self.verden.resource_mut::<Kamp>();
        if let Some((t, s, i, svar)) = k.svar.get(&nr) {
            if *t == tid && s == navn && *i == id {
                return serde_json::to_string(svar).unwrap();
            }
            return r#"{"Err":"Ordrenummeret er brugt."}"#.into();
        }
        let svar = if k.slut.is_some() {
            Err("Kampen er slut.")
        } else if tid != k.tid {
            Err("Ordren er forældet.")
        } else if nr == 0 || k.svar.last_key_value().is_some_and(|(n, _)| nr <= *n) {
            Err("Ugyldigt ordrenummer.")
        } else {
            k.udfoer(A, navn, id)
        };
        if k.slut.is_none() {
            k.svar.insert(nr, (tid, navn.into(), id, svar));
        }
        serde_json::to_string(&svar).unwrap()
    }

    pub fn tik(&mut self) {
        if self.verden.resource::<Kamp>().slut.is_none() {
            self.sekund.run(&mut self.verden);
        }
    }
}

#[cfg(test)]
mod tests;
