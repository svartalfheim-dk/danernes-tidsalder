use super::*;
pub(super) const PAS: [i16; 2] = [4, 13];
pub(super) fn land([x, y]: P) -> bool {
    (1..=31).contains(&x) && (1..=17).contains(&y) && (!(15..=17).contains(&x) || PAS.contains(&y))
}
pub(super) fn afstand([x, y]: P, [u, v]: P) -> i16 {
    let dx = (u - x).abs();
    if (x <= 14 && u >= 18) || (x >= 18 && u <= 14) {
        dx + PAS
            .iter()
            .map(|b| (y - b).abs() + (v - b).abs())
            .min()
            .unwrap()
    } else if (15..=17).contains(&x) && (15..=17).contains(&u) && y != v {
        (y - v).abs() + (x + u - 28).min(36 - x - u)
    } else {
        dx + (y - v).abs()
    }
}
pub(super) fn rute(mut fra: P, til: P) -> VecDeque<P> {
    let mut vej = VecDeque::new();
    while fra != til {
        let [x, y] = fra;
        let d = afstand(fra, til);
        // Fast rækkefølge blandt lige korte veje. Søg først imod den nærmeste passage.
        let mut nabo = [[x - 1, y], [x, y - 1], [x, y + 1], [x + 1, y]];
        nabo.sort_by_key(|[a, b]| (a - til[0]).abs().max((b - til[1]).abs()));
        let Some(p) = nabo.into_iter().find(|&p| land(p) && afstand(p, til) < d) else {
            break;
        };
        vej.push_back(p);
        fra = p;
    }
    vej
}
impl Dal {
    pub(super) fn valg(&self, v: &[u32]) -> Result<Vec<usize>, &'static str> {
        if v.is_empty() || v.len() > self.loft().max(20) {
            return Err("Vælg dine folk først.");
        }
        let mut valgte = vec![];
        for id in v {
            let i = self
                .folk
                .iter()
                .position(|a| !a.fjende && a.id == *id)
                .ok_or("Vælg kun egne, levende folk.")?;
            if valgte.contains(&i) {
                return Err("Den samme person er valgt to gange.");
            }
            valgte.push(i)
        }
        Ok(valgte)
    }
    pub(super) fn personordre(&mut self, o: &Ordre) -> Svar {
        let valgte = self.valg(&o.v)?;
        let f = &self.folk[valgte[0]];
        if valgte.iter().any(|&i| self.folk[i].job == Byg) && o.n != "stop" {
            return Err("Byggeren er optaget. Stop for at opgive byggeriet.");
        }
        let enkelt = valgte.len() == 1;
        let arbejder = enkelt && f.slags == Bonde;
        let tropper = valgte.iter().all(|&i| self.folk[i].slags != Bonde);
        let (job, p, x, tekst) = match o.n.as_str() {
            "stop" | "hold" => {
                for &i in &valgte {
                    let a = &mut self.folk[i];
                    if a.job == Byg
                        && let Some(h) = self.huse.iter_mut().find(|h| h.id == a.x)
                    {
                        h.liv = 0;
                    }
                    a.ko.clear();
                    a.ledig();
                    if o.n == "hold" {
                        a.job = Hold;
                    }
                }
                return Ok(if o.n == "hold" {
                    "Holder stillingen."
                } else {
                    "Ordren er stoppet."
                });
            }
            "gaa" | "frem" => {
                if !land(o.p) {
                    return Err("Vælg land, broen eller vadet.");
                }
                if o.n == "frem" && !tropper {
                    return Err("Vælg soldater til fremrykning.");
                }
                (if o.n == "gaa" { Gaa } else { Frem }, o.p, 0, "På vej.")
            }
            "angrib" if tropper => {
                let a = self
                    .folk
                    .iter()
                    .find(|a| a.id == o.x && a.fjende && self.ser(a.p))
                    .ok_or("Målet kan ikke ses.")?;
                (Kamp, a.p, a.id, "Angriber det valgte mål.")
            }
            "torv" if tropper => {
                let b = valgte.iter().copied().find(|&i| {
                    self.folk[i].slags == Okse && self.folk[i].p[0] <= 14 && !self.folk[i].proviant
                });
                if let Some(i) = b
                    && !valgte.iter().any(|&i| self.folk[i].proviant)
                    && self.mad == 0
                {
                    self.betal([0, 4, 0])?;
                    self.folk[i].proviant = true;
                    (Frem, TORV, 0, "Mod torvet med 4 mad.")
                } else {
                    (Frem, TORV, 0, "Mod torvet uden ny proviant.")
                }
            }
            "skov" | "sten" if arbejder => {
                let j = usize::from(o.n == "sten");
                let op = if j == 0 { Skov } else { Sten };
                if self.rest[j] == 0 {
                    return Err("Forekomsten er tømt.");
                }
                if self
                    .folk
                    .iter()
                    .filter(|a| a.job == op && a.id != f.id)
                    .count()
                    >= 3
                {
                    return Err("Alle tre pladser er taget.");
                }
                (
                    op,
                    [SKOV, BRUD][j],
                    0,
                    if j == 0 {
                        "Henter træ."
                    } else {
                        "Bryder sten."
                    },
                )
            }
            "mark" | "lap" | "vagt" if enkelt => {
                let h = &self.huse[self.hus(o.x).ok_or("Vælg en stående bygning.")?];
                if !h.klar() || h.slags == Vaern {
                    return Err("Vælg en færdig, egen bygning.");
                }
                let (op, tekst) = match o.n.as_str() {
                    "mark" if arbejder && h.slags == Gaard => (Mark, "Går til marken."),
                    "lap" if arbejder && h.liv < h.slags.liv() && self.lager[0] > 0 => {
                        (Lap, "Reparerer for 1 træ pr. femte sekund.")
                    }
                    "vagt" if tropper && h.slags == Taarn => (Vagt, "Bemander tårnet."),
                    _ => return Err("Vælg en egnet person og bygning med et ledigt job."),
                };
                if op != Lap
                    && self
                        .folk
                        .iter()
                        .any(|a| a.x == o.x && a.job == op && a.id != f.id)
                {
                    return Err("Pladsen er optaget.");
                }
                (op, h.p, o.x, tekst)
            }
            _ => return Err("Vælg én bonde, en soldat eller en egnet gruppe."),
        };
        let ko = o.q && matches!(o.n.as_str(), "gaa" | "frem");
        if ko && valgte.iter().any(|&i| self.folk[i].ko.len() >= 7) {
            return Err("Højst otte ordrer ad gangen.");
        }
        for i in valgte {
            let a = &mut self.folk[i];
            if ko && !a.vej.is_empty() {
                a.ko.push_back(Maal { job, p, x });
            } else {
                a.ko.clear();
                a.saet(job, p, x);
            }
        }
        Ok(tekst)
    }
}
pub(super) fn march(mut scene: ResMut<Dal>) {
    let d = &mut *scene;
    // Alle mål læses inden nogen får lov til at flytte.
    let forslag: Vec<_> = d
        .folk
        .iter()
        .map(|a| {
            if !matches!(a.job, Angreb | Frem | Kamp) {
                return (false, None);
            }
            let dist = a.slags.kan_ram();
            let maal = d
                .folk
                .iter()
                .filter(|b| {
                    b.fjende != a.fjende
                        && !b.garnison()
                        && (a.job != Kamp || a.x == b.id)
                        && (if a.fjende {
                            afstand(a.p, b.p) <= 4
                        } else {
                            d.ser(b.p)
                        })
                })
                .min_by_key(|b| (afstand(a.p, b.p), b.id));
            if let Some(m) = maal {
                if afstand(a.p, m.p) <= dist {
                    return (true, None);
                }
                // Når fodfolket har afleveret proviant, skal det dække torvet.
                let ved_torv = (a.job == Frem && a.maal == TORV && afstand(a.p, TORV) <= 1)
                    || (d.forsvar && a.job == Angreb && afstand(a.p, HJEM) <= 1);
                if a.job == Kamp || (!ved_torv && afstand(a.p, m.p) <= 3) {
                    return (false, Some(m.p));
                }
            } else if a.job == Kamp {
                return (false, Some(a.p));
            }
            let stand = if d.forsvar {
                a.fjende
                    && d.huse
                        .iter()
                        .any(|h| h.slags != Langhus && h.liv > 0 && afstand(h.p, a.p) <= dist)
            } else if a.fjende {
                d.huse
                    .iter()
                    .any(|h| h.slags != Vaern && h.liv > 0 && afstand(h.p, a.p) <= dist)
            } else {
                d.huse[2].liv > 0 && afstand(TORV, a.p) <= dist && d.ser(TORV)
            };
            (stand, None)
        })
        .collect();
    for (a, (stop, p)) in d.folk.iter_mut().zip(forslag) {
        a.flyttet = false;
        if stop {
            continue;
        }
        if let Some(z) = p {
            if a.job == Kamp && z == a.p {
                a.ledig();
                continue;
            }
            a.vej = rute(a.p, z);
        }
        if let Some(z) = a.vej.pop_front() {
            a.p = z;
            a.flyttet = true;
            if p.is_some() {
                a.vej = rute(a.p, a.maal);
            }
        }
        if a.vej.is_empty() && matches!(a.job, Gaa | Frem) {
            if let Some(m) = a.ko.pop_front() {
                a.saet(m.job, m.p, m.x)
            } else {
                a.ledig();
            }
        }
    }
}
