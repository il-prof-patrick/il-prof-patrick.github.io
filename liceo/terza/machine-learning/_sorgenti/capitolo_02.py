# Capitolo 2 · I dati — scelte della pagina (il testo è quello di testi/cap-02.md).
# Filo: una tabella di esempi (i pinguini di Palmer) → di che tipo sono i dati e da dove arrivano → come si riassumono con pochi numeri
# → come si guardano prima di calcolare → quali difetti hanno e che danni fanno → come si preparano per l'algoritmo.
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rendi import *
configura(modulo='Machine learning')

ANIM = {
    'F2.2.1': anim_md(2, 'F2.2.1', 'f-cifra', '0 0 720 330',
                      'Una cifra «3» scritta a mano in una griglia di 8 per 8 pixel. Ogni pixel diventa un numero da 0 a 16; le otto righe della griglia si mettono in fila e formano una riga di 64 numeri; la riga entra in una tabella con altre righe uguali, e a destra una colonna riporta la cifra rappresentata.'),
    'F2.5.2': anim_md(2, 'F2.5.2', 'f-becco', '0 0 720 360',
                      'Diagramma a dispersione dei 342 pinguini con la lunghezza del becco in orizzontale e l’altezza del becco in verticale. Su tutti i pinguini la retta scende, con r uguale a meno 0,24. Colorando i punti per specie compaiono tre nuvole, e dentro ciascuna la retta sale: r vale 0,39, 0,65 e 0,64.'),
    'F2.6.1': anim_md(2, 'F2.6.1', 'f-difetti', '0 0 720 360',
                      'A sinistra una tabella con sei pinguini, a destra un diagramma pinna e massa con due specie separate da una retta. Uno alla volta si mostrano i sei difetti dei dati: celle vuote, rumore, un valore sbagliato, righe duplicate, una specie con pochi esempi, esempi presi da una sola isola. Ogni difetto sposta o rovina la retta.'),
    'F2.7.1': anim_md(2, 'F2.7.1', 'f-scala', '0 0 720 360',
                      'Tre pinguini A, B e C con pinna e massa. Nel piano con la stessa scala sui due assi C è tre volte più vicino ad A di B. Dividendo ogni colonna per la sua deviazione standard le distanze si ricalcolano: A–B vale 0,36 e A–C vale 1,14, quindi il più vicino diventa B.'),
}

SCHEMI = {
    'F2.1.3': schema_js(2, 'F2.1.3', 's-anatomia', '0 0 720 350',
                        'La tabella dei pinguini con cinque righe. Una riga è incorniciata e porta l’etichetta esempio, la colonna della massa è incorniciata e porta l’etichetta caratteristica. Le quattro colonne delle misure sono raccolte da una graffa con la scritta X, n righe per m colonne; la colonna della specie è staccata a destra e porta la scritta y, l’etichetta. Sulla cella 181 c’è x con indici 1 e 3.'),
    'F2.5.1': schema_js(2, 'F2.5.1', 's-anscombe', '0 0 720 320',
                        'Quattro piani cartesiani con i dati del quartetto di Anscombe e la stessa retta y uguale a 3 più 0,5 x: una nuvola allungata, un arco di parabola, dieci punti allineati con uno più in alto, dieci punti nella stessa colonna con uno solo lontano a destra. Sotto ciascuno: media di x 9, media di y 7,5, r uguale a 0,82.'),
    'F2.5.3': schema_js(2, 'F2.5.3', 's-boxplot', '0 0 720 345',
                        'Sopra l’istogramma della massa dei pinguini, sotto il box plot sulla stessa scala. La scatola va da Q1 3550 g a Q3 4750 g con la mediana a 4050 g e contiene la metà dei pinguini; i baffi arrivano al minimo 2700 g e al massimo 6300 g. Un valore oltre i baffi si disegna come punto isolato.'),
    'F2.7.2': schema_js(2, 'F2.7.2', 's-onehot', '0 0 720 285',
                        'Una colonna isola con le righe Torgersen, Biscoe, Dream, Biscoe diventa tre colonne isola_Biscoe, isola_Dream, isola_Torgersen. In ogni riga c’è un solo 1, nella colonna della categoria giusta, e gli altri valori sono 0.'),
}
WIDGET = {'F2.4.1': 'mediamediana', 'F2.4.2': 'correlazione'}

# le tre foto delle specie, affiancate, stanno tra il paragrafo che le nomina e la tabella
FOTO = {'F2.1.4': {'modo': 'coppia', 'n': 3}}

if __name__ == '__main__':
    OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(QUI, '..')
    capitolo(2, dict(ANIM=ANIM, SCHEMI=SCHEMI, FOTO=FOTO, ESE=True, IC={}, WIDGET=WIDGET), OUT)
