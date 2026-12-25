use super::*;
use Type::*;
use danernes_tidsalder::arbejde::{Arbejde, Arbejdssted, afslut};

// B har kun samme synstest som A, egne køer, eget lager og offentlige byoplysninger.
pub(super) fn modspil(mut k: ResMut<Kamp>) {
    if !k.tid.is_multiple_of(5) || k.torv.ejer != B {
        return;
    }
    let trussel = k.kontakt(B).any(|u| !u.art.skib() && u.x >= 10);
    let skib = k.kontakt(B).any(|u| u.art.skib() && u.x >= 14);
    let forsvar = k.fodfolk(B) + k.riger[B].koe[0].len();
    if trussel && forsvar < 2 && k.torv.vaern > 0 {
        let _ = k.udfoer(B, "okse", 0);
    } else if k.riger[B].lager[1] < 8 {
        let _ = k.udfoer(B, "gaard", 0);
    } else if skib
        && k.torv.vaern > 0
        && !k.folk.iter().any(|u| u.ejer == B && u.art == Vagt)
        && k.riger[B].koe[1].is_empty()
    {
        let _ = k.udfoer(B, "vagt", 0);
    }
    let ved_kaj = k.kontakt(B).any(|u| u.art.skib() && u.x > 16);
    let ordre = if skib && !trussel && !ved_kaj {
        "eskorte"
    } else {
        "kaj"
    };
    let _ = k.udfoer(B, ordre, 0);
}

pub(super) fn flyt(mut k: ResMut<Kamp>) {
    k.tid += 1;
    k.slag.clear();
    for u in &mut k.folk {
        if u.ombord.is_none() {
            let v = u.art.data().fart;
            u.x += (u.maal - u.x).clamp(-v, v);
        }
    }
}

struct Slag {
    fra: usize,
    mod_id: u32,
    skade: u16,
}

impl Kamp {
    fn sigt(&self, i: usize) -> Option<Slag> {
        let a = &self.folk[i];
        let d = a.art.data();
        if d.slag == 0 || a.ombord.is_some() || a.klar > self.tid {
            return None;
        }
        let maal = self
            .kontakt(a.ejer)
            .filter_map(|u| {
                let lovlig = match a.art {
                    Vagt => u.art.skib() || u.x == 0 || u.x == 16,
                    Musketer => true,
                    _ => !u.art.skib(),
                };
                let afstand = a.sted().afstand(u.sted());
                if !lovlig || afstand > d.vidde {
                    return None;
                }
                let daekning = u16::from(
                    !u.art.skib() && u.x == 16 && u.ejer == self.torv.ejer && self.torv.vaern > 0,
                );
                let bonus = match (a.art, u.art) {
                    (Okse, Musketer) | (Vagt, Faerge) => 2,
                    _ => 0,
                };
                Some((
                    afstand,
                    u.id,
                    (d.slag + bonus)
                        .saturating_sub(u.art.data().panser + daekning)
                        .max(1),
                ))
            })
            .min();
        // Det faste anlæg har eget mål-id, efter alle mobile enheder ved samme afstand.
        let mur = a.sted().afstand(Sted(false, 16));
        if self.torv.ejer != a.ejer
            && self.torv.vaern > 0
            && mur <= d.vidde
            && self.ser(a.ejer, Sted(false, 16))
            && maal.is_none_or(|(m, _, _)| mur < m)
        {
            return Some(Slag {
                fra: i,
                mod_id: 0,
                skade: d.slag.saturating_sub(3).max(1),
            });
        }
        maal.map(|(_, id, s)| Slag {
            fra: i,
            mod_id: id,
            skade: s,
        })
    }
    pub(super) fn salve(&mut self) {
        let salve: Vec<_> = (0..self.folk.len()).filter_map(|i| self.sigt(i)).collect();
        let mut skade = BTreeMap::new();
        for s in salve {
            let u = &self.folk[s.fra];
            if u.ejer == A || self.ser(A, u.sted()) {
                self.slag.push((u.id, s.mod_id, s.skade));
            }
            self.folk[s.fra].klar = self.tid + self.folk[s.fra].art.data().vent;
            *skade.entry(s.mod_id).or_insert(0_u16) += s.skade;
        }
        if let Some(s) = skade.get(&0) {
            self.torv.vaern = self.torv.vaern.saturating_sub(*s);
            if self.torv.vaern == 0 {
                self.tal.brud = Some(self.tid);
                self.besked("Værnet er brudt. Hold torvet med øksekrigere.");
            }
        }
        let mut tab = vec![];
        for u in &mut self.folk {
            if let Some(s) = skade.get(&u.id) {
                u.liv = u.liv.saturating_sub(*s);
                u.ro = 0;
                if u.liv == 0 {
                    tab.push(u.id);
                }
            } else if !u.art.skib()
                && u.ombord.is_none()
                && ((u.ejer == A && u.x == 0) || (u.x == 16 && u.ejer == self.torv.ejer))
                && u.klar <= self.tid
            {
                u.ro += 1;
                if u.ro == 5 {
                    u.liv = (u.liv + 1).min(u.art.data().liv);
                    u.ro = 0;
                }
            } else {
                u.ro = 0;
            }
        }
        let mut nyheder = vec![];
        for u in &self.folk {
            if u.liv != 0 && !u.ombord.is_some_and(|id| tab.contains(&id)) {
                continue;
            }
            if u.ejer == A {
                if u.art.skib() {
                    self.tal.skibstab += 1;
                    nyheder.push(if u.art == Faerge {
                        "Færgen er sænket. Lasten er tabt."
                    } else {
                        "Et vagtskib er tabt."
                    });
                } else {
                    self.tal.tab += 1;
                }
            } else if u.art == Vagt && self.ser(A, u.sted()) {
                nyheder.push("Fjendens vagtskib er sænket.");
            }
        }
        self.folk
            .retain(|u| u.liv > 0 && u.ombord.is_none_or(|id| !tab.contains(&id)));
        for s in nyheder {
            self.besked(s);
        }
    }
}

