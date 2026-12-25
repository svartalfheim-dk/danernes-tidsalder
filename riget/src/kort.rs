//! Nummeret er et indeks i den faste liste af 18 byer. Billedets streger bestemmer ingen ruter.
use serde::Serialize;

pub const ANTAL: usize = 18;
pub const NAVN: [&str; ANTAL] = [
    "Aalborg",
    "Randers",
    "Aarhus",
    "Jelling",
    "Kolding",
    "Fredericia",
    "Ribe",
    "Middelfart",
    "Odense",
    "Nyborg",
    "Korsør",
    "Ringsted",
    "Roskilde",
    "København",
    "Helsingør",
    "Vordingborg",
    "Frederiksborg",
    "Rønne",
];
pub const START: [usize; 10] = [3, 12, 13, 11, 15, 16, 0, 1, 17, 8];
pub const PROFIL: [&str; 10] = [
    "Harald Blåtand",
    "Svend Tveskæg",
    "Absalon",
    "Margrete 1.",
    "Valdemar Sejr",
    "Christian 4.",
    "Skipper Clement",
    "Niels Ebbesen",
    "Leonora Christina",
    "Knud den Hellige",
];

const LAND: [(usize, usize); 15] = [
    (0, 1),
    (1, 2),
    (2, 3),
    (3, 4),
    (4, 5),
    (3, 6),
    (7, 8),
    (8, 9),
    (10, 11),
    (11, 12),
    (12, 13),
    (13, 14),
    (11, 15),
    (12, 16),
    (16, 14),
];
const HAV: [(usize, usize, u16); 11] = [
    (0, 2, 24),
    (2, 5, 24),
    (5, 7, 12),
    (7, 9, 24),
    (9, 10, 20),
    (10, 15, 24),
    (15, 13, 24),
    (13, 14, 24),
    (2, 14, 24),
    (13, 17, 48),
    (15, 17, 48),
];
pub const LILLE: usize = 17;
pub const HANDEL: [usize; 3] = [16, 19, 22];

pub fn frost(t: u32) -> bool {
    (500..580).contains(&(t % 600))
}
pub fn havn(x: usize) -> bool {
    HAV.iter().any(|&(a, b, _)| x == a || x == b)
}
#[derive(Serialize, Clone, Copy, Debug, PartialEq, Eq)]
pub struct Etape {
    pub id: usize,
    pub fra: usize,
    pub til: usize,
    pub laengde: u16,
    pub so: bool,
    pub is: bool,
    pub tid: u16,
}
pub fn net(t: u32) -> Vec<Etape> {
    LAND.iter()
        .map(|&(a, b)| (a, b, 12))
        .chain(HAV)
        .enumerate()
        .map(|(id, (fra, til, laengde))| {
            let is = id == LILLE && frost(t);
            let so = id >= LAND.len() && !is;
            Etape {
                id,
                fra,
                til,
                laengde,
                so,
                is,
                tid: if so { laengde / 2 } else { laengde },
            }
        })
        .collect()
}
#[derive(Clone, Serialize, Default)]
pub struct Vej {
    pub tid: u16,
    pub afstand: u16,
    pub ben: Vec<Etape>,
}
impl Vej {
    fn rang(&self) -> (u16, Vec<&'static str>, usize) {
        (
            self.tid,
            self.ben.iter().map(|e| NAVN[e.til]).collect(),
            self.ben.iter().filter(|e| e.so).count(),
        )
    }
}

/// 0 for hurtigste blandede vej, 1 for land og 2 for ren sø. Foretræk åbne egne mellembyer.
pub fn vej(fra: usize, til: usize, t: u32, valg: u8, egn: &[bool; ANTAL]) -> Option<Vej> {
    if fra >= ANTAL || til >= ANTAL || valg > 2 {
        return None;
    }
    let alle = net(t);
    let mut set = [false; ANTAL];
    let mut bedste: [Option<Vej>; ANTAL] = std::array::from_fn(|_| None);
    bedste[fra] = Some(Vej::default());
    while let Some(u) = (0..ANTAL)
        .filter(|&i| !set[i] && bedste[i].is_some())
        .min_by_key(|&i| bedste[i].as_ref().unwrap().rang())
    {
        if u == til {
            return bedste[u].take();
        }
        set[u] = true;
        if u != fra && !egn[u] {
            continue;
        }
        for mut e in alle.iter().copied() {
            if e.til == u {
                std::mem::swap(&mut e.fra, &mut e.til);
            }
            if e.fra != u || set[e.til] || (valg == 1 && e.so) || (valg == 2 && !e.so) {
                continue;
            }
            let mut ny = bedste[u].clone().unwrap();
            ny.ben.push(e);
            ny.tid += e.tid;
            ny.afstand += e.laengde;
            let plads = &mut bedste[e.til];
            if plads.as_ref().is_none_or(|v| ny.rang() < v.rang()) {
                *plads = Some(ny);
            }
        }
    }
    None
}
