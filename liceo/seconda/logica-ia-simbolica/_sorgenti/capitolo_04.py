# Capitolo 4 · Implicazione e ragionamenti — scelte della pagina (il testo è quello del brainstorming).
# Filo (rifatto il 07/11/2026): che cosa basta e che cosa serve in p → q → le frasi che le somigliano, e quale dice la
# stessa cosa → la conseguenza logica e gli schemi sempre validi (regole di inferenza) → in fila: la derivazione →
# gli schemi che sembrano regole ma non lo sono: le fallacie → oltre la deduzione: induzione e abduzione.
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rendi import *
configura(modulo='Logica e IA simbolica')

ANIM = {
    'F4.4.1': anim_md(4, 'F4.4.1', 'f-detective', '0 0 720 346',
                      'Quattro indizi di un furto, scritti anche in formula. Con il modus tollens dagli indizi 2 e 3 si ricava «non dalla porta»; con il sillogismo disgiuntivo dagli indizi 1 e 5 «dalla finestra»; con il modus ponens dagli indizi 4 e 6 «impronte in giardino».'),
    'F4.6.1': anim_md(4, 'F4.6.1', 'f-fagioli', '0 0 720 340',
                      'Un sacco di fagioli e tre schede: regola, caso, risultato. La deduzione ricava il risultato da regola e caso ed è certa; l’induzione ricava la regola da caso e risultato, l’abduzione il caso da regola e risultato: sono solo probabili.'),
    'F4.6.2': anim_md(4, 'F4.6.2', 'f-tacchino', '0 0 720 340',
                      'Un tacchino in una fattoria riceve il cibo ogni giorno alle 9, con la pioggia e con il sole: dopo 300 giorni è sicurissimo della sua regola. Il 24 dicembre il cibo non arriva e il tacchino finisce sulla tavola di Natale.'),
}
SCHEMI = {
    'F4.1.1': schema_js(4, 'F4.1.1', 's-roma', '0 0 720 320',
                        'Cartina dell’Italia con Roma e Milano. Essere a Roma è sufficiente per essere in Italia; essere in Italia è necessario per essere a Roma, ma non basta: si può essere a Milano. In formula: Roma → Italia.'),
    'F4.2.1': schema_js(4, 'F4.2.1', 's-quadrato', '0 0 720 474',
                        'Le quattro frasi da «se un animale è un gatto, ha quattro zampe»: originale vera, inversa falsa (un cane), contraria falsa (un cane), contronominale vera. Nella tavola p → q e ¬q → ¬p hanno la stessa colonna: sono equivalenti; q → p e ¬p → ¬q hanno una colonna diversa.'),
    'F4.3.1': schema_js(4, 'F4.3.1', 's-mp', '0 0 720 216',
                        'Tavola con le colonne p, q, le premesse p → q e p e la conclusione q. Le premesse sono vere insieme solo nella quarta riga, p vero e q vero, e lì anche la conclusione q è vera; le altre righe non contano.'),
    'F4.3.3': schema_js(4, 'F4.3.3', 's-dsill', '0 0 720 216',
                        'Tavola con le colonne p, q, le premesse p ∨ q e ¬p e la conclusione q. Le premesse sono vere insieme solo nella seconda riga, p falso e q vero, e lì anche la conclusione q è vera.'),
    'F4.5.1': schema_js(4, 'F4.5.1', 's-contro', '0 0 720 216',
                        'Tavola con le colonne p, q, le premesse p → q e q e la conclusione p. Le premesse sono vere insieme nella seconda e nella quarta riga; nella seconda, p falso e q vero, la conclusione p è falsa: è un controesempio.'),
}
WIDGET = {'F4.4.2': 'regole', 'F4.5.2': 'fallacie'}

IC = {
    'Che cosa basta e che cosa serve': 'key-round',
    'Necessaria e sufficiente insieme': 'arrow-left-right',
    "Tre frasi che somigliano a un'implicazione": 'shuffle',
    'Solo la contronominale': 'equal',
    'La conseguenza logica': 'table',
    'Il controesempio': 'circle-x',
    'Con qualunque connettivo': 'blend',
    'Gli stampi sempre validi': 'stamp',
    'Una catena di regole': 'link',
    'Ragionamenti che sembrano validi': 'triangle-alert',
    'Le fallacie formali': 'shapes',
    'Le fallacie informali': 'message-circle-warning',
    "Le fallacie e l'IA": 'bot',
    'Tre tipi di inferenza': 'split',
    "Il limite dell'induzione": 'bird',
    'I tre ragionamenti a confronto': 'columns-3',
}

FOTO = {}

if __name__ == '__main__':
    OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(QUI, '..')
    capitolo(4, dict(ANIM=ANIM, SCHEMI=SCHEMI, FOTO=FOTO, IC=IC, ESE=True, WIDGET=WIDGET), OUT)