pub(super) fn kamp(mut k: ResMut<Kamp>) {
    k.salve();
}

impl Kamp {
    fn arbejd(&mut self, e: usize) {
        let antal = self.personer(e);
        let r = &mut self.riger[e];
        let mut arbejdere = vec![];
        let mut hoest = 0;
        for b in &mut r.boender {
            if b.vej > 0 {
                b.vej -= 1;
                continue;
            }
            if b.skov {
                b.arbejde += 1;
                if b.arbejde == 5 {
                    arbejdere.push(b.id.into());
                    b.arbejde = 0;
                }
            } else {
                hoest += 2;
            }
        }
        if !arbejdere.is_empty() {
            let traearbejde = Arbejde {
                resource: "træ".into(),
                workers: arbejdere,
            };
            let sted = Arbejdssted {
                active: 5,
                time: self.tid.into(),
                remaining: r.trae.into(),
                slots: 3,
            };
            let svar = afslut(&traearbejde, &sted).unwrap();
            r.lager[0] += svar.produced as u16;
            r.trae = svar.rest as u16;
            if r.trae == 0 {
                for b in &mut r.boender {
                    if b.skov {
                        b.skov = false;
                        b.vej = 8 - b.vej;
                        b.arbejde = 0;
                    }
                }
            }
        }
        if self.tid.is_multiple_of(30) {
            r.lager[1] += hoest;
            if e == A {
                self.tal.hoesttab += 8 - hoest;
            }
        }
        if self.tid.is_multiple_of(60) {
            let pris = antal.div_ceil(4);
            r.sult = r.lager[1] < pris;
            if r.sult {
                r.uro = (r.uro + 1).min(6);
            }
            r.lager[1] = r.lager[1].saturating_sub(pris);
        }
        for i in 0..2 {
            let koe = &mut self.riger[e].koe[i];
            if let Some(j) = koe.first_mut() {
                j.rest -= 1;
                if j.rest == 0 {
                    let art = koe.remove(0).art;
                    self.opret(e, art);
                    if e == A {
                        self.besked(match art {
                            Okse => "En øksekriger står klar i Sydhavn.",
                            Musketer => "En musketer er klar til at skyde fra afstand.",
                            Vagt => "Et vagtskib er klar. Send det over sundet.",
                            Faerge => "En ny færge ligger klar ved kajen.",
                            Spejder => "En spejder står klar i Sydhavn.",
                        });
                    }
                }
            }
        }
    }

    fn portion(&mut self) -> bool {
        if self.fodfolk(A) == 0 || self.torv.mad > 60 {
            return false;
        }
        self.torv.mad += 60;
        self.tal.leveret += 1;
        self.besked("4 mad leveret. Hæren har fået 60 sekunders proviant.");
        true
    }

