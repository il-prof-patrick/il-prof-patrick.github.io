# Disegni del capitolo 2 di Machine learning, nello stile della pipeline (disegni_cap01.py, di cui riusa gli aiuti).
# Uso: python disegni_cap02.py   (scrive garbage.svg, esplorare.svg e mancanti.svg accanto a questo script)
# esplorare.svg: dal 08/12/2026 sette fasi (scheda di Patrick), prima erano cinque passi; dal 08/12/2026 (sera) sei: contesto e struttura sono una fase sola.
import os
from xml.dom import minidom
from disegni_cap01 import OUT, NAVY, INK, MUTED, T, svg, banner, badge, ok, ingranaggio

COL = [('#dbeafe', '#93c5fd'), ('#dcfce7', '#86efac'), ('#ede9fe', '#c4b5fd'), ('#ffedd5', '#fdba74'), ('#ecfccb', '#bef264')]
AMB, VER, ROS, BLU = '#f59e0b', '#16a34a', '#dc2626', '#2563eb'


def punta(x, y, verso):
    """Punta di freccia con la cima in (x, y), verso destra ('d') o in basso ('g'): disegnata, perché i marker con id si perdono nella copia delle slide."""
    return (f'<path d="M{x} {y} l-16 -9 v18 z" fill="{NAVY}"/>' if verso == 'd' else f'<path d="M{x} {y} l-9 -16 h18 z" fill="{NAVY}"/>')


# ---------------------------------------------------------------- 2.5 garbage in, garbage out
def cestino(cx, cy, s=1.0):
    """Bidone della spazzatura con il coperchio, centrato in (cx, cy)."""
    w, h = 26 * s, 30 * s
    return (f'<rect x="{cx - w / 2 - 3 * s}" y="{cy - h / 2 - 7 * s}" width="{w + 6 * s}" height="{5 * s}" rx="{2 * s}" fill="{MUTED}"/>'
            f'<rect x="{cx - 5 * s}" y="{cy - h / 2 - 11 * s}" width="{10 * s}" height="{5 * s}" rx="{2 * s}" fill="{MUTED}"/>'
            f'<path d="M{cx - w / 2} {cy - h / 2} h{w} l{-3 * s} {h} h{-w + 6 * s} z" fill="#9ca3af"/>'
            + ''.join(f'<path d="M{cx + d * s} {cy - h / 2 + 5 * s} v{h - 10 * s}" stroke="#e5e7eb" stroke-width="{2.4 * s}" stroke-linecap="round"/>' for d in (-6, 0, 6)))


