# Schemi del capitolo 4 (stile infografica: aiuti in disegni.py).
from disegni import *


# ---------------------------------------------------------------- 4.1 Roma e l'Italia
CARTINA = 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/Italy_location_map.svg/500px-Italy_location_map.svg.png'


def roma():
    W, H = 960, 500
    o = [banner(W, 'Che cosa basta e che cosa serve', 470)]
    # la cartina (Italy location map, Wikimedia Commons, NordNordWest: limiti 47,4–35,3 N e 6,2–19,0 E)
    X0, Y0, LW = 44, 110, 260
    LH = LW * 1294.52 / 1030.462
    o.append(scheda(24, 92, 300, 384, GRIGIO))
    o.append(f'<image href="{CARTINA}" x="{X0}" y="{Y0}" width="{LW}" height="{LH:.1f}" preserveAspectRatio="xMidYMid meet" referrerpolicy="no-referrer"/>')
    o.append(f'<rect x="{X0}" y="{Y0}" width="{LW}" height="{LH:.1f}" rx="4" fill="none" stroke="#cbd5e1"/>')

    def punto(lat, lon):
        return X0 + (lon - 6.2) / 12.8 * LW, Y0 + (47.4 - lat) / 12.1 * LH
    alone = ' stroke="#ffffff" stroke-width="4" paint-order="stroke" stroke-linejoin="round"'
    (rx, ry), (mx, my) = punto(41.9, 12.5), punto(45.46, 9.19)
    o.append(f'<circle cx="{mx:.1f}" cy="{my:.1f}" r="6" fill="#6b7280" stroke="#fff" stroke-width="2.5"/>' + T(mx + 11, my - 7, 'Milano', 16, 600, MUTED, 'start', alone))
    o.append(f'<circle cx="{rx:.1f}" cy="{ry:.1f}" r="8" fill="{BLU[2]}" stroke="#fff" stroke-width="3"/>' + T(rx + 13, ry + 6, 'Roma', 17, 700, BLU[3], 'start', alone))
    o.append(T(174, 462, 'cartina: Wikimedia Commons', 12, 500, '#6b7280'))
    # le due condizioni
    o.append(scheda(348, 92, 588, 118, BLU))
    o.append(pillola(452, 122, 'SUFFICIENTE', BLU, 160, 14, True))
    o.append(parti(372, 166, [('Essere a Roma è ', None), ('sufficiente', BLU[3]), (' per essere in Italia', None)], 19))
    o.append(voce(372, 196, 'se sei a Roma, sei per forza in Italia', True))
    o.append(scheda(348, 226, 588, 150, ARANCIO))
    o.append(pillola(448, 256, 'NECESSARIA', ARANCIO, 152, 14, True))
    o.append(parti(372, 300, [('Essere in Italia è ', None), ('necessario', ARANCIO[3]), (' per essere a Roma', None)], 19))
    o.append(voce(372, 330, 'non puoi essere a Roma senza essere in Italia', True))
    o.append(voce(372, 358, 'ma puoi essere in Italia senza essere a Roma: a Milano', False))
    # la formula: a sinistra della freccia ciò che basta, a destra ciò che serve
    o.append(f'<rect x="348" y="392" width="588" height="84" rx="18" fill="#ffffff" stroke="{NAVY}" stroke-width="2"/>')
    o.append(T(612, 434, 'Roma', 34, 800, BLU[3], 'end') + T(642, 432, '→', 32, 700, NAVY) + T(672, 434, 'Italia', 34, 800, ARANCIO[3], 'start'))
    o.append(T(570, 462, 'sufficiente', 15, 700, BLU[3]) + T(722, 462, 'necessaria', 15, 700, ARANCIO[3]))
    return svg(W, H, 'Cartina dell’Italia con Roma e Milano. Essere a Roma è sufficiente per essere in Italia; essere in Italia è necessario per essere a Roma, ma non basta: si può essere a Milano. In formula: Roma → Italia.', '\n'.join(o))


