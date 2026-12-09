# Capitolo 2 · I dati — scelte della pagina (il testo è quello di testi/cap-02.md).
# Filo: una tabella di esempi (i pinguini di Palmer) → di che tipo sono i dati e da dove arrivano → come si riassumono con pochi numeri
# → quali problemi possono avere e che danni fanno → come si esplorano per trovarli (sei fasi) → come si sistemano (e si riesplora).
# 08/12/2026: 2.5–2.7 riordinati: qualità (sette problemi, ognuno con la sua figura) → esplorazione → rimedi.
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rendi import *
configura(modulo='Machine learning')

ANIM = {
    'F2.2.1': anim_md(2, 'F2.2.1', 'f-cifra', '0 0 720 330',
                      'Una cifra «3» scritta a mano in una griglia di 8 per 8 pixel. Ogni pixel diventa un numero da 0 a 16; le otto righe della griglia si mettono in fila e formano una riga di 64 numeri; la riga entra in una tabella con altre righe uguali, e a destra una colonna riporta la cifra rappresentata.'),
    'F2.5.2': anim_md(2, 'F2.5.2', 'f-becco', '0 0 720 360',
                      'Diagramma a dispersione dei 342 pinguini con la lunghezza del becco in orizzontale e l’altezza del becco in verticale. Su tutti i pinguini la retta scende, con r uguale a meno 0,24. Colorando i punti per specie compaiono tre nuvole, e dentro ciascuna la retta sale: r vale 0,39, 0,65 e 0,64.'),
    'F2.5.6': anim_md(2, 'F2.5.6', 'f-outlier', '0 0 720 340',
                      'Diagramma a dispersione con altezza in metri e peso in chili di dodici persone, con la retta del modello che segue i punti e l’altezza media 1,73 m. Una persona alta 1,70 m viene scritta 17: l’asse orizzontale passa da 1,5–2 m a 0–18 m, gli altri punti si schiacciano a sinistra e la media diventa 3,01 m; poi la retta si ricalcola e diventa quasi piatta. Infine il 17 torna 1,70 e compaiono due outlier sensati, un cestista di 2,05 m e una persona di 1,62 m che pesa 95 kg: la retta si sposta di poco e la media diventa 1,75 m.'),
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
    'F2.5.4': schema_js(2, 'F2.5.4', 's-mancanti', '0 0 720 320',
                        'Tabella di otto clienti con cliente, età, città e spesa. Tre celle dell’età sono vuote e tratteggiate, con dentro in grigio l’età vera che nessuno ha scritto: 68, 74, 66. A destra le celle vuote per colonna: solo l’età, 3 su 8. Sotto, età media delle righe complete 29 anni contro età media di tutti i clienti 44 anni.'),
    'F2.5.5': schema_js(2, 'F2.5.5', 's-rumore', '0 0 720 320',
                        'Due diagrammi a dispersione di gatti e cani, peso e altezza. A sinistra, con misure ed etichette giuste, due nuvole separate da una retta. A destra, con il rumore, i punti spostati di poco a caso e due etichette sbagliate cerchiate in rosso: le nuvole si mescolano in una fascia dove il confine non è più chiaro.'),
    'F2.5.7': schema_js(2, 'F2.5.7', 's-duplicati', '0 0 720 320',
                        'Tabella degli ordini con l’ordine 1043 di Verdi, 40 euro, ripetuto due volte. Le righe si dividono tra dati di addestramento e dati di prova: una copia dell’ordine 1043 finisce in ciascuno, e nella prova il modello risponde giusto perché l’aveva già visto.'),
    'F2.5.8': schema_js(2, 'F2.5.8', 's-incoerenze', '0 0 720 340',
                        'Due riquadri. Formati diversi: diagramma a barre dei valori distinti della colonna città, Milano 52, milano 9, MI 6, Roma 47, Torino 30, con le tre barre di Milano unite da una graffa, la stessa città con 67 clienti; sotto, un peso di 3,1 in mezzo a pesi in grammi, chili e non grammi. Valori che si contraddicono: nascita 12/05/2009 e iscrizione 03/09/2004, iscritto prima di nascere, anche se ogni data da sola è normale.'),
    'F2.5.9': schema_js(2, 'F2.5.9', 's-sbilanciati', '0 0 720 300',
                        'Diagramma a barre delle due categorie: regolare 999 700, frode 300, una barra così bassa che non si vede. A destra molti pagamenti regolari in verde e tre frodi in rosso; tutta l’area è assegnata a regolare e le tre frodi, cerchiate, sono sbagliate perché costano poco.'),
    'F2.5.10': schema_js(2, 'F2.5.10', 's-bias', '0 0 720 280',
                         'Tre righe per pelle chiara, media e scura. Nei casi veri tre barre quasi uguali; nelle foto raccolte una barra lunghissima per la pelle chiara, corta per la media, cortissima per la scura. Il modello riconosce la pelle chiara e sbaglia spesso sulle altre due.'),
    'F2.5.11': dict(id='d-garbage', titolo='Garbage in, garbage out'),          # disegno: _brainstorming/disegni/machine-learning/garbage.svg
    'F2.6.4': dict(id='d-esplorare', titolo='Le sei fasi dell’esplorazione'),     # disegno: _brainstorming/disegni/machine-learning/esplorare.svg
    'F2.7.3': dict(id='d-mancanti', titolo='Valori mancanti: che cosa fare?'),        # disegno: _brainstorming/disegni/machine-learning/mancanti.svg
    'F2.7.4': dict(html=forma('Esplorare|si trovano i problemi', 'scegliere il rimedio', 'Sistemare|si applica il rimedio', 'ricontrollare', 'Esplorare di nuovo|ha funzionato? ci sono problemi nuovi?')),
    'F2.7.2': schema_js(2, 'F2.7.2', 's-onehot', '0 0 720 285',
                        'Una colonna isola con le righe Torgersen, Biscoe, Dream, Biscoe diventa tre colonne isola_Biscoe, isola_Dream, isola_Torgersen. In ogni riga c’è un solo 1, nella colonna della categoria giusta, e gli altri valori sono 0.'),
}
WIDGET = {'F2.4.1': 'mediamediana', 'F2.4.2': 'correlazione', 'F2.6.5': 'trovaproblemi'}

# le tre foto delle specie, affiancate, stanno tra il paragrafo che le nomina e la tabella
FOTO = {'F2.1.4': {'modo': 'coppia', 'n': 3}}

if __name__ == '__main__':
    OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(QUI, '..')
    capitolo(2, dict(ANIM=ANIM, SCHEMI=SCHEMI, FOTO=FOTO, ESE=True, IC={}, WIDGET=WIDGET), OUT)
