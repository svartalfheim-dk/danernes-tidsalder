//! Varer kan sejle mellem egne havne. Et internt læs giver intet salg.
use super::*;
#[derive(Clone, Copy, Serialize)]
pub(super) struct Fragt {
    ben: Etape,
    byg: u8,
    tid: u16,
    hjem: bool,
    pub(super) last: bool,
    fast: bool,
}
impl Kamp {
    pub(super) fn havne(&self, p: usize) -> Vec<Etape> {
        net(self.t)
            .into_iter()
            .filter(|e| e.so && self.by[e.fra].ejer == p && self.by[e.til].ejer == p)
            .collect()
    }
    pub(super) fn fragtordre(&mut self, p: usize, n: &str, rute: usize) -> Svar {
        if n == "standse" {
            let f = self.hof[p]
                .fragt
                .as_mut()
                .ok_or("Ingen igangværende rute.")?;
            f.fast = false;
            if !f.hjem {
                f.hjem = true;
                f.tid = f.ben.tid - f.tid;
            }
            return Ok("Færgen vender hjem med eventuel last.");
        }
        let fast = n == "pendul";
        if fast && !self.hof[p].skole.klar(2) {
            return Err("Udforsk Færgeleje først.");
        }
        if self.hof[p].fragt.is_some() {
            return Err("Der er allerede en færgerute.");
        }
        if self.hof[p].lager[4] < 2 {
            return Err("Ruten kræver 2 sild.");
        }
        let e = self
            .havne(p)
            .into_iter()
            .find(|e| e.id == rute + 15)
            .ok_or("Vælg to forbundne egne havne.")?;
        let byg = if self.by[e.fra].baade > 0 {
            self.by[e.fra].baade -= 1;
            0
        } else {
            self.hof[p].betal(10, 0, 0)?;
            10
        };
        self.hof[p].fragt = Some(Fragt {
            ben: e,
            byg,
            tid: 0,
            hjem: false,
            last: false,
            fast,
        });
        Ok("Færgen er bestilt til indenrigsfart.")
    }
    pub(super) fn fragttur(&mut self) {
        for (p, r) in self.hof.iter_mut().enumerate() {
            let Some(mut f) = r.fragt.take() else {
                continue;
            };
            let e = f.ben;
            if self.by[e.fra].ejer != p
                || self.by[e.til].ejer != p
                || e.id == LILLE && frost(self.t)
            {
                let til = if f.hjem {
                    f.tid * 2 < e.tid
                } else {
                    f.tid * 2 > e.tid
                };
                let x = if til { e.til } else { e.fra };
                if f.byg == 0 {
                    self.by[x].baade += 1;
                }
                if f.last && self.by[x].ejer == p {
                    r.lager[4] += 2;
                }
                r.sig(self.t, "Ruten er afbrudt. Kontrollér is og havne.");
                continue;
            }
            if f.byg > 0 {
                f.byg -= 1;
                r.fragt = Some(f);
                continue;
            }
            if !f.hjem && !f.last {
                if r.lager[4] < 2 {
                    r.fragt = Some(f);
                    continue;
                }
                r.lager[4] -= 2;
                f.last = true;
            }
            f.tid += 1;
            if f.tid >= e.tid {
                if f.last {
                    r.lager[4] += 2;
                    f.last = false;
                }
                if f.hjem {
                    if !f.fast {
                        self.by[e.fra].baade += 1;
                        continue;
                    }
                } else {
                    r.skole.levering.get_or_insert(self.t);
                    r.havn.solgt += 1;
                    r.sig(
                        self.t,
                        format!("Last leveret i {}. Sildene er på eget lager.", NAVN[e.til]),
                    );
                }
                f.hjem = !f.hjem;
                f.tid = 0;
            }
            r.fragt = Some(f);
        }
    }
}
