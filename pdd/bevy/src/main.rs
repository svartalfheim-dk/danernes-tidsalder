//! Afgrænset PDD-prøve i Bevy ECS uden grafik. Læs inddata på stdin, og skriv beregnede svar på stdout.
//! Den uafhængige sammenligning findes i pdd/bevyproeve.py.
use bevy_ecs::prelude::*;
use serde_json::{Value as V, json};
use std::collections::BTreeMap;

fn overtal(egne: u64, andre: u64, vaern: u64, fjende: bool) -> bool {
    fjende && vaern == 0 && egne > andre
}
fn ur(tid: u64, mad: u64, flertal: bool, samme: bool) -> (u64, u64, bool) {
    let ny = (if flertal && samme { tid } else { 0 }) + u64::from(flertal && mad > 0);
    if ny >= 45 {
        (0, 0, true)
    } else {
        (ny, mad.saturating_sub(1), false)
    }
}
fn told(ejer: u64, koebmand: u64, maa_betale: bool, saldo: u64) -> (u64, u64, u64) {
    let betalt = if ejer != 0 && ejer != koebmand && maa_betale {
        2.min(saldo)
    } else {
        0
    };
    (if betalt > 0 { ejer } else { 0 }, betalt, saldo - betalt)
}
fn vinder(tid: u64, ejer_a: bool, erobret: bool, passage: bool) -> Vec<u64> {
    if ejer_a && erobret && passage {
        vec![1]
    } else if tid >= 600 {
        vec![2]
    } else {
        vec![]
    }
}
fn n(x: &V, k: &str) -> u64 {
    x[k].as_u64().unwrap()
}
fn b(x: &V, k: &str) -> bool {
    x[k].as_bool().unwrap()
}

