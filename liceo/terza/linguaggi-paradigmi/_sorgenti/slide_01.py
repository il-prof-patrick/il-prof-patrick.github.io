# Slide di Presenta in aula · Capitolo 1 · I linguaggi di programmazione
# 17/11/2026: stile «tema» come Logica e IA simbolica e Machine learning (references/linguaggio-visivo.md della skill 2).
# CARTA D'IDENTITÀ VISIVA del modulo (da far approvare a Patrick):
#   Supporto: foglio a quadretti (come il quaderno dove si scrive il codice) · Motivo: la riga di codice, il blocco di codice con i suoi colori
#   Gesto: tradurre = dal testo scritto dalle persone alle istruzioni della macchina (il filo va dall'alto livello al basso livello)
#   Protagonisti: Hejlsberg (1.5); Rossum, Böhm, Dijkstra, Nygaard, Kay, Colmerauer nei capitoli 2 e 3 · Colore: il colore del modulo; rosso = errore ·
#   Caratteri: STIX Two Text per i titoli + Inter per il testo.
# Regole: niente msg/riga/nota né «In altre parole»; un elemento per clic; formule in anatomia; domande nello stesso ordine della pagina;
# ogni idea una volta sola. Contenuto = testi/cap-01.md, stesso ordine.
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from slidelib import *
configura(modulo='Linguaggi e paradigmi')
c = Capitolo(1)
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(QUI, '..')
c.usati['fig'].add('F1.1.1')     # lo schema «Dal problema alla macchina» è già la slide «Tra le persone e la macchina»
c.usati['fig'].add('F1.2.1')     # lo schema della pagina è la tabella «La stessa somma in tre forme» (la tabella delle slide ha caratteri grandi)


