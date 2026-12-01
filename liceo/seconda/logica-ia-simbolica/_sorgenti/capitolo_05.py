# Capitolo 5 · La logica dei predicati — scelte della pagina (il testo è in testi/cap-05.md).
# Filo (25/11/2026): la logica proposizionale non vede dentro le frasi → la logica dei predicati, definita subito →
# il suo linguaggio (costanti, variabili, predicati e l'ordine degli argomenti) → formule aperte e connettivi come
# operazioni tra insiemi → interpretazioni e mondi: una base di conoscenza descrive un mondo.
# 25/11/2026 (Patrick): via dominio dal 5.2, formula atomica e arità, insieme di verità; le proprietà delle relazioni
# (riflessiva, simmetrica, transitiva) e il loro widget sono passati nel 9.4. Animazioni GSAP e schema infografica come il cap. 4.
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rendi import *
configura(modulo='Logica e IA simbolica')
import disegni_cap05 as D

ANIM = {
    'F5.1.1': anim_md(5, 'F5.1.1', 'f-blocchi', '0 0 960 380',
                      'Il ragionamento «Tutti gli abbonati entrano gratis; Anna è abbonata; quindi Anna entra gratis». Per la logica proposizionale sono tre blocchi chiusi p, q, r, senza legami. Aprendoli compaiono l’oggetto anna e i predicati Abbonato ed EntraGratis, in comune tra le frasi.'),
    'F5.4.2': anim_md(5, 'F5.4.2', 'f-insiemi', '0 0 960 500',
                      'Dodici studenti nella classe e due cerchi: O, porta gli occhiali, e C, gioca a calcio (con la maglia e il pallone). A ogni passo si accendono gli studenti che rendono vera una formula: O, C, intersezione, unione, complementare, differenza simmetrica e infine chi non è in nessuno dei due cerchi.'),
}
# schemi nello stile infografica della pipeline di ML: SVG in linea scritti da disegni_cap05.py (aria e scritte stanno lì)
def disegno(fid, id, f):
    return dict(id=id, titolo=virgolette(figura_md(5, fid)['titolo']), svg=f())
SCHEMI = {
    'F5.2.1': disegno('F5.2.1', 's-anatomia', D.anatomia),
    'F5.4.1': dict(html=forma('x è maggiore di 3|formula aperta', 'x = 7', '7 è maggiore di 3|proposizione: vera')),
}
WIDGET = {'F5.5.2': 'blocchi'}

IC = {
    "Che cos'è la logica dei predicati": 'search',
    'Costanti, variabili, predicati': 'shapes',
    'La formula aperta': 'square-dashed',
    'I connettivi come operazioni tra insiemi': 'blend',
    "L'interpretazione": 'globe',
    'Il mondo dei blocchi': 'box',
}

FOTO = {}

if __name__ == '__main__':
    OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(QUI, '..')
    capitolo(5, dict(ANIM=ANIM, SCHEMI=SCHEMI, FOTO=FOTO, IC=IC, ESE=True, WIDGET=WIDGET, GSAP=True), OUT)
