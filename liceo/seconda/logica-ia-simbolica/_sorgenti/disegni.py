# Aiuti comuni per gli schemi del modulo nello stile infografica della pipeline di Machine learning
# (_brainstorming/disegni/machine-learning/disegni_cap01.py): sfondo bianco proprio, colori fissi (vanno bene anche
# col tema scuro), titolo su una fascia blu notte, schede pastello, spunte verdi e croci rosse.
# Niente <use>, <marker> e gradienti: gli id si ripeterebbero tra gli schemi e nelle copie delle slide.
# Gli schemi di ogni capitolo stanno in disegni_capNN.py; le scritte dentro i disegni stanno lì (non in testi/, vedi CLAUDE.md).
import math

NAVY, INK, MUTED, SPENTO = '#1e2a4a', '#111827', '#374151', '#9ca3af'
FONT = "font-family:Inter,'Segoe UI',system-ui,sans-serif"
# tinte: (fondo, bordo, pieno, testo)
BLU = ('#dbeafe', '#93c5fd', '#2563eb', '#1d4ed8')
VERDE = ('#dcfce7', '#86efac', '#22c55e', '#15803d')
ROSSO = ('#fee2e2', '#fca5a5', '#ef4444', '#b91c1c')
ARANCIO = ('#ffedd5', '#fdba74', '#f97316', '#c2410c')
VIOLA = ('#ede9fe', '#c4b5fd', '#7c3aed', '#6d28d9')
GRIGIO = ('#f8fafc', '#cbd5e1', '#64748b', '#334155')


def T(x, y, s, size=16, w=400, fill=INK, anchor='middle', extra=''):
    return f'<text x="{x:g}" y="{y:g}" font-size="{size}" font-weight="{w}" fill="{fill}" text-anchor="{anchor}"{extra}>{s}</text>'


def parti(x, y, pezzi, size=18, anchor='start'):
    """Riga con alcune parole in evidenza: pezzi = [(testo, colore o None), …]; i colorati in grassetto."""
    sp = ''.join(f'<tspan font-weight="{700 if c else 400}" fill="{c or INK}">{t}</tspan>' for t, c in pezzi)
    return f'<text x="{x:g}" y="{y:g}" font-size="{size}" text-anchor="{anchor}" xml:space="preserve">{sp}</text>'


def svg(w, h, aria, corpo):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" role="img" aria-label="{aria}" style="{FONT}">\n'
            f'<rect width="{w}" height="{h}" rx="20" fill="#ffffff"/>\n{corpo}\n</svg>')


def banner(w, testo, larg, size=24):
    x = (w - larg) / 2
    return f'<rect x="{x:g}" y="18" width="{larg}" height="54" rx="14" fill="{NAVY}"/>' + T(w / 2, 54, testo, size, 700, '#ffffff')


def scheda(x, y, w, h, tinta, sw=2):
    return f'<rect x="{x:g}" y="{y:g}" width="{w:g}" height="{h:g}" rx="18" fill="{tinta[0]}" stroke="{tinta[1]}" stroke-width="{sw}"/>'


def segno(x, y, ok, r=10):
    """Spunta verde o croce rossa in un cerchio, centrata in (x, y)."""
    if ok:
        d = f'M{x - r * .45:.1f} {y + r * .05:.1f} l{r * .3:.1f} {r * .3:.1f} l{r * .6:.1f} {-r * .65:.1f}'
    else:
        d = f'M{x - r * .4:.1f} {y - r * .4:.1f} l{r * .8:.1f} {r * .8:.1f} M{x + r * .4:.1f} {y - r * .4:.1f} l{-r * .8:.1f} {r * .8:.1f}'
    return (f'<circle cx="{x:g}" cy="{y:g}" r="{r}" fill="{VERDE[2] if ok else ROSSO[2]}"/>'
            f'<path d="{d}" stroke="#fff" stroke-width="{r * .26:.1f}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>')


def voce(x, y, testo, ok, size=16):
    """Voce di elenco con spunta o croce (come nella pipeline)."""
    return segno(x + 10, y - size * .35, ok) + T(x + 28, y, testo, size, 500, MUTED, 'start')


def pillola(cx, cy, testo, tinta, larg=None, size=15, pieno=False):
    larg = larg or len(testo) * size * .62 + 28
    fondo, bordo, testo_c = (tinta[2], tinta[2], '#ffffff') if pieno else (tinta[0], tinta[1], tinta[3])
    return (f'<rect x="{cx - larg / 2:.1f}" y="{cy - 15}" width="{larg:.1f}" height="30" rx="15" fill="{fondo}" stroke="{bordo}" stroke-width="2"/>'
            + T(cx, cy + size * .36, testo, size, 700, testo_c))


def vf(x, y, v, spento=False):
    c = SPENTO if spento else (VERDE[3] if v == 'V' else ROSSO[3])
    return T(x, y, v, 18, 800, c)
