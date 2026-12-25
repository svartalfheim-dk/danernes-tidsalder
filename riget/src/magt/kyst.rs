//! Kystprøven. To hjemsteder handler hver for sig med den neutrale havn.
// Vagtskibet kan blokere. Nordfra kommer også en separat færge med en landgangsstyrke.
use super::*;
#[derive(Default, Clone, Serialize)]
pub(super) struct Havn {
    pub tur: u8,
    pub last: bool,
    pub fast: bool,
    pub solgt: u32,
    pub vagt: bool,
    pub byg: u8,
    pub fisk: u8,
    pub fisker: bool,
    pub leding: bool,
    pub kald: u32,
    pub fare: u8,
    pub skjul: u8,
    pub sparet: u8,
}
impl Havn {
    pub fn boender(&self) -> u32 {
        if self.leding {
            return 0;
        }
        (if self.skjul > 0 { 2 } else { 4 }) - self.kald
    }
}
impl Kamp {
    fn blokeret(&self, p: usize) -> bool {
        self.bane == 1 && (30..120).contains(&self.t) && !self.hof[p].havn.vagt
    }
    pub(super) fn kystordre(&mut self, p: usize, n: &str) -> Svar {
        let lukket = self.blokeret(p);
        let r = &mut self.hof[p];
        match n {
            "sild" => {
                if r.havn.tur > 0 {
                    return Err("Færgen er på vandet.");
                }
                if r.havn.fast {
                    return Err("Færgen sejler allerede fast.");
                }
                if r.lager[4] < 2 {
                    return Err("Færgen kræver 2 sild. Byg en fiskerbåd.");
                }
                r.lager[4] -= 2;
                r.havn.tur = 24;
                r.havn.last = true;
                Ok(if lukket {
                    "Færgen sejler. Den må vente ved den blokerede kaj."
                } else {
                    "Færgen sejler til handelsbyen."
                })
            }
            "retur" => {
                if r.havn.tur == 0 && !r.havn.fast {
                    return Err("Færgen er hjemme.");
                }
                r.havn.fast = false;
                if r.havn.tur > 12 {
                    r.havn.tur = 24 - r.havn.tur;
                }
                if r.havn.tur == 0 && r.havn.last {
                    r.havn.last = false;
                    r.lager[4] += 2;
                }
                Ok("Ruten er afsluttet. Usoldte sild kommer med hjem.")
            }
            "gentag" => {
                if !r.skole.klar(2) {
                    return Err("Udforsk Færgeleje først.");
                }
                r.havn.fast = !r.havn.fast;
                Ok(if r.havn.fast {
                    "Færgen gentager ruten ved fuld last."
                } else {
                    "Færgen standser efter denne tur."
                })
            }
            "vagt" | "fisk" => {
                let v = n == "vagt";
                if r.havn.byg > 0 || r.havn.fisk > 0 {
                    return Err("Værftet er optaget.");
                }
                if (v && r.havn.vagt) || (!v && r.havn.fisker) {
                    return Err("Skibet er allerede i drift.");
                }
                if v {
                    r.betal(12, 0, 0)?;
                    r.havn.byg = 12;
                } else {
                    r.betal(6, 0, 0)?;
                    r.havn.fisk = 8;
                }
                Ok("Værftet er i gang.")
            }
            "ind" => {
                if r.havn.boender() == 0 {
                    return Err("Der er ingen ledig bonde.");
                }
                r.havn.kald += 1;
                Ok("En bonde går til kysten.")
            }
            "hjem" if r.havn.kald > 0 => {
                r.havn.kald -= 1;
                Ok("En bonde vender tilbage til gården.")
            }
            "leding" => {
                if !r.skole.klar(1) {
                    return Err("Udforsk Ledingsliste først.");
                }
                r.havn.kald = 0;
                r.havn.leding = !r.havn.leding;
                Ok(if r.havn.leding {
                    "Fire bønder forsvarer nu kysten."
                } else {
                    "De fire bønder er hjemsendt."
                })
            }
            _ => Err("Ukendt ordre ved kysten."),
        }
    }
    pub(super) fn kystplan(&mut self, p: usize) {
        let r = &self.hof[p];
        let n = if self.bane == 1 && self.t >= 30 && !r.havn.vagt && r.havn.byg == 0 {
            "vagt"
        } else if r.skole.antal() == 2
            && r.skole.raad.is_none()
            && r.lager[1] >= 60
            && r.lager[3] >= 20
        {
            "raad"
        } else if r.skole.aktiv.is_none() && r.skole.antal() < 2 {
            let i = if r.skole.klar(2) {
                if self.bane == 1 { 1 } else { 0 }
            } else {
                2
            };
            let _ = self.giv(p, "forsk", 0, i);
            return;
        } else if r.havn.fare > 0 && r.skole.klar(1) && !r.havn.leding
            || r.havn.fare == 0 && r.havn.leding
        {
            "leding"
        } else if r.havn.tur == 0 && r.lager[4] >= 2 {
            "sild"
        } else {
            return;
        };
        let _ = self.giv(p, n, 0, 0);
    }
    pub(super) fn farvand(&mut self) {
        for p in 0..2 {
            let lukket = self.blokeret(p);
            let r = &mut self.hof[p];
            let h = &mut r.havn;
            if h.fast && h.tur == 0 && r.lager[4] >= 2 {
                h.tur = 24;
                r.lager[4] -= 2;
                h.last = true;
            }
            if h.tur > 0 && !(h.tur == 13 && lukket) {
                h.tur -= 1;
            }
            if self.bane == 1 && self.t == 30 {
                r.sig(self.t, "Et vagtskib spærrer handelsbyen. Byg en eskorte.");
            }
            if self.bane == 1 && self.t == 120 {
                r.sig(self.t, "Vagtskibet har forladt handelsbyen.");
            }
        }
    }
    pub(super) fn raid(&mut self) {
        if self.bane != 1 {
            return;
        }
        for (i, r) in self.hof.iter_mut().enumerate() {
            r.havn.skjul = r.havn.skjul.saturating_sub(1);
            if self.t == 80 {
                r.havn.fare = 10;
                r.alarm(self.t, i);
            } else if r.havn.fare > 0 {
                r.havn.fare -= 1;
                if r.havn.fare == 0 {
                    if r.havn.leding || r.havn.kald >= 2 {
                        r.sig(self.t, "Ledingen holdt angriberne væk. Hjemsend bønderne.");
                    } else {
                        r.havn.skjul = 60;
                        r.sig(
                            self.t,
                            "To gårde ligger stille i 60 sekunder efter angrebet.",
                        );
                    }
                }
            }
        }
    }
    pub(super) fn loss(&mut self) {
        for r in &mut self.hof {
            let h = &mut r.havn;
            if h.last && h.tur == 12 {
                h.last = false;
                h.solgt += 1;
                r.lager[3] += 6;
                r.skole.levering.get_or_insert(self.t);
                r.sig(self.t, "To sild solgt for 6 sølv.");
            } else if h.last && h.tur == 0 {
                h.last = false;
                r.lager[4] += 2;
            }
            let h = &mut r.havn;
            if h.byg > 0 {
                h.byg -= 1;
                h.vagt = h.byg == 0;
            }
            if h.fisker {
                h.sparet += 1;
                if h.sparet == 20 {
                    r.lager[4] += 2;
                    h.sparet = 0;
                }
            }
            if h.fisk > 0 {
                h.fisk -= 1;
                h.fisker = h.fisk == 0;
            }
        }
    }
    pub(super) fn kystsyn(&self) -> Value {
        let h = &self.hof[0];
        let t = h.havn.tur;
        let eta = if t > 12 { t - 12 } else { t };
        json!({"blokade":self.blokeret(0),"fare":self.bane==1&&(30..120).contains(&self.t),
            "eta":(h.skole.klar(3)&&t>0).then_some(eta),
            "modstander":self.hof[1].skole.alder,
            "resultat":(!self.vinder.is_empty()).then_some(&self.hof[1].skole)})
    }
}
