//! Sydhavn. Klienten sender ordrer og hele sekunder. Kun simulationen skriver i byen.
use bevy_ecs::prelude::*;
use danernes_tidsalder::arbejde::{Arbejde, Arbejdssted, afslut};
use serde::Serialize;
use std::collections::BTreeMap;
use wasm_bindgen::prelude::*;

pub const HAVN: u8 = 12;
pub const FAERGE: u8 = 10;
const VEJ: u8 = 4;
const SKOVPLADSER: usize = 3;
const KOELÆNGDE: usize = 4;

#[derive(Clone, Copy, PartialEq, Eq, Serialize, Debug, Default)]
#[serde(rename_all = "lowercase")]
pub enum Job {
    #[default]
    Ledig,
    Skov,
    Hjem,
    Bygger,
}

#[derive(Clone, Copy, Serialize, Debug)]
pub struct Bonde {
    pub id: u8,
    pub job: Job,
    pub vej: u8,
    pub aktiv: u8,
    pub plads: u8,
}

impl Bonde {
    fn skift(&mut self, job: Job) {
        self.job = job;
        self.aktiv = 0;
    }
    fn valgt(self, valg: u8) -> bool {
        valg & (1 << (self.id - 1)) != 0
    }
}

#[derive(Clone, Serialize, Debug, Resource)]
pub struct By {
    pub tid: u32,
    pub startet: bool,
    pub pause: bool,
    pub lager: [u64; 6],
    pub skov: u64,
    pub folk: [Bonde; 4],
    pub havn: Option<u8>,
    pub koe: Vec<u8>,
    pub vundet: bool,
}

impl Default for By {
    fn default() -> Self {
        Self {
            tid: 0,
            startet: false,
            pause: false,
            lager: [3, 12, 0, 0, 0, 0],
            skov: 60,
            folk: std::array::from_fn(|i| Bonde {
                id: i as u8 + 1,
                job: Job::Ledig,
                vej: 0,
                aktiv: 0,
                plads: 0,
            }),
            havn: None,
            koe: vec![],
            vundet: false,
        }
    }
}

impl By {
    fn betal(&mut self, pris: u64) -> Result<(), String> {
        self.lager[0] = self.lager[0]
            .checked_sub(pris)
            .ok_or_else(|| format!("Mangler {} træ", pris - self.lager[0]))?;
        Ok(())
    }

    fn send(&mut self, valg: u8, maal: Job) -> Result<(), String> {
        if valg == 0 || valg > 15 {
            return Err("Vælg en bonde".into());
        }
        let valgte = self.folk.iter().filter(|b| b.valgt(valg));
        if valgte.clone().any(|b| b.job == Job::Bygger) {
            return Err("Bygmesteren er optaget".into());
        }
        if maal == Job::Skov {
            if self.skov == 0 {
                return Err("Skoven er tom".into());
            }
            if self
                .folk
                .iter()
                .filter(|b| b.valgt(valg) || b.job == Job::Skov)
                .count()
                > SKOVPLADSER
            {
                return Err("Kun tre pladser i skoven".into());
            }
        }
        if valgte
            .clone()
            .all(|b| b.job == maal || (maal == Job::Hjem && b.vej == 0 && b.job == Job::Ledig))
        {
            return Err(match maal {
                Job::Skov => "Henter allerede træ",
                Job::Hjem => "Allerede på vej eller hjemme",
                _ => "Ingen opgave at stoppe",
            }
            .into());
        }
        let mut optaget = [false; SKOVPLADSER];
        for b in self.folk.iter().filter(|b| b.job == Job::Skov) {
            optaget[b.plads as usize] = true;
        }
        // Kontroller hele gruppen før den første ændring. Indeks er stabile, stigende id'er.
        for b in self
            .folk
            .iter_mut()
            .filter(|b| b.valgt(valg) && b.job != maal)
        {
            if maal == Job::Skov {
                let fri = optaget.iter().position(|v| !v).unwrap();
                b.plads = fri as u8;
                optaget[fri] = true;
            }
            b.skift(if maal == Job::Hjem && b.vej == 0 {
                Job::Ledig
            } else {
                maal
            });
        }
        Ok(())
    }

