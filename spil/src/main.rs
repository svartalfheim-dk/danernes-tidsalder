//! Læs det valgte udsnit fra PDD. Kun den eksterne kontrol kender de ventede svar.
use danernes_tidsalder::{Opgave, Svar, proev};
use serde::Deserialize;
use std::collections::{BTreeMap, BTreeSet};
use std::io;
use std::process::ExitCode;

#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
struct Koersel {
    revision: String,
    cases: Vec<Tilfaelde>,
}

#[derive(Deserialize)]
struct Tilfaelde {
    id: String,
    #[serde(flatten)]
    opgave: Opgave,
}

fn koer(data: Koersel) -> Result<(serde_json::Value, ExitCode), &'static str> {
    if data.revision.is_empty() || data.cases.is_empty() {
        return Err("Angiv en revision og mindst én prøve.");
    }
    let mut set = BTreeSet::new();
    let mut svar: BTreeMap<String, Svar> = BTreeMap::new();
    let mut mangler = Vec::new();
    for sag in data.cases {
        if sag.id.is_empty() || !set.insert(sag.id.clone()) {
            return Err("Tomt eller gentaget prøve-id.");
        }
        match proev(sag.opgave) {
            Some(resultat) => {
                svar.insert(sag.id, resultat);
            }
            None => mangler.push(sag.id),
        }
    }
    if mangler.is_empty() {
        Ok((
            serde_json::json!({"revision": data.revision, "results": svar}),
            ExitCode::SUCCESS,
        ))
    } else {
        Ok((
            serde_json::json!({"revision": data.revision, "pending": mangler}),
            ExitCode::from(2),
        ))
    }
}

fn main() -> ExitCode {
    let data = serde_json::from_reader(io::stdin().lock()).map_err(|e| e.to_string());
    match data.and_then(|sag| koer(sag).map_err(String::from)) {
        Ok((svar, status)) => {
            println!("{svar}");
            status
        }
        Err(fejl) => {
            eprintln!("{fejl}");
            ExitCode::FAILURE
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use serde_json::json;

    fn eksempel() -> serde_json::Value {
        json!({"id":"prøve","action":"action.gather",
               "input":{"active":false,"capacity":2},"context":{"remaining":3,"stock":2}})
    }

    #[test]
    fn kraever_revision_og_entydige_proever() {
        let sag = eksempel();
        for (revision, cases) in [
            ("", vec![sag.clone()]),
            ("r", vec![]),
            ("r", vec![sag.clone(), sag]),
        ] {
            let input = json!({"revision":revision, "cases":cases});
            assert!(koer(serde_json::from_value(input).unwrap()).is_err());
        }
    }

    #[test]
    fn afviser_facit_og_ukendte_handlinger() {
        let mut med_facit = eksempel();
        med_facit["expected"] = json!({"moved":0});
        let mut ukendt = eksempel();
        ukendt["action"] = json!("action.ukendt");
        for sag in [med_facit, ukendt] {
            assert!(serde_json::from_value::<Tilfaelde>(sag).is_err());
        }
    }
}
