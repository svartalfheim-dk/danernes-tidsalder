use super::*;
#[derive(Clone, Copy, Serialize)]
pub(super) struct By {
    pub ejer: usize,
    pub vagt: u8,
    pub vaern: u8,
    pub skov: u32,
    pub baade: usize,
    pub udfordrer: usize,
    pub ur: u8,
    pub mad: [u8; 4],
}
impl By {
    pub fn ny(x: usize) -> Self {
        Self {
            ejer: INGEN,
            vagt: 14,
            vaern: 12,
            skov: if x < 7 { 160 } else { 120 },
            baade: 0,
            udfordrer: INGEN,
            ur: 0,
            mad: [0; 4],
        }
    }
}
#[derive(Clone, Copy, Serialize)]
pub(super) struct Spor {
    pub ejer: usize,
    pub t: u32,
}
#[derive(Clone, Copy, Serialize)]
pub(super) struct Sted {
    pub id: usize,
    pub sted: usize,
    pub t: u32,
    pub ben: Option<Etape>,
    pub gaaet: u16,
}
#[derive(Clone, Copy, Serialize)]
pub(super) struct Mand {
    pub liv: u8,
    pub bonde: bool,
    pub bue: bool,
}
impl Mand {
    fn ny() -> Self {
        Self {
            liv: 14,
            bonde: false,
            bue: false,
        }
    }
}
#[derive(Clone, Serialize)]
pub(super) struct Haer {
    pub p: usize,
    pub h: usize,
    pub sted: usize,
    pub folk: Vec<Mand>,
    pub koe: u8,
    pub traen: u8,
    pub bue: bool,
    pub typer: VecDeque<bool>,
    pub ben: Option<Etape>,
    pub vej: VecDeque<Etape>,
    pub gaaet: u16,
    pub skibe: usize,
    pub byg: u16,
    pub mad: bool,
    pub klar: u32,
    pub kig: u8,
    pub hjem: usize,
}
impl Haer {
    pub fn ny(p: usize, h: usize, x: usize) -> Self {
        Self {
            p,
            h,
            sted: x,
            folk: if h == 0 { vec![Mand::ny()] } else { vec![] },
            koe: 0,
            traen: 0,
            bue: false,
            typer: VecDeque::new(),
            ben: None,
            vej: VecDeque::new(),
            gaaet: 0,
            skibe: 0,
            byg: 0,
            mad: false,
            klar: 0,
            kig: 0,
            hjem: x,
        }
    }
    pub fn indkaldte(&self) -> u32 {
        self.folk.iter().filter(|m| m.bonde).count() as u32
    }
    pub fn faste(&self) -> u32 {
        self.folk.len() as u32 - self.indkaldte()
    }
    pub fn optaget(&self) -> bool {
        self.ben.is_some() || self.byg > 0 || !self.vej.is_empty() || self.koe > 0 || self.kig > 0
    }
    pub fn lever(&self) -> bool {
        self.h == 2 || !self.folk.is_empty()
    }
    pub fn paa(&self, x: usize) -> bool {
        self.sted == x && self.ben.is_none() && self.lever()
    }
    pub fn afstand(&self, x: usize) -> u16 {
        if !self.lever() {
            return u16::MAX;
        }
        match self.ben {
            None if self.sted == x => 0,
            Some(e) if e.fra == x => self.gaaet,
            Some(e) if e.til == x => e.laengde - self.gaaet,
            _ => u16::MAX,
        }
    }
    pub fn syn(&self) -> u16 {
        if self.h == 2 { 8 } else { 4 }
    }
    pub fn spor(&self, t: u32) -> Sted {
        Sted {
            id: self.p * 3 + self.h,
            sted: self.sted,
            t,
            ben: self.ben,
            gaaet: self.gaaet,
        }
    }
}
#[derive(Serialize)]
pub(super) struct Rejse {
    pub ben: Vec<Etape>,
    pub stop: usize,
    pub tid: u16,
    pub pris: u32,
    pub mad: u32,
}
impl Kamp {
    pub(super) fn egne(&self, p: usize) -> [bool; ANTAL] {
        self.by.map(|b| b.ejer == p)
    }
    pub(super) fn rejse(&self, id: usize, x: usize) -> Option<Rejse> {
        let a = &self.folk[id];
        if !a.lever() || a.optaget() || a.sted == x {
            return None;
        }
        let egne = self.egne(a.p);
        let mut v = vej(a.sted, x, self.t, 0, &egne)
            .or_else(|| vej(a.sted, x, self.t, 0, &[true; ANTAL]))?;
        if let Some(i) = v.ben.iter().position(|e| !egne[e.til]) {
            v.ben.truncate(i + 1);
        }
        let stop = v.ben.last()?.til;
        let mut baade = 0;
        let mut pris = 0;
        let mut tid = 0;
        for e in &mut v.ben {
            if e.so {
                let behov = self.pladser(id, *e);
                let byg = behov.saturating_sub(baade + self.by[e.fra].baade);
                pris += 10 * byg as u32;
                baade = behov;
            } else {
                baade = 0;
                if a.h == 2 {
                    e.tid = e.laengde.div_ceil(3);
                }
            }
            tid += e.tid;
        }
        let mad = if a.h != 2 && !egne[stop] { 4 } else { 0 };
        Some(Rejse {
            ben: v.ben,
            stop,
            tid,
            pris,
            mad,
        })
    }
    fn pladser(&self, id: usize, e: Etape) -> usize {
        let a = &self.folk[id];
        if !e.so {
            0
        } else if a.h == 2 {
            1
        } else {
            a.folk.len().div_ceil(2) + usize::from(self.by[e.til].ejer != a.p)
        }
    }
    fn base(&self, p: usize, x: usize) -> Result<(), &'static str> {
        if self.by[x].ejer != p {
            return Err("Vælg en af dine egne byer.");
        }
        if self.by[x].ur > 0 {
            return Err("Byen er under belejring.");
        }
        Ok(())
    }
    pub(super) fn landordre(&mut self, p: usize, n: &str, h: usize, x: usize) -> Svar {
        let id = p * 3 + h;
        let a = &self.folk[id];
        let sted = a.sted;
        let gruppe = &self.folk[p * 3..p * 3 + 2];
        let r = &self.hof[p];
        match n {
            "skov" => {
                if !r.skov && self.gaarde(p) == 0 {
                    return Err("Hjemsend ledingen først.");
                }
                if !r.skov && !self.by.iter().any(|b| b.ejer == p && b.skov > 0) {
                    return Err("Skovene er tømt.");
                }
                let r = &mut self.hof[p];
                r.gang = 4 - r.gang;
                r.arbejde = 0;
                r.skov = !r.skov;
                Ok(if r.skov {
                    "Bonden går til skoven."
                } else {
                    "Bonden går hjem til gården."
                })
            }
            "hverv" | "bue" if h != 2 => {
                let bue = n == "bue";
                if bue && r.skole.alder < 2 {
                    return Err("Bueskytter kræver tidlig middelalder.");
                }
                let by = if a.lever() || a.koe > 0 { sted } else { x };
                self.base(p, by)?;
                if a.ben.is_some() || !a.vej.is_empty() || a.byg > 0 {
                    return Err("Vent til hæren er fremme.");
                }
                if r.sult {
                    return Err("Forsørg folket først.");
                }
                if gruppe
                    .iter()
                    .filter(|a| a.sted == by)
                    .map(|a| a.koe)
                    .sum::<u8>()
                    >= 4
                {
                    return Err("Vagtstuens fire pladser er optaget.");
                }
                if gruppe
                    .iter()
                    .map(|a| a.faste() + u32::from(a.koe))
                    .sum::<u32>()
                    >= 14
                {
                    return Err("Du har nået befolkningsgrænsen.");
                }
                if bue {
                    self.hof[p].betal(4, 4, 0)?
                } else {
                    self.hof[p].betal(2, 6, 0)?;
                }
                let a = &mut self.folk[id];
                a.sted = by;
                a.typer.push_back(bue);
                if a.koe == 0 {
                    a.bue = bue;
                    a.traen = if bue { 12 } else { 10 };
                }
                a.koe += 1;
                Ok(if bue {
                    "Bueskytte under uddannelse."
                } else {
                    "Øksekriger under uddannelse."
                })
            }
            "leding" if h != 2 => {
                if !r.skole.klar(1) {
                    return Err("Udforsk Ledingsliste først.");
                }
                if a.optaget() {
                    return Err("Hæren skal være i ro.");
                }
                let by = if a.lever() { sted } else { x };
                self.base(p, by)?;
                if a.indkaldte() > 0 {
                    self.folk[id].folk.retain(|m| !m.bonde);

                    return Ok("Ledingen er hjemsendt.");
                }
                let antal = self.gaarde(p);
                if antal == 0 {
                    return Err("Der er ingen på gårdene.");
                }
                let a = &mut self.folk[id];
                a.sted = by;
                for i in 0..antal {
                    a.folk.push(Mand {
                        liv: if r.profil == 6 && i + r.kald < 2 {
                            10
                        } else {
                            8
                        },
                        bonde: true,
                        bue: false,
                    });
                }
                self.hof[p].kald += antal;
                Ok("Bønderne er nu med i hæren.")
            }
            "rejse" => {
                if a.optaget() {
                    return Err("Afvent den aktuelle ordre.");
                }
                if !a.lever() {
                    return Err("Vælg en egen by og hverv folk først.");
                }
                if h != 2 && a.folk.iter().all(|m| m.bue) && self.by[x].ejer != p {
                    return Err("Bueskytter skal følges med fodfolk for at tage torvet.");
                }
                if self.by[sted].ejer != p {
                    return Err("Hold torvet eller træk tilbage.");
                }
                let tur = self.rejse(id, x).ok_or("Vælg en anden by.")?;
                if h != 2 && self.fred(p, self.by[tur.stop].ejer) {
                    return Err("Du har fred med byen. Opsig aftalen først.");
                }
                if r.lager[0] < tur.pris {
                    return Err("For lidt træ til færgerne. Send en bonde i skoven.");
                }
                if r.lager[1] < tur.mad {
                    return Err("Angrebet kræver 4 mad.");
                }
                self.folk[id].vej = tur.ben.into();
                self.afgang(id);
                Ok(if h == 2 {
                    "Spejderen er på vej."
                } else {
                    "Hæren følger ruten."
                })
            }
            "tilbage"
                if a.ben.is_none() && a.lever() && a.hjem != sted && self.by[sted].ejer != p =>
            {
                if self.by[a.hjem].ejer != p {
                    return Err("Den forrige by er tabt.");
                }
                self.retur(id);
                Ok("Styrken trækker sig tilbage.")
            }
            "forsyn" if h != 2 && a.paa(sted) && self.by[sted].ejer != p => {
                let fra = a.hjem;
                self.base(p, fra)?;
                if self.by[sted].mad[p] > 60 {
                    return Err("Der er stadig over 60 sekunders proviant.");
                }
                if self.by[sted].udfordrer != p {
                    return Err("Opnå overtal på torvet først.");
                }
                self.hof[p].betal(0, 4, 0)?;
                self.by[sted].mad[p] += 60;
                Ok("Hæren har fået 60 sekunders proviant.")
            }
            "stop" if !a.vej.is_empty() => {
                self.folk[id].vej.clear();
                Ok("De næste etaper er aflyst.")
            }
            _ => Err("Denne ordre er ikke mulig."),
        }
    }
    fn afgang(&mut self, id: usize) {
        let Some(e) = self.folk[id].vej.front().copied() else {
            return;
        };
        let p = id / 3;
        let pris = self.pladser(id, e);
        let b = &self.by[e.fra];
        let mad = id % 3 != 2 && self.by[e.til].ejer != p;
        if b.ejer != p
            || (mad && self.fred(p, self.by[e.til].ejer))
            || self.folk[id].sted != e.fra
            || !self.folk[id].lever()
            || e.id == LILLE && e.is != frost(self.t)
            || (mad && self.hof[p].lager[1] < 4)
        {
            self.folk[id].vej.clear();
            self.hof[p].sig(self.t, "Ruten er ændret. Vælg et nyt mål.");
            return;
        }
        if pris > b.baade {
            let antal = pris - b.baade;
            if self.hof[p].betal(10 * antal as u32, 0, 0).is_err() {
                self.folk[id].vej.clear();
                self.hof[p].sig(self.t, "Mangler træ ved havnen.");
                return;
            }
            self.folk[id].byg = antal as u16 * 10;
            return;
        }
        let a = &mut self.folk[id];
        a.vej.pop_front();
        a.ben = Some(e);
        a.gaaet = 0;
        a.hjem = e.fra;
        a.skibe = pris;
        a.mad = mad;
        self.by[e.fra].baade -= pris;
        if mad {
            self.hof[p].lager[1] -= 4;
        }
    }
    fn retur(&mut self, id: usize) {
        let a = &mut self.folk[id];
        let Some(mut e) = net(self.t).into_iter().find(|e| {
            [e.fra, e.til].contains(&a.sted)
                && [e.fra, e.til].contains(&a.hjem)
                && (!e.so || self.by[a.sted].baade > 0)
        }) else {
            return;
        };
        e.fra = a.sted;
        e.til = a.hjem;
        if e.so {
            let n = a.folk.len().div_ceil(2).max(1);
            if self.by[a.sted].baade < n {
                return;
            }
            self.by[a.sted].baade -= n;
            a.skibe = n;
        } else if a.h == 2 {
            e.tid = e.laengde.div_ceil(3);
        }
        a.kig = 0;
        a.vej.clear();
        a.ben = Some(e);
        a.gaaet = 0;
        a.mad = false;
    }
    pub(super) fn march(&mut self) {
        if matches!(self.t % 600, 480 | 560) {
            self.hof[0].sig(
                self.t,
                if self.t % 600 == 480 {
                    "Frost ved Lillebælt om 20 s."
                } else {
                    "Tø ved Lillebælt om 20 s."
                },
            );
        }
        for id in 0..self.folk.len() {
            let a = &self.folk[id];
            if a.kig > 0 {
                self.folk[id].kig -= 1;
                if self.folk[id].kig == 0 {
                    self.retur(id);
                }
                continue;
            }
            if a.ben.is_none() && a.byg == 0 {
                self.afgang(id);
            }
            let a = &mut self.folk[id];
            let Some(e) = a.ben else { continue };
            let skift = e.id == LILLE && e.is != frost(self.t);
            if !skift {
                a.gaaet += if e.so {
                    2
                } else if a.h == 2 {
                    3
                } else {
                    1
                };
                if a.gaaet < e.laengde {
                    continue;
                }
            } else {
                a.vej.clear();
            }
            let frem = !skift || a.gaaet * 2 > e.laengde;
            let x = if frem { e.til } else { e.fra };
            let b = &mut self.by[x];
            let p = a.p;
            a.sted = x;
            a.ben = None;
            a.gaaet = 0;
            b.baade += a.skibe;
            a.skibe = 0;
            if !frem && a.mad {
                self.hof[p].lager[1] += 4;
            }
            if b.ejer != p {
                a.vej.clear();
                if a.h == 2 {
                    self.hof[p].sig(self.t, format!("Spejderen ser {}.", NAVN[x]));
                    if a.hjem != x {
                        a.kig = 12;
                    }
                } else {
                    if e.so && b.ejer != INGEN {
                        self.hof[b.ejer].alarm(self.t, x);
                    }

                    if frem && a.mad && b.mad[p] <= 60 {
                        b.mad[p] += 60;
                    }
                    if self.bane == 3 && !self.ting.fred(p, b.ejer, self.t) {
                        self.ting.angreb[x] = true;
                    }
                    self.hof[p].sig(self.t, format!("Angreb på {}.", NAVN[x]));
                }
            }
            a.mad = false;
        }
    }
    pub(super) fn koeer(&mut self) {
        let mut brugt = [false; ANTAL];
        for a in &mut self.folk {
            if a.ben.is_some() {
                continue;
            }
            let x = a.sted;
            if self.by[x].ejer != a.p {
                a.byg = 0;
                a.koe = 0;
                a.traen = 0;
                a.typer.clear();
                a.bue = false;
                continue;
            }
            if a.byg > 0 {
                a.byg -= 1;
                if a.byg.is_multiple_of(10) {
                    self.by[x].baade += 1;
                }
            }
            if a.koe > 0 && !brugt[x] {
                brugt[x] = true;
                a.traen -= 1;
                if a.traen == 0 {
                    if a.typer.pop_front() == Some(true) {
                        a.folk.push(Mand {
                            liv: 9,
                            bonde: false,
                            bue: true,
                        });
                    } else {
                        a.folk.push(Mand::ny());
                    }
                    a.bue = a.typer.front().copied().unwrap_or(false);
                    a.koe -= 1;
                    if a.koe > 0 {
                        a.traen = if a.bue { 12 } else { 10 };
                    }
                }
            }
            if self.t.is_multiple_of(5) && self.by[x].ur == 0 {
                for m in &mut a.folk {
                    if !m.bonde {
                        m.liv = (m.liv + 1).min(if m.bue { 9 } else { 14 })
                    }
                }
            }
        }
    }
}