    fn los(&mut self) {
        for i in 0..self.folk.len() {
            let u = &self.folk[i];
            if u.ejer != A || u.x != u.maal || u.ombord.is_some() {
                continue;
            }
            let (id, x, last) = (u.id, u.x, u.last);
            if u.art == Okse && last == Last::Mad {
                if x == 0 {
                    self.riger[A].lager[1] += 4;
                } else if x != 16 || !self.portion() {
                    continue;
                }
                self.folk[i].last = Last::Tom;
            } else if u.art == Faerge && last != Last::Tom {
                if self.spærret(A, x) {
                    if !u.venter {
                        self.besked("Kajen er blokeret. Send vagtskibe eller kald færgen hjem.");
                    }
                    self.folk[i].venter = true;
                    continue;
                }
                match (last, x) {
                    (Last::Folk, 0 | 20) => {
                        for p in &mut self.folk {
                            if p.ombord == Some(id) {
                                p.ombord = None;
                                p.x = if x == 20 { 16 } else { 0 };
                                p.maal = p.x;
                            }
                        }
                        self.besked(if x == 20 {
                            "Tropperne er gået i land ved Helsingør."
                        } else {
                            "Tropperne er tilbage i Sydhavn."
                        });
                    }
                    (Last::Mad, 20) => {
                        if !self.portion() {
                            if !self.folk[i].venter {
                                self.besked("Færgen venter på fodfolk eller plads til proviant.");
                            }
                            self.folk[i].venter = true;
                            continue;
                        }
                    }
                    (Last::Sild, -24) => {
                        self.riger[A].lager[3] += 6;
                        self.tal.handel += 1;
                        self.besked("Sild solgt for 6 sølv. Færgen vender hjem.");
                    }
                    (Last::Mad, 0) => self.riger[A].lager[1] += 4,
                    (Last::Sild, 0) => self.riger[A].lager[4] += 2,
                    _ => continue,
                }
                let f = &mut self.folk[i];
                f.last = Last::Tom;
                f.maal = 0;
                f.venter = false;
            }
        }
    }
}

pub(super) fn drift(mut k: ResMut<Kamp>) {
    k.arbejd(A);
    if k.torv.ejer == B {
        k.arbejd(B);
    }
    k.los();
}

pub(super) fn belejring(mut k: ResMut<Kamp>) {
    if k.torv.ejer == A {
        return;
    }
    k.sidste_ur = k.torv.tid;
    let a = k.fodfolk(A);
    if a == 0 {
        k.torv.mad = 0;
    }
    if a <= k.fodfolk(B) || k.torv.vaern != 0 {
        k.torv.tid = 0;
    } else if k.torv.mad > 0 {
        k.torv.tid += 1;
    }
    k.torv.mad = k.torv.mad.saturating_sub(1);
    if k.torv.tid == 45 {
        k.torv = Torv {
            ejer: A,
            skift: Some(k.tid),
            ..Default::default()
        };
        k.riger[B].koe = [vec![], vec![]];
        k.besked("Helsingør er din. Hold sundet åbent for købmanden.");
    }
}

impl Kamp {
    // De neutrale ture 1–20 er strengt stigende. Selv et aflyst forsøg lukker tur-id'et.
    pub(super) fn passage(&mut self, tur: u16) {
        if tur == 0
            || tur > FRIST / 30
            || tur * 30 != self.tid
            || self.sidste.as_ref().is_some_and(|p| p.tur >= tur)
        {
            return;
        }
        let ejer = self.torv.ejer;
        let aaben = !self.spærret(ejer, 20);
        let told = if aaben { 2 } else { 0 };
        self.sidste = Some(Passage {
            tur,
            tid: self.tid,
            ejer,
            aaben,
            told,
            rest: 6 - told,
        });
        self.riger[ejer].lager[3] += told;
        if ejer == A {
            self.tal.told += told;
            self.besked(if aaben {
                "Købmanden har betalt 2 sølv i Øresundstold."
            } else {
                "Turen blev aflyst. Bryd blokaden inden næste købmand."
            });
        }
    }
}

pub(super) fn afregn(mut k: ResMut<Kamp>) {
    let ejer = k.torv.ejer;
    if k.tid.is_multiple_of(30) {
        let tur = k.tid / 30;
        k.passage(tur);
    }
    if k.tid.is_multiple_of(60) {
        // 4 sølv i grundindtægt pr. by og 2 i normal skat.
        k.riger[A].lager[3] += 6;
        k.riger[ejer].lager[3] += 6;
    }
}

pub(super) fn resultat(mut k: ResMut<Kamp>) {
    if k.tal.told > 0 {
        k.slut = Some(A);
    } else if k.tid == FRIST {
        k.slut = Some(B);
    }
    k.husk();
}
