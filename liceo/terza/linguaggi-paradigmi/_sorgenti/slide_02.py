# Slide di Presenta in aula · Capitolo 2 · Dal programma all'esecuzione
# Stile «tema» come il capitolo 1 (quadretti, STIX Two Text; vedi slide_01.py per la carta d'identità visiva del modulo).
# Regole: niente msg/riga/nota né «In altre parole»; un elemento per clic; domande nello stesso ordine della pagina; ogni idea una volta sola.
# Contenuto = testi/cap-02.md, stesso ordine.
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from slidelib import *
from rendi import evidenzia_codice
configura(modulo='Python e linguaggi di programmazione')
c = Capitolo(2)
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(QUI, '..')
c.usati['fig'].add('F2.2.1')     # lo schema «Dal sorgente al processo» è la slide flusso con lo stesso titolo

PROGRAMMA_C = '''#include <stdio.h>

int quadrato(int n) {
    return n * n;
}

int somma_quadrati(int a, int b) {
    return quadrato(a) + quadrato(b);
}

int main(void) {
    printf("%d\\n", somma_quadrati(3, 4));
    return 0;
}'''
cod = c.COD('x', 'Tre funzioni che si chiamano a catena', [
   ['phone-call', '`main` chiama `somma_quadrati`'],
   ['repeat', 'che chiama due volte `quadrato`']])
cod['html'] = evidenzia_codice('c', PROGRAMMA_C)

