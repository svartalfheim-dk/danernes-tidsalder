//! Første arbejdspakke, action.gather. Se regler/spilleregler.md kapitel 04.
use serde::{Deserialize, Serialize};

#[derive(Debug, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct Indsamling {
    pub active: bool,
    pub capacity: u64,
}

#[derive(Debug, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct Beholdning {
    pub remaining: u64,
    pub stock: u64,
}

#[derive(Debug, Serialize)]
pub struct Overfoersel {
    pub stock: u64,
    pub remaining: u64,
    pub moved: u64,
}

/// Nul flyttede varer er et gyldigt svar. Lageret efter overførsel skal kunne rummes i u64.
pub fn indsamling(opgave: &Indsamling, foer: &Beholdning) -> Option<Overfoersel> {
    let flyttet = if opgave.active {
        opgave.capacity.min(foer.remaining)
    } else {
        0
    };
    Some(Overfoersel {
        stock: foer.stock.checked_add(flyttet)?,
        remaining: foer.remaining - flyttet,
        moved: flyttet,
    })
}

#[cfg(test)]
mod tests {
    use super::*;

    fn saml(aktiv: bool, kapacitet: u64, rest: u64, lager: u64) -> Overfoersel {
        let opgave = Indsamling {
            active: aktiv,
            capacity: kapacitet,
        };
        let foer = Beholdning {
            remaining: rest,
            stock: lager,
        };
        indsamling(&opgave, &foer).unwrap()
    }

    #[test]
    fn sidste_leverance_er_begraenset_af_resten() {
        let svar = saml(true, 2, 1, 7);
        assert_eq!((svar.moved, svar.remaining, svar.stock), (1, 0, 8));
    }

    #[test]
    fn inaktiv_arbejder_flytter_intet() {
        let svar = saml(false, 2, 3, 7);
        assert_eq!((svar.moved, svar.remaining, svar.stock), (0, 3, 7));
    }

    #[test]
    fn tom_kilde_giver_ingen_leverance() {
        let svar = saml(true, 2, 0, 7);
        assert_eq!((svar.moved, svar.remaining, svar.stock), (0, 0, 7));
    }

    #[test]
    fn overfoersel_bevarer_den_samlede_maengde_trae() {
        for kapacitet in [0, 2, 5, u64::MAX] {
            let svar = saml(true, kapacitet, 5, 7);
            assert_eq!(svar.moved, kapacitet.min(5));
            assert_eq!(svar.stock, 7 + svar.moved);
            assert_eq!(svar.stock + svar.remaining, 12);
        }
    }
}
