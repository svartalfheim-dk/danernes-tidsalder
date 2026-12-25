use super::*;
// Et par riger har én fælles aftale, også når de skiftes til at stille forslag.
#[derive(Default, Copy, Clone, Serialize)]
pub(super) struct Aftale {
    pub(super) fred: u32,
    pub(super) handel: u32,
    pub(super) tilbud: Option<(usize, bool, u32)>,
    pub(super) karantaene: u32,
}
#[derive(Copy, Clone, Serialize)]
pub(super) struct Mandat {
    pub(super) kandidat: Option<usize>,
    pub(super) start: u32,
    pub(super) slut: u32,
}
impl Default for Mandat {
    fn default() -> Self {
        Self {
            kandidat: None,
            start: 0,
            slut: 60,
        }
    }
}
impl Mandat {
    pub(super) fn aabn(&mut self, nu: u32) {
        self.start = nu;
        self.slut = nu + 60;
        self.kandidat = None;
    }
}
#[derive(Copy, Clone, Serialize)]
pub(super) struct Sendebud {
    id: u32,
    fra: usize,
    til: usize,
    start: u32,
    opgave: u32,
    pub(super) vare: usize,
    pub(super) antal: u32,
    pub(super) last: bool,
    hjem: u32,
}
const HJAELP: [(usize, usize, u32); 5] = [(1, 1, 4), (9, 5, 1), (11, 1, 4), (15, 4, 2), (16, 1, 4)];
impl Kamp {
    pub(super) fn pagt(&self, p: usize, q: usize) -> Aftale {
        self.ting.pagter[p.min(q)][p.max(q)]
    }
    pub(super) fn forhandling(&mut self, p: usize, n: &str, q: usize) -> Svar {
        if q >= 4 || p == q || self.ting.lande[q].udgaaet {
            return Err("Vælg en anden levende hersker.");
        }
        let nu = self.t;
        let a = &mut self.ting.pagter[p.min(q)][p.max(q)];
        let anden = PROFIL[self.hof[p].profil];
        let varighed = if self.hof[p].profil == 3 || self.hof[q].profil == 3 {
            150
        } else {
            120
        };
        match n {
            "aftal" | "handelspagt" => {
                let handel = n == "handelspagt";
                if a.karantaene > nu {
                    return Err("Vent 30 sekunder efter aftalebrud.");
                }
                if a.tilbud.is_some() {
                    return Err("Der er allerede sendt et forslag.");
                }
                if handel && a.fred <= nu {
                    return Err("Slut fred før handel.");
                }
                if (if handel { a.handel } else { a.fred }) > nu {
                    return Err("Aftalen er allerede aktiv.");
                }
                a.tilbud = Some((p, handel, nu + 30));
                self.hof[q].sig(
                    nu,
                    format!(
                        "{anden} tilbyder {}. Se Aftaler.",
                        if handel { "handel" } else { "fred" }
                    ),
                );
                Ok("Forslaget er åbent i 30 sekunder.")
            }
            "accepter" | "afvis" => {
                let Some((fra, handel, frist)) = a.tilbud else {
                    return Err("Intet forslag venter.");
                };
                if fra != q || nu >= frist {
                    return Err("Du kan kun besvare en andens åbne forslag.");
                }
                if n == "afvis" {
                    a.tilbud = None;
                    self.hof[q].sig(nu, format!("{anden} afviste forslaget."));
                    return Ok("Forslag afvist.");
                }
                if handel && a.fred <= nu {
                    return Err("Fredsaftalen er udløbet.");
                }
                a.tilbud = None;
                a.fred = nu + varighed;
                if handel {
                    a.handel = nu + varighed;
                }
                self.skriv(
                    q,
                    format!(
                        "{anden} accepterede {} i {varighed} s.",
                        if handel { "handel" } else { "fred" }
                    ),
                );
                Ok(if handel {
                    "Handelsaftalen er i kraft."
                } else {
                    "Der er sluttet fred."
                })
            }
            "bryd" => {
                if a.fred <= nu {
                    return Err("Ingen aktiv aftale.");
                }
                let handel = a.handel > nu;
                *a = Aftale {
                    karantaene: nu + 30,
                    ..Default::default()
                };
                if handel
                    && let Some(r) = self.ting.mandater[3].kandidat
                    && [p, q].contains(&r)
                    && [p, q].contains(&self.by[13].ejer)
                    && self.by[13].ejer != r
                {
                    self.tab_stemme(3, "Handelsaftalen blev brudt");
                }
                self.skriv(q, format!("{anden} har brudt aftalen."));
                Ok("Aftalen er brudt. Nye tilbud må vente 30 sekunder.")
            }
            _ => Err("Ukendt aftale."),
        }
    }
    fn tab_stemme(&mut self, i: usize, grund: &str) {
        let m = &mut self.ting.mandater[i];
        if let Some(q) = m.kandidat {
            m.aabn(self.t);
            self.skriv(q, format!("{} trak støtten. {grund}.", NAVN[NOEGLE[i]]));
        }
    }
    pub(super) fn vedligehold(&mut self) {
        for p in 0..4 {
            for q in p + 1..4 {
                let a = &mut self.ting.pagter[p][q];
                if a.tilbud
                    .is_some_and(|(_, h, d)| d <= self.t || (h && a.fred <= self.t))
                {
                    a.tilbud = None;
                }
            }
        }
        for (i, &x) in NOEGLE.iter().enumerate() {
            let m = self.ting.mandater[i];
            if let Some(k) = m.kandidat {
                if self.t >= m.slut {
                    self.tab_stemme(i, "Tilsagnet udløb");
                } else if self.ting.angreb[x] {
                    self.tab_stemme(i, "Byen blev angrebet");
                } else if x == 8 && self.by[x].ejer == k && self.ting.byer[x].skat > 1 {
                    self.tab_stemme(i, "Høj skat");
                }
            } else if self.t >= m.slut {
                self.ting.mandater[i].aabn(self.t + 10);
            }
        }
    }
    pub(in super::super) fn budfolk(&self, p: usize) -> u32 {
        if self.m5() {
            self.ting.lande[p].bud.iter().flatten().count() as u32
        } else {
            0
        }
    }
    pub(super) fn stemmer(&self, p: usize) -> usize {
        self.ting
            .mandater
            .iter()
            .filter(|m| m.kandidat == Some(p) && m.slut > self.t)
            .count()
    }
    pub(super) fn valgordre(&mut self, p: usize, n: &str, i: usize) -> Svar {
        if n == "valg" {
            if self.ting.lande[p].valg.is_some() {
                return Err("Valget er allerede indkaldt.");
            }
            if self.stemmer(p) < 3 {
                return Err("Få tre gyldige tilsagn før du indkalder til valg.");
            }
            self.ting.lande[p].valg = Some(self.t + 90);
            let navn = PROFIL[self.hof[p].profil];
            self.hof[0].sig(self.t, format!("{navn} indkalder til kongevalg."));
            return Ok("Valget holdes om 90 sekunder. Bevar tre stemmer til afgørelsen.");
        }
        let Some(&(fra, vare, antal)) = HJAELP.get(i) else {
            return Err("Vælg et mandat.");
        };
        let m = self.ting.mandater[i];
        let til = NOEGLE[i];
        if m.kandidat.is_some() {
            return Err("Byen har allerede valgt kandidat.");
        }
        if self.t < m.start {
            return Err("Byens opgave er endnu lukket.");
        }
        if self.t + 12 >= m.slut {
            return Err("Buddet kan ikke nå frem før udløb. Vent på næste opgave.");
        }
        if self.ting.lande[p].bud[i].is_some() {
            return Err("Der er allerede et bud på ruten.");
        }
        if self.budfolk(p) >= 2 {
            return Err("Begge udsendinge er ude. Vent på hjemkomst.");
        }
        if self.gaarde(p) == 0 {
            return Err("Der skal være en ledig bonde på gården.");
        }
        if self.hof[p].lager[vare] < antal {
            return Err(match vare {
                4 => "Du mangler to sild.",
                5 => "Bryg en øl i en by i anden alder.",
                _ => "Du mangler fire mad.",
            });
        }
        if i == 3 && self.spaerret(p, 2) {
            return Err("Blokade i Sundet. Send et vagtskib eller slut fred.");
        }
        self.hof[p].lager[vare] -= antal;
        let id = self.ting.nummer();
        self.ting.lande[p].bud[i] = Some(Sendebud {
            id,
            fra,
            til,
            start: self.t,
            opgave: m.slut,
            vare,
            antal,
            last: true,
            hjem: self.t + 24,
        });
        Ok("Opgaven er accepteret. Buddet er fremme om 12 sekunder.")
    }
    pub(super) fn hjaelp(&mut self) {
        // Afgang i samme sekund giver samme ankomsttid. Laveste spiller-id får første forsøg.
        for p in 0..4 {
            for (i, &x) in NOEGLE.iter().enumerate() {
                let Some(mut b) = self.ting.lande[p].bud[i] else {
                    continue;
                };
                if self.t >= b.hjem {
                    if b.last {
                        self.hof[p].lager[b.vare] += b.antal;
                    }
                    self.ting.lande[p].bud[i] = None;
                } else if self.t == b.start + 12 {
                    let m = self.ting.mandater[i];
                    let lovlig = m.kandidat.is_none()
                        && m.slut == b.opgave
                        && self.t >= m.start
                        && self.t < m.slut
                        && !self.ting.angreb[x]
                        && !(x == 13 && self.spaerret(p, 2))
                        && !(x == 8 && self.by[x].ejer == p && self.ting.byer[x].skat > 1);
                    if lovlig {
                        b.last = false;
                        let slut = self.t + if self.hof[p].profil == 3 { 180 } else { 150 };
                        self.ting.mandater[i] = Mandat {
                            kandidat: Some(p),
                            start: self.t,
                            slut,
                        };
                        self.ting.lande[p].stemmetal += 1;
                        self.skriv(
                            p,
                            format!("{} støtter dig efter levering {}.", NAVN[x], b.id),
                        );
                    } else {
                        self.skriv(
                            p,
                            format!(
                                "{} kunne ikke modtage hjælpen. Buddet vender hjem.",
                                NAVN[x]
                            ),
                        );
                    }
                    self.ting.lande[p].bud[i] = Some(b);
                }
            }
        }
    }
}
