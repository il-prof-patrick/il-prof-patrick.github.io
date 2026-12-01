# Schemi del capitolo 5 (stile infografica: aiuti in disegni.py), dal 25/11/2026 come il cap. 4.
from disegni import *


# ---------------------------------------------------------------- 5.2 il predicato e i suoi argomenti
def anatomia():
    W, H = 960, 400
    o = [banner(W, 'Il predicato e i suoi argomenti', 470)]
    # la formula a tessere: predicato (arancio), parentesi e virgola, argomenti (blu) con il loro numero
    pezzi = [('Genitore', ARANCIO, 270), ('(', None, 34), ('anna', BLU, 190), (',', None, 34), ('marco', BLU, 210), (')', None, 34)]
    x = (W - sum(p[2] for p in pezzi) - 16 * 5) / 2
    y, h, cx = 168, 86, []
    for t, tinta, w in pezzi:
        if tinta:
            o.append(scheda(x, y, w, h, tinta, 2.5) + T(x + w / 2, y + 58, t, 42, 800, tinta[3]))
        else:
            o.append(T(x + w / 2, y + 58, t, 44, 700, NAVY))
        cx.append((x, x + w))
        x += w + 16
    # sopra il predicato la sua etichetta; sopra gli argomenti una graffa con l'etichetta e i numeri 1 e 2
    g0, g1 = cx[0]
    o.append(pillola((g0 + g1) / 2, 132, 'PREDICATO', ARANCIO, 170, 15, True))
    a0, a1 = cx[2][0], cx[4][1]
    o.append(f'<path d="M{a0 + 10:g} 140 V126 H{a1 - 10:g} V140" fill="none" stroke="{BLU[2]}" stroke-width="3" stroke-linejoin="round"/>')
    o.append(pillola((a0 + a1) / 2, 104, 'ARGOMENTI', BLU, 170, 15, True))
    for k, n in ((2, '1'), (4, '2')):
        m = sum(cx[k]) / 2
        o.append(f'<circle cx="{m:g}" cy="{y:g}" r="16" fill="{BLU[2]}" stroke="#ffffff" stroke-width="3"/>' + T(m, y + 6, n, 17, 800, '#ffffff'))
    # sotto, come si legge: le stesse tinte collegano le parole ai pezzi della formula
    o.append(scheda(180, 290, 600, 88, GRIGIO))
    o.append(T(480, 318, 'SI LEGGE', 13, 800, GRIGIO[2], 'middle', ' letter-spacing="1.5"'))
    o.append(parti(480, 356, [('«', None), ('Anna', BLU[3]), (' è ', None), ('genitore', ARANCIO[3]), (' di ', None), ('Marco', BLU[3]), ('»', None)], 26, 'middle'))
    return svg(W, H, 'La formula Genitore(anna, marco): Genitore è il predicato, anna e marco sono gli argomenti 1 e 2. Si legge: Anna è genitore di Marco.', '\n'.join(o))
