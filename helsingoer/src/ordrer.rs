use super::*;
use Type::*;

impl Kamp {
    pub(super) fn udfoer(&mut self, e: usize, navn: &str, id: u32) -> Svar {
        let loft = if e == A && self.torv.ejer == A {
            36
        } else {
            20
        };
        let r = &mut self.riger[e];
        match navn {
            "okse" | "musketer" | "vagt" | "faerge" | "spejder" => {
                let art = match navn {
                    "okse" => Okse,
                    "musketer" => Musketer,
                    "vagt" => Vagt,
                    "faerge" => Faerge,
                    _ => Spejder,
                };
                if e == B && self.torv.ejer != B {
                    return Err("Vagtstuen er tabt.");
                }
                let plads = usize::from(art.skib());
                let d = art.data();
                if r.sult && plads == 0 {
                    return Err("Vent på et fuldt betalt minut med mad.");
                }
                if r.koe[plads].len() >= 4 {
                    return Err("Alle fire køpladser er optaget.");
                }
                if plads == 0 && self.personer(e) + self.riger[e].koe[0].len() as u16 >= loft {
                    return Err("Alle personpladser er brugt eller reserveret.");
                }
                let r = &mut self.riger[e];
                r.betal(d.pris)?;
                r.koe[plads].push(Job {
                    art,
                    rest: d.tid,
                    tid: d.tid,
                });
                Ok(if plads == 0 {
                    "Bestilt i vagtstuen."
                } else {
                    "Bestilt på værftet."
                })
            }
            "aflys" => {
                let Some(koe) = r.koe.get_mut((id / 4) as usize) else {
                    return Err("Ukendt kø.");
                };
                let n = (id % 4) as usize;
                if n >= koe.len() {
                    return Err("Køpladsen er tom.");
                }
                let j = koe.remove(n);
                if j.rest == j.tid {
                    for (l, p) in r.lager.iter_mut().zip(j.art.data().pris) {
                        *l += p
                    }
                    Ok("Aflyst. Prisen er tilbage på lageret.")
                } else {
                    Ok("Arbejdet er afbrudt. Prisen er brugt.")
                }
            }
            "skov" | "gaard" => {
                let skov = navn == "skov";
                if skov && r.trae == 0 {
                    return Err("Skoven er tømt.");
                }
                if skov && r.boender.iter().filter(|b| b.skov).count() >= 3 {
                    return Err("Der er kun plads til tre i skoven.");
                }
                let b = r
                    .boender
                    .iter_mut()
                    .find(|b| b.skov != skov && (id == 0 || id == b.id))
                    .ok_or("Ingen ledig bonde til den opgave.")?;
                b.skov = skov;
                b.vej = 8 - b.vej;
                b.arbejde = 0;
                Ok(if skov {
                    "På vej til skoven. Næste høst falder med 2 mad."
                } else {
                    "Bonden går tilbage til sin gård."
                })
            }
            "march" | "togt" => {
                let klar = |u: &&Enhed| {
                    u.ejer == e
                        && matches!(u.art, Okse | Musketer)
                        && u.klar_hjemme()
                        && (id == 0 || u.id == id)
                };
                let mut deling = self.folk.iter().filter(klar).peekable();
                if deling.peek().is_none() {
                    return Err("Hverv først tropper i Sydhavn.");
                }
                // Den bageste øksekriger bærer fællesprovianten.
                let baerer = if navn == "togt" {
                    let b = deling
                        .filter(|u| u.art == Okse)
                        .map(|u| u.id)
                        .max()
                        .ok_or("Proviant kræver en øksekriger i Sydhavn.")?;
                    r.betal([0, 4, 0, 0, 0, 0])?;
                    b
                } else {
                    0
                };
                for u in &mut self.folk {
                    if klar(&&*u) {
                        u.maal = 16;
                        if u.id == baerer {
                            u.last = Last::Mad;
                        }
                    }
                }
                Ok(if baerer != 0 {
                    "Mod Helsingør med 4 mad via vadet."
                } else {
                    "Mod Helsingør uden mad. Send proviant ad søvejen."
                })
            }
            "retur" | "spejd" | "spejdhjem" | "eskorte" | "kaj" | "stop" => {
                let mut flyttet = false;
                for u in &mut self.folk {
                    if u.ejer != e || u.ombord.is_some() || (id != 0 && u.id != id) {
                        continue;
                    }
                    let maal = match navn {
                        "retur" if matches!(u.art, Okse | Musketer) => 0,
                        "spejd" if u.art == Spejder => 8,
                        "spejdhjem" if u.art == Spejder => 0,
                        "eskorte" if u.art == Vagt => {
                            if e == A {
                                20
                            } else {
                                14
                            }
                        }
                        "kaj" if u.art == Vagt => {
                            if e == A {
                                0
                            } else {
                                20
                            }
                        }
                        "stop" if u.art != Faerge && id != 0 => u.x,
                        _ => continue,
                    };
                    if u.maal != maal {
                        u.maal = maal;
                        flyttet = true;
                    }
                }
                if !flyttet {
                    return Err("Ingen ledige enheder til ordren.");
                }
                Ok(match navn {
                    "spejd" => "Spejderen holder udkig fra vadet.",
                    "eskorte" => "Vagtskibe sat ind ved Helsingør.",
                    "stop" => "Holder stillingen.",
                    _ => "På vej hjem.",
                })
            }
            "folk" | "mad" | "sild" => {
                let skib = self
                    .folk
                    .iter()
                    .find(|u| {
                        u.ejer == e && u.art == Faerge && u.klar_hjemme() && (id == 0 || u.id == id)
                    })
                    .ok_or("Ingen ledig færge ved kajen.")?
                    .id;
                let (last, maal) = match navn {
                    "folk" => (Last::Folk, 20),
                    "mad" => (Last::Mad, 20),
                    _ => (Last::Sild, -24),
                };
                let passagerer: Vec<_> = if last == Last::Folk {
                    self.folk
                        .iter()
                        .filter(|u| {
                            u.ejer == e && matches!(u.art, Okse | Musketer) && u.klar_hjemme()
                        })
                        .take(2)
                        .map(|u| u.id)
                        .collect()
                } else {
                    vec![]
                };
                self.last(e, skib, last, maal, &passagerer)
            }
            "hjem" => {
                let f = self
                    .folk
                    .iter_mut()
                    .find(|u| {
                        u.art == Faerge && u.ejer == e && u.maal != 0 && (id == 0 || id == u.id)
                    })
                    .ok_or("Ingen færge på udrejse.")?;
                f.maal = 0;
                f.venter = false;
                Ok("Færgen vender hjem med sin last.")
            }
            _ => Err("Ukendt ordre."),
        }
    }