def garbage():
    W, H = 1240, 600
    out = [banner(W, 'Garbage in, garbage out', 520)]
    RIGHE = [(150, 'Dati puliti', VER, False), (380, 'Spazzatura dentro', ROS, True)]
    for (y, tit, col, sporco) in RIGHE:
        # i dati
        out.append(f'<rect x="30" y="{y}" width="330" height="190" rx="18" fill="{"#fef2f2" if sporco else "#f0fdf4"}" stroke="{"#fca5a5" if sporco else "#86efac"}" stroke-width="2"/>')
        out.append(T(195, y + 32, tit, 19, 700, col))
        if sporco: out.append(cestino(72, y + 25, .8))
        tx, ty = 60, y + 48
        out.append(f'<rect x="{tx}" y="{ty}" width="270" height="124" rx="6" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>'
                   f'<rect x="{tx + 1}" y="{ty + 1}" width="268" height="22" rx="5" fill="#e2e8f0"/>')
        for k, n in enumerate(['età', 'città', 'spesa (€)']): out.append(T(tx + 50 + k * 90, ty + 16, n, 12, 700, INK))
        if not sporco:
            R = [('23', 'Torino', '120', ''), ('31', 'Milano', '240', ''), ('27', 'Bari', '150', ''), ('35', 'Milano', '310', '')]
        else:
            R = [('23', 'Torino', '120', ''), ('', 'Roma', '85', 'vuoto'), ('310', 'MI', '240', 'rosso'), ('27', 'Bari', '150', 'doppio'), ('27', 'Bari', '150', 'doppio')]
        rh = 100 / len(R)
        for r, (e, c, s, tipo) in enumerate(R):
            yy = ty + 24 + r * rh
            if tipo == 'doppio': out.append(f'<rect x="{tx + 3}" y="{yy + 1}" width="264" height="{rh - 2}" rx="3" fill="#fde68a"/>')
            if tipo == 'vuoto': out.append(f'<rect x="{tx + 30}" y="{yy + 3}" width="40" height="{rh - 6}" rx="3" fill="none" stroke="{ROS}" stroke-width="1.6" stroke-dasharray="3 2"/>')
            ce = ROS if tipo == 'rosso' else MUTED
            out.append(T(tx + 50, yy + rh / 2 + 5, e, 13, 700 if tipo == 'rosso' else 400, ce) + T(tx + 140, yy + rh / 2 + 5, c, 13, 700 if c == 'MI' else 400, ROS if c == 'MI' else MUTED)
                       + T(tx + 230, yy + rh / 2 + 5, s, 13, 400, MUTED))
        # freccia verso l'algoritmo e dall'algoritmo alle previsioni
        out.append(f'<path d="M370 {y + 95} H496" stroke="{NAVY}" stroke-width="5"/><path d="M492 {y + 84} l18 11 l-18 11 z" fill="{NAVY}"/>')   # punta disegnata: i marker con id si perdono nella copia delle slide
        out.append(f'<path d="M732 {y + 95} H858" stroke="{NAVY}" stroke-width="5"/><path d="M854 {y + 84} l18 11 l-18 11 z" fill="{NAVY}"/>')   # punta disegnata: i marker con id si perdono nella copia delle slide
        # le previsioni
        out.append(f'<rect x="880" y="{y}" width="330" height="190" rx="18" fill="{"#fef2f2" if sporco else "#f0fdf4"}" stroke="{"#fca5a5" if sporco else "#86efac"}" stroke-width="2"/>')
        out.append(T(1045, y + 32, 'Spazzatura fuori' if sporco else 'Previsioni affidabili', 19, 700, col))
        if sporco: out.append(cestino(918, y + 25, .8))
        esiti = ['no', 'ok', 'no', 'no'] if sporco else ['ok', 'ok', 'ok', 'ok']
        for k, e in enumerate(esiti):
            yy = y + 66 + k * 30
            out.append(f'<use href="#s-{e}" x="912" y="{yy - 13}" width="20" height="20"/>'
                       f'<rect x="944" y="{yy - 8}" width="{[150, 120, 170, 110][k]}" height="10" rx="5" fill="{"#fecaca" if e == "no" else "#bbf7d0"}"/>')
    # l'algoritmo, uguale per le due righe
    out.append(f'<rect x="520" y="150" width="200" height="420" rx="22" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/>')
    out.append(T(620, 186, 'Lo stesso', 18, 700) + T(620, 208, 'algoritmo', 18, 700))
    out.append(ingranaggio(596, 342, 44, 10, 15) + ingranaggio(654, 292, 30, 8, 10) + ingranaggio(652, 398, 24, 7, 8))
    out.append(T(620, 520, 'impara da ciò', 14, 500, MUTED) + T(620, 540, 'che riceve', 14, 500, MUTED))
    return svg(W, H, "Garbage in, garbage out: lo stesso algoritmo riceve in alto dati puliti e produce previsioni affidabili; in basso riceve spazzatura, cioè dati con una cella vuota, un'età di 310 anni, la città scritta MI e una riga ripetuta, e produce spazzatura, previsioni quasi tutte sbagliate", chr(10).join(out))


