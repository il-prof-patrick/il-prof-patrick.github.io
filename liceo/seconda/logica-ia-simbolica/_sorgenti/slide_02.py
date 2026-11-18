# Slide di Presenta in aula · Capitolo 2 · La logica proposizionale
# Rifatte il 05/11/2026 con le forme «schema geometrico» (scrittura-e-forma.md, parte 2), come il cap. 1: contenuto = quello del sito.
# Ogni paragrafo è un discorso: domanda → esempio o dimostrazione → nome (definizione formale) → domanda successiva.
# 12/11/2026 (Patrick): niente sottotitoli né righe di commento (le frasi che servono stanno nel corpo: la «regola» accanto
# a ogni tavola, i testi dei blocchi); due concetti = due paragrafi; i «Prova tu» del 2.5 diventano esercizi da sei in classe.
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from slidelib import *
configura(modulo='Logica e IA simbolica')
c = Capitolo(2)
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(QUI, '..')
c.usati['fig'].update({'F2.2.2', 'F2.5.2', 'F2.5.3', 'F2.5.4'})     # schemi in una riga («Dalle atomiche alla composta» non va in aula, «Il linguaggio…» è il flusso) e i due «Prova tu» del 2.5, che in aula sono esercizi

R4 = [['F', 'F'], ['F', 'V'], ['V', 'F'], ['V', 'V']]
def col(*v): return [r + [x] for r, x in zip(R4, v)]


def carte(fid):
    if 'carte' not in c.fig[fid]: raise ValueError('cap-02.md: il widget %s non ha carte (righe numerate nel blocco [WIDGET])' % fid)
    return c.fig[fid]['carte']


