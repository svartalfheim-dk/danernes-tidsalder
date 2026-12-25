use super::*;
pub(super) fn indfald(mut d: ResMut<Dal>) {
    let d = &mut *d;
    d.t += 1;
    d.traef.clear();
    d.fald.clear();
    if let Some(t) = TOG
        .get(d.boelge)
        .and_then(|tid| d.start.map(|start| start + tid))
    {
        let nord = d.boelge.is_multiple_of(2);
        if d.t + 15 == t {
            d.sig(if nord {
                "Angreb over broen om 15 s. Saml vagten."
            } else {
                "Angreb over vadet om 15 s. Saml vagten."
            });
        }
        if d.t == t {
            let i = d.boelge;
            d.boelge += 1;
            // Forudbestemte forstærkninger. En bølge ankommer ad én af vejene.
            for j in 0..(2 + i.min(4)) {
                d.foed(
                    if j > 0 && j % 3 == 2 { Bue } else { Okse },
                    [23 + (j % 3) as i16, if nord { 4 } else { 13 }],
                    true,
                );
                d.folk.last_mut().unwrap().saet(Angreb, HJEM, 0);
            }
            d.sig(if nord {
                "Fjender på vej mod broen!"
            } else {
                "Fjender på vej mod vadet!"
            });
        }
    }
}
// Alle angribere læser samme stilling. Afgør først dødsfald efter den sidste træffer.
pub(super) fn kamp(mut d: ResMut<Dal>) {
    let d = &mut *d;
    let mut skade = vec![0; d.folk.len()];
    let mut brud = vec![0; d.huse.len()];
    let mut slag = vec![];
    for (i, a) in d.folk.iter().enumerate() {
        if a.slags == Bonde || a.garnison() || a.klar > d.t {
            continue;
        }
        let r = a.slags.kan_ram();
        let maal = d
            .folk
            .iter()
            .enumerate()
            .filter(|(_, b)| {
                b.fjende != a.fjende
                    && !b.garnison()
                    && afstand(a.p, b.p) <= r
                    && (if a.fjende {
                        d.folk.iter().any(|f| f.fjende && afstand(f.p, b.p) <= 4)
                    } else {
                        d.ser(b.p)
                    })
            })
            .min_by_key(|(_, b)| (a.job != Kamp || b.id != a.x, afstand(a.p, b.p), b.id));
        let vaerdi = if a.slags == Okse { 5_i32 } else { 4 };
        let til = if let Some((j, b)) = maal {
            let bonus = if a.slags == Okse && b.slags == Bue {
                2
            } else {
                0
            };
            let panser = i32::from(b.slags == Okse)
                + i32::from(b.fjende != d.forsvar && b.p == d.huse[2].p && d.huse[2].liv > 0);
            skade[j] += (vaerdi + bonus - panser).max(1) as u32;
            b.p
        } else {
            let b = d
                .huse
                .iter()
                .enumerate()
                .filter(|(_, h)| {
                    h.liv > 0
                        && if d.forsvar {
                            a.fjende && h.slags != Langhus
                        } else {
                            a.fjende != (h.slags == Vaern)
                        }
                        && afstand(a.p, h.p) <= r
                        && (a.fjende || d.ser(h.p))
                })
                .min_by_key(|(_, h)| (afstand(a.p, h.p), h.id));
            let Some((j, h)) = b else { continue };
            let panser = if h.rest > 0 {
                0
            } else if h.slags == Vaern {
                3
            } else {
                2
            };
            brud[j] += (vaerdi - panser).max(1) as u32;
            h.p
        };
        slag.push(i);
        if !a.fjende || d.ser(a.p) {
            d.traef.push(Traef(
                a.p,
                til,
                a.slags == Bue,
                a.fjende,
                Some(a.id),
                maal.map(|(_, b)| b.id),
            ));
        }
    }
    for i in slag {
        d.folk[i].klar = d.t + 2;
    }
    for (i, h) in d.huse.iter().enumerate() {
        if h.slags != Taarn || !h.klar() || h.klar > d.t || !d.hoj(h.id) {
            continue;
        }
        if let Some((j, b)) = d
            .folk
            .iter()
            .enumerate()
            .filter(|(_, b)| b.fjende && afstand(h.p, b.p) <= 6)
            .min_by_key(|(_, b)| (afstand(h.p, b.p), b.id))
        {
            skade[j] += 4 - u32::from(b.slags == Okse);
            d.traef.push(Traef(h.p, b.p, true, false, None, Some(b.id)));
            d.huse[i].klar = d.t + 2;
            break;
        }
    }
    let mut nyt = vec![];
    for (a, n) in d.folk.iter_mut().zip(skade) {
        if n > 0 {
            a.liv = a.liv.saturating_sub(n);
            a.saaret = d.t;
            if a.liv == 0 {
                d.tab[usize::from(a.fjende)] += 1;
                d.fald.push((a.p, a.slags, a.fjende));
                if a.proviant {
                    nyt.push("Bæreren faldt. Send mere mad fra vestbredden.")
                }
                if a.job == Byg
                    && let Some(h) = d.huse.iter_mut().find(|h| h.id == a.x)
                {
                    h.liv = 0;
                    nyt.push("Byggeren faldt. Fundamentet er tabt.");
                }
            }
        } else if afstand(a.p, if a.fjende { TORV } else { HJEM }) <= 1
            && d.t - a.saaret >= 5
            && a.klar <= d.t
        {
            a.liv = (a.liv + 1).min(a.slags.liv());
            a.saaret = d.t;
        } else if a.klar > d.t || afstand(a.p, if a.fjende { TORV } else { HJEM }) > 1 {
            a.saaret = d.t;
        }
    }
    d.folk.retain(|a| a.liv > 0);
    for (h, n) in d.huse.iter_mut().zip(brud) {
        if h.liv == 0 || n == 0 {
            continue;
        }
        h.liv = h.liv.saturating_sub(n);
        if h.liv == 0 {
            h.ko.clear();
            for f in &mut d.folk {
                if f.x == h.id {
                    f.ledig();
                }
            }
            nyt.push(match h.slags {
                Vaern => "Porten faldt. Hold torvet med øksekrigere og mad.",
                Langhus => "Langhuset er faldet.",
                _ => "En bygning gik tabt.",
            });
        }
    }
    for m in nyt {
        d.sig(m);
    }
}
pub(super) fn torv(mut d: ResMut<Dal>) {
    if d.start.is_none() {
        return;
    }
    let d = &mut *d;
    let mut n = [0; 2];
    for a in &mut d.folk {
        if a.slags != Okse || a.garnison() || afstand(a.p, d.huse[2].p) > 1 {
            continue;
        }
        n[usize::from(a.fjende != d.forsvar)] += 1;
        if a.fjende == d.forsvar && a.proviant && d.mad <= 60 {
            d.mad += 60;
            a.proviant = false;
        }
    }
    let foer = d.ur;
    if d.huse[2].liv > 0 || n[0] <= n[1] {
        d.ur = 0;
    } else if d.mad > 0 {
        d.ur += 1;
    }
    if n[0] == 0 {
        d.mad = 0;
    } else {
        d.mad = d.mad.saturating_sub(1);
    }
    if d.ur == 1 && foer == 0 {
        d.sig(if d.forsvar {
            "De tager byen! Send øksekrigere til langhuset."
        } else {
            "Overtal på torvet. Hold det i 45 sekunder."
        })
    }
    if foer > 0 && d.ur == 0 {
        d.sig(if d.forsvar {
            "Belejringen er brudt."
        } else {
            "Overtallet er tabt. Saml flere øksekrigere."
        })
    }
}
pub(super) fn afgoer(mut d: ResMut<Dal>) {
    let d = &mut *d;
    let mut sidst = std::mem::take(&mut d.sidst);
    sidst.retain(|(_, _, p, _)| !d.ser(*p));
    for a in &d.folk {
        if a.fjende && d.ser(a.p) {
            sidst.retain(|(id, _, _, _)| *id != a.id);
            sidst.push((a.id, a.slags, a.p, d.t));
        }
    }
    d.sidst = sidst;
    d.slut = if d.forsvar {
        if d.ur == 45 {
            Some("Byen faldt")
        } else if !d
            .folk
            .iter()
            .any(|a| a.fjende && a.slags == Okse && (a.proviant || d.mad > 0))
            || d.start.is_some_and(|start| d.t >= start + felttog::FORSVAR)
        {
            Some("Angrebet afværget")
        } else {
            None
        }
    } else if d.huse[0].liv == 0 {
        Some("Langhuset faldt")
    } else if d.ur == 45 {
        Some("Torvet er dit")
    } else if d.start.is_some_and(|start| d.t >= start + FRIST) {
        Some("Tiden udløb")
    } else {
        None
    };
}
