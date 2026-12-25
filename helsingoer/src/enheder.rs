use super::{Serialize, VARER};

#[derive(Serialize, Clone, Copy, PartialEq, Eq, Debug)]
#[serde(rename_all = "lowercase")]
pub(super) enum Type {
    Okse,
    Musketer,
    Spejder,
    Vagt,
    Faerge,
}

pub(super) struct Data {
    pub liv: u16,
    pub slag: u16,
    pub panser: u16,
    pub vidde: u16,
    pub vent: u16,
    pub fart: i16,
    pub tid: u16,
    pub pris: [u16; 6],
}

impl Type {
    pub fn skib(self) -> bool {
        matches!(self, Self::Vagt | Self::Faerge)
    }
    pub fn data(self) -> Data {
        // Liv, slag, panser, rækkevidde, interval, fart, byggetid og pris fra kapitel 06.
        let (liv, slag, panser, vidde, vent, fart, tid, t, m, d) = match self {
            Self::Okse => (14, 5, 1, 1, 2, 1, 10, 2, 6, 0),
            Self::Musketer => (12, 8, 1, 5, 3, 1, 15, 0, 6, 6),
            Self::Spejder => (8, 1, 0, 1, 2, 3, 8, 0, 4, 0),
            Self::Faerge => (14, 0, 0, 0, 0, 2, 10, 10, 0, 0),
            Self::Vagt => (16, 5, 1, 4, 2, 3, 12, 12, 0, 0),
        };
        Data {
            liv,
            slag,
            panser,
            vidde,
            vent,
            fart,
            tid,
            pris: [t, m, 0, d, 0, 0],
        }
    }
}

#[derive(Clone, Copy, Serialize, PartialEq, Eq, Debug)]
#[serde(rename_all = "lowercase")]
pub(super) enum Last {
    Tom,
    Folk,
    Mad,
    Sild,
}

#[derive(Serialize, Clone)]
pub(super) struct Enhed {
    pub id: u32,
    pub ejer: usize,
    pub art: Type,
    pub x: i16,
    pub maal: i16,
    pub liv: u16,
    pub klar: u16,
    pub ombord: Option<u32>,
    pub last: Last,
    pub tur: u32,
    pub ro: u16,
    pub venter: bool,
}

impl Enhed {
    pub fn sted(&self) -> Sted {
        Sted(self.art.skib(), self.x)
    }
    pub fn klar_hjemme(&self) -> bool {
        self.x == 0 && self.maal == 0 && self.ombord.is_none() && self.last == Last::Tom
    }
}

// Land [0,16], sø [0,20], handelsby [-24,0]. Ingen passage mellem kanter i billedkoordinater.
#[derive(Clone, Copy)]
pub(super) struct Sted(pub bool, pub i16);

impl Sted {
    pub fn afstand(self, andet: Self) -> u16 {
        let Self(a, x) = self;
        let Self(b, y) = andet;
        let direkte = if a == b { x.abs_diff(y) } else { u16::MAX };
        let vest = x.unsigned_abs() + y.unsigned_abs();
        let oest = (if a { 20 } else { 16 }) - x + (if b { 20 } else { 16 }) - y;
        // Genvejen over land mellem enderne af søkanten gælder kun syn og kamp.
        let via_land = if a && b {
            16 + x.min(y).abs() + (20 - x.max(y))
        } else {
            i16::MAX
        };
        direkte.min(vest).min(oest as u16).min(via_land as u16)
    }
}

#[derive(Clone, Serialize)]
pub(super) struct Job {
    pub art: Type,
    pub rest: u16,
    pub tid: u16,
}

#[derive(Clone, Serialize)]
pub(super) struct Bonde {
    pub id: u32,
    pub skov: bool,
    pub vej: u16,
    pub arbejde: u16,
}
#[derive(Clone, Serialize)]
pub(super) struct Rige {
    pub lager: [u16; 6],
    pub koe: [Vec<Job>; 2],
    pub boender: [Bonde; 4],
    pub trae: u16,
    pub sult: bool,
    pub uro: u16,
}
impl Rige {
    pub fn ny(foerste: u32) -> Self {
        Self {
            lager: VARER,
            koe: [vec![], vec![]],
            trae: 120,
            sult: false,
            uro: 0,
            boender: std::array::from_fn(|i| Bonde {
                id: foerste + i as u32,
                skov: false,
                vej: 0,
                arbejde: 0,
            }),
        }
    }
    pub fn betal(&mut self, pris: [u16; 6]) -> Result<(), &'static str> {
        let mut ny = self.lager;
        for (i, p) in pris.into_iter().enumerate() {
            ny[i] = ny[i].checked_sub(p).ok_or(
                [
                    "Der mangler træ. Flyt en bonde til skoven.",
                    "Der mangler mad. Vent på høsten.",
                    "Der mangler sten.",
                    "Der mangler sølv. Sælg sild.",
                    "Du har ikke flere sild.",
                    "Der mangler øl.",
                ][i],
            )?;
        }
        self.lager = ny;
        Ok(())
    }
}
