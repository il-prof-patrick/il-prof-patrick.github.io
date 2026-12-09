# Genera i due disegni modello in stile infografica (colori fissi, sfondo bianco proprio).
# Uso: python disegni.py <cartella di uscita>
import math, sys, os

OUT = sys.argv[1]
NAVY, INK, MUTED = '#1e2a4a', '#111827', '#374151'
FONT = "font-family:Inter,'Segoe UI',system-ui,sans-serif"


def T(x, y, s, size=14, w=400, fill=INK, anchor='middle', extra=''):
    return f'<text x="{x}" y="{y}" font-size="{size}" font-weight="{w}" fill="{fill}" text-anchor="{anchor}"{extra}>{s}</text>'


DEFS = f'''<defs>
<linearGradient id="g-blu" x1="0" x2="1"><stop offset="0" stop-color="#60a5fa"/><stop offset="1" stop-color="#1d4ed8"/></linearGradient>
<linearGradient id="g-blu-v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#60a5fa"/><stop offset="1" stop-color="#1d4ed8"/></linearGradient>
<linearGradient id="g-ingr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#475569"/><stop offset="1" stop-color="#1e293b"/></linearGradient>
<marker id="m-punta" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="{NAVY}"/></marker>
<symbol id="s-ok" viewBox="-10 -10 20 20"><circle r="9" fill="#22c55e"/><path d="M-4.5 0.5 l3 3 l6 -6.5" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="s-gatto" viewBox="-16 -16 32 32">
  <path d="M-11 -2 L-10 -14 L-3 -9 Z M11 -2 L10 -14 L3 -9 Z" fill="#94a3b8"/>
  <path d="M-9 -4 L-8.6 -11 L-5 -8.5 Z M9 -4 L8.6 -11 L5 -8.5 Z" fill="#fda4af"/>
  <circle cx="0" cy="1" r="11" fill="#94a3b8"/>
  <ellipse cx="-4" cy="-1" rx="1.8" ry="2.4" fill="#14532d"/><ellipse cx="4" cy="-1" rx="1.8" ry="2.4" fill="#14532d"/>
  <path d="M-1.8 3 h3.6 l-1.8 2.2 z" fill="#f472b6"/>
  <path d="M-3 5 l-8 -1 M-3 6.5 l-8 1.5 M3 5 l8 -1 M3 6.5 l8 1.5" stroke="#334155" stroke-width="0.8"/>
</symbol>
<symbol id="s-cane" viewBox="-16 -16 32 32">
  <circle cx="0" cy="0" r="10.5" fill="#f59e0b"/>
  <ellipse cx="-10.5" cy="1" rx="4.6" ry="9" fill="#92400e" transform="rotate(16 -10.5 1)"/>
  <ellipse cx="10.5" cy="1" rx="4.6" ry="9" fill="#92400e" transform="rotate(-16 10.5 1)"/>
  <ellipse cx="0" cy="5" rx="6" ry="4.6" fill="#fde68a"/>
  <circle cx="-4" cy="-2.5" r="1.7" fill="#1f2937"/><circle cx="4" cy="-2.5" r="1.7" fill="#1f2937"/>
  <ellipse cx="0" cy="3" rx="2.4" ry="1.7" fill="#1f2937"/>
</symbol>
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


# ---------------------------------------------------------------- 1. pipeline
def pipeline():
    W, H = 1240, 625
    COL = [('#dbeafe', '#93c5fd'), ('#dcfce7', '#86efac'), ('#ede9fe', '#c4b5fd'),
           ('#ffedd5', '#fdba74'), ('#ecfccb', '#bef264'), ('#f3e8ff', '#d8b4fe')]
    TIT = ['Dati', 'Preparazione', 'Divisione', 'Addestramento', 'Valutazione', 'Uso']
    SUB = [('Raccolta degli esempi', 'con la loro etichetta'), ('Pulizia e scelta', 'delle caratteristiche'),
           ('Tre gruppi di dati', 'tenuti separati'), ('Il modello impara', 'dagli esempi'),
           ('Misura le prestazioni', 'sui dati di test'), ('Previsioni', 'su dati nuovi')]
    LISTE = [['Foto e misure', 'Etichetta giusta', 'Tanti esempi'], ['Valori mancanti', 'Dati duplicati', 'Caratteristiche'],
             None, ['Prova e corregge', 'Errori in calo'], ['Accuratezza', 'Precisione', 'Richiamo'],
             ['Riconoscere foto', 'Fare previsioni', 'Dare consigli']]
    out = [banner(W, 'La pipeline di un modello di machine learning', 760)]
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
                out.append(ok(x + 20, y0 + 290 + k * 28, voce))
        if i < 5:
            out.append(f'<path d="M{x + cw + 7} {y0 + 205} h{gap - 16}" stroke="{NAVY}" stroke-width="4" marker-end="url(#m-punta)"/>')
    iy = y0 + 205  # centro delle icone

    # 1 archivio di dati, foglio, foto con gatto
    c = cxs[0] - 28
    for k in range(3):
        yy = iy - 48 + k * 22
        out.append(f'<path d="M{c - 30} {yy} v16 a30 9 0 0 0 60 0 v-16" fill="url(#g-blu)"/>')
        out.append(f'<ellipse cx="{c}" cy="{yy}" rx="30" ry="9" fill="#93c5fd"/>')
    out.append(f'<path d="M{c + 38} {iy - 62} h24 l10 10 v38 h-34 z" fill="#fff" stroke="#2563eb" stroke-width="2"/>'
               f'<path d="M{c + 44} {iy - 44} h22 M{c + 44} {iy - 36} h22 M{c + 44} {iy - 28} h16" stroke="#2563eb" stroke-width="2"/>')
    out.append(f'<rect x="{cxs[0] + 6}" y="{iy - 10}" width="54" height="42" rx="5" fill="url(#g-blu-v)"/>'
               f'<rect x="{cxs[0] + 11}" y="{iy - 5}" width="44" height="32" rx="3" fill="#eff6ff"/>'
               f'<use href="#s-gatto" x="{cxs[0] + 19}" y="{iy - 5}" width="28" height="28"/>')

    # 2 tabella con una riga incompleta barrata
    c = cxs[1]
    tx, ty = c - 55, iy - 52
    out.append(f'<rect x="{tx}" y="{ty}" width="110" height="100" rx="6" fill="#fff" stroke="#16a34a" stroke-width="2"/>'
               f'<rect x="{tx + 1}" y="{ty + 1}" width="108" height="19" rx="5" fill="#bbf7d0"/>'
               f'<path d="M{tx} {ty + 20} h110" stroke="#16a34a" stroke-width="2"/>')
    righe = [('peso', 'muso', 'classe'), ('4,2', '3,0', 'gatto'), ('9,0', '6,5', 'cane'), ('?', '2,8', 'gatto'), ('5,0', '2,5', 'gatto')]
    for k, (a, b, cl) in enumerate(righe):
        yy = ty + 15 + k * 20
        w = 600 if k == 0 else 400
        out.append(T(tx + 18, yy, a, 11, w, MUTED) + T(tx + 52, yy, b, 11, w, MUTED) + T(tx + 88, yy, cl, 11, w, MUTED))
        if k:
            out.append(f'<path d="M{tx} {ty + 20 + k * 20} h110" stroke="#d1fae5"/>')
    out.append(f'<path d="M{tx + 4} {ty + 71} h102" stroke="#dc2626" stroke-width="2.5"/>')

    # 3 torta 70 / 15 / 15 con legenda
    c = cxs[2]
    r = 50
    out.append(fetta(c, iy - 2, r, 0, 252, '#3b82f6') + fetta(c, iy - 2, r, 252, 306, '#f59e0b') + fetta(c, iy - 2, r, 306, 360, '#22c55e'))
    for a, testo, size in [(126, '70%', 16), (279, '15%', 12), (333, '15%', 12)]:
        lx = c + 0.6 * r * math.cos(math.radians(a - 90))
        ly = iy - 2 + 0.6 * r * math.sin(math.radians(a - 90))
        out.append(T(f'{lx:.1f}', f'{ly + size * 0.36:.1f}', testo, size, 700, '#fff'))
    for k, (voce, col) in enumerate([('Addestramento', '#3b82f6'), ('Validazione', '#f59e0b'), ('Test', '#22c55e')]):
        yy = y0 + 290 + k * 28
        out.append(f'<circle cx="{c - 58}" cy="{yy - 5}" r="7" fill="{col}"/>' + T(c - 44, yy, voce, 14, 500, MUTED, 'start'))

    # 4 ingranaggi
    c = cxs[3]
    out.append(ingranaggio(c - 18, iy + 10, 36, 9, 13) + ingranaggio(c + 30, iy - 28, 26, 8, 9) + ingranaggio(c + 30, iy + 40, 20, 7, 7))

    # 5 grafico a barre crescente
    c = cxs[4]
    bx = c - 60
    for k, hh in enumerate([22, 36, 52, 70, 88]):
        out.append(f'<rect x="{bx + k * 25}" y="{iy + 42 - hh}" width="18" height="{hh}" rx="2" fill="url(#g-blu-v)"/>')
    out.append(f'<path d="M{bx - 6} {iy + 44} h130" stroke="{NAVY}" stroke-width="3"/>')

    # 6 telefono che riconosce il gatto
    c = cxs[5]
    out.append(f'<rect x="{c - 32}" y="{iy - 62}" width="64" height="116" rx="12" fill="{NAVY}"/>'
               f'<rect x="{c - 26}" y="{iy - 52}" width="52" height="94" rx="5" fill="#fff"/>'
               f'<use href="#s-gatto" x="{c - 17}" y="{iy - 46}" width="34" height="34"/>'
               + T(c, iy + 6, 'gatto', 13, 700)
               + f'<rect x="{c - 19}" y="{iy + 14}" width="38" height="18" rx="9" fill="#dcfce7"/>' + T(c, iy + 27, '94%', 11, 700, '#15803d'))

    # ritorno: dalla valutazione all'addestramento
    yb = y0 + ch
    px0, px1 = cxs[3] + 26, cxs[4] - 26
    out.append(f'<path d="M{cxs[4]} {yb + 2} V{yb + 50} Q{cxs[4]} {yb + 72} {px1} {yb + 72}" stroke="{NAVY}" stroke-width="3" fill="none"/>')
    out.append(f'<path d="M{px0} {yb + 72} Q{cxs[3]} {yb + 72} {cxs[3]} {yb + 50} V{yb + 12}" stroke="{NAVY}" stroke-width="3" fill="none" marker-end="url(#m-punta)"/>')
    out.append(f'<rect x="{px0}" y="{yb + 45}" width="{px1 - px0}" height="54" rx="14" fill="#ffedd5" stroke="#fdba74" stroke-width="2"/>'
               + T((px0 + px1) / 2, yb + 68, 'Si regolano', 15, 700) + T((px0 + px1) / 2, yb + 87, 'i parametri', 15, 700))
    return svg(W, H, "Le sei fasi di un progetto di machine learning: dati, preparazione, divisione, addestramento, valutazione e uso, con il ritorno dalla valutazione all'addestramento", '\n'.join(out))


# ---------------------------------------------------------------- 2. cani e gatti
def cani_gatti():
    W, H = 1240, 640

    def X(p):            # peso 0–15 kg
        return 130 + 40 * p

    def Y(m):            # muso 0–10 cm
        return 540 - 38 * m

    def linea(p):        # confine di decisione
        return 4.6 - 0.05 * p

    out = [banner(W, 'Classificare cani e gatti', 470)]
    out.append('<rect x="20" y="115" width="790" height="505" rx="18" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>')
    out.append(f'<polygon points="{X(0)},{Y(10)} {X(15)},{Y(10)} {X(15)},{Y(linea(15)):.1f} {X(0)},{Y(linea(0)):.1f}" fill="#ffedd5"/>')
    out.append(f'<polygon points="{X(0)},{Y(linea(0)):.1f} {X(15)},{Y(linea(15)):.1f} {X(15)},{Y(0)} {X(0)},{Y(0)}" fill="#dbeafe"/>')
    for p in range(0, 16, 3):
        out.append(f'<path d="M{X(p)} {Y(0)} V{Y(10)}" stroke="#fff" stroke-width="1.5"/>' + T(X(p), Y(0) + 24, p, 14, 500, MUTED))
    for m in range(0, 11, 2):
        out.append(f'<path d="M{X(0)} {Y(m)} H{X(15)}" stroke="#fff" stroke-width="1.5"/>' + T(X(0) - 12, Y(m) + 5, m, 14, 500, MUTED, 'end'))
    out.append(f'<path d="M{X(0)} {Y(10)} V{Y(0)} H{X(15)}" stroke="{NAVY}" stroke-width="2.5" fill="none"/>')
    out.append(T((X(0) + X(15)) / 2, 605, 'Peso (kg)', 16, 600))
    out.append(T(62, Y(5), 'Lunghezza del muso (cm)', 16, 600, INK, 'middle', f' transform="rotate(-90 62 {Y(5)})"'))
    out.append(T(X(15) - 12, Y(10) + 26, 'zona dei cani', 16, 700, '#b45309', 'end')
               + T(X(15) - 12, Y(0) - 14, 'zona dei gatti', 16, 700, '#1d4ed8', 'end'))
    out.append(f'<path d="M{X(0)} {Y(linea(0)):.1f} L{X(15)} {Y(linea(15)):.1f}" stroke="{NAVY}" stroke-width="3.5" stroke-dasharray="10 7"/>')
    out.append(T(X(15) - 12, Y(linea(15)) + 24, 'confine di decisione', 14, 700, NAVY, 'end'))
    gatti = [(3.5, 2.5), (4.2, 3), (5, 2.5), (3, 2), (4.8, 3.5), (5.5, 3.2), (3.8, 3.8), (6, 2.6)]
    cani = [(7, 5.5), (9, 6.5), (12, 7.5), (5.5, 6), (10, 8.5), (13.5, 6.8), (8, 8), (11, 5.2), (6.5, 7.2)]
    for p, m in gatti:
        assert m < linea(p), (p, m)
    for p, m in cani:
        assert m > linea(p), (p, m)
    punti = [(q, 's-gatto', '#3b82f6') for q in gatti] + [(q, 's-cane', '#f59e0b') for q in cani]
    for (p, m), sym, col in punti:
        out.append(f'<circle cx="{X(p)}" cy="{Y(m):.1f}" r="15" fill="#fff" stroke="{col}" stroke-width="2.5"/>'
                   f'<use href="#{sym}" x="{X(p) - 12}" y="{Y(m) - 12:.1f}" width="24" height="24"/>')
    assert 3.6 < linea(7)  # l'animale nuovo cade dalla parte dei gatti
    nx, ny = X(7), Y(3.6)
    out.append(f'<circle cx="{nx}" cy="{ny:.1f}" r="17" fill="{NAVY}"/>' + T(nx, ny + 7, '?', 20, 700, '#fff'))

    def scheda(y, h, f, s, n, tit, righe):
        r = [f'<rect x="835" y="{y}" width="385" height="{h}" rx="18" fill="{f}" stroke="{s}" stroke-width="2"/>',
             badge(872, y + 36, n), T(902, y + 43, tit, 20, 700, INK, 'start')]
        for k, t in enumerate(righe):
            r.append(T(857, y + 78 + k * 22, t, 15, 400, MUTED, 'start'))
        return r

    out += scheda(115, 150, '#dbeafe', '#93c5fd', '1', 'Gli esempi', ['Ogni animale è un punto con due', 'caratteristiche: peso e muso.'])
    out.append('<circle cx="872" cy="237" r="15" fill="#fff" stroke="#3b82f6" stroke-width="2.5"/><use href="#s-gatto" x="860" y="225" width="24" height="24"/>'
               + T(896, 243, 'gatto', 15, 600, INK, 'start'))
    out.append('<circle cx="980" cy="237" r="15" fill="#fff" stroke="#f59e0b" stroke-width="2.5"/><use href="#s-cane" x="968" y="225" width="24" height="24"/>'
               + T(1004, 243, 'cane', 15, 600, INK, 'start'))
    out += scheda(280, 140, '#ede9fe', '#c4b5fd', '2', 'Il confine', ['Il modello impara dagli esempi', 'la linea che separa i gatti', 'dai cani.'])
    out += scheda(435, 185, '#dcfce7', '#86efac', '3', 'Un animale nuovo', ['7 kg, muso di 3,6 cm: il punto', 'cade dalla parte dei gatti.'])
    out.append('<rect x="857" y="557" width="240" height="44" rx="22" fill="#fff" stroke="#22c55e" stroke-width="2"/>'
               '<use href="#s-gatto" x="866" y="563" width="32" height="32"/>' + T(906, 586, 'Previsione: gatto', 17, 700, '#15803d', 'start'))
    return svg(W, H, 'Grafico con peso e lunghezza del muso: i gatti stanno in basso, i cani in alto, una linea li separa e un animale nuovo di 7 kg viene classificato come gatto', '\n'.join(out))


for nome, f in [('pipeline-ml', pipeline), ('classificazione-cani-gatti', cani_gatti)]:
    open(os.path.join(OUT, nome + '.svg'), 'w', encoding='utf8').write(f())
    print('ok', nome)
