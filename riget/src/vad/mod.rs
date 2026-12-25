//! Slaget ved vadet. Kun hele sekunder og godkendte ordrer påvirker simulationen.
use bevy_ecs::prelude::*;
use serde::{Deserialize, Serialize};
use serde_json::json;
use std::collections::VecDeque;
use wasm_bindgen::prelude::*;
mod arbejde;
mod felttog;
mod slag;
#[cfg(test)]
mod tests;
mod vej;
use vej::*;
type P = [i16; 2];
type Svar = Result<&'static str, &'static str>;
const VERSION: &str = "DT-47df97887cfb89db-M6-1";
const HJEM: P = [7, 9];
const TORV: P = [26, 9];
const SKOV: P = [3, 6];
const BRUD: P = [10, 4];
const FRIST: u32 = 600;
const TOG: [u32; 6] = [75, 185, 265, 340, 420, 510];

#[derive(Copy, Clone, PartialEq, Eq, Serialize, Deserialize, Debug)]
#[serde(rename_all = "lowercase")]
enum Type {
    Langhus,
    Gaard,
    Vagtstue,
    Taarn,
    Vaern,
    Bonde,
    Okse,
    Bue,
}
use Type::*;
impl Type {
    fn data(self) -> ([u32; 3], u32, u32) {
        match self {
            Langhus => ([10, 0, 0], 12, 30),
            Gaard => ([4, 0, 0], 8, 12),
            Vagtstue => ([10, 0, 0], 12, 24),
            Taarn => ([8, 0, 4], 12, 20),
            Vaern => ([0; 3], 0, 18),
            Bonde => ([0, 4, 0], 8, 8),
            Okse => ([2, 6, 0], 10, 14),
            Bue => ([4, 4, 0], 12, 9),
        }
    }
    fn liv(self) -> u32 {
        self.data().2
    }
    fn kan_ram(self) -> i16 {
        match self {
            Okse => 1,
            Bue => 5,
            Taarn => 6,
            _ => 0,
        }
    }
}
#[derive(Clone, Copy, Debug, Serialize, Deserialize, PartialEq)]
#[serde(rename_all = "lowercase")]
enum Job {
    Fri,
    Gaa,
    Frem,
    Hold,
    Skov,
    Sten,
    Mark,
    Byg,
    Lap,
    Kamp,
    Vagt,
    Angreb,
}
use Job::*;
#[derive(Serialize, Clone, Copy)]
struct Maal {
    job: Job,
    p: P,
    x: u32,
}
#[derive(Serialize)]
struct Folk {
    id: u32,
    slags: Type,
    p: P,
    fjende: bool,
    liv: u32,
    job: Job,
    maal: P,
    x: u32,
    arbejde: u32,
    leveret_trae: u32,
    proviant: bool,
    vej: VecDeque<P>,
    ko: VecDeque<Maal>,
    klar: u32,
    saaret: u32,
    flyttet: bool,
}
impl Folk {
    fn saet(&mut self, job: Job, p: P, x: u32) {
        self.maal = p;
        self.job = job;
        self.x = x;
        self.arbejde = 0;
        self.vej = rute(self.p, p);
    }
    fn ledig(&mut self) {
        self.saet(Fri, self.p, 0);
    }
    fn garnison(&self) -> bool {
        self.job == Vagt && self.p == self.maal
    }
}
#[derive(Serialize)]
struct Uddannelse {
    slags: Type,
    tid: u32,
}
#[derive(Serialize)]
struct Hus {
    id: u32,
    slags: Type,
    p: P,
    liv: u32,
    rest: u32,
    ko: VecDeque<Uddannelse>,
    moede: P,
    klar: u32,
}
impl Hus {
    fn ny(id: u32, slags: Type, p: P) -> Self {
        Self {
            id,
            slags,
            p,
            liv: slags.liv(),
            rest: 0,
            ko: VecDeque::new(),
            moede: p,
            klar: 0,
        }
    }
    fn klar(&self) -> bool {
        self.liv > 0 && self.rest == 0
    }
}
#[derive(Clone, Serialize, Deserialize, Default)]
#[serde(deny_unknown_fields)]
struct Ordre {
    n: String,
    #[serde(default)]
    v: Vec<u32>,
    #[serde(default)]
    p: P,
    #[serde(default)]
    x: u32,
    #[serde(default)]
    q: bool,
}
#[derive(Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
struct Fil {
    version: String,
    tid: u32,
    ordrer: Vec<(u32, Ordre)>,
}
// Fra og til, bue, fjende, angriber og eventuelt ramt person.
// Id skelner mellem flere krigere på samme felt. Et tårn har ingen våbenarm.
#[derive(Serialize)]
struct Traef(P, P, bool, bool, Option<u32>, Option<u32>);

