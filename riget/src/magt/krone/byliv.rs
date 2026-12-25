use super::*;
#[derive(Copy, Clone, Serialize)]
pub(in super::super) struct Byliv {
    pub(super) skat: u8,
    uro: u8,
    varsel: u32,
    opror: [u8; 2],
    pub(super) fisk: bool,
    fangst: u8,
    bryggeri: bool,
    kirke: bool,
    pub(in super::super) taarn: bool,
    pub(super) job: Option<(&'static str, u32)>,
    pub(super) oel: u32,
    fest: u32,
}
impl Default for Byliv {
    fn default() -> Self {
        Self {
            skat: 1,
            uro: 0,
            varsel: 0,
            opror: [0; 2],
            fisk: false,
            fangst: 0,
            bryggeri: false,
            kirke: false,
            taarn: false,
            job: None,
            oel: 0,
            fest: 0,
        }
    }
}
impl Byliv {
    // Dannebrog er ikke aktivt i dette scenarie. Fest alene når ikke angrebsgrænsen på syv.
    pub(super) fn moral(&self, t: u32) -> u8 {
        5 + u8::from(self.fest > t + 30)
    }
    pub(in super::super) fn ny_ejer(&mut self) {
        self.job = None;
        self.oel = 0;
        self.fest = 0;
        self.varsel = 0;
        self.skat = 1;
    }
    fn vurder(&mut self, t: u32) {
        if self.skat != 2 || self.uro < 4 || self.opror[1] > 0 {
            self.varsel = 0;
        } else if self.varsel == 0 {
            self.varsel = t + 30;
        }
    }
}
impl Kamp {
    pub(super) fn byordre(&mut self, p: usize, n: &str, x: usize) -> Svar {
        if self.by[x].ejer != p {
            return Err("Vælg en af dine byer.");
        }
        let b = &mut self.ting.byer[x];
        let r = &mut self.ting.lande[p];
        let h = &mut self.hof[p];
        match n {
            "lav" | "normal" | "hoej" => {
                let ny = match n {
                    "lav" => 0,
                    "normal" => 1,
                    _ => 2,
                };
                if b.skat == ny {
                    return Err("Byen har allerede den skat.");
                }
                b.skat = ny;
                b.vurder(self.t);
                if x == 8 && ny > 1 && self.ting.mandater[1].kandidat == Some(p) {
                    self.ting.mandater[1].aabn(self.t);
                    h.sig(
                        self.t,
                        "Odense har trukket sin støtte efter skattestigningen.",
                    );
                }
                return Ok("Ny skat fra næste minut.");
            }
            "fest" => {
                if h.lager[5] == 0 {
                    return Err("Der skal bruges en øl.");
                }
                if self.t < b.fest {
                    return Err("Byen kan kun holde fest én gang i minuttet.");
                }
                h.lager[5] -= 1;
                b.uro = b.uro.saturating_sub(2);
                b.fest = self.t + 60;
                b.vurder(self.t);
                return Ok("Én øl brugt. Uro falder med to og moralen stiger i 30 sekunder.");
            }
            "bryg" => {
                if !b.bryggeri {
                    return Err("Byg et bryggeri først.");
                }
                if b.oel > 0 {
                    return Err("Et bryg er allerede i gang.");
                }
                h.betal(0, 2, 0)?;
                b.oel = self.t + 20;
                return Ok("Bryggeren bruger to mad. Øllet er klar om 20 sekunder.");
            }
            "togt" => {
                if !havn(x) {
                    return Err("Togtet skal udgå fra en havn.");
                }
                if r.togt.is_some() {
                    return Err("Du har allerede et togt i gang.");
                }
                let ny = !r.langskib;
                h.betal(if ny { 16 } else { 0 }, if ny { 8 } else { 4 }, 0)?;
                r.langskib = false;
                r.togt = Some((x, self.t + 90 + if ny { 16 } else { 0 }));
                return Ok(if ny {
                    "Langskibet bygges på 16 sekunder før 90 sekunders togt."
                } else {
                    "Langskibet er på togt i 90 sekunder."
                });
            }
            _ => {}
        }
        if b.job.is_some() {
            return Err("Vent på det aktuelle byggeri.");
        }
        if self.by[x].ur > 0 {
            return Err("Byen er under belejring.");
        }
        if matches!(n, "bryggeri" | "kirke") && h.skole.alder < 2 {
            return Err("Kræver tidlig middelalder.");
        }
        let (navn, tid, trae, sten) = match n {
            "fiskeri" if !havn(x) => return Err("Fiskeri kræver en egen havneby."),
            "fiskeri" if !b.fisk => ("Fiskeri", 18, 12, 0),
            "bryggeri" if !b.bryggeri => ("Bryggeri", 10, 8, 2),
            "kirke" if !b.kirke => ("Kirke", 20, 8, 8),
            "taarn" if !b.taarn => ("Tårn", 12, 8, if h.profil == 0 { 3 } else { 4 }),
            _ => return Err("Byen har allerede denne bygning."),
        };
        if h.lager[2] < sten {
            return Err("Du mangler sten.");
        }
        h.betal(trae, 0, 0)?;
        h.lager[2] -= sten;
        b.job = Some((navn, self.t + tid));
        Ok("Arbejdet er betalt og i gang.")
    }
    pub(in super::super) fn byliv(&mut self) {
        for (x, b) in self.ting.byer.iter_mut().enumerate() {
            let p = self.by[x].ejer;
            if p == INGEN {
                continue;
            }
            let h = &mut self.hof[p];
            if b.oel > 0 && b.oel <= self.t {
                b.oel = 0;
                h.lager[5] += 1;
                h.sig(self.t, format!("Øllet er klar i {}.", NAVN[x]));
            }
            if b.fisk {
                b.fangst += 1;
                if b.fangst == 20 {
                    h.lager[4] += 2;
                    b.fangst = 0;
                }
            }
            if let Some((navn, slut)) = b.job
                && self.t >= slut
            {
                match navn {
                    "Fiskeri" => b.fisk = true,
                    "Bryggeri" => b.bryggeri = true,
                    "Kirke" => b.kirke = true,
                    "Tårn" => {
                        b.taarn = true;
                        self.by[x].vaern += if h.profil == 2 { 24 } else { 20 };
                    }
                    _ => unreachable!(),
                }
                b.job = None;
                h.sig(self.t, format!("{navn} er klar i {}.", NAVN[x]));
            }
        }
        for (p, r) in self.ting.lande.iter_mut().enumerate() {
            if let Some((x, d)) = r.togt
                && self.t >= d
                && (self.by[x].ejer == p || (0..ANTAL).any(|j| havn(j) && self.by[j].ejer == p))
            {
                r.togt = None;
                r.langskib = true;
                let pris = if self.hof[p].profil == 1 { 15 } else { 12 };
                self.hof[p].lager[3] += pris;
                self.hof[p].sig(self.t, format!("Langskibet vendte hjem med {pris} sølv."));
            }
        }
    }
    pub(super) fn skat(&mut self) {
        for (x, b) in self.ting.byer.iter_mut().enumerate() {
            let p = self.by[x].ejer;
            if p == INGEN {
                continue;
            }
            let h = &mut self.hof[p];
            if self.t.is_multiple_of(60) {
                if b.opror[1] == 0 {
                    h.lager[3] += 4 + u32::from(b.skat) * 2;
                }
                let uro = i16::from(b.uro) + [-1, 0, 2][b.skat as usize] + i16::from(h.sult)
                    - i16::from(b.kirke);
                b.uro = uro.clamp(0, 6) as u8;
            }
            let foer = b.varsel;
            b.vurder(self.t);
            if b.varsel > 0 && self.t >= b.varsel {
                b.varsel = 0;
                b.opror = [8, 8];
                h.sig(
                    self.t,
                    format!("Oprør i {}! Send en hær til torvet.", NAVN[x]),
                );
            } else if b.varsel > 0 && foer == 0 {
                h.sig(
                    self.t,
                    format!("Oprør i {} om 30 s. Sænk skatten eller hold fest.", NAVN[x]),
                );
            }
        }
    }
    // Brug samme skadepulje som hærene. Oprørere forsvarer ingen kandidat.
    pub(in super::super) fn oprorsslag(&mut self, skade: &mut [u16; 12], angreb: &mut [bool; 12]) {
        for (x, b) in self.ting.byer.iter_mut().enumerate() {
            if b.opror[1] == 0 {
                continue;
            }
            let p = self.by[x].ejer;
            if let Some((j, a)) = self
                .folk
                .iter()
                .enumerate()
                .find(|(_, a)| a.p == p && a.paa(x) && !a.folk.is_empty())
            {
                if self.t % 2 == 1 {
                    let vaerdi = if a.folk[0].bonde || a.folk[0].bue {
                        3
                    } else {
                        2
                    };
                    skade[j] += vaerdi * (1 + u16::from(b.opror[0] > 0));
                }
                if !angreb[j] && self.t >= a.klar {
                    angreb[j] = true;
                    let skade = a
                        .folk
                        .iter()
                        .map(|m| {
                            if m.bonde {
                                3
                            } else if m.bue {
                                6
                            } else {
                                5
                            }
                        })
                        .sum::<u16>()
                        .min(255) as u8;
                    let i = usize::from(b.opror[0] == 0);
                    b.opror[i] = b.opror[i].saturating_sub(skade);
                    if b.opror[1] == 0 {
                        b.uro = 1;
                        self.hof[p].sig(self.t, format!("Der er igen fred i {}.", NAVN[x]));
                    }
                }
            }
        }
    }
}