# ---------------------------------------------------------------- 4.2 il quadrato delle quattro frasi
def quadrato():
    W, H = 960, 690
    o = [banner(W, 'Le quattro frasi', 300)]

    def frase(x, y, nome, formula, righe, vera, perche=''):
        t = VERDE if vera else ROSSO
        o.append(scheda(x, y, 444, 132, t))
        o.append(T(x + 22, y + 32, nome, 14, 800, t[3], 'start', ' letter-spacing="1.5"'))
        lf = len(formula) * 11 + 30
        o.append(f'<rect x="{x + 422 - lf:.1f}" y="{y + 12}" width="{lf:.1f}" height="30" rx="15" fill="{NAVY}"/>' + T(x + 422 - lf / 2, y + 33, formula, 17, 700, '#ffffff'))
        for i, r in enumerate(righe):
            o.append(T(x + 22, y + 66 + i * 22, r, 17, 400, INK, 'start'))
        o.append(segno(x + 30, y + 112, vera) + T(x + 48, y + 117, 'vera' if vera else 'falsa', 16, 700, t[3], 'start'))
        if perche:
            o.append(T(x + 94, y + 117, '· ' + perche, 16, 500, MUTED, 'start'))
    frase(24, 92, 'ORIGINALE', 'p → q', ['«Se un animale è un gatto,', 'allora ha quattro zampe»'], True)
    frase(492, 92, 'INVERSA', 'q → p', ['«Se ha quattro zampe, è un gatto»'], False, 'un cane')
    frase(24, 240, 'CONTRARIA', '¬p → ¬q', ['«Se non è un gatto, non ha quattro zampe»'], False, 'un cane')
    frase(492, 240, 'CONTRONOMINALE', '¬q → ¬p', ['«Se non ha quattro zampe, non è un gatto»'], True)
    # originale ≡ contronominale: il gettone sta tra le due schede in diagonale
    o.append(f'<circle cx="480" cy="232" r="21" fill="{VERDE[2]}" stroke="#fff" stroke-width="4"/>' + T(480, 240, '≡', 24, 800, '#ffffff'))
    # la tavola con tutte e quattro le frasi
    R = [['F', 'F', 'V', 'V', 'V', 'V'], ['F', 'V', 'V', 'F', 'F', 'V'], ['V', 'F', 'F', 'V', 'V', 'F'], ['V', 'V', 'V', 'V', 'V', 'V']]
    L = [70, 70, 180, 180, 180, 180]
    X = [60]
    for l in L: X.append(X[-1] + l)
    y0, hh, h = 418, 40, 38
    nomi = ['originale', 'inversa', 'contraria', 'contronominale']
    for k, nm in enumerate(nomi):
        c = VERDE[3] if k in (0, 3) else ROSSO[3]
        o.append(T(X[k + 2] + 90, y0 - 12, nm, 16, 700, c))
    for k in (2, 5):    # colonne uguali: tinta verde
        o.append(f'<rect x="{X[k]}" y="{y0 + hh}" width="{L[k]}" height="{h * 4}" fill="{VERDE[0]}"/>')
    o.append(f'<rect x="{X[0]}" y="{y0}" width="{X[-1] - X[0]}" height="{hh}" rx="12" fill="{NAVY}"/><rect x="{X[0]}" y="{y0 + hh - 12}" width="{X[-1] - X[0]}" height="12" fill="{NAVY}"/>')
    for c, t in enumerate(['p', 'q', 'p → q', 'q → p', '¬p → ¬q', '¬q → ¬p']):
        o.append(T(X[c] + L[c] / 2, y0 + 26, t, 17, 700, '#ffffff'))
    for i, r in enumerate(R):
        y = y0 + hh + i * h
        if i: o.append(f'<path d="M{X[0]} {y} H{X[-1]}" stroke="#e5e7eb" stroke-width="1.5"/>')
        for c, v in enumerate(r):
            if c in (3, 4) and v != r[2]:   # dove inversa e contraria cambiano
                o.append(f'<rect x="{X[c] + 4}" y="{y + 4}" width="{L[c] - 8}" height="{h - 8}" rx="8" fill="{ROSSO[0]}" stroke="{ROSSO[1]}" stroke-width="2"/>')
            o.append(vf(X[c] + L[c] / 2, y + 25, v))
    for c in range(1, 6):
        o.append(f'<path d="M{X[c]} {y0 + hh} V{y0 + hh + 4 * h}" stroke="#e5e7eb" stroke-width="1.5"/>')
    o.append(f'<rect x="{X[0]}" y="{y0}" width="{X[-1] - X[0]}" height="{hh + 4 * h}" rx="12" fill="none" stroke="#cbd5e1" stroke-width="2"/>')
    o.append(voce(170, 644, 'originale e contronominale: stessa colonna, sono equivalenti', True))
    o.append(voce(170, 672, 'inversa e contraria: la colonna cambia in due righe, non dicono la stessa cosa', False))
    return svg(W, H, 'Le quattro frasi da «se un animale è un gatto, ha quattro zampe»: originale vera, inversa falsa (un cane), contraria falsa (un cane), contronominale vera. Nella tavola p → q e ¬q → ¬p hanno la stessa colonna: sono equivalenti; q → p e ¬p → ¬q hanno una colonna diversa.', '\n'.join(o))