def esercizi(titolo, carte, w):
    """Le carte di un widget «Prova tu» in slide da sei, da fare insieme: testo, legenda e soluzione a clic.
    w = il widget della pagina che queste slide sostituiscono in aula."""
    return [{'tipo': 'esercizi', 'titolo': '%s (%d/%d)' % (titolo, k // 6 + 1, (len(carte) + 5) // 6), 'occhiello': 'Esercizi', 'w': w,
             'voci': [[x['testo'], x['legenda'], x['sol']] for x in carte[k:k + 6]]} for k in range(0, len(carte), 6)]


S = [
 c.COP('Frasi vere o false e le parole che le uniscono'),

 # ------------------------------------------------ 2.1 · domanda: che cosa hanno in comune i fatti della casa?
 c.SEZ('2.1', 'Che cosa hanno in comune «è sera», «fuori è buio», «Marco è in casa»?', 'toggle-left'),
 definizione('La proposizione', 'Una **proposizione** è un **enunciato dichiarativo** a cui si può attribuire, **in modo oggettivo**, **uno e un solo valore di verità**: vero (V) oppure falso (F).',
   [['message-square', 'Dichiarativo: afferma che le cose stanno in un certo modo']],
   parafrasi='Chiunque la controlli arriva allo stesso verdetto. Il verdetto può cambiare nel tempo («è sera» alle otto di mattina è falsa), ma in ogni momento è uno solo.'),
 c.DOM(0),
 casi('Che cosa non è una proposizione', [
   caso('si', 'Anche se falsa', icona='circle-check', testo='«7 è un numero pari» **è** una proposizione: è falsa, ma ha un valore di verità'),
   caso('no', 'Domande e ordini', icona='circle-help', testo='«Che ore sono?», «Chiudi la porta!»: non affermano niente'),
   caso('no', 'Giudizi personali', icona='heart', testo='«La pizza è il cibo più buono»: il valore cambia da persona a persona, non è **oggettivo**'),
   caso('no', 'Paradossi', icona='repeat', testo='«Questa frase è falsa»: qualunque valore le si dia, si arriva a una contraddizione')],
   aClic=True),
 gettoni('I paradossi', [], [
   ['quote', 'Il mentitore', 'Eubulide (IV secolo a.C.): «Io sto mentendo». Se è vera è falsa, se è falsa è vera'],
   ['circle-x', 'Non è una proposizione', 'sarebbe vera e falsa insieme, contro il principio di non contraddizione'],
   ['scissors', 'Il barbiere (Russell, 1918)', 'rade tutti e soli gli uomini che non si radono da soli: chi rade il barbiere?'],
   ['ban', 'Un barbiere così non può esistere', 'la storia spiegava un paradosso della teoria degli insiemi (1901)']],
   foto=c.FOBOX('2.1', 'Bertrand Russell (1872–1970)'), occhiello='Nella storia'),
 c.WG('proposizione', 'È una proposizione?'),
 c.ERR(0),
 bivio('Ogni condizione di un «Se» è una proposizione', '«voto ≥ 6»', [
   nd('Vera', 'il programma prende il ramo «sì». Nel computer è il bit **1**, il valore booleano `true`', 'circle-check', tono='si'),
   nd('Falsa', 'il programma prende il ramo «no». Nel computer è il bit **0**, il valore booleano `false`', 'circle-x', tono='no')]),
 gettoni('L’algebra del pensiero', [], [
   ['school', 'Figlio di un calzolaio', 'studia quasi da solo e diventa professore di matematica a Cork, in Irlanda'],
   ['book', '*Le leggi del pensiero* (1854)', 'il ragionamento diventa un calcolo con due soli valori, 1 e 0'],
   ['binary', 'L’algebra di Boole', 'da lui prendono il nome i valori e il tipo booleani']],
   foto=c.FOBOX('2.1', 'George Boole (1815–1864)', i=1), occhiello='Nella storia'),

 # ------------------------------------------------ 2.2 · domanda: che cosa c'è dentro le proposizioni più complicate?
 c.SEZ('2.2', 'Non tutte le proposizioni sono semplici come «è sera»: che cosa c’è dentro le altre?', 'puzzle'),
 definizione('Atomiche e composte', 'Una proposizione è **atomica** se **non contiene altre proposizioni** («piove»).\n\n'
   'Una proposizione è **composta** se è **ottenuta da altre proposizioni per mezzo di connettivi** («se piove e non ho l’ombrello, mi bagno»).',
   parafrasi='Le atomiche sono i mattoni e i connettivi il modo di unirli. Anche «non piove» è composta: è «piove» con davanti «non».'),
 definizione('Il connettivo', 'Un **connettivo logico** è un **operatore** che, applicato a una o più proposizioni, ne forma una nuova, il cui valore di verità **dipende solo dai valori di quelle**: «non», «e», «o», «se… allora».',
   parafrasi='Per sapere se «se piove e non ho l’ombrello, mi bagno» è stata rispettata basta sapere se pioveva, se avevo l’ombrello e se mi sono bagnato: non serve sapere altro.'),
 c.ERR(1),
 definizione('La variabile proposizionale', 'Una **variabile proposizionale** è un **simbolo**, di solito una lettera minuscola (p, q, r…), che **sta al posto di una proposizione atomica**.',
   parafrasi='Come la x in algebra sta al posto di un numero. Con p = «piove», q = «ho l’ombrello», r = «mi bagno», la frase diventa «se p e non q, allora r».'),
 c.SC('F2.2.1', 'Smontare una frase'),
 definizione('La logica proposizionale', 'La **logica proposizionale** è la parte della logica classica che studia i ragionamenti la cui validità dipende **soltanto dai connettivi**: le proposizioni atomiche sono **unità non analizzate**.',
   [['variable', 'Le atomiche sono indicate con variabili proposizionali'], ['search', 'Dentro le frasi guarderà la logica dei predicati (capitolo 5)']],
   parafrasi='Ogni proposizione composta ha un valore di verità **determinato da quelli delle atomiche**.'),
 casi('Che cosa vede la logica proposizionale', [
   caso('si', 'Riconosce che è valido', titolo='p → q · p · quindi q',
        testo='«Se piove, la strada è bagnata; piove; quindi la strada è bagnata». Lo rende valido il **«se… allora»**, che è un connettivo: la logica proposizionale lo vede.'),
   caso('no', 'Non riconosce che è valido', titolo='p · q · quindi r',
        testo='«Tutti gli uomini sono mortali; Socrate è un uomo; quindi Socrate è mortale». Nessun connettivo: tre frasi, tre lettere scollegate. Ciò che lo rende valido sta **dentro** le frasi, in «tutti» e in «Socrate».')],
   aClic=True),

 # ------------------------------------------------ 2.3 · domanda: come si calcola il valore di una composta?
 c.SEZ('2.3', 'Basta una parola a cambiare una regola: come si calcola il valore di una composta?', 'toggle-right'),
 definizione('La tavola di verità', 'La **tavola di verità** di un connettivo è la tabella che, per **ogni combinazione possibile** dei valori delle proposizioni a cui si applica, dà il **valore della composta**.\n\n'
   'L’**arietà** di un connettivo è il **numero di proposizioni** a cui si applica: è **unario** se si applica a una sola, **binario** se a due.',
   parafrasi='La tavola è la carta d’identità del connettivo. Con due proposizioni i casi sono quattro, sempre nello stesso ordine, partendo dal falso: F F, F V, V F, V V.'),
 tavola('NOT · la negazione', ['p', '¬p'], [['F', 'V'], ['V', 'F']],
   regola='¬p è vera quando p è falsa e falsa quando p è vera: **rovescia** il valore di verità',
   esempi=[nd('«Non è vero che 7 è pari»', 'è vera, perché «7 è pari» è falsa', 'circle-slash-2')]),
 tavola('AND · la congiunzione', ['p', 'q', 'p ∧ q'], col('F', 'F', 'F', 'V'), chiave=[3],
   regola='p ∧ q è vera **soltanto** quando p e q sono **entrambe vere**', esempi=[
   nd('«e»', '«Puoi uscire prima se hai l’autorizzazione dei genitori **e** il permesso della presidenza»: non ne basta una', 'door-open'),
   nd('Anche «ma», «però», «eppure»', '«È bravo ma pigro» afferma che è bravo **e** che è pigro: la sfumatura di contrasto si perde', 'quote')]),
 c.DOM(1, risposta=''),          # la risposta sono le due tavole dopo
 tavola('OR · la disgiunzione inclusiva', ['p', 'q', 'p ∨ q'], col('F', 'V', 'V', 'V'), chiave=[3],
   regola='p ∨ q è vera quando **almeno una** fra p e q è vera, anche entrambe (latino *vel*)', esempi=[
   nd('«Sconto per chi ha meno di 18 anni o è studente»', 'chi ha 16 anni ed è studente ha lo sconto', 'ticket'),
   nd('«Serve la tessera o un documento»', 'se li hai entrambi, entri lo stesso', 'id-card')]),
 tavola('XOR · la disgiunzione esclusiva', ['p', 'q', 'p ⊕ q'], col('F', 'V', 'V', 'F'), chiave=[3],
   regola='p ⊕ q è vera quando **esattamente una** è vera: rispetto all’OR cambia solo l’ultima riga (latino *aut aut*)', esempi=[
   nd('«Il menù comprende primo o secondo»', 'si sceglie uno solo dei due piatti; anche «testa o croce»', 'utensils'),
   nd('«Domani c’è la verifica o l’interrogazione»', 'l’ambiguità del capitolo 1: se possono esserci entrambe è un OR, se una sola è uno XOR', 'split')]),
 c.ERR(2),
 definizione('La porta logica', 'Una **porta logica** è un **circuito elettronico che realizza un connettivo**: riceve in ingresso **bit** (1 = vero, 0 = falso) e produce in uscita il bit del **valore del connettivo**.',
   [['microchip', 'Gli interruttori sono transistor: un processore ne ha miliardi']],
   parafrasi='Una porta AND dà 1 solo quando riceve due 1. Tutto ciò che fa un computer, anche sommare due numeri, nasce dal combinare porte logiche.'),
 c.SC('F2.3.1', 'Interruttori in serie e in parallelo'),
 gettoni('L’algebra di Boole diventa un circuito', [], [
   ['graduation-cap', 'Una tesi al MIT (1937)', 'l’algebra di Boole descrive proprio i circuiti fatti di interruttori'],
   ['git-compare', 'Formula e circuito', 'un circuito si progetta scrivendo una formula, una formula si costruisce come circuito'],
   ['zap', 'Più di ottant’anni dopo Boole', 'il calcolo con 1 e 0 diventa elettricità: l’idea alla base di ogni computer']],
   foto=c.FOBOX('2.3', 'Claude Shannon (1916–2001)'), occhiello='Nella storia'),

 # ------------------------------------------------ 2.4 · domanda: quando una promessa è tradita?
 c.SEZ('2.4', '«Se prendi 8, ti porto al cinema»: quando si può dire che la promessa è stata tradita?', 'handshake'),
 definizione('L’implicazione', 'L’**implicazione** (p → q) è la proposizione composta **falsa soltanto quando p è vera e q è falsa**, vera in tutti gli altri casi.\n\n'
   'In «se p allora q» la prima proposizione si chiama **antecedente** (p), la seconda **conseguente** (q).',
   parafrasi='È come una promessa o una regola: la smentisce soltanto un caso in cui la condizione si verifica e la conseguenza no.'),
 tavola('IMPLICAZIONE · se… allora', ['p', 'q', 'p → q'], col('V', 'V', 'F', 'V'), chiave=[2], tonoChiave='no',
   regola='p → q è **falsa soltanto** quando p è vera e q è falsa', esempi=[
   nd('«Se prendi 8, ti porto al cinema»', 'è tradita solo se prendi 8 e non vai al cinema', 'handshake'),
   nd('Antecedente falso: vera a vuoto', 'se prendi 5 la promessa non dice niente, quindi nessun caso la può smentire: per la bivalenza «non tradita» vuol dire **vera**', 'shield-check')]),
 c.DOM(2, risposta=''),          # la risposta è il passo 4 dell'animazione
 c.AN('F2.4.1', 'La promessa è stata mantenuta?'),
 c.AN('F2.4.2', 'Una regola sui numeri'),
 c.ERR(3),
 tavola('La doppia implicazione', ['p', 'q', 'p ↔ q'], col('V', 'F', 'F', 'V'), chiave=[0, 3],
   regola='p ↔ q è vera quando p e q hanno **lo stesso valore** di verità: equivale a (p → q) ∧ (q → p)', esempi=[
   nd('Nei due sensi', '«Un numero è pari se e solo se è divisibile per 2»; «puoi uscire se e solo se hai finito i compiti»', 'arrow-left-right'),
   nd('La differenza con →', '«divisibile per 4 → pari» vale, «divisibile per 4 ↔ pari» no: 6 è pari ma non divisibile per 4', 'circle-x', tono='no')]),
 bivio('«Se finisci i compiti, puoi uscire»', '«**Se** finisci i compiti, puoi uscire»: e se non li finisci?', [
   nd('Implicazione · f → u', 'non dice niente su chi non finisce i compiti: potrebbe uscire lo stesso', 'arrow-right'),
   nd('Doppia implicazione · f ↔ u', 'senza compiti finiti non si esce: è ciò che di solito intendiamo, perché nella lingua «se» vuol dire spesso «se e solo se». In logica no.', 'arrow-left-right')]),
 c.WG('interruttori', 'Interruttori e lampadina'),

 # ------------------------------------------------ 2.5 · domanda: come si traduce in simboli una frase qualunque?
 c.SEZ('2.5', 'Con proposizioni e connettivi, come si traduce in simboli una frase qualunque?', 'languages'),
 c.AN('F2.5.1', 'Traduci la frase'),
 {'tipo': 'tabella', 'titolo': 'Connettivi nascosti', 'righe': [
   ['Nella lingua', 'In logica', 'Esempio'],
   ['ma, però, anche se, eppure', '∧', '«È bravo ma pigro» → b ∧ p'],
   ['né… né…', '¬p ∧ ¬q', '«Né piove né nevica» → ¬p ∧ ¬n'],
   ['o… o…, oppure ma non entrambi', '⊕', '«O vieni o resti» → v ⊕ r'],
   ['se, quando, ogni volta che', 'p → q', '«Quando piove prendo l’ombrello» → p → o'],
   ['p solo se q', 'p → q', '«Esci solo se hai finito i compiti» → e → c'],
   ['p a meno che q', '¬q → p', '«Esco, a meno che piova» → ¬p → e']]},
 c.DOM(3),
 bivio('Precedenza e parentesi', '¬p ∧ q', [
   nd('(¬p) ∧ q', 'così si legge: prima ¬, poi ∧, poi ∨, poi → e infine ↔, come in algebra la moltiplicazione si fa prima dell’addizione', 'list-ordered', tono='si'),
   nd('¬(p ∧ q)', 'per dire questo servono le parentesi: quando c’è un dubbio, **tolgono ogni ambiguità**', 'parentheses', tono='forse')]),
 c.ERR(4),
 definizione('Le formule ben formate', 'Le **formule ben formate** della logica proposizionale sono le sequenze di simboli costruite con le **regole di sintassi**, e soltanto queste.',
   [['variable', 'Ogni variabile è una formula ben formata'], ['circle-slash-2', 'Se A lo è, lo è anche ¬A'],
    ['plus', 'Se A e B lo sono, lo sono (A ∧ B), (A ∨ B), (A ⊕ B), (A → B), (A ↔ B)']],
   parafrasi='Sono le formule che il linguaggio accetta, come le righe di codice senza errori di sintassi: «p ∧ ∨ q» e «(p ∧ q» non vogliono dire niente.'),
 c.ERR(5),
 flusso('La logica proposizionale è un linguaggio formale', [
   nd('Simboli', 'variabili, connettivi, parentesi', 'shapes'),
   nd('Formula ben formata', '(s ∧ b) → l', 'code'),
   nd('Valore di verità', 'V o F, dalle tavole', 'toggle-left', tono='fine')],
   frecce=['sintassi', 'semantica']),
 *esercizi('Dall’italiano alla formula', carte('F2.5.3'), 'traduci'),
 *esercizi('Dalla formula all’italiano', carte('F2.5.4'), 'leggi'),
]

# occhiello: il paragrafo (numero · titolo) sulle slide che non ne hanno uno proprio
BREVE = {'2.1': 'Le proposizioni', '2.2': 'Atomiche e composte', '2.3': 'I connettivi', '2.4': 'Implicazione', '2.5': 'Dalla lingua alle formule'}
sez = None
for s in S:
    if s['tipo'] == 'sezione': sez = s['num']; continue
    if sez and s['tipo'] not in ('domanda', 'errore', 'copertina'):
        s['occhiello'] = sez + ' · ' + s.get('occhiello', BREVE[sez])

if __name__ == '__main__':
    c.scrivi(OUT, S, stile='schema')
