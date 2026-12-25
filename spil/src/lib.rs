//! Afprøv en isoleret regel i en Bevy-verden uden grafisk klient eller facit.
pub mod arbejde;
pub mod trae;

use bevy_ecs::prelude::*;
use serde::{Deserialize, Serialize};

#[derive(Debug, Deserialize)]
#[serde(tag = "action", deny_unknown_fields)]
pub enum Opgave {
    #[serde(rename = "action.gather")]
    Indsamling {
        input: trae::Indsamling,
        context: trae::Beholdning,
    },
    #[serde(rename = "action.work")]
    Arbejde {
        input: arbejde::Arbejde,
        context: arbejde::Arbejdssted,
    },
}

#[derive(Debug, Serialize)]
#[serde(untagged)]
pub enum Svar {
    Indsamling(trae::Overfoersel),
    Arbejde(arbejde::Udbytte),
}

#[derive(Resource)]
struct Proeve {
    opgave: Opgave,
    svar: Option<Svar>,
}

fn afvikl(mut proeve: ResMut<Proeve>) {
    proeve.svar = match &proeve.opgave {
        Opgave::Indsamling { input, context } => {
            trae::indsamling(input, context).map(Svar::Indsamling)
        }
        Opgave::Arbejde { input, context } => arbejde::afslut(input, context).map(Svar::Arbejde),
    };
}

/// Prøverne er uafhængige. En ny verden må ikke arve svar fra forrige kørsel.
pub fn proev(opgave: Opgave) -> Option<Svar> {
    let mut verden = World::new();
    verden.insert_resource(Proeve { opgave, svar: None });
    let mut plan = Schedule::default();
    plan.add_systems(afvikl);
    plan.run(&mut verden);
    verden.resource_mut::<Proeve>().svar.take()
}