#[derive(Resource)]
struct Dal {
    t: u32,
    // None i et fredeligt bagland. M6 har altid nul som kampens start.
    start: Option<u32>,
    forsvar: bool,
    nr: u32,
    folk: Vec<Folk>,
    huse: Vec<Hus>,
    lager: [u32; 3],
    rest: [u32; 2],
    sult: bool,
    // I nye felttog afregner riget alle byer samlet efter arbejdstrinnet.
    rigsforsyning: bool,
    ur: u32,
    mad: u32,
    slut: Option<&'static str>,
    tab: [u32; 2],
    log: VecDeque<(u32, String)>,
    traef: Vec<Traef>,
    fald: Vec<(P, Type, bool)>,
    sidst: Vec<(u32, Type, P, u32)>,
    boelge: usize,
}
impl Dal {
    fn ny() -> Self {
        let mut d = Self {
            t: 0,
            start: Some(0),
            forsvar: false,
            nr: 3,
            folk: vec![],
            huse: vec![
                Hus::ny(1, Langhus, HJEM),
                Hus::ny(2, Gaard, [5, 13]),
                Hus::ny(3, Vaern, TORV),
            ],
            lager: [20, 36, 2],
            rest: [160, 120],
            sult: false,
            rigsforsyning: false,
            ur: 0,
            mad: 0,
            slut: None,
            tab: [0, 0],
            log: VecDeque::new(),
            traef: vec![],
            fald: vec![],
            sidst: vec![],
            boelge: 0,
        };
        for p in [[5, 13], [5, 8], [8, 6], [7, 11]] {
            d.foed(Bonde, p, false);
        }
        d.folk[0].saet(Mark, [5, 13], 2);
        d.foed(Okse, [10, 9], false);
        d.foed(Bue, [10, 11], false);
        for (slags, p) in [(Okse, [25, 9]), (Okse, [26, 8]), (Bue, [27, 9])] {
            d.foed(slags, p, true);
        }
        d
    }
    fn foed(&mut self, slags: Type, p: P, fjende: bool) {
        self.nr += 1;
        self.folk.push(Folk {
            id: self.nr,
            slags,
            p,
            liv: slags.liv(),
            fjende,
            job: Fri,
            maal: p,
            x: 0,
            arbejde: 0,
            leveret_trae: 0,
            proviant: false,
            vej: VecDeque::new(),
            ko: VecDeque::new(),
            klar: 0,
            saaret: self.t,
            flyttet: false,
        })
    }
    fn sig(&mut self, tekst: impl Into<String>) {
        self.log.push_front((self.t, tekst.into()));
        self.log.truncate(12);
    }
    fn antal(&self) -> usize {
        self.folk.iter().filter(|a| !a.fjende).count()
            + self.huse.iter().map(|h| h.ko.len()).sum::<usize>()
    }
    fn loft(&self) -> usize {
        self.huse
            .iter()
            .filter(|h| h.klar())
            .map(|h| match h.slags {
                Langhus => 8,
                Gaard => 2,
                _ => 0,
            })
            .sum::<usize>()
            + 4
    }
    fn hus(&self, x: u32) -> Option<usize> {
        self.huse.iter().position(|h| h.id == x && h.liv > 0)
    }
    fn hoj(&self, x: u32) -> bool {
        self.folk.iter().any(|a| a.x == x && a.garnison())
    }
    fn ser(&self, p: P) -> bool {
        afstand(p, HJEM) <= 6
            || self
                .folk
                .iter()
                .any(|a| !a.fjende && afstand(a.p, p) <= if a.garnison() { 10 } else { 4 })
    }
    fn syn(&self) -> serde_json::Value {
        let folk: Vec<_> = self.folk.iter().filter(|a| !a.fjende).collect();
        let synlige: Vec<_> = self
            .folk
            .iter()
            .filter(|a| a.fjende && self.ser(a.p))
            .map(|a| {
                let mut syn = json!({"id":a.id,"p":a.p,"slags":a.slags,"liv":a.liv,"fjende":true});
                if self.forsvar && a.proviant {
                    syn["proviant"] = json!(true);
                }
                syn
            })
            .collect();
        let vaern = if self.ser(TORV) {
            Some(self.huse[2].liv)
        } else {
            None
        };
        let huse: Vec<_> = self
            .huse
            .iter()
            .filter(|h| h.slags != Vaern && h.liv > 0)
            .collect();
        let synlige_slag: Vec<_> = self
            .traef
            .iter()
            .filter(|t| self.ser(t.0) && self.ser(t.1))
            .collect();
        let fald: Vec<_> = self.fald.iter().filter(|(p, _, _)| self.ser(*p)).collect();
        json!({"tid":self.t,"folk":folk,"fjender":synlige,"fald":fald,"sidst":self.sidst,"huse":huse,"vaern":vaern,"lager":self.lager,"rest":self.rest,
 "sult":self.sult,"antal":self.antal(),"loft":self.loft(),"mad":self.mad,"ur":self.ur,"slut":self.slut,"log":self.log,"traef":synlige_slag,
 "tab":self.tab,"tog":TOG.get(self.boelge),"boelge":self.boelge,"hjem":HJEM,"torv":TORV,"skov":SKOV,"brud":BRUD,"frist":FRIST,"pas":PAS})
    }
    fn giv(&mut self, o: &Ordre) -> Svar {
        if self.slut.is_some() {
            return Err("Slaget er afgjort.");
        }
        match o.n.as_str() {
            "gaard" | "vagtstue" | "taarn" => self.byg(o),
            "bonde" | "okse" | "bue" | "annuller" | "moede" => self.koordre(o),
            _ => self.personordre(o),
        }
    }
}
#[wasm_bindgen]
pub struct Vad {
    verden: World,
    sekund: Schedule,
    fil: Fil,
}
impl Vad {
    fn dal(&self) -> &Dal {
        self.verden.resource::<Dal>()
    }
    fn giv(&mut self, o: Ordre) -> Svar {
        if self.fil.ordrer.len() >= 10000 {
            return Err("Kampens ordrelog er fuld.");
        }
        let svar = self.verden.resource_mut::<Dal>().giv(&o)?;
        self.fil.ordrer.push((self.fil.tid, o));
        Ok(svar)
    }
    fn genskab(f: Fil) -> Option<Self> {
        if f.version != VERSION || f.tid > FRIST || f.ordrer.len() > 10000 {
            return None;
        }
        let mut v = Self::new();
        for (t, o) in f.ordrer {
            if t < v.fil.tid || t > f.tid {
                return None;
            }
            while v.fil.tid < t {
                if v.dal().slut.is_some() {
                    return None;
                }
                v.tik();
            }
            v.giv(o).ok()?;
        }
        while v.fil.tid < f.tid {
            if v.dal().slut.is_some() {
                return None;
            }
            v.tik();
        }
        Some(v)
    }
}
impl Default for Vad {
    fn default() -> Self {
        Self::new()
    }
}
#[wasm_bindgen]
impl Vad {
    #[wasm_bindgen(constructor)]
    pub fn new() -> Self {
        let mut verden = World::new();
        verden.insert_resource(Dal::ny());
        let mut sekund = Schedule::default();
        sekund.add_systems(
            (
                slag::indfald,
                vej::march,
                slag::kamp,
                arbejde::drift,
                slag::torv,
                slag::afgoer,
            )
                .chain(),
        );
        Self {
            verden,
            sekund,
            fil: Fil {
                tid: 0,
                version: VERSION.into(),
                ordrer: vec![],
            },
        }
    }
    pub fn tik(&mut self) {
        if self.dal().slut.is_none() {
            self.sekund.run(&mut self.verden);
            self.fil.tid += 1;
        }
    }
    pub fn vis(&self) -> String {
        self.dal().syn().to_string()
    }
    pub fn grunde(&self) -> String {
        let pladser: Vec<P> = (2..=13)
            .flat_map(|x| (2..=16).map(move |y| [x, y]))
            .filter(|&p| self.dal().byggegrund(p))
            .collect();
        serde_json::to_string(&pladser).unwrap()
    }
    pub fn sti(&self, id: u32, x: i16, y: i16) -> String {
        let Some(a) = self
            .dal()
            .folk
            .iter()
            .find(|f| f.id == id && !f.fjende && land([x, y]))
        else {
            return "[]".into();
        };
        serde_json::to_string(&rute(a.p, [x, y])).unwrap()
    }
    pub fn ordre(&mut self, data: &str) -> String {
        let svar = serde_json::from_str(data)
            .map_err(|_| "Ukendt ordre.")
            .and_then(|o| self.giv(o));
        serde_json::to_string(&svar).unwrap()
    }
    pub fn gem(&self) -> String {
        serde_json::to_string(&self.fil).unwrap()
    }
    pub fn hent(data: &str) -> Option<Vad> {
        if data.len() > 4_000_000 {
            return None;
        }
        Self::genskab(serde_json::from_str(data).ok()?)
    }
}
