//! Afregn et rige ad gangen før ankomst eller ejerskifte.
//! En by har sine lokale folk, felthæren følger den aktive dal eller et tog.
//! Kortets styrketal er en kopi og kan derfor aldrig være en ekstra mund.
use super::*;

fn egne(by: &Dal) -> usize {
    by.folk.iter().filter(|a| !a.fjende && a.liv > 0).count()
}

impl Felttog {
    pub(in crate::vad::felttog) fn forsyn(&mut self) {
        if !self.dal().rigsforsyning || !self.bog.tid.is_multiple_of(60) {
            return;
        }
        let antal = egne(self.dal())
            + self
                .byer
                .iter()
                .filter(|(i, _)| self.rige().by[**i].egen)
                .map(|(_, by)| egne(by))
                .sum::<usize>();
        self.dal_mut().maaltid(antal);
        if self.dal().sult {
            for i in 0..ANTAL {
                if self.rige().by[i].egen {
                    self.uro[i] += 1;
                }
            }
            self.dal_mut()
                .sig("Madmangel. Uro i alle byer. Ny uddannelse venter på et fuldt måltid.");
        }

        let fjender = self
            .dal()
            .folk
            .iter()
            .filter(|a| a.fjende && a.liv > 0)
            .count();
        let forsvar = self.dal().forsvar;
        let Some(k) = self.krig.as_mut() else { return };
        for (i, h) in k.ledere.iter_mut().enumerate() {
            if k.egne[h.hjem] != h.hjem {
                continue;
            }
            let mut folk = egne(h.by());
            if let Some(tog) = &k.tog
                && tog.i == i
            {
                folk += tog.folk.len();
            }
            if let Some(front) = &self.front
                && (if forsvar {
                    k.sidst == Some(i)
                } else {
                    k.egne[front.til] == h.hjem
                })
            {
                folk += fjender;
            }
            for (by, &ejer) in k.egne.iter().enumerate() {
                if ejer == h.hjem {
                    folk += self.byer.get(&by).map_or(0, egne);
                    folk += self.vagter.get(&by).map_or(0, Vec::len);
                }
            }
            h.by_mut().maaltid(folk);
            if h.by().sult {
                for (by, &ejer) in k.egne.iter().enumerate() {
                    if ejer == h.hjem {
                        self.uro[by] += 1;
                    }
                }
            }
        }
    }
}
