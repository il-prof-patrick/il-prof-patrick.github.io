# Slide di Presenta in aula · Capitolo 7 · I limiti della logica classica
# Fatte il 07/11/2026 con le forme «schema geometrico» (scrittura-e-forma.md, parte 2), come i cap. 1–6: contenuto = quello del sito.
# Ogni paragrafo è un discorso: domanda → esempio o dimostrazione → nome (definizione formale) → domanda successiva.
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from slidelib import *
from rendi import evidenzia_dlv
configura(modulo='Logica e IA simbolica')
c = Capitolo(7)
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(QUI, '..')

S = [
 c.COP('Dove la logica classica si ferma'),

 # ------------------------------------------------ 7.1 · domanda: e i pinguini?
 c.SEZ('7.1', '«Tutti gli uccelli volano»: e i pinguini?', 'bird'),
 dict(c.AN('F7.1.1', 'La regola che non finisce mai'), msg='Ogni eccezione va **scritta a mano nella condizione**, e chi scrive la regola deve conoscerle tutte in anticipo'),

 # ------------------------------------------------ 7.2 · domanda: e se arriva un fatto nuovo?
 c.SEZ('7.2', 'Tweety è un uccello, quindi vola. Poi si scopre che è un pinguino: e adesso?', 'trending-up'),
 definizione('Monotono e non monotono', 'Una logica è **monotona** se ogni conseguenza logica di un insieme di premesse **resta** conseguenza logica quando si **aggiungono premesse nuove**. Un ragionamento è **non monotono** se una premessa in più può **far ritirare** una conclusione.',
   [['trending-up', 'La logica classica è monotona'], ['undo-2', 'Il buon senso no']],
   parafrasi='Nella logica classica un fatto nuovo non toglie mai una conclusione già ricavata.'),
 definizione('Il ragionamento per *default*', 'Il **ragionamento per *default*** è un’inferenza che usa regole valide **in mancanza di informazioni contrarie** e **ritira le conclusioni** quando un’eccezione si presenta.',
   [['bird', '«Gli uccelli volano», di solito'], ['undo-2', 'Ritirata se l’uccello è un pinguino']],
   parafrasi='Regole che valgono «di solito, salvo eccezioni»: per questo il ragionamento per *default* è non monotono.'),
 c.DOM(0, risposta=''),
 c.AN('F7.2.1', 'Tweety vola?'),
 definizione('L’ipotesi del mondo chiuso', 'L’**ipotesi del mondo chiuso** è l’assunzione per cui ogni formula atomica che **non si può ricavare** dalla base di conoscenza si considera **falsa**.',
   [['train-front', 'Un treno per Milano alle 10:15 non è in orario: non esiste'], ['door-closed', 'Molti sistemi a regole la usano per dire «a meno che non risulti»']],
   parafrasi='Ciò che non risulta, non è.'),
 {'tipo': 'codice', 'titolo': 'La regola del pinguino in DLV', 'msg': 'Con il mondo chiuso la regola diventa semplice (capitolo 9)',
  'html': evidenzia_dlv('vola(X) :- uccello(X), not pinguino(X).'),
  'note': [['bird', '«X vola se X è un uccello…»'], ['door-closed', '«…e **non risulta** che X sia un pinguino»']]},
 c.ERR(0),

 # ------------------------------------------------ 7.3 · domanda: vero e falso bastano?
 c.SEZ('7.3', 'Vero o falso: due valori bastano sempre?', 'thermometer'),
 definizione('La logica *fuzzy*', 'La **logica *fuzzy*** («sfumata») è una **logica non classica** che rinuncia al principio di **bivalenza**: il valore di verità di una proposizione è un **numero reale tra 0 e 1**, il suo **grado di verità**.',
   [['thermometer', 'L’acqua a 39 °C è calda «al 70%»'], ['scale', 'La logica non classica promessa nel capitolo 1']],
   parafrasi='Le parole vaghe, «caldo», «alto», «vicino», non costringono più a scegliere una soglia.'),
 {'tipo': 'linea', 'titolo': 'La logica *fuzzy* al lavoro', 'punti': [
   ['1965', 'l’ingegnere Lotfi Zadeh propone la logica *fuzzy*'],
   ['1987', 'la metropolitana di Sendai, in Giappone, frena e accelera dolcemente con un controllo *fuzzy*'],
   ['Oggi', 'lavatrici, condizionatori e altri controlli automatici']]},
 c.DOM(1),
 dict(c.WG('calda', 'L’acqua è calda?'), msg='Logica classica: un gradino a 40 °C. Logica *fuzzy*: una rampa'),
 casi('Il «probabilmente»', [
   caso('no', 'Logica classica', icona='scale', testo='una proposizione è vera o falsa, **non «probabile»**'),
   caso('si', 'Per l’incertezza', icona='percent', testo='i **fattori di certezza** dei sistemi esperti (capitolo 8) e i modelli basati sulle **probabilità**')]),

 # ------------------------------------------------ 7.4 · domanda: le regole bastano? un programma può sempre rispondere?
 c.SEZ('7.4', 'Le regole bastano a dimostrare tutto ciò che segue? E un programma può sempre dire se una conclusione segue?', 'cpu'),
 casi('Due strade, la stessa risposta?', [
   caso('si', 'Conseguenza logica', icona='table', testo='vera **in tutti i casi** in cui lo sono le premesse'),
   caso('si', 'Derivazione', icona='link', testo='una **catena di regole** dalle premesse alla conclusione')],
   msg='Le due strade del capitolo 4'),
 definizione('Logica corretta e completa', 'Una logica, con le sue regole di inferenza, è **corretta** se **tutto ciò che si dimostra** è **conseguenza logica** delle premesse; è **completa** se **tutto ciò che è conseguenza logica** delle premesse **si può dimostrare**.',
   [['shield-check', 'Corretta: le regole non sbagliano mai'], ['circle-check', 'Completa: le regole bastano']],
   parafrasi='Le due strade danno sempre la stessa risposta. Nella logica dei predicati, al posto delle righe della tavola, i casi sono le interpretazioni.'),
 {'tipo': 'linea', 'titolo': 'Che cosa è stato dimostrato', 'punti': [
   ['1921', 'Emil Post: la logica proposizionale è **corretta e completa**'],
   ['1929', 'Kurt Gödel: anche la logica dei predicati lo è']],
   'riga': 'Le logiche del secondo ordine, che parlano anche di «ogni proprietà», non sono complete.'},
 definizione('Decidibile e indecidibile', 'Un problema è **decidibile** se esiste un **algoritmo** che, **in ogni caso**, si ferma e risponde correttamente **sì** o **no**; altrimenti è **indecidibile**. È **semidecidibile** se un algoritmo risponde **sì** quando la risposta è sì, ma quando è no **può non fermarsi mai**.',
   [['circle-help', 'Il problema: «questa conclusione segue da queste premesse?»']],
   parafrasi='Decidibile: basta un programma per avere sempre la risposta, prima o poi.'),
 gettoni('Semidecidibile, grazie alla completezza', [], [
   ['circle-check', 'Se la conclusione segue', 'una dimostrazione esiste, e provando tutte le derivazioni prima o poi la si trova'],
   ['infinity', 'Se non segue', 'il programma potrebbe cercare per sempre, senza mai poter dire «no»']],
   foto=c.FO('F7.4.1', 'Alan Turing'), msg='Nel 1936 Alonzo Church e Alan Turing: nessun programma dice sempre se una conclusione segue'),
 {'tipo': 'tabella', 'titolo': 'Decidibile o no?', 'righe': [
   ['', 'Logica proposizionale', 'Logica dei predicati'],
   ['Corretta e completa?', 'sì (Post, 1921)', 'sì (Gödel, 1929)'],
   ['Decidibile?', '**sì**: la tavola ha 2ⁿ righe e prima o poi risponde', '**no**: solo semidecidibile (Church e Turing, 1936)']]},
 definizione('Teoria', 'Una **teoria** (o sistema di assiomi) è un insieme di formule prese come punto di partenza, gli **assiomi**, da cui si ricavano le altre con le regole di inferenza. È **coerente** se non dimostra una formula e anche la sua negazione; è **completa** se, per ogni formula chiusa, dimostra **o la formula o la sua negazione**.',
   [['ruler', 'La geometria di Euclide, l’aritmetica'], ['triangle-alert', 'Logica completa e teoria completa: due cose diverse']],
   parafrasi='Gli assiomi sono le premesse fisse da cui si dimostrano tutti i teoremi.'),
 gettoni('Il teorema di incompletezza', [], [
   ['puzzle', 'Ogni teoria coerente', 'abbastanza potente da contenere l’aritmetica è incompleta'],
   ['circle-help', 'Affermazioni vere', 'che non si possono dimostrare dentro quella teoria'],
   ['shield-check', 'Non un difetto della logica', 'la logica dei predicati è completa']],
   foto=c.FO('F7.4.2', 'Kurt Gödel'), msg='Kurt Gödel, 1931'),
 c.ERR(1),
 c.ERR(2),
]

BREVE = {'7.1': 'Le eccezioni', '7.2': 'Mondo chiuso e non monotonia', '7.3': 'Parole vaghe e probabilità', '7.4': 'Che cosa può fare un algoritmo'}
sez = None
for s in S:
    if s['tipo'] == 'sezione': sez = s['num']; continue
    if sez and s['tipo'] not in ('domanda', 'errore', 'copertina'):
        s['occhiello'] = sez + ' · ' + s.get('occhiello', BREVE[sez])

if __name__ == '__main__':
    c.scrivi(OUT, S, stile='schema')