    fn last(&mut self, e: usize, id: u32, last: Last, maal: i16, pladser: &[u32]) -> Svar {
        let skib = self
            .folk
            .iter()
            .position(|u| u.id == id && u.ejer == e && u.art == Faerge && u.klar_hjemme())
            .ok_or("Færgen skal ligge tom ved egen kaj.")?;
        if self.spærret(e, 0) {
            return Err("Kajen er blokeret. Send vagtskibe.");
        }
        if last == Last::Folk {
            if pladser.is_empty() {
                return Err("Hverv først soldater til færgen.");
            }
            if pladser.len() > 2 || (pladser.len() == 2 && pladser[0] == pladser[1]) {
                return Err("Kun to forskellige personer pr. færge.");
            }
            for p in pladser {
                if !self
                    .folk
                    .iter()
                    .any(|u| u.id == *p && u.ejer == e && !u.art.skib() && u.klar_hjemme())
                {
                    return Err("Alle skal stå ved kajen.");
                }
            }
        } else if !pladser.is_empty() {
            return Err("Varer og personer kan ikke blandes.");
        }
        let pris = match (last, maal) {
            (Last::Folk, 20) => [0; 6],
            (Last::Mad, 20) => [0, 4, 0, 0, 0, 0],
            (Last::Sild, -24) => [0, 0, 0, 0, 2, 0],
            _ => return Err("Ugyldig rute for denne last."),
        };
        self.riger[e].betal(pris)?;
        for u in &mut self.folk {
            if pladser.contains(&u.id) {
                u.ombord = Some(id);
            }
        }
        self.tur += 1;
        let f = &mut self.folk[skib];
        f.tur = self.tur;
        f.maal = maal;
        f.last = last;
        Ok(match last {
            Last::Sild => "Sild på vej til handelsbyen.",
            Last::Mad => "4 mad på vej til Helsingør.",
            _ => "Soldater på vej til Helsingør.",
        })
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn afvis_hele_lasten_foer_betaling() {
        let mut k = Kamp::ny();
        for p in [&[9, 11, 12][..], &[9, 9], &[9, 12], &[10], &[0], &[]] {
            assert!(k.last(A, 10, Last::Folk, 20, p).is_err());
        }
        assert!(k.last(A, 10, Last::Mad, 20, &[9]).is_err());
        assert_eq!(k.riger[A].lager, VARER);
        assert!(k.folk.iter().all(|u| u.ombord.is_none()));
        assert_eq!(k.tur, 0);
    }
}