#[derive(Component)]
struct Delproeve(V);
#[derive(Component, Default)]
struct Svar(Option<V>);
fn delproever(mut tests: Query<(&Delproeve, &mut Svar)>) {
    for (d, mut out) in &mut tests {
        let (i, c) = (&d.0["input"], &d.0["context"]);
        let v = match d.0["action"].as_str().unwrap() {
            "action.tick" => {
                json!({"next":n(c,"time")+if b(c,"paused")||b(c,"ended"){0}else{n(i,"seconds")}})
            }
            "action.majority" => {
                json!({"qualified":overtal(n(c,"own"),n(c,"others"),n(c,"defense"),b(c,"hostile"))})
            }
            "action.siege" => {
                let (t, m, skift) = ur(
                    n(c, "seconds"),
                    n(c, "food"),
                    b(c, "majority"),
                    n(i, "challenger") == n(c, "previous"),
                );
                json!({"next":t,"food":m,"transfer":skift})
            }
            "action.pause-siege" => {
                let (mut t, mut m, mut skift) = (n(c, "clock"), n(c, "food"), false);
                for _ in 0..n(i, "elapsed") {
                    (t, m, skift) = ur(t, m, b(c, "stable"), true);
                    if skift {
                        break;
                    }
                }
                json!({"clock":t,"food":m,"transfer":skift})
            }
            "action.capture" => {
                if b(i, "fulfilled") {
                    i["challenger"].clone()
                } else {
                    c["owner"].clone()
                }
            }
            "action.transfer" => {
                let ok = b(c, "granted");
                json!({"owner":if ok{n(i,"winner")}else{n(c,"owner")},"lostJobs":if ok {n(c,"queueCount")}else{0},"votesGained":0})
            }
            "action.settle" => {
                let ok = b(c, "crossed")
                    && b(c, "direct")
                    && !b(c, "exempt")
                    && !c["seen"].as_array().unwrap().contains(&i["trip"]);
                let (modtager, belob, rest) =
                    told(n(c, "owner"), n(i, "merchant"), ok, n(c, "priorBalance"));
                json!({"recipient":modtager,"duty":belob,"balance":rest})
            }
            "action.mission" if c["mode"] == "Hold Helsingør" => {
                json!({"winners":vinder(n(i,"time"),b(c,"currentA"),b(c,"captured"),b(i,"buyerPassed"))})
            }
            "action.result" => {
                let lukket = b(c, "finished");
                let mut ids = if lukket { &c["prior"] } else { &i["winners"] }
                    .as_array()
                    .unwrap()
                    .clone();
                ids.sort_by_key(|v| v.as_u64().unwrap());
                ids.dedup();
                json!({"winners":ids,"finished":lukket||!ids.is_empty()})
            }
            _ => panic!("Uventet handling i motorprøven. Kun de udvalgte inddata er understøttet."),
        };
        out.0 = Some(v)
    }
}
#[derive(Component)]
struct Person {
    side: u64,
    ved_torv: bool,
}
#[derive(Component)]
struct Skib;
#[derive(Resource, Default, Debug, PartialEq, Eq)]
struct By {
    ejer: u64,
    tid: u64,
    mad: u64,
    overtal: bool,
    kvittering: (u64, u64, u64),
    vinder: Vec<u64>,
}
fn optael(q: Query<&Person>, mut by: ResMut<By>) {
    let (mut egne, mut andre) = (0, 0);
    for p in &q {
        if p.ved_torv {
            if p.side == 1 { egne += 1 } else { andre += 1 }
        }
    }
    by.overtal = overtal(egne, andre, 0, true)
}
fn besaet(mut by: ResMut<By>) {
    let (t, m, skift) = ur(by.tid, by.mad, by.overtal, true);
    by.tid = t;
    by.mad = m;
    if skift {
        by.ejer = 1
    }
}
fn opkraev(mut by: ResMut<By>) {
    by.kvittering = told(by.ejer, 3, true, 6)
}
fn afgoer(mut by: ResMut<By>) {
    by.vinder = vinder(600, by.ejer == 1, by.ejer == 1, by.kvittering.1 > 0)
}
// 4 x 120 personer og 20 skibe. Kun de udpegede personer befinder sig på torvet.
fn slutsekund(omvendt: bool, mad: u64, lighed: bool, forkert: bool) -> By {
    let mut world = World::new();
    world.insert_resource(By {
        ejer: 2,
        tid: 44,
        mad,
        ..Default::default()
    });
    for j in 0..500 {
        let i = if omvendt { 499 - j } else { j };
        if i >= 480 {
            world.spawn(Skib);
        } else {
            world.spawn(Person {
                side: 1 + i / 120,
                ved_torv: matches!(i, 0 | 1 | 120) || (i == 121 && lighed),
            });
        }
    }
    let mut plan = Schedule::default();
    if forkert {
        plan.add_systems((optael, opkraev, besaet, afgoer).chain());
    } else {
        plan.add_systems((optael, besaet, opkraev, afgoer).chain());
    }
    plan.run(&mut world);
    world.remove_resource::<By>().unwrap()
}
fn main() {
    let input: V =
        serde_json::from_reader(std::io::stdin().lock()).expect("Kunne ikke læse PDD-inddata");
    let mut world = World::new();
    for case in input["cases"].as_array().unwrap() {
        assert!(case.get("expected").is_none());
        world.spawn((Delproeve(case.clone()), Svar::default()));
    }
    let mut plan = Schedule::default();
    plan.add_systems(delproever);
    plan.run(&mut world);
    let mut results = BTreeMap::new();
    for (d, r) in world.query::<(&Delproeve, &Svar)>().iter(&world) {
        if let Some(s) = &r.0 {
            assert!(results.insert(d.0["id"].as_str().unwrap(), s).is_none())
        }
    }
    // I første variant er der ét madsekund tilbage, i den næste intet. I den tredje ankommer en forsvarer.
    let mut flows = Vec::new();
    for (mad, lighed) in [(1, false), (0, false), (60, true)] {
        for omvendt in [false, true] {
            flows.push(slutsekund(omvendt, mad, lighed, false).resultat());
        }
    }
    let control = slutsekund(false, 1, false, true).resultat();
    let data =
        json!({"revision":input["revision"],"results":results,"flows":flows,"control":control});
    serde_json::to_writer(std::io::stdout().lock(), &data).expect("Kunne ikke sende PDD-resultat");
}

impl By {
    fn resultat(&self) -> V {
        json!({"ejer":self.ejer,"ur":self.tid,"modtager":self.kvittering.0,
               "told":self.kvittering.1,"rest":self.kvittering.2,"vindere":self.vinder})
    }
}