S = [
 c.COP('Perché esistono tanti linguaggi, in che cosa si distinguono e come si sceglie quello adatto.',
       foto=F('local:assets/foto-slide/cap-01-copertina.svg', '', 'La stessa somma in Python, in assembly e in linguaggio macchina')),

 # ------------------------------------------------ 1.1 · domanda: che cosa sta tra noi e la macchina?
 c.SEZ('1.1', 'Che cosa sta tra il nostro modo di ragionare e le istruzioni della macchina?', 'code'),
 flusso('Tra le persone e la macchina', [
   nd('Noi', 'ragioniamo **per problemi**: «ordina questa lista», «trova il percorso più breve»', icona='user'),
   nd('Il linguaggio', 'di programmazione: il traduttore che sta **in mezzo**', icona='code', tono='fine'),
   nd('La macchina', 'sa eseguire solo **istruzioni elementari**: sommare, spostare un dato, confrontare due valori', icona='cpu')]),
 definizione('Linguaggio di programmazione',
   'Un **linguaggio di programmazione** è **un linguaggio formale, con sintassi e semantica stabilite in modo esplicito, i cui enunciati descrivono un algoritmo in una forma che un computer può eseguire, direttamente o dopo una traduzione**.'),
 gettoni('Perché conoscere le differenze', [], [
   ['map-pin', 'Dove un programma gira', 'uno *script* Python funziona su Windows, Mac e Linux; un eseguibile per Windows non parte su un Mac'],
   ['gauge', 'Quanto è veloce', 'dipende da come il linguaggio viene tradotto ed eseguito'],
   ['bug', 'Che errori si possono fare', 'alcuni si scoprono prima di partire, altri a metà esecuzione']]),
 flusso('Le tre tappe del modulo', [
   nd('Capitolo 1', 'come si classificano i linguaggi: livello, esecuzione, tipi, scopo', icona='layers'),
   nd('Capitolo 2', 'come funziona **Python**, il linguaggio che useremo', icona='file-code'),
   nd('Capitolo 3', 'i **paradigmi**: i diversi modi di pensare e organizzare un programma', icona='git-branch')]),

 # ------------------------------------------------ 1.2 · domanda: qual è il linguaggio che la macchina capisce davvero?
 c.SEZ('1.2', 'Qual è il linguaggio che la macchina capisce davvero?', 'cpu'),
 definizione('Linguaggio macchina',
   'Il **linguaggio macchina** è **il linguaggio formato dalle istruzioni dell’ISA di una CPU, codificate in sequenze di bit, che quella CPU esegue direttamente**.',
   [['cpu', '**CPU diverse hanno linguaggi macchina diversi**: quello dei PC (famiglia *x86*) non è quello dei telefoni (famiglia *ARM*)']]),
 definizione('Assembly',
   'L’**assembly** è **un linguaggio che rappresenta ogni istruzione macchina con un nome leggibile, il *mnemonico*, e i suoi dati con nomi di registri o di valori**. Un programma chiamato **assemblatore** lo traduce in linguaggio macchina.'),
 anatomia('Un’istruzione assembly', 'add x5, x6, x7', [
   ['add', 'codice operativo (*opcode*)', 'che cosa fare: sommare'],
   ['x5', 'operando', 'il registro dove va il risultato'],
   ['x6', 'operando', 'il primo addendo'],
   ['x7', 'operando', 'il secondo addendo']],
   effetto='somma i registri x6 e x7 e metti il risultato in x5'),
 {'tipo': 'tabella', 'titolo': 'La stessa somma in tre forme', 'righe': [
   ['Forma', 'Come si scrive', 'Che cosa dice'],
   ['**Python** (alto livello)', '`z = x + y`', 'somma x e y e metti il risultato in z'],
   ['**Assembly** RISC-V', '`add x5, x6, x7`', 'somma i registri x6 e x7 e metti il risultato nel registro x5'],
   ['**Linguaggio macchina** RISC-V (32 bit)', '`0000000 00111 00110 000 00101 0110011`', 'i campi, da sinistra: *funct7*, *rs2* (x7), *rs1* (x6), *funct3*, *rd* (x5), *opcode*'],
   ['**x86** (un’altra CPU)', '`add eax, ebx`', 'in linguaggio macchina `01 D8`: la stessa operazione, con un’altra codifica']]},
 c.SC('F1.2.2', 'Dentro l’istruzione di 32 bit'),
 c.DOM(0),

 # ------------------------------------------------ 1.3 · domanda: quanto nasconde della macchina?
 c.SEZ('1.3', 'Quanto un linguaggio nasconde della macchina?', 'layers'),
 definizione('Livello di un linguaggio',
   'Il **livello** di un linguaggio di programmazione è **il grado di astrazione rispetto all’hardware, cioè quanto il linguaggio nasconde i dettagli della macchina (registri, indirizzi di memoria, istruzioni della CPU)**.',
   [['arrow-up', '**Alto livello**: vicino al modo di ragionare delle persone'],
    ['arrow-down', '**Basso livello**: vicino alla macchina, dà più controllo sull’hardware']]),
 c.SC('F1.3.1', 'La scala dei livelli'),
 {'tipo': 'tabella', 'titolo': 'Basso livello e alto livello', 'righe': [
   ['', 'Basso livello (assembly, C)', 'Alto livello (Python, Java)'],
   ['**Astrazione**', 'poca: si gestiscono registri, memoria, indirizzi', 'molta: la macchina è nascosta'],
   ['**Portabilità**', 'scarsa: legato alla CPU (assembly) o da ricompilare (C)', 'buona: lo stesso programma su macchine diverse'],
   ['**Leggibilità**', 'bassa', 'alta'],
   ['**Controllo dell’hardware**', 'massimo', 'limitato'],
   ['**Quanto codice serve**', 'molto', 'poco']]},
 casi('Il tempo del programmatore costa più di quello della macchina', [
   caso('no', 'Tutto in assembly', icona='wrench', testo='il massimo controllo, ma **molto codice**, più errori e difficile da leggere'),
   caso('si', 'Un linguaggio di alto livello', icona='graduation-cap', testo='si rinuncia a un po’ di controllo per **scrivere meno codice**, con meno errori e leggibile da altri')],
   aClic=True),

 # ------------------------------------------------ 1.4 · domanda: come si traduce?
 c.SEZ('1.4', 'Come si traduce un linguaggio di alto livello nel linguaggio della CPU?', 'file-cog'),
 definizione('Compilatore e interprete',
   'Un **compilatore** è **un programma che traduce l’intero codice sorgente in un file eseguibile, prima dell’esecuzione**.\n\n'
   'Un **interprete** è **un programma che legge il codice sorgente ed esegue le istruzioni una alla volta, traducendole mentre le esegue**.',
   [['file-code', '**Codice sorgente**: il testo scritto dal programmatore'],
    ['file-cog', '**Codice oggetto** o **eseguibile**: il risultato della traduzione']]),
 c.AN('F1.4.1', 'Lo stesso programma, compilato e interpretato'),
 {'tipo': 'tabella', 'titolo': 'Compilatore e interprete a confronto', 'righe': [
   ['', 'Compilatore', 'Interprete'],
   ['**Velocità di esecuzione**', 'alta: il programma è già in linguaggio macchina', 'più bassa: si traduce mentre si esegue'],
   ['**Errori**', 'molti si trovano **prima** dell’esecuzione', 'si scoprono **quando** l’istruzione viene eseguita'],
   ['**Portabilità**', 'l’eseguibile è legato a una CPU e a un sistema operativo; si ricompila il sorgente', 'lo stesso sorgente gira ovunque ci sia l’interprete'],
   ['**Distribuzione**', 'si consegna l’eseguibile, senza sorgente né compilatore', 'si consegna il sorgente e serve l’interprete installato']]},
 c.SC('F1.4.2', 'Tre strade dal sorgente alla CPU'),
 c.DOM(1, testo='Il C è «compilato» e Python «interpretato»: è una proprietà del linguaggio?'),

 # ------------------------------------------------ 1.5 · domanda: che cosa controlla sui tipi, e quando?
 c.SEZ('1.5', 'Che cosa controlla un linguaggio sui tipi, e quando?', 'shield-check'),
 definizione('Tipizzazione',
   'La **tipizzazione** di un linguaggio è **l’insieme delle regole con cui il linguaggio assegna i tipi ai valori e controlla che le operazioni siano compatibili con essi**.\n\n'
   'Le regole si descrivono con due domande indipendenti: **quando** si controllano i tipi e **quanto severamente**.'),
 casi('Quando si controllano i tipi', [
   caso('si', 'Tipizzazione statica', icona='shield-check', testo='**prima dell’esecuzione** (in compilazione); ogni variabile ha un tipo dichiarato'),
   caso('forse', 'Tipizzazione dinamica', icona='clock', testo='**durante l’esecuzione**; a una variabile si possono assegnare di volta in volta valori di tipo diverso')],
   aClic=True),
 casi('Quanto severamente si controllano', [
   caso('si', 'Tipizzazione forte', icona='shield-check', testo='un’operazione tra tipi incompatibili è un **errore**'),
   caso('forse', 'Tipizzazione debole', icona='refresh-cw', testo='il linguaggio **converte i tipi da sé**, a volte con risultati sorprendenti')],
   aClic=True),
 c.SC('F1.5.1', 'Le due domande sui tipi'),
 c.DOM(2),
 c.AN('F1.5.2', 'Un testo dove serve un numero'),
 anatomia('Tipi senza scriverli', 'var x = 5;', [
   ['var', 'il tipo non è scritto', 'il compilatore lo **deduce** (*type inference*)'],
   ['x', 'la variabile', 'avrà un tipo fisso'],
   ['5', 'un numero intero', 'da qui il compilatore ricava che `x` è un intero']],
   effetto='in Java la tipizzazione resta statica: il tipo c’è ed è fisso, ma lo ha capito il compilatore',
   occhiello='Esempio'),
 gettoni('TypeScript', [], [
   ['scroll-text', 'JavaScript', 'tipizzazione dinamica e debole: comodo per piccoli script, scomodo nei grandi progetti, dove gli errori di tipo emergono solo a programma avviato'],
   ['shield-check', 'TypeScript', 'il 1° ottobre 2012 Microsoft lo presenta: lo ha progettato Anders Hejlsberg. È JavaScript con **tipi facoltativi**, controllati prima dell’esecuzione e poi tradotti in JavaScript normale'],
   ['history', 'Il segno', 'i tipi statici servono anche dove non erano previsti']],
   occhiello='Nella storia'),

 # ------------------------------------------------ 1.6 · domanda: a che cosa serve?
 c.SEZ('1.6', 'Un linguaggio è fatto per tutto, o per un lavoro preciso?', 'target'),
 {'tipo': 'tabella', 'titolo': 'Un linguaggio per ogni lavoro', 'righe': [
   ['Lavoro', 'Linguaggio', 'Esempio'],
   ['Descrivere la **struttura** di una pagina web', 'HTML', '`<h1>Ciao</h1>`'],
   ['Descrivere l’**aspetto** di una pagina', 'CSS', '`h1 { color: teal; }`'],
   ['**Interrogare** una base di dati', 'SQL', '`SELECT nome FROM studenti WHERE voto > 6;`'],
   ['**Automatizzare** operazioni del sistema operativo', 'linguaggio di *scripting* (shell)', '`mv *.txt archivio/`'],
   ['Fare **quasi qualsiasi cosa** (dati, web, automazione, intelligenza artificiale)', 'Python (uso generale)', '`print(sum(range(1, 11)))`']]},
 c.SC('F1.6.1', 'Quando i dati diventano codice'),
 gettoni('Come si sceglie un linguaggio', [], [
   ['target', 'Il dominio', 'che cosa devo costruire'],
   ['gauge', 'Le prestazioni', 'quanto deve essere veloce il programma'],
   ['library', 'Le librerie', 'che cosa è già pronto da usare'],
   ['users', 'La comunità', 'chi può aiutare quando serve']]),
 casi('Dal lavoro al linguaggio', [
   caso('si', 'App per iPhone', icona='smartphone', testo='**Swift**'),
   caso('si', 'Pagina web interattiva', icona='globe', testo='**JavaScript**'),
   caso('si', 'Analisi di dati', icona='chart-bar', testo='**Python**')],
   occhiello='Esempio', aClic=True),

 # ------------------------------------------------ 1.7 · domanda: che cosa cambia scrivendo lo stesso programma?
 c.SEZ('1.7', 'Che cosa cambia scrivendo lo stesso programma in tre linguaggi?', 'columns-3'),
 c.SC('F1.7.1', 'Somma da 1 a n in tre linguaggi'),
 {'tipo': 'tabella', 'titolo': 'Che cosa cambia da un linguaggio all’altro', 'righe': [
   ['', 'C', 'Java', 'Python'],
   ['**Tipi**', 'dichiarati (statici, deboli)', 'dichiarati (statici, forti)', 'non dichiarati (dinamici, forti)'],
   ['**Blocchi**', 'parentesi graffe', 'parentesi graffe', '**rientro** (indentazione)'],
   ['**Esecuzione**', 'eseguibile nativo', 'bytecode e macchina virtuale (JVM)', 'bytecode e interprete CPython']]},
]

BREVE = {'1.1': 'Di che cosa parliamo', '1.2': 'Macchina e assembly', '1.3': 'Per livello', '1.4': 'Compilatore e interprete',
         '1.5': 'Per tipizzazione', '1.6': 'Per scopo', '1.7': 'C, Java e Python'}
sezione = None
for s in S:
    if s['tipo'] == 'sezione': sezione = s['num']; continue
    if sezione and s['tipo'] not in ('domanda', 'errore', 'copertina'):
        s['occhiello'] = sezione + ' · ' + s.get('occhiello', BREVE[sezione])

if __name__ == '__main__':
    c.scrivi(OUT, S, stile='tema', supporto='quadretti', carattere='STIX Two Text')