# ---------------------------------------------------------------- 2.6 le sei fasi dell'esplorazione
def esplorare():
    W, H = 1320, 540
    C7 = COL + [('#fce7f3', '#f9a8d4'), ('#e0f2fe', '#7dd3fc')]
    C6 = [C7[0]] + C7[2:]
    TIT = [('Contesto, domanda', 'e struttura'), ('Controllo della', 'qualità dei dati'),
           ('Analisi', 'univariata'), ('Analisi bivariata', 'e multivariata'), ('Prime decisioni', 'sulla preparazione'), ('Sintesi', '')]
    SUB = [('Da dove vengono i dati,', 'che cosa prevedere, i tipi'), ('Mancanti, duplicati,', 'valori impossibili'),
           ('Una variabile', 'alla volta'), ('Le relazioni tra', 'variabili e target'), ('Che cosa sistemare,', 'tenere e creare'), ('Osservazioni e scelte', 'per iscritto')]
    TROVA = [['Il target', 'Tipi di colonna'], ['Celle vuote', 'Incoerenze'], ['Distribuzioni', 'Outlier'],
             ['Legami', 'Gruppi'], ['Rimedi scelti', 'Niente leakage'], ['Ipotesi', 'Scelte motivate']]
    out = [banner(W, 'Le sei fasi dell’esplorazione', 620)]
    cw, gap, y0, ch = 201, 16, 112, 408
    cxs = []
    for i in range(6):
        x = 17 + i * (cw + gap); cx = x + cw / 2; cxs.append(cx)
        f, s = C6[i]
        out.append(f'<rect x="{x}" y="{y0}" width="{cw}" height="{ch}" rx="18" fill="{f}" stroke="{s}" stroke-width="2"/>')
        out.append(badge(cx, y0 + 36, str(i + 1)))
        out.append(T(cx, y0 + 80, TIT[i][0], 16, 700) + (T(cx, y0 + 100, TIT[i][1], 16, 700) if TIT[i][1] else ''))
        out.append(T(cx, y0 + 128, SUB[i][0], 13, 400, MUTED) + T(cx, y0 + 146, SUB[i][1], 13, 400, MUTED))
        for k, voce in enumerate(TROVA[i]):
            out.append(ok(x + 22, y0 + 348 + k * 28, voce))
        if i < 5:
            out.append(f'<path d="M{x + cw + 3} {y0 + 220} l10 8 l-10 8 z" fill="{NAVY}"/>')
    iy = y0 + 240

    # 1 contesto e struttura: tabella con i tipi sotto l'intestazione, la colonna target in rosso
    c = cxs[0]; tx, ty = c - 68, iy - 66
    out.append(f'<rect x="{tx}" y="{ty}" width="136" height="122" rx="6" fill="#fff" stroke="{BLU}" stroke-width="2"/>'
               f'<rect x="{tx + 1}" y="{ty + 1}" width="134" height="36" rx="5" fill="#bfdbfe"/>'
               f'<rect x="{tx + 3}" y="{ty + 3}" width="42" height="116" rx="4" fill="#fee2e2"/><path d="M{tx} {ty + 37} h136" stroke="{BLU}" stroke-width="2"/>')
    for k, (nome, tipo) in enumerate([('specie', 'cat.'), ('pinna', 'num.'), ('massa', 'num.')]):
        xx = tx + 24 + k * 44
        out.append(T(xx, ty + 16, nome, 11, 700, ROS if k == 0 else INK) + T(xx, ty + 31, tipo, 10, 600, BLU))
    for r, riga in enumerate([('Adelia', '181', '3750'), ('papua', '217', '4900'), ('Adelia', '186', '3800'), ('antart.', '197', '3750')]):
        for k, v in enumerate(riga):
            out.append(T(tx + 24 + k * 44, ty + 56 + r * 20, v, 11, 400, MUTED))
    out.append(T(c, iy + 82, 'target = specie', 14, 700, ROS, extra=' font-family="Consolas,monospace"'))
    # 2 la qualità: foglio con le regole, una non rispettata
    c = cxs[1]; fx, fy = c - 72, iy - 62
    out.append(f'<rect x="{fx}" y="{fy}" width="144" height="122" rx="8" fill="#fff" stroke="#7c3aed" stroke-width="2"/>')
    for k, (reg, e) in enumerate([('massa > 0', 'ok'), ('nessun vuoto', 'no'), ('isola in elenco', 'ok')]):
        yy = fy + 32 + k * 34
        out.append(f'<use href="#s-{e}" x="{fx + 10}" y="{yy - 11}" width="18" height="18"/>' + T(fx + 34, yy + 3, reg, 12, 600, INK, 'start'))
    # 3 una variabile: istogramma a due gobbe e box plot
    c = cxs[2]; bx0, base = c - 66, iy + 14
    for k, h in enumerate([10, 24, 42, 30, 14, 12, 30, 40, 22, 8]):
        out.append(f'<rect x="{bx0 + k * 12.6}" y="{base - h * 1.5}" width="11" height="{h * 1.5}" rx="2" fill="#ea580c"/>')
    out.append(f'<path d="M{bx0 - 4} {base} h134" stroke="{MUTED}" stroke-width="1.5"/>')
    yb = base + 26
    out.append(f'<path d="M{bx0} {yb} h24 M{bx0 + 84} {yb} h26 M{bx0} {yb - 7} v14 M{bx0 + 110} {yb - 7} v14" stroke="{INK}" stroke-width="2"/>'
               f'<rect x="{bx0 + 24}" y="{yb - 10}" width="60" height="20" rx="2" fill="#ffedd5" stroke="{INK}" stroke-width="2"/>'
               f'<path d="M{bx0 + 52} {yb - 10} v20" stroke="{INK}" stroke-width="2.5"/>'
               f'<circle cx="{bx0 + 128}" cy="{yb}" r="4.5" fill="none" stroke="{ROS}" stroke-width="2"/>')
    # 4 due variabili: dispersione con due nuvole colorate
    c = cxs[3]; ox, oy = c - 66, iy + 44
    out.append(f'<path d="M{ox} {oy - 108} V{oy} H{ox + 136}" stroke="{MUTED}" stroke-width="1.8" fill="none"/>')
    for (px, py) in [(14, 22), (22, 30), (28, 20), (34, 36), (20, 40), (40, 28), (30, 46), (44, 42)]:
        out.append(f'<circle cx="{ox + px}" cy="{oy - py}" r="5" fill="{AMB}"/>')
    for (px, py) in [(80, 70), (90, 62), (96, 80), (104, 74), (114, 90), (88, 86), (108, 96), (120, 82)]:
        out.append(f'<circle cx="{ox + px}" cy="{oy - py}" r="5" fill="{VER}"/>')
    # 5 le decisioni: tre scelte in fila
    c = cxs[4]
    for k, s in enumerate(['riempi i vuoti', 'riscala', 'codifica']):
        yy = iy - 56 + k * 40
        out.append(f'<rect x="{c - 62}" y="{yy}" width="124" height="30" rx="15" fill="#fff" stroke="#65a30d" stroke-width="2"/>' + T(c, yy + 20, s, 13, 600, INK))
    # 6 la sintesi: un foglio di appunti con la matita
    c = cxs[5]; fx, fy = c - 52, iy - 66
    out.append(f'<rect x="{fx}" y="{fy}" width="104" height="128" rx="6" fill="#fff" stroke="#db2777" stroke-width="2"/>')
    for k, w in enumerate([76, 64, 80, 52, 70]):
        out.append(f'<path d="M{fx + 14} {fy + 24 + k * 20} h{w}" stroke="#9ca3af" stroke-width="3" stroke-linecap="round"/>')
    out.append(f'<g transform="translate({fx + 92},{fy + 96}) rotate(40)"><rect x="-5" y="-40" width="10" height="40" fill="{AMB}"/><path d="M-5 0 L0 10 L5 0 Z" fill="{INK}"/></g>')
    return svg(W, H, "Le sei fasi dell'esplorazione: contesto, domanda e struttura (il target, tipi di colonna), controllo della qualità dei dati (celle vuote, incoerenze), analisi univariata (distribuzioni, outlier), analisi bivariata e multivariata (legami, gruppi), prime decisioni sulla preparazione (rimedi scelti, niente data leakage), sintesi (ipotesi, scelte motivate)", '\n'.join(out))


