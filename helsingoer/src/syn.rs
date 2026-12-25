use super::*;
use serde_json::json;

#[derive(Serialize, Clone)]
pub(super) struct Spor {
    art: Type,
    x: i16,
    tid: u16,
}

impl Kamp {
    pub(super) fn ser(&self, e: usize, p: Sted) -> bool {
        (e == A && p.afstand(Sted(false, 0)) <= 6)
            || (self.torv.ejer == e && p.afstand(Sted(false, 16)) <= 6)
            || self.folk.iter().any(|u| {
                u.ejer == e
                    && u.ombord.is_none()
                    && u.sted().afstand(p) <= if u.art == Type::Spejder { 8 } else { 4 }
            })
    }
    pub(super) fn kontakt(&self, e: usize) -> impl Iterator<Item = &Enhed> {
        self.folk
            .iter()
            .filter(move |u| u.ejer != e && u.ombord.is_none() && self.ser(e, u.sted()))
    }
    pub(super) fn husk(&mut self) {
        let mut spor = std::mem::take(&mut self.spor);
        spor.retain(|_, s| !self.ser(A, Sted(s.art.skib(), s.x)));
        for u in self.kontakt(A) {
            spor.insert(
                u.id,
                Spor {
                    art: u.art,
                    x: u.x,
                    tid: self.tid,
                },
            );
        }
        self.spor = spor;
    }
    pub(super) fn slutgrund(&self) -> Option<&'static str> {
        Some(match self.slut? {
            A => "Købmanden betalte 2 sølv i Øresundstold.",
            _ if self.torv.ejer == A => {
                "Du erobrede byen, men en blokade stoppede den sidste købmand."
            }
            _ if self.torv.vaern > 0 => {
                "Værnet holdt til den sidste passage. Hverv både musketerer og øksekrigere."
            }
            _ if self.fodfolk(A) == 0 => "Du manglede øksekrigere ved torvet, da købmanden kom.",
            _ if self.fodfolk(A) == self.fodfolk(B) => {
                "Der var lige mange fodfolk. Uret blev nulstillet, og rød beholdt byen."
            }
            _ if self.fodfolk(A) < self.fodfolk(B) => {
                "Forsvarerne var i overtal ved den sidste passage."
            }
            _ if self.torv.mad == 0 && self.torv.tid == self.sidste_ur => {
                "Uden proviant stod uret stille, selv om du havde overtal."
            }
            _ => "Du nåede ikke 45 sekunder på torvet før den sidste passage.",
        })
    }

    pub(super) fn udsnit(&self) -> String {
        let egne: Vec<_> = self.folk.iter().filter(|u| u.ejer == A).collect();
        let fjender: Vec<_> = self
            .kontakt(A)
            .map(|u| {
                json!({
                    "art":u.art,"id":u.id,"ejer":B,"liv":u.liv,"x":u.x
                })
            })
            .collect();
        let skygger: Vec<_> = self.spor.values().filter(|s| s.tid < self.tid).collect();
        let ser = self.ser(A, Sted(false, 16));
        let land: Vec<_> = (0..=16).map(|x| self.ser(A, Sted(false, x))).collect();
        let hav: Vec<_> = (0..=20).map(|x| self.ser(A, Sted(true, x))).collect();
        // Selve belejringen og ejeren er offentlige. Ingen fjendtlige ordrer, skjulte id'er eller lager.
        json!({
            "tid":self.tid,"slut":self.slut,"grund":self.slutgrund(),"frist":FRIST,"rige":self.riger[A],
            "tal":self.tal,"torv":self.torv,"syn":ser,"land":land,"hav":hav,
            "folk":egne,"fjender":fjender,"spor":skygger,"slag":self.slag,
            "fod":self.fodfolk(A),"forsvar":ser.then(||self.fodfolk(B)),
            "plads":self.personer(A),"loft":if self.torv.ejer==A{36}else{20},
            "spærret":ser.then(||self.spærret(A,20)),"passage":self.sidste,"log":self.log
        })
        .to_string()
    }
}
