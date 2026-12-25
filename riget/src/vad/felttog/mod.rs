//! Felttoget om Fyn. Ét forløb, én ordrelog, to udsnit.
//! Kortets rutesystem og landsbyens kampsystem får aldrig lov til
//! at afgøre det samme slag. Overgangen sker i det afsluttede sekund.
use super::*;
use crate::{
    Danmark, Rige, byg, frem,
    kort::{ANTAL, NAVN},
};
use std::collections::BTreeMap;
mod by;
mod rivaler;
use by::mobil;
pub(super) use rivaler::FORSVAR;
#[cfg(test)]
mod tests;

const VERSION7: &str = "DT-47df97887cfb89db-M7-1";
const FYN_NY: &str = "DT-47df97887cfb89db-M7-2";
const LEVENDE: &str = "DT-47df97887cfb89db-M8.5-1";
const FYN: [usize; 3] = [7, 8, 9];
const STARTBY: usize = 5;
const TIME: u32 = 3600;

#[derive(Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
enum Bud {
    Kort { n: String, x: usize, valg: u8 },
    Felt(Ordre),
}
#[derive(Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
struct Bog {
    version: String,
    // Historiske sekunder til og med denne grænse bruger det gamle regnskab.
    #[serde(default)]
    gammel_til: Option<u32>,
    tid: u32,
    ordrer: Vec<(u32, Bud)>,
}
#[derive(Serialize)]
struct Front {
    fra: usize,
    til: usize,
    tid: u32,
    baade: usize,
    folk: usize,
    lager: [u32; 3],
}
#[derive(Serialize)]
struct Rapport {
    front: Front,
    udfald: &'static str,
    vundet: bool,
    tid: u32,
    tab: [u32; 2],
    lager: [u32; 3],
    rest: usize,
    ur: u32,
    vaern: u16,
}
#[wasm_bindgen]
pub struct Felttog {
    krig: Option<rivaler::Krig>,
    kort: Danmark,
    felt: Vad,
    byer: BTreeMap<usize, Dal>,
    vagter: BTreeMap<usize, Vec<Folk>>,
    uro: [u32; ANTAL],
    lokal: bool,
    front: Option<Front>,
    rapport: Option<Rapport>,
    slut: Option<&'static str>,
    bog: Bog,
}

fn vaerft(mut r: ResMut<Rige>) {
    if byg(&mut r.byggeri) {
        let by = r.sted;
        r.by[by].baade += 1;
        r.sig("En færge er færdig.");
    }
}

