# Disegni del capitolo 1 di Machine learning, nello stile infografica della skill 1-brainstorming
# (modello: examples/disegni/genera_disegni.py). Colori fissi, sfondo bianco proprio.
# Uso: python disegni_cap01.py   (scrive i file .svg accanto a questo script)
import math, os
from xml.dom import minidom

OUT = os.path.dirname(os.path.abspath(__file__))
NAVY, INK, MUTED = '#1e2a4a', '#111827', '#374151'
FONT = "font-family:Inter,'Segoe UI',system-ui,sans-serif"
TRAIN, TEST = '#3b82f6', '#22c55e'      # stessi colori nella torta e nelle schede 4 e 5


def T(x, y, s, size=14, w=400, fill=INK, anchor='middle', extra=''):
    return f'<text x="{x}" y="{y}" font-size="{size}" font-weight="{w}" fill="{fill}" text-anchor="{anchor}"{extra}>{s}</text>'


DEFS = f'''<defs>
<linearGradient id="g-blu" x1="0" x2="1"><stop offset="0" stop-color="#60a5fa"/><stop offset="1" stop-color="#1d4ed8"/></linearGradient>
<linearGradient id="g-blu-v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#60a5fa"/><stop offset="1" stop-color="#1d4ed8"/></linearGradient>
<linearGradient id="g-ingr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#475569"/><stop offset="1" stop-color="#1e293b"/></linearGradient>
<marker id="m-punta" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="{NAVY}"/></marker>
<symbol id="s-ok" viewBox="-10 -10 20 20"><circle r="9" fill="#22c55e"/><path d="M-4.5 0.5 l3 3 l6 -6.5" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="s-no" viewBox="-10 -10 20 20"><circle r="9" fill="#ef4444"/><path d="M-4 -4 l8 8 M4 -4 l-8 8" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></symbol>
</defs>'''


def svg(w, h, titolo, corpo):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" role="img" aria-label="{titolo}" style="{FONT}">\n'
            f'<rect width="{w}" height="{h}" rx="20" fill="#ffffff"/>\n{DEFS}\n{corpo}\n</svg>\n')


def banner(w, testo, larg):
    x = (w - larg) / 2
    return f'<rect x="{x}" y="22" width="{larg}" height="62" rx="16" fill="{NAVY}"/>' + T(w / 2, 63, testo, 28, 700, '#ffffff')


def badge(cx, cy, n):
    return f'<circle cx="{cx}" cy="{cy}" r="18" fill="{NAVY}"/>' + T(cx, cy + 7, n, 19, 700, '#ffffff')


def ok(x, y, s):
    return f'<use href="#s-ok" x="{x - 9}" y="{y - 14}" width="18" height="18"/>' + T(x + 16, y, s, 14, 500, MUTED, 'start')


def pallino(x, y, s, col):
    """Voce di elenco con il pallino colorato della torta (training set / test set)."""
    return f'<circle cx="{x}" cy="{y - 5}" r="7" fill="{col}"/>' + T(x + 16, y, s, 14, 600, INK, 'start')


def ingranaggio(cx, cy, r, denti, foro):
    pts = []
    for i in range(denti * 4):
        a = 2 * math.pi * i / (denti * 4)
        rr = r if i % 4 in (1, 2) else r * 0.78
        pts.append(f'{cx + rr * math.cos(a):.1f},{cy + rr * math.sin(a):.1f}')
    return (f'<path fill-rule="evenodd" fill="url(#g-ingr)" d="M{" L".join(pts)} Z '
            f'M{cx + foro},{cy} a{foro},{foro} 0 1 0 {-2 * foro},0 a{foro},{foro} 0 1 0 {2 * foro},0 Z"/>')


def fetta(cx, cy, r, a0, a1, colore):
    def p(a):
        return cx + r * math.cos(math.radians(a - 90)), cy + r * math.sin(math.radians(a - 90))
    (x0, y0), (x1, y1) = p(a0), p(a1)
    grande = 1 if a1 - a0 > 180 else 0
    return f'<path d="M{cx},{cy} L{x0:.1f},{y0:.1f} A{r},{r} 0 {grande} 1 {x1:.1f},{y1:.1f} Z" fill="{colore}" stroke="#fff" stroke-width="2"/>'