# ---------------------------------------------------------------- 4.3 la conseguenza logica nella tavola
def tavola_argomento(stampo, col, val, aria):
    """Tavola con p, q, due premesse e la conclusione. Contano solo le righe con le premesse vere:
    verdi se la conclusione è vera, rosse (controesempio) se è falsa; le altre spente."""
    W, H = 960, 372
    o = [banner(W, stampo, 340, 26)]
    L = [72, 72, 150, 150, 160]
    X = [64]
    for l in L: X.append(X[-1] + l)
    y0, hh, h = 136, 42, 46
    # sopra le colonne: premesse e conclusione
    o.append(pillola((X[2] + X[4]) / 2, 108, 'premesse', BLU, X[4] - X[2] - 16))
    o.append(pillola((X[4] + X[5]) / 2, 108, 'conclusione', VIOLA, L[4] - 16))
    o.append(f'<rect x="{X[0]}" y="{y0}" width="{X[-1] - X[0]}" height="{hh}" rx="12" fill="{NAVY}"/><rect x="{X[0]}" y="{y0 + hh - 12}" width="{X[-1] - X[0]}" height="12" fill="{NAVY}"/>')
    for c, t in enumerate(['p', 'q'] + col):
        o.append(T(X[c] + L[c] / 2, y0 + 28, t, 18, 700, '#ffffff'))
    for c in range(1, 5):     # righe delle colonne sotto le evidenze delle righe
        o.append(f'<path d="M{X[c]} {y0 + hh} V{y0 + hh + 4 * h}" stroke="#e5e7eb" stroke-width="1.5"/>')
    R = [(p, q, *val(p, q)) for p, q in [(0, 0), (0, 1), (1, 0), (1, 1)]]
    for i, r in enumerate(R):
        y = y0 + hh + i * h
        conta, ok = r[2] and r[3], r[4]
        if i: o.append(f'<path d="M{X[0]} {y} H{X[-1]}" stroke="#e5e7eb" stroke-width="1.5"/>')
        if conta:
            t = VERDE if ok else ROSSO
            o.append(f'<rect x="{X[0] + 4}" y="{y + 4}" width="{X[-1] - X[0] - 8}" height="{h - 8}" rx="10" fill="{t[0]}" stroke="{t[2]}" stroke-width="2.5"/>')
            o.append(segno(X[-1] + 44, y + h / 2, ok, 12) + T(X[-1] + 66, y + h / 2 + 6, 'conclusione vera' if ok else 'controesempio', 17, 700, t[3], 'start'))
        else:
            o.append(T(X[-1] + 32, y + h / 2 + 6, 'premesse non tutte vere', 16, 500, '#6b7280', 'start'))
        for c, v in enumerate(r):
            o.append(vf(X[c] + L[c] / 2, y + 30, 'V' if v else 'F', not conta))
    o.append(f'<path d="M{X[4]} {y0} V{y0 + hh + 4 * h}" stroke="{NAVY}" stroke-width="3"/>')   # premesse | conclusione
    o.append(f'<rect x="{X[0]}" y="{y0}" width="{X[-1] - X[0]}" height="{hh + 4 * h}" rx="12" fill="none" stroke="#cbd5e1" stroke-width="2"/>')
    return svg(W, H, aria, '\n'.join(o))


def mp():
    return tavola_argomento('p → q,  p  ∴  q', ['p → q', 'p', 'q'], lambda p, q: (not p or q, p, q),
                            'Tavola con le colonne p, q, le premesse p → q e p e la conclusione q. Le premesse sono vere insieme solo nella quarta riga, p vero e q vero, e lì anche la conclusione q è vera; le altre righe non contano.')


def contro():
    return tavola_argomento('p → q,  q  ∴  p', ['p → q', 'q', 'p'], lambda p, q: (not p or q, q, p),
                            'Tavola con le colonne p, q, le premesse p → q e q e la conclusione p. Le premesse sono vere insieme nella seconda e nella quarta riga; nella seconda, p falso e q vero, la conclusione p è falsa: è un controesempio.')


def dsill():
    return tavola_argomento('p ∨ q,  ¬p  ∴  q', ['p ∨ q', '¬p', 'q'], lambda p, q: (p or q, not p, q),
                            'Tavola con le colonne p, q, le premesse p ∨ q e ¬p e la conclusione q. Le premesse sono vere insieme solo nella seconda riga, p falso e q vero, e lì anche la conclusione q è vera.')


if __name__ == '__main__':      # prova: scrive gli svg nella cartella indicata, per guardarli
    import sys, os
    out = sys.argv[1] if len(sys.argv) > 1 else '.'
    for f in (roma, quadrato, mp, contro, dsill):
        open(os.path.join(out, f.__name__ + '.svg'), 'w', encoding='utf8').write(f())
    s = mp()
    assert s.count('>controesempio<') == 0 and s.count('>conclusione vera<') == 1
    assert contro().count('>controesempio<') == 1
