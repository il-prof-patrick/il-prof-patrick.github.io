# Slide di Presenta in aula · Capitolo 5 · La logica dei predicati
# Rifatte il 07/11/2026 con le forme «schema geometrico» (scrittura-e-forma.md, parte 2), come i cap. 1–4: contenuto = quello del sito.
# Ogni paragrafo è un discorso: domanda → esempio o dimostrazione → nome (definizione formale) → domanda successiva.
# L'anatomia della formula atomica è il tipo «anatomia» del motore (al posto dello schema della pagina); lo schema in una
# riga della formula aperta è un «flusso».
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from slidelib import *
configura(modulo='Logica e IA simbolica')
c = Capitolo(5)
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(QUI, '..')
c.usati['fig'].update({'F5.2.1', 'F5.4.1'})

S = [
 c.COP('Oggetti, proprietà e relazioni'),

 # ------------------------------------------------ 5.1 · domanda: perché la logica proposizionale non dimostra un ragionamento ovvio?
 c.SEZ('5.1', '«Tutti gli abbonati entrano gratis; Anna è abbonata; quindi Anna entra gratis»: perché la logica proposizionale non lo dimostra?', 'search'),
 dict(c.AN('F5.1.1', 'Aprire i blocchi'), msg='Per la logica proposizionale è «p, q, quindi r»: c’è una riga con p e q vere e r falsa, un controesempio'),
 definizione('La logica dei predicati', 'La **logica dei predicati** (o **logica del primo ordine**) è la parte della logica classica che **analizza la struttura interna delle proposizioni**: vi distingue gli **oggetti**, le loro **proprietà** e le **relazioni** tra loro, e con i **quantificatori** parla di molti oggetti in una volta.',
   [['box', 'Proposizionale: un blocco chiuso, q'], ['search', 'Predicati: Abbonato(anna), un oggetto e una sua proprietà'], ['layers', '«Primo ordine»: i quantificatori parlano solo di **oggetti**']],
   parafrasi='Comprende tutta la logica proposizionale, perché i connettivi restano gli stessi, e in più guarda dentro le frasi.'),
 casi('Una sola regola per tutti', [
   caso('no', 'Logica proposizionale', icona='list', testo='una proposizione per ogni persona, «Marco è in casa», «Anna è in casa»…, e **una regola per ciascuna**'),
   caso('si', 'Logica dei predicati', titolo='InCasa(x)', testo='**una sola regola vale per tutti**')],
   msg='Per questo le basi di conoscenza si scrivono con la logica dei predicati'),

 # ------------------------------------------------ 5.2 · domanda: quali simboli servono per parlare di oggetti?
 c.SEZ('5.2', 'Per parlare di oggetti servono simboli nuovi, accanto ai connettivi: quali?', 'shapes'),
 casi('I simboli della logica dei predicati', [
   caso('si', 'Dominio', icona='circle-dashed', testo='l’**insieme non vuoto** degli oggetti di cui parlano le formule: gli studenti della classe'),
   caso('si', 'Costante', icona='tag', testo='indica **un oggetto determinato**; minuscola: anna, roma, 7'),
   caso('si', 'Variabile', icona='variable', testo='può indicare **un oggetto qualsiasi**, come la x in algebra: x, y, z'),
   caso('si', 'Predicato', icona='shapes', testo='con un argomento una **proprietà**, con più argomenti una **relazione**; maiuscola')]),
 definizione('Formula atomica e arità', 'Una **formula atomica** è un **predicato** seguito, tra parentesi, da **tanti argomenti quanti ne richiede**. Il numero di argomenti di un predicato è la sua **arità**.',
   [['atom', 'Genitore(anna, marco) è una formula atomica'], ['hash', 'Genitore ha arità 2, come i connettivi binari']],
   parafrasi='È il «mattone» della logica dei predicati, come la proposizione atomica lo era della logica proposizionale.'),
 anatomia('La formula atomica', 'Genitore(anna, marco)', [
   ['Genitore', 'Predicato', 'una relazione tra due oggetti'],
   ['anna', 'Argomento 1', 'una costante'],
   ['marco', 'Argomento 2', 'una costante']],
   msg='Una formula atomica, pezzo per pezzo', effetto='Si legge: **Anna è genitore di Marco** · arità 2'),
 {'tipo': 'tabella', 'titolo': 'L’arità', 'msg': '**L’ordine degli argomenti conta**: chi scrive una base di conoscenza sceglie un ordine e lo usa sempre', 'righe': [
   ['Arità', 'Esempio', 'Che cosa dice'],
   ['1 (proprietà)', 'Abbonato(anna)', 'Anna è abbonata'],
   ['2 (relazione)', 'Genitore(anna, marco)', 'Anna è genitore di Marco'],
   ['3 (relazione)', 'Tra(firenze, bologna, roma)', 'Firenze sta tra Bologna e Roma']],
   'riga': 'Maiuscole per i predicati, minuscole per le costanti: è la convenzione dei libri di logica; in DLV sarà un po’ diversa.'},
 c.DOM(0),
 c.ERR(0),
 gettoni('Frege e la nascita della logica moderna', [], [
   ['book-open', 'L’*Ideografia* (1879)', 'inventa la logica dei predicati e i quantificatori'],
   ['infinity', '«Tutti» e «qualcuno»', 'scritti per la prima volta con simboli'],
   ['landmark', 'Il fondatore', 'della logica moderna']],
   foto=c.FOBOX('5.2', 'Gottlob Frege'), occhiello='Nella storia', msg='Gottlob Frege (1848–1925), matematico tedesco'),
 gettoni('Peano e i simboli della matematica', [], [
   ['pencil-line', 'Tutta la matematica in simboli', 'precisi: era il suo obiettivo, a Torino'],
   ['sigma', '∈ ed ∃', '«appartiene a» ed «esiste»: li usiamo ancora oggi'],
   ['users', 'Russell', 'quello del paradosso del barbiere, partì dai lavori di Frege e Peano']],
   foto=c.FOBOX('5.2', 'Giuseppe Peano', k=1), occhiello='Nella storia', msg='Giuseppe Peano (1858–1932), matematico italiano'),

 # ------------------------------------------------ 5.3 · domanda: si possono ricavare fatti senza scriverli?
 c.SEZ('5.3', 'Anna è più alta di Bea e Bea di Carla: serve scrivere che Anna è più alta di Carla?', 'repeat'),
 definizione('Le proprietà delle relazioni', 'Una relazione R tra gli oggetti di un dominio è **riflessiva** se **R(x, x)** vale per ogni x; **simmetrica** se **da R(x, y) segue R(y, x)**; **transitiva** se **da R(x, y) e R(y, z) segue R(x, z)**.',
   [['refresh-cw', 'Riflessiva: ognuno con sé stesso'], ['arrow-left-right', 'Simmetrica: nei due versi'], ['skip-forward', 'Transitiva: si «salta» un passaggio']],
   parafrasi='Permettono di **ricavare fatti nuovi senza scriverli**: nel capitolo 9 una sola regola ricaverà tutta la catena alimentare di uno zoo.'),
 casi('Tre relazioni', [
   caso('si', 'Riflessiva, simmetrica, transitiva', titolo='è nella stessa classe di', testo='ognuno con sé stesso; se Anna con Bea, Bea con Anna'),
   caso('no', 'Non simmetrica', titolo='segue su Instagram', testo='Luca può seguire Giulia senza che Giulia segua lui'),
   caso('forse', 'Solo transitiva', titolo='è più alto di', testo='Anna più alta di Bea, Bea di Carla: Anna più alta di Carla')]),
 dict(c.WG('relazioni', 'Che proprietà ha?'), msg='Scegli la relazione: le spie dicono quali proprietà valgono'),
 c.DOM(1),

 # ------------------------------------------------ 5.4 · domanda: «x è maggiore di 3» è vera o falsa?
 c.SEZ('5.4', '«x è maggiore di 3»: è vera o falsa?', 'square-dashed'),
 definizione('La formula aperta', 'Una **formula aperta** è una formula in cui compare almeno una **variabile non legata** da «per ogni» o da «esiste» (una variabile *libera*, capitolo 6). **Non è una proposizione**, ma **lo diventa** quando al posto di ogni variabile si mette un oggetto del dominio.',
   [['circle-check', '«7 è maggiore di 3»: vera'], ['circle-x', '«2 è maggiore di 3»: falsa']],
   parafrasi='È come una frase con un buco: riempito il buco, si può dire se è vera.'),
 flusso('Dalla formula aperta alla proposizione', [
   nd('x è maggiore di 3', 'formula aperta: né vera né falsa', 'square-dashed'),
   nd('7 è maggiore di 3', 'proposizione: **vera**', 'circle-check', tono='fine')],
   frecce=['x = 7'], msg='Al posto di x si mette un oggetto del dominio'),
 definizione('L’insieme di verità', 'L’**insieme di verità** di una formula aperta P(x) è il **sottoinsieme del dominio** formato dagli oggetti che, messi al posto di x, **rendono vera** la formula.',
   [['hash', 'Dominio: i numeri da 1 a 10'], ['circle-dot', '«x è maggiore di 3»: {4, 5, 6, 7, 8, 9, 10}']],
   parafrasi='Gli oggetti per cui la frase con il buco diventa vera.'),
 {'tipo': 'tabella', 'titolo': 'I connettivi come operazioni tra insiemi', 'msg': 'Con gli insiemi di verità i connettivi si vedono nei diagrammi di Venn', 'fissa': 0, 'righe': [
   ['Connettivo', 'Operazione tra insiemi', 'Nel diagramma'],
   ['P(x) ∧ Q(x)', 'intersezione P ∩ Q', 'la parte comune ai due cerchi'],
   ['P(x) ∨ Q(x)', 'unione P ∪ Q', 'tutto ciò che sta in almeno un cerchio'],
   ['¬P(x)', 'complementare', 'tutto ciò che sta fuori dal cerchio P'],
   ['P(x) ⊕ Q(x)', 'differenza simmetrica', 'i due cerchi senza la parte comune'],
   ['P(x) → Q(x) per ogni x', 'inclusione P ⊆ Q', 'il cerchio P dentro il cerchio Q: Roma dentro l’Italia']]},
 c.AN('F5.4.2', 'La classe e gli insiemi'),
 c.ERR(1),

 # ------------------------------------------------ 5.5 · domanda: InCasa(marco) è vera o falsa?
 c.SEZ('5.5', '«InCasa(marco)»: è vera o falsa?', 'globe'),
 definizione('L’interpretazione', 'Un’**interpretazione** è la scelta di un **dominio** e di un **significato** per i simboli: a ogni costante si assegna un **oggetto** del dominio, a ogni predicato la **proprietà** o la **relazione** che esprime.',
   [['moon', 'InCasa(marco) è vera stasera'], ['sun', 'e falsa domattina'], ['table', 'Nella proposizionale: una riga della tavola']],
   parafrasi='È decidere di quale mondo si parla: **la stessa formula può essere vera in un’interpretazione e falsa in un’altra**.'),
 flusso('Una base di conoscenza descrive un mondo', [
   nd('Il mondo', 'una casa, una famiglia, uno zoo', 'globe'),
   nd('La descrizione', 'un elenco di formule vere in quel mondo', 'list'),
   nd('Il ragionamento', 'sulla descrizione, non sul mondo reale', 'cog', tono='fine',
      riga='Se la descrizione è sbagliata o incompleta, anche le conclusioni lo saranno.')]),
 {'tipo': 'foto', 'titolo': '*Tarski’s World*', 'msg': '*Tarski’s World*: a sinistra il mondo, a destra le formule, vere o false in quel mondo', 'foto': [c.FO('F5.5.1', 'Tarski’s World')]},
 dict(c.WG('blocchi', 'Il mondo dei blocchi'), msg='La stessa formula in due mondi: vera o falsa?'),
]

# occhiello: il paragrafo (numero · titolo) sulle slide che non ne hanno uno proprio
BREVE = {'5.1': 'La logica dei predicati', '5.2': 'Il linguaggio dei predicati', '5.3': 'Le proprietà delle relazioni',
         '5.4': 'Formule aperte e insiemi', '5.5': 'Interpretazioni e mondi'}
sez = None
for s in S:
    if s['tipo'] == 'sezione': sez = s['num']; continue
    if sez and s['tipo'] not in ('domanda', 'errore', 'copertina'):
        s['occhiello'] = sez + ' · ' + s.get('occhiello', BREVE[sez])

if __name__ == '__main__':
    c.scrivi(OUT, S, stile='schema')