# ---------------------------------------------------------------- 1.9 la pipeline
def pipeline():
    W, H = 1240, 610
    COL = [('#dbeafe', '#93c5fd'), ('#dcfce7', '#86efac'), ('#ede9fe', '#c4b5fd'),
           ('#ffedd5', '#fdba74'), ('#ecfccb', '#bef264'), ('#f3e8ff', '#d8b4fe')]
    # nomi e frasi come nel paragrafo 1.9
    TIT = ['Dati', 'Preparazione', 'Divisione', 'Addestramento', 'Valutazione', 'Utilizzo']
    SUB = [('Si raccolgono', 'gli esempi'), ('Si puliscono', 'i dati grezzi'), ('Gli esempi', 'in due parti'),
           ('Si costruisce', 'il modello'), ('Si misura', 'la prestazione'), ('Il modello risponde', 'sui casi nuovi')]
    LISTE = [['Tanti esempi', 'Ognuno etichettato'], ['Errori', 'Valori mancanti'], None,
             None, None, ['Casi senza etichetta', 'Predizione']]
    out = [banner(W, 'La pipeline del machine learning', 580)]
    cw, gap, y0, ch = 172, 36, 120, 380
    cxs = []
    for i in range(6):
        x = 20 + i * (cw + gap)
        cx = x + cw / 2
        cxs.append(cx)
        f, s = COL[i]
        out.append(f'<rect x="{x}" y="{y0}" width="{cw}" height="{ch}" rx="18" fill="{f}" stroke="{s}" stroke-width="2"/>')
        out.append(badge(cx, y0 + 38, str(i + 1)))
        out.append(T(cx, y0 + 90, TIT[i], 20, 700))
        out.append(T(cx, y0 + 116, SUB[i][0], 14, 400, MUTED) + T(cx, y0 + 134, SUB[i][1], 14, 400, MUTED))
        if LISTE[i]:
            for k, voce in enumerate(LISTE[i]):
                out.append(ok(x + 20, y0 + 300 + k * 28, voce))
        if i < 5:
            out.append(f'<path d="M{x + cw + 7} {y0 + 205} h{gap - 16}" stroke="{NAVY}" stroke-width="4" marker-end="url(#m-punta)"/>')
    iy = y0 + 205  # centro delle icone

    # 1 archivio di dati e foglio con le righe
    c = cxs[0] - 22
    for k in range(3):
        yy = iy - 40 + k * 22
        out.append(f'<path d="M{c - 30} {yy} v16 a30 9 0 0 0 60 0 v-16" fill="url(#g-blu)"/>')
        out.append(f'<ellipse cx="{c}" cy="{yy}" rx="30" ry="9" fill="#93c5fd"/>')
    out.append(f'<path d="M{c + 40} {iy - 50} h28 l12 12 v58 h-40 z" fill="#fff" stroke="#2563eb" stroke-width="2"/>'
               f'<path d="M{c + 47} {iy - 30} h26 M{c + 47} {iy - 20} h26 M{c + 47} {iy - 10} h26 M{c + 47} {iy} h18" stroke="#2563eb" stroke-width="2"/>')

    # 2 tabella degli studenti con una riga incompleta barrata
    c = cxs[1]
    tx, ty = c - 62, iy - 52
    out.append(f'<rect x="{tx}" y="{ty}" width="124" height="100" rx="6" fill="#fff" stroke="#16a34a" stroke-width="2"/>'
               f'<rect x="{tx + 1}" y="{ty + 1}" width="122" height="19" rx="5" fill="#bbf7d0"/>'
               f'<path d="M{tx} {ty + 20} h124" stroke="#16a34a" stroke-width="2"/>')
    righe = [('studio', 'sonno', 'esito'), ('5', '8', 'sì'), ('1', '6', 'no'), ('?', '7', 'sì'), ('6', '7,5', 'sì')]
    for k, (a, b, cl) in enumerate(righe):
        yy = ty + 15 + k * 20
        w = 600 if k == 0 else 400
        out.append(T(tx + 22, yy, a, 11, w, MUTED) + T(tx + 62, yy, b, 11, w, MUTED) + T(tx + 102, yy, cl, 11, w, MUTED))
        if k:
            out.append(f'<path d="M{tx} {ty + 20 + k * 20} h124" stroke="#d1fae5"/>')
    out.append(f'<path d="M{tx + 4} {ty + 71} h116" stroke="#dc2626" stroke-width="2.5"/>')

    # 3 torta 80 / 20 con legenda
    c = cxs[2]
    r, pc = 50, iy - 2
    out.append(fetta(c, pc, r, 0, 288, TRAIN) + fetta(c, pc, r, 288, 360, TEST))
    for a, testo, size in [(144, '80%', 16), (324, '20%', 13)]:
        lx = c + 0.6 * r * math.cos(math.radians(a - 90))
        ly = pc + 0.6 * r * math.sin(math.radians(a - 90))
        out.append(T(f'{lx:.1f}', f'{ly + size * 0.36:.1f}', testo, size, 700, '#fff'))
    for k, (voce, col) in enumerate([('Training set', TRAIN), ('Test set', TEST)]):
        out.append(pallino(c - 54, y0 + 300 + k * 28, voce, col))

    # 4 ingranaggi; usa il training set
    c = cxs[3]
    out.append(ingranaggio(c - 18, iy + 10, 36, 9, 13) + ingranaggio(c + 30, iy - 28, 26, 8, 9) + ingranaggio(c + 30, iy + 40, 20, 7, 7))
    out.append(pallino(cxs[3] - 66, y0 + 300, 'Sul training set', TRAIN) + ok(cxs[3] - 66, y0 + 328, 'Esce il modello'))

    # 5 la verifica: un foglio con le risposte giuste e sbagliate e il voto; usa il test set
    c = cxs[4]
    fx, fy = c - 44, iy - 62
    out.append(f'<path d="M{fx} {fy} h68 l20 20 v100 h-88 z" fill="#fff" stroke="#65a30d" stroke-width="2"/>'
               f'<path d="M{fx + 68} {fy} v20 h20" fill="#ecfccb" stroke="#65a30d" stroke-width="2"/>')
    esiti = ['ok', 'ok', 'no', 'ok', 'ok', 'ok']
    for k, e in enumerate(esiti):
        yy = fy + 24 + k * 15
        out.append(f'<use href="#s-{e}" x="{fx + 8}" y="{yy - 7}" width="14" height="14"/>'
                   f'<path d="M{fx + 28} {yy} h{36 if k % 2 else 48}" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round"/>')
    assert round(100 * esiti.count('ok') / len(esiti)) == 83
    out.append(f'<rect x="{c + 6}" y="{iy + 24}" width="58" height="30" rx="15" fill="{NAVY}"/>' + T(c + 35, iy + 45, '83%', 16, 700, '#fff'))
    out.append(pallino(cxs[4] - 66, y0 + 300, 'Sul test set', TEST) + ok(cxs[4] - 66, y0 + 328, 'Esempi mai visti'))

    # 6 telefono: uno studente nuovo e la predizione
    c = cxs[5]
    out.append(f'<rect x="{c - 40}" y="{iy - 64}" width="80" height="124" rx="13" fill="{NAVY}"/>'
               f'<rect x="{c - 34}" y="{iy - 54}" width="68" height="102" rx="6" fill="#fff"/>'
               + T(c, iy - 32, 'studio: 3 h', 11, 600, MUTED) + T(c, iy - 16, 'sonno: 8 h', 11, 600, MUTED)
               + f'<path d="M{c} {iy - 8} v10" stroke="{NAVY}" stroke-width="2.5" marker-end="url(#m-punta)"/>'
               + f'<rect x="{c - 30}" y="{iy + 12}" width="60" height="22" rx="11" fill="#dcfce7"/>' + T(c, iy + 27, 'superata', 12, 700, '#15803d'))

    # ritorno: dalla valutazione alla preparazione, sotto le schede
    yb = y0 + ch
    r_ = 22
    out.append(f'<path d="M{cxs[4]} {yb + 2} V{yb + 58 - r_} Q{cxs[4]} {yb + 58} {cxs[4] - r_} {yb + 58} '
               f'H{cxs[1] + r_} Q{cxs[1]} {yb + 58} {cxs[1]} {yb + 58 - r_} V{yb + 12}" stroke="{NAVY}" stroke-width="3" fill="none" marker-end="url(#m-punta)"/>')
    px0, px1 = (cxs[2] + cxs[3]) / 2 - 130, (cxs[2] + cxs[3]) / 2 + 130
    out.append(f'<rect x="{px0}" y="{yb + 31}" width="{px1 - px0}" height="54" rx="14" fill="#ffedd5" stroke="#fdba74" stroke-width="2"/>'
               + T((px0 + px1) / 2, yb + 54, 'Il risultato non basta?', 15, 700) + T((px0 + px1) / 2, yb + 74, 'Si torna alla preparazione', 15, 700))
    return svg(W, H, "Le sei fasi della pipeline del machine learning: dati, preparazione, divisione in training set e test set, addestramento sul training set, valutazione sul test set e utilizzo; se il risultato non basta, dalla valutazione si torna alla preparazione", '\n'.join(out))


if __name__ == '__main__':
    for nome, f in [('pipeline', pipeline)]:
        p = os.path.join(OUT, nome + '.svg')
        open(p, 'w', encoding='utf8').write(f())
        minidom.parse(p)    # XML valido
        print('ok', nome)
