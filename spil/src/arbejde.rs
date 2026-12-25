//! Anden arbejdspakke, action.work. Aktiv arbejdstid og kampur er forskellige.
use crate::trae;
use serde::{Deserialize, Serialize};

#[derive(Debug, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct Arbejde {
    pub resource: String,
    pub workers: Vec<u64>,
}

#[derive(Debug, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct Arbejdssted {
    pub active: u64,
    pub time: u64,
    pub remaining: u64,
    pub slots: u64,
}

#[derive(Debug, Serialize)]
pub struct Udbytte {
    pub produced: u64,
    pub rest: u64,
}

fn fordel_pladser(arbejdere: &[u64], pladser: u64) -> Vec<u64> {
    let mut valgte = arbejdere.to_vec();
    valgte.sort_unstable();
    valgte.dedup();
    valgte.truncate(pladser.min(3) as usize);
    valgte
}

/// Afregn kun den periode, der slutter nu. Andre varer har endnu ingen regel.
pub fn afslut(opgave: &Arbejde, sted: &Arbejdssted) -> Option<Udbytte> {
    if opgave.resource != "træ" {
        return None;
    }

    let mut beholdning = trae::Beholdning {
        remaining: sted.remaining,
        stock: 0,
    };
    if sted.active > 0 && sted.active.is_multiple_of(5) {
        let levering = trae::Indsamling {
            active: true,
            capacity: 2,
        };
        for _id in fordel_pladser(&opgave.workers, sted.slots) {
            if beholdning.remaining == 0 {
                break;
            }
            let svar = trae::indsamling(&levering, &beholdning)?;
            beholdning.stock = svar.stock;
            beholdning.remaining = svar.remaining;
        }
    }
    Some(Udbytte {
        produced: beholdning.stock,
        rest: beholdning.remaining,
    })
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn laveste_entydige_id_faar_hoejst_tre_pladser() {
        let arbejdere = [8, 2, 4, 2, 6];
        assert_eq!(fordel_pladser(&arbejdere, 2), [2, 4]);
        assert_eq!(fordel_pladser(&arbejdere, u64::MAX), [2, 4, 6]);
        assert!(fordel_pladser(&arbejdere, 0).is_empty());
    }

    #[test]
    fn kun_en_afsluttet_aktiv_periode_udbetales_ad_gangen() {
        let opgave = Arbejde {
            resource: "træ".into(),
            workers: vec![4],
        };
        for (aktive, forventet) in [(0, 0), (4, 0), (5, 2), (6, 0), (10, 2)] {
            let sted = Arbejdssted {
                active: aktive,
                time: aktive + 4,
                remaining: 8,
                slots: 1,
            };
            let svar = afslut(&opgave, &sted).unwrap();
            assert_eq!((svar.produced, svar.rest), (forventet, 8 - forventet));
        }
    }

    #[test]
    fn arbejderne_deler_kildens_rest() {
        let opgave = Arbejde {
            resource: "træ".into(),
            workers: vec![3, 1, 1, 2],
        };
        for (rest, forventet) in [(0, 0), (3, 3), (9, 6)] {
            let sted = Arbejdssted {
                active: 5,
                time: 9,
                remaining: rest,
                slots: 3,
            };
            let svar = afslut(&opgave, &sted).unwrap();
            assert_eq!((svar.produced, svar.rest), (forventet, rest - forventet));
        }
    }
}