    fn udfoer(&mut self, navn: &str, valg: u8) -> Result<(), String> {
        if self.vundet {
            return Err("Færgen er søsat".into());
        }
        if navn == "pause" {
            self.pause = !self.pause;
            return Ok(());
        }
        if self.pause {
            return Err("Fortsæt spillet først".into());
        }
        match navn {
            "skov" => self.send(valg, Job::Skov)?,
            "hjem" => self.send(valg, Job::Hjem)?,
            "stop" => self.send(valg, Job::Ledig)?,
            "havn" => {
                if self.havn.is_some() {
                    return Err("Havnegrunden er optaget".into());
                }
                // Nr. 2 står på selve grunden. De øvrige pladser er ved samme byknude.
                let i = [1, 0, 2, 3]
                    .into_iter()
                    .find(|&i| self.folk[i].job == Job::Ledig && self.folk[i].vej == 0)
                    .ok_or("Send en bonde hjem til byen")?;
                self.betal(12)?;
                self.folk[i].skift(Job::Bygger);
                self.havn = Some(0);
            }
            "faerge" => {
                if self.havn != Some(HAVN) {
                    return Err("Byg havnen først".into());
                }
                if self.koe.len() >= KOELÆNGDE {
                    return Err("Køen er fuld".into());
                }
                self.betal(10)?;
                self.koe.push(0);
            }
            "afbestil" => {
                let i = valg as usize;
                if i >= self.koe.len() {
                    return Err("Ingen færge på den plads".into());
                }
                if self.koe.remove(i) == 0 {
                    self.lager[0] += 10;
                }
            }
            _ => return Err("Ukendt ordre".into()),
        }
        self.startet = true;
        Ok(())
    }
}

fn gaatur(mut by: ResMut<By>) {
    by.tid += 1;
    for b in &mut by.folk {
        match b.job {
            Job::Hjem => {
                b.vej -= 1;
                if b.vej == 0 {
                    b.skift(Job::Ledig);
                }
            }
            Job::Skov if b.vej < VEJ => b.vej += 1,
            Job::Skov => b.aktiv += 1,
            _ => (),
        }
    }
}

fn levering(mut by: ResMut<By>) {
    // Individuelle arbejdsure. Ved samtidig tømning kommer det laveste id først.
    for i in 0..by.folk.len() {
        let b = by.folk[i];
        if b.job != Job::Skov || b.aktiv == 0 {
            continue;
        }
        let svar = afslut(
            &Arbejde {
                resource: "træ".into(),
                workers: vec![b.id.into()],
            },
            &Arbejdssted {
                active: b.aktiv.into(),
                time: by.tid.into(),
                remaining: by.skov,
                slots: 1,
            },
        )
        .expect("M1a skal kunne afregne træ");
        by.skov = svar.rest;
        by.lager[0] += svar.produced;
        if svar.produced > 0 {
            by.folk[i].aktiv = 0;
        }
    }
    if by.skov == 0 {
        for b in by.folk.iter_mut().filter(|b| b.job == Job::Skov) {
            b.skift(Job::Ledig);
        }
    }
}

fn produktion(mut by: ResMut<By>) {
    if let Some(t) = by.havn
        && t < HAVN
    {
        by.havn = Some(t + 1);
        if t + 1 == HAVN {
            for b in by.folk.iter_mut().filter(|b| b.job == Job::Bygger) {
                b.skift(Job::Ledig);
            }
        }
    }
    if let Some(t) = by.koe.first_mut() {
        *t += 1;
        if *t == FAERGE {
            by.koe.remove(0);
            by.vundet = true;
        }
    }
}

struct Kvittering {
    ordre: String,
    valg: u8,
    fejl: String,
}

#[wasm_bindgen]
pub struct Spil {
    verden: World,
    sekund: Schedule,
    log: BTreeMap<u32, Kvittering>,
}

impl Default for Spil {
    fn default() -> Self {
        let mut verden = World::new();
        verden.insert_resource(By::default());
        let mut sekund = Schedule::default();
        sekund.add_systems((gaatur, levering, produktion).chain());
        Self {
            verden,
            sekund,
            log: BTreeMap::new(),
        }
    }
}

impl Spil {
    pub fn by(&self) -> &By {
        self.verden.resource()
    }
}

#[wasm_bindgen]
impl Spil {
    #[wasm_bindgen(constructor)]
    pub fn ny() -> Self {
        Self::default()
    }

    pub fn laes(&self) -> String {
        serde_json::to_string(self.by()).unwrap()
    }

    pub fn vurder(&self, ordre: &str, valg: u8) -> String {
        self.by()
            .clone()
            .udfoer(ordre, valg)
            .err()
            .unwrap_or_default()
    }

    /// En tom streng kvitterer for en gyldig ordre, ellers returneres årsagen.
    pub fn ordre(&mut self, nr: u32, ordre: &str, valg: u8) -> String {
        if let Some(gemt) = self.log.get(&nr) {
            if gemt.ordre == ordre && gemt.valg == valg {
                return gemt.fejl.clone();
            }
            return "Ændret ordre med samme nummer".into();
        }
        if nr == 0
            || self
                .log
                .last_key_value()
                .is_some_and(|(sidst, _)| nr <= *sidst)
        {
            return "Ugyldigt ordrenummer".into();
        }
        let fejl = self
            .verden
            .resource_mut::<By>()
            .udfoer(ordre, valg)
            .err()
            .unwrap_or_default();
        self.log.insert(
            nr,
            Kvittering {
                ordre: ordre.into(),
                valg,
                fejl: fejl.clone(),
            },
        );
        fejl
    }

    pub fn tik(&mut self) {
        let by = self.by();
        if by.startet && !by.pause && !by.vundet && by.tid < u32::MAX {
            self.sekund.run(&mut self.verden);
        }
    }
}