impl Felttog {
    fn rige(&self) -> &Rige {
        self.kort.verden.resource::<Rige>()
    }
    fn dal(&self) -> &Dal {
        self.felt.dal()
    }
    fn dal_mut(&mut self) -> &mut Dal {
        self.felt.verden.resource_mut::<Dal>().into_inner()
    }
    fn fyn(&self) -> usize {
        FYN.iter().filter(|&&i| self.rige().by[i].egen).count()
    }
    fn base(&self) -> usize {
        self.front.as_ref().map_or(self.rige().sted, |f| {
            if self.dal().forsvar { f.til } else { f.fra }
        })
    }
    fn synk(&mut self) {
        let d = self.felt.dal();
        let r = &mut *self.kort.verden.resource_mut::<Rige>();
        r.lager[..3].copy_from_slice(&d.lager);
        r.folk = d
            .folk
            .iter()
            .filter(|a| mobil(a))
            .map(|a| a.liv as u16)
            .collect();
        r.sult = d.sult;
        r.by[self
            .front
            .as_ref()
            .map_or(r.sted, |f| if d.forsvar { f.til } else { f.fra })]
        .skov = d.rest[0] as u16;
        r.sejr = matches!(self.slut, Some("Fyn er dit" | rivaler::SEJR));
    }
    fn fra_kort(&mut self) {
        let lager = self.rige().lager;
        self.dal_mut().lager.copy_from_slice(&lager[..3]);
    }
    fn kortbud(&mut self, n: &str, x: usize, valg: u8) -> Svar {
        if x >= ANTAL || valg > 2 {
            return Err("Ukendt by eller rute.");
        }
        if self.rapport.is_some() {
            if n != "fortsaet" {
                return Err("Læs udfaldet først.");
            }
            self.rapport = None;
            return Ok("Tilbage på Danmarkskortet.");
        }
        if self.front.is_some() {
            if self.dal().forsvar {
                return Err("Forsvar byen først.");
            }
            if n != "tilbagetog" {
                return Err("Før slaget færdigt eller træk hæren hjem.");
            }
            self.afgoer("Tilbagetog");
            return Ok("Hæren er trukket tilbage.");
        }
        if self.lokal {
            if n != "kort" {
                return Err("Gå tilbage til Danmarkskortet først.");
            }
            self.lokal = false;
            return Ok("På Danmarkskortet.");
        }
        match n {
            "landsby" if !self.rige().optaget() && self.rige().byggeri.is_empty() => {
                self.lokal = true;
                Ok("I landsbyen.")
            }
            "rejse" | "stop" => {
                let d = self.dal();
                if n == "rejse" {
                    self.kontrollér_rejse(x, valg)?;
                    if self.rige().optaget() {
                        return Err("Hæren har allerede en ordre.");
                    }
                    if !d.folk.iter().any(|a| mobil(a) && a.slags == Okse) {
                        return Err("Hverv en øksekriger til felthæren.");
                    }
                    if d.huse
                        .iter()
                        .any(|h| h.liv > 0 && (h.rest > 0 || !h.ko.is_empty()))
                    {
                        return Err("Vent på byggeri og uddannelse.");
                    }
                    if d.folk.iter().any(|a| a.job == Vagt && !a.garnison()) {
                        return Err("Vent på tårnvagten.");
                    }
                }
                let s = self.kort.verden.resource_mut::<Rige>().giv(n, x, valg)?;
                self.fra_kort();
                Ok(s)
            }
            _ => Err("Ingen sådan ordre på kortet."),
        }
    }
    fn bud(&mut self, b: Bud) -> Svar {
        if self.slut.is_some() {
            return Err("Felttoget er afgjort.");
        }
        if self.bog.ordrer.len() >= 10000 {
            return Err("Ordreloggen er fuld.");
        }
        let besked = match &b {
            Bud::Kort { n, x, valg } => self.kortbud(n, *x, *valg)?,
            Bud::Felt(o) => {
                if !self.lokal {
                    return Err("Åbn landsbyen først.");
                }
                if self.dal().forsvar && o.n == "torv" {
                    return Err("Beskyt dit eget torv ved langhuset.");
                }
                if self.front.is_none()
                    && (matches!(o.n.as_str(), "torv" | "angrib")
                        || (matches!(o.n.as_str(), "gaa" | "frem" | "moede") && o.p[0] > 14))
                {
                    return Err("Vælg en rute på Danmarkskortet først.");
                }
                // Også efter kamp skal et samlingspunkt være i byens eget bagland.
                if o.n == "moede" && o.p[0] > 14 {
                    return Err("Vælg et samlingspunkt vest for åen.");
                }
                let s = self.dal_mut().giv(o)?;
                self.synk();
                s
            }
        };
        self.bog.ordrer.push((self.bog.tid, b));
        Ok(besked)
    }
    fn rejse(&mut self) {
        let fra = self.rige().sted;
        let baade = self.rige().tur.map_or(0, |t| t.baade);
        self.kort.sekund.run(&mut self.kort.verden);
        self.fra_kort();
        self.forsyn();
        let til = self.rige().sted;
        self.dal_mut().t = self.bog.tid;
        let slag = self.kort.verden.resource_mut::<Rige>().slag.take();
        if let Some(s) = slag {
            self.indled(s.fra, s.til, baade);
        } else if fra != til {
            self.skift_by(fra, til);
        }
    }
    fn skridt(&mut self) -> bool {
        if self.slut.is_some() || self.rapport.is_some() {
            return false;
        }
        let ny = self.bog.tid >= self.bog.gammel_til.unwrap_or_default();
        self.dal_mut().rigsforsyning = ny;
        let ankomst = self.rivaltrin();
        self.bog.tid += 1;
        if ankomst {
            self.forsyn();
            self.indfald(self.bog.tid);
        } else if self.rige().optaget() || !self.rige().byggeri.is_empty() {
            self.rejse();
        } else {
            self.kort.verden.resource_mut::<Rige>().tid = self.bog.tid;
            self.felt.sekund.run(&mut self.felt.verden);
            self.forsyn();
            if let Some(udfald) = self.dal().slut {
                self.afgoer(udfald)
            }
        }
        if self.bog.tid >= TIME && self.slut.is_none() {
            if self.front.is_some() {
                self.afgoer("Spiltimen udløb")
            }
            self.slut = Some("Spiltimen udløb");
            self.lokal = false;
        }
        self.synk();
        true
    }
    fn gendan(b: Bog) -> Option<Self> {
        if b.tid > TIME || b.ordrer.len() > 10000 {
            return None;
        }
        let mut f = match b.version.as_str() {
            VERSION7 | FYN_NY => Self::new(),
            rivaler::VERSION | LEVENDE => Self::rivaler(),
            _ => return None,
        };
        f.bog.gammel_til = Some(match (b.version.as_str(), b.gammel_til) {
            (VERSION7 | rivaler::VERSION, None) => b.tid,
            (FYN_NY | LEVENDE, Some(t)) if t <= b.tid => t,
            _ => return None,
        });
        for (t, bud) in b.ordrer {
            if t < f.bog.tid || t > b.tid {
                return None;
            }
            while f.bog.tid < t {
                if !f.skridt() {
                    return None;
                }
            }
            f.bud(bud).ok()?;
        }
        while f.bog.tid < b.tid {
            if !f.skridt() {
                return None;
            }
        }
        Some(f)
    }
}
impl Default for Felttog {
    fn default() -> Self {
        Self::new()
    }
}
#[wasm_bindgen]
impl Felttog {
    #[wasm_bindgen(constructor)]
    pub fn new() -> Self {
        let mut kort = Danmark::new(0);
        kort.sekund = Schedule::default();
        kort.sekund.add_systems((frem, vaerft).chain());
        let r = &mut *kort.verden.resource_mut::<Rige>();
        r.sted = STARTBY;
        r.lager[3..].fill(0);
        for (i, b) in r.by.iter_mut().enumerate() {
            b.egen = i == STARTBY;
            b.vaern = if b.egen { 0 } else { 12 };
            b.vagt = if b.egen {
                0
            } else {
                by::forsvar(i).iter().map(|s| s.liv() as u16).sum()
            };
        }
        r.by[STARTBY].baade = 3;
        let mut felt = Vad::new();
        let mut d = by::bygdemark(STARTBY, 0, 13);
        d.lager = [36, 48, 8];
        for (s, p) in [
            (Okse, [10, 9]),
            (Bue, [10, 11]),
            (Okse, [9, 8]),
            (Okse, [9, 12]),
        ] {
            d.foed(s, p, false)
        }
        felt.verden.insert_resource(d);
        let mut f = Self {
            krig: None,
            kort,
            felt,
            byer: BTreeMap::new(),
            vagter: BTreeMap::new(),
            uro: [0; ANTAL],
            lokal: false,
            front: None,
            rapport: None,
            slut: None,
            bog: Bog {
                version: FYN_NY.into(),
                gammel_til: Some(0),
                tid: 0,
                ordrer: vec![],
            },
        };
        f.synk();
        f
    }
    pub fn tik(&mut self) -> bool {
        self.skridt() && self.rapport.is_none() && self.slut.is_none()
    }
    pub fn rivaler() -> Self {
        Self::m8_start()
    }
    pub fn forsvar(&self) -> bool {
        self.dal().forsvar
    }
    pub fn alarm(&self) -> u32 {
        self.krig
            .as_ref()
            .and_then(|k| k.reservation())
            .unwrap_or_default()
    }
    pub fn kortordre(&mut self, n: &str, x: usize, valg: u8) -> String {
        serde_json::to_string(&self.bud(Bud::Kort {
            n: n.into(),
            x,
            valg,
        }))
        .unwrap()
    }
    pub fn ordre(&mut self, data: &str) -> String {
        let s = serde_json::from_str(data)
            .map_err(|_| "Ukendt ordre.")
            .and_then(|o| self.bud(Bud::Felt(o)));
        serde_json::to_string(&s).unwrap()
    }
    pub fn fase(&self) -> String {
        (if self.slut.is_some() {
            "slut"
        } else if self.rapport.is_some() {
            "rapport"
        } else if self.front.is_some() {
            "slag"
        } else if self.lokal {
            "landsby"
        } else {
            "kort"
        })
        .to_string()
    }
    pub fn laes(&self) -> String {
        self.kort.laes()
    }
    pub fn vej(&self, x: usize, valg: u8) -> String {
        self.kort.vis(x, valg)
    }
    pub fn grunde(&self) -> String {
        self.felt.grunde()
    }
    pub fn sti(&self, id: u32, x: i16, y: i16) -> String {
        self.felt.sti(id, x, y)
    }
    pub fn oversigt(&self) -> String {
        let d = self.dal();
        let tropper = d
            .folk
            .iter()
            .filter(|a| mobil(a))
            .map(|a| (a.id, a.slags, a.liv))
            .collect::<Vec<_>>();
        let base = self.base();
        let mut byer = vec![None; ANTAL];
        for (&i, by) in self.byer.iter().filter(|(i, _)| self.rige().by[**i].egen) {
            byer[i] = Some(by::oversigt(by, self.uro[i]));
        }
        byer[base] = Some(by::oversigt(d, self.uro[base]));
        json!({"byer":byer,"haer":tropper,"fyn":self.fyn(),"maal":FYN,"frist":TIME,"m8":self.krig.as_ref().map(|k|k.syn(self.bog.tid)),
               "front":self.front,"rapport":self.rapport,"slut":self.slut,"fase":self.fase()})
        .to_string()
    }
    pub fn vis(&self) -> String {
        let d = self.dal();
        let mut s = d.syn();
        let fra = self.base();
        s["m7"] = json!({"by":NAVN[fra],"maal":self.front.as_ref().map(|f|NAVN[f.til]),"fyn":self.fyn(),"tid":TIME-self.bog.tid});
        s["frist"] = json!(d.start.map_or(TIME, |t| (t + FRIST).min(TIME)));
        if let Some(k) = &self.krig {
            s["m8"] = k.syn(self.bog.tid);
            s["forsvar"] = json!(d.forsvar);
            if d.forsvar {
                s["vaern"] = json!(d.huse[2].liv);
                s["frist"] = json!((d.start.unwrap() + FORSVAR).min(TIME));
            }
        }
        s["tog"] = json!(d.start.and_then(|t| TOG.get(d.boelge).map(|n| t + n)));
        s.to_string()
    }
    pub fn gem(&self) -> String {
        serde_json::to_string(&self.bog).unwrap()
    }
    pub fn hent(data: &str) -> Option<Felttog> {
        if data.len() > 4_000_000 {
            return None;
        }
        Self::gendan(serde_json::from_str(data).ok()?)
    }
}