# ---------------------------------------------------------------- 2.7 valori mancanti: che cosa fare?
def mancanti():
    W, H = 1240, 470
    out = [banner(W, 'Valori mancanti: che cosa fare?', 560)]
    # partenza
    out.append(f'<rect x="20" y="138" width="180" height="84" rx="16" fill="{NAVY}"/>' + T(110, 172, 'Una colonna ha', 16, 700, '#fff') + T(110, 194, 'celle vuote', 16, 700, '#fff'))
    # tre domande in fila: «no» a destra, «sì» in basso
    D = [('Mancano in poche righe,', 'e per caso?'), ('Nella colonna manca', 'quasi tutto?'), ('Il fatto che manchi', 'dice qualcosa?')]
    xs = [330, 590, 850]; yq = 180; dw = 106
    out.append(f'<path d="M202 {yq} H{xs[0] - dw - 12}" stroke="{NAVY}" stroke-width="4"/>' + punta(xs[0] - dw - 2, yq, 'd'))
    for k, (a, b) in enumerate(D):
        x = xs[k]
        out.append(f'<path d="M{x} {yq - 62} L{x + dw} {yq} L{x} {yq + 62} L{x - dw} {yq} Z" fill="#ffedd5" stroke="#fdba74" stroke-width="2"/>'
                   + T(x, yq - 4, a, 14, 700) + T(x, yq + 16, b, 14, 700))
        if k < 2:
            out.append(f'<path d="M{x + dw + 2} {yq} H{xs[k + 1] - dw - 14}" stroke="{NAVY}" stroke-width="4"/>' + punta(xs[k + 1] - dw - 4, yq, 'd') + T((x + xs[k + 1]) / 2, yq - 12, 'no', 15, 700, ROS))
        out.append(f'<path d="M{x} {yq + 64} V{yq + 124}" stroke="{NAVY}" stroke-width="4"/>' + punta(x, yq + 136, 'g') + T(x + 12, yq + 104, 'sì', 15, 700, VER, 'start'))
    out.append(f'<path d="M{xs[2] + dw + 2} {yq} H{1110} V{yq + 124}" stroke="{NAVY}" stroke-width="4" fill="none"/>' + punta(1110, yq + 136, 'g') + T(1010, yq - 12, 'no', 15, 700, ROS))
    # quattro rimedi
    R = [(xs[0], 'Elimina le righe', ['Si perde poco', 'e non si sbilancia niente'], 'Pinguini: 11 righe su 344'),
         (xs[1], 'Elimina la colonna', ['Non resta abbastanza', 'da cui imparare'], 'Un dato chiesto a pochi'),
         (xs[2], 'Imputa e segna', ['Mediana nella cella, e una', 'colonna «mancava»: 0 o 1'], 'Case: età vuote nelle più vecchie'),
         (1110, 'Imputa', ['Mediana per i numeri, categoria', 'più frequente per le categorie'], 'Strumento guasto per un giorno')]
    yr = yq + 140
    for (x, tit, righe, es) in R:
        out.append(f'<rect x="{x - 116}" y="{yr}" width="232" height="118" rx="16" fill="#dcfce7" stroke="#86efac" stroke-width="2"/>'
                   + T(x, yr + 32, tit, 18, 700) + T(x, yr + 60, righe[0], 13, 400, MUTED) + T(x, yr + 78, righe[1], 13, 400, MUTED))
        out.append(T(x, yr + 104, es, 12, 600, '#15803d', extra=' font-style="italic"'))
    return svg(W, H, "Valori mancanti, che cosa fare: se mancano in poche righe e per caso, si eliminano le righe; altrimenti, se nella colonna manca quasi tutto, si elimina la colonna; altrimenti, se il fatto che manchi dice qualcosa, si imputa e si aggiunge una colonna che segna dove mancava; se no, si imputa con la mediana o con la categoria più frequente", '\n'.join(out))


if __name__ == '__main__':
    for nome, f in [('garbage', garbage), ('esplorare', esplorare), ('mancanti', mancanti)]:
        p = os.path.join(OUT, nome + '.svg')
        open(p, 'w', encoding='utf8').write(f())
        minidom.parse(p)    # XML valido
        print('ok', nome)