S = [
 c.COP('Che cosa succede a un programma dopo che lo abbiamo scritto.',
       foto=F('local:assets/foto-slide/cap-02-copertina.svg', '', 'Dal sorgente al processo: il file, l’eseguibile e lo stack')),

 # ------------------------------------------------ 2.1 · che cosa fa il traduttore?
 c.SEZ('2.1', 'Che cosa fa il traduttore prima di produrre qualsiasi istruzione?', 'scan-text'),
 c.AN('F2.1.1', 'Una riga attraversa le fasi della traduzione'),
 flusso('Le quattro fasi della traduzione', [
   nd('Analisi lessicale', 'spezza il testo in **token**: nomi, numeri, operatori, parole riservate'),
   nd('Analisi sintattica', 'controlla l’ordine dei token con la **grammatica** e ricava l’**albero sintattico**'),
   nd('Analisi semantica', 'controlla che il programma abbia senso: variabili esistenti, operazioni possibili'),
   nd('Generazione del codice', 'produce le istruzioni di arrivo: linguaggio macchina o bytecode', tono='fine')],
   sotto=['prima, molti compilatori **ottimizzano**: riscrivono il programma in una forma più veloce che dice la stessa cosa']),
 definizione('Albero sintattico',
   'L’**albero sintattico** è **la rappresentazione ad albero della struttura grammaticale di un programma: ogni nodo è un costrutto del linguaggio (un’istruzione, un’espressione, un operatore) e i suoi figli sono i costrutti di cui è composto**.'),
 {'tipo': 'tabella', 'titolo': 'I quattro tipi di errore', 'righe': [
   ['Errore', 'Che cosa non va', 'Esempio', 'Quando emerge'],
   ['**Di sintassi**', 'il testo non rispetta la grammatica del linguaggio', '`print("ciao"` (manca la parentesi)', 'prima dell’esecuzione, nelle fasi di analisi'],
   ['**Semantico**', 'la riga è scritta bene ma non ha senso', 'usare una variabile che non esiste', 'dipende dal linguaggio: prima in C e in Java, quando la riga viene eseguita in Python'],
   ['**A tempo di esecuzione**', 'il programma è corretto, ma incontra una situazione impossibile', '`10 / 0`; leggere il settimo voto di un elenco di cinque', 'solo durante l’esecuzione'],
   ['**Logico**', 'il programma gira, ma fa una cosa diversa da quella voluta', '`voto < massimo` al posto di `voto > massimo`', 'mai da solo: lo scopre chi controlla il risultato']]},
 c.DOM(0, testo='Di che tipo è l’errore se si stampa voti[3] e l’elenco ha solo tre voti?'),

 # ------------------------------------------------ 2.2 · dal file al processo
 c.SEZ('2.2', 'Che cosa serve, dopo la compilazione, perché il programma parta?', 'link'),
 definizione('Collegamento',
   'Il **collegamento** (*linking*) è **la fase in cui un programma chiamato collegatore (*linker*) unisce i file oggetto e le librerie in un unico eseguibile, sostituendo a ogni chiamata a una funzione esterna l’indirizzo in cui quella funzione si trova**.',
   [['package', '**Dentro l’eseguibile**: la libreria è copiata nel file'],
    ['share-2', '**In un file a parte**, condiviso da più programmi (le *DLL* di Windows, i file *.so* di Linux): il collegamento si completa quando il programma parte']]),
 flusso('Che cosa fa il sistema operativo all’avvio', [
   nd('1', 'copia il codice dell’eseguibile nella memoria', icona='hard-drive'),
   nd('2', 'prepara l’area di cui il programma ha bisogno', icona='layout-panel-top'),
   nd('3', 'dice alla CPU di partire dalla prima istruzione', icona='play', tono='fine')],
   sotto=['un file fermo sul disco non fa niente: per farlo girare lo deve **caricare in memoria** il sistema operativo']),
 definizione('Processo',
   'Un **processo** è **un programma in esecuzione: l’eseguibile caricato in memoria insieme alle risorse che il sistema operativo gli assegna (un’area di memoria, i file aperti, il tempo di CPU)**.'),
 flusso('Dal sorgente al processo', [
   nd('Sorgente', 'somma.c'),
   nd('Codice oggetto', 'somma.o'),
   nd('Eseguibile', 'somma'),
   nd('Processo', 'in memoria, in esecuzione', tono='fine')],
   frecce=['si compila', 'si collega', 'si carica']),
 c.DOM(1),

 # ------------------------------------------------ 2.3 · il programma in memoria
 c.SEZ('2.3', 'Come occupa la memoria un programma mentre gira?', 'memory-stick'),
 c.SC('F2.3.1', 'Le aree di memoria di un processo'),
 definizione('Stack',
   'Lo **stack** è **l’area di memoria in cui il processo conserva, per ogni funzione in esecuzione, un blocco (il *frame*) con i parametri, le variabili locali e l’indirizzo a cui tornare; i frame si impilano a ogni chiamata e si tolgono a ogni ritorno, e l’ultimo arrivato è il primo a uscire**.'),
 cod,
 c.AN('F2.3.2', 'La pila durante le chiamate'),
 c.DOM(2),
 definizione('Heap',
   'L’**heap** è **l’area di memoria da cui il programma ottiene, durante l’esecuzione, blocchi di dimensione e durata scelte da lui, che restano occupati finché non vengono liberati**.'),
 casi('Chi libera la memoria dell’heap?', [
   caso('forse', 'In C (livello medio)', icona='wrench', testo='la libera il **programmatore**: *malloc* chiede un blocco, *free* lo restituisce. Se dimentica, resta occupato (*memory leak*); se lo usa dopo, il programma è imprevedibile'),
   caso('si', 'In Java e Python (alto livello)', icona='recycle', testo='il **garbage collector** libera da solo gli oggetti che nessuna parte del programma può più raggiungere; gli oggetti stanno nell’heap e le variabili nello stack contengono solo riferimenti')],
   aClic=True),

 # ------------------------------------------------ 2.4 · lo stesso programma in tre linguaggi
 c.SEZ('2.4', 'Che cosa cambia scrivendo lo stesso programma in tre linguaggi?', 'columns-3'),
 c.SC('F2.4.1', 'Somma da 1 a n in tre linguaggi'),
 {'tipo': 'tabella', 'titolo': 'Dal sorgente al processo, nei tre linguaggi', 'righe': [
   ['', 'C', 'Java', 'Python'],
   ['**Come si avvia**', '`gcc somma.c -o somma`, poi `./somma`', '`javac Somma.java`, poi `java Somma`', '`python somma.py`'],
   ['**Che cosa produce la traduzione**', 'un **eseguibile nativo**, in linguaggio macchina', 'un file di **bytecode** (`Somma.class`)', '**bytecode**, in memoria, a ogni avvio'],
   ['**Processo che parte**', 'il programma stesso', 'la **macchina virtuale** Java (JVM), che esegue il bytecode', 'l’**interprete** Python (CPython), che esegue il bytecode'],
   ['**Memoria dell’heap**', 'liberata dal programmatore', 'liberata dal garbage collector', 'liberata dal garbage collector']]},
 c.DOM(3),
]

BREVE = {'2.1': 'Il traduttore', '2.2': 'Dal file al processo', '2.3': 'La memoria', '2.4': 'C, Java e Python'}
sezione = None
for s in S:
    if s['tipo'] == 'sezione': sezione = s['num']; continue
    if sezione and s['tipo'] not in ('domanda', 'errore', 'copertina'):
        s['occhiello'] = sezione + ' · ' + s.get('occhiello', BREVE[sezione])

if __name__ == '__main__':
    c.scrivi(OUT, S, stile='tema', supporto='quadretti', carattere='STIX Two Text')
