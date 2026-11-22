# Slide di Presenta in aula · Capitolo 1 · Dal problema al programma
# 17/11/2026: stile «tema» come Logica e IA simbolica e Machine learning (references/linguaggio-visivo.md della skill 2).
# CARTA D'IDENTITÀ VISIVA del modulo (da far approvare a Patrick):
#   Supporto: foglio a quadretti (come il quaderno dove si scrive il codice) · Motivo: la riga di codice, il blocco di codice con i suoi colori
#   Gesto: tradurre = dal testo scritto dalle persone alle istruzioni della macchina (il filo va dall'alto livello al basso livello)
#   Protagonisti: Rossum, Böhm, Dijkstra, Nygaard, Kay, Colmerauer nei capitoli 2 e 3 · Colore: il colore del modulo; rosso = errore ·
#   Caratteri: STIX Two Text per i titoli + Inter per il testo.
# Regole: niente msg/riga/nota né «In altre parole»; un elemento per clic; formule in anatomia; domande nello stesso ordine della pagina;
# ogni idea una volta sola. Contenuto = testi/cap-01.md, stesso ordine.
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from slidelib import *
configura(modulo='Python e linguaggi di programmazione')
c = Capitolo(1)
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(QUI, '..')
c.usati['fig'].add('F1.1.1')     # lo schema «Dal problema alla macchina» è la slide flusso con lo stesso titolo
c.usati['fig'].add('F1.2.1')     # lo schema della pagina è la tabella «La stessa somma in tre forme» (la tabella delle slide ha caratteri grandi)


S = [
 c.COP('Da un problema a un programma: che cosa capisce la macchina e come si traduce un linguaggio di alto livello.',
       foto=F('local:assets/foto-slide/cap-01-copertina.svg', '', 'La stessa somma in Python, in assembly e in linguaggio macchina')),

 # ------------------------------------------------ 1.1 · domanda: come si passa da un problema a un programma?
 c.SEZ('1.1', 'Come si passa da un problema a un programma?', 'code'),
 definizione('Problema',
   'Un **problema** è **un obiettivo da raggiungere: ottenere un risultato in uscita** (*output*) **con determinate caratteristiche, a partire da certi dati in ingresso** (*input*).',
   [['list', '**Input**: l’elenco dei voti di una classe'],
    ['award', '**Output**: il voto più alto'],
    ['check', '**Condizione**: nessun voto dell’elenco è maggiore di quello trovato']]),
 definizione('Algoritmo',
   'Un **algoritmo** è un **procedimento finito**, formato da una **sequenza ordinata di passi elementari**, che **trasforma dati in ingresso** (*input*) **in dati in uscita** (*output*) per risolvere un problema.'),
 flusso('L’algoritmo del voto più alto', [
   nd('1', 'prendi il primo voto e tienilo da parte come «il più alto finora»', icona='hand'),
   nd('2', 'guarda uno per uno gli altri voti: se uno è maggiore, tieni da parte quello', icona='search'),
   nd('3', 'quando i voti sono finiti, quello che tieni da parte è il voto più alto', icona='award', tono='fine')],
   sotto=['un **algoritmo generico**: in italiano, **non dipende da nessun linguaggio**; spesso si salta, ma c’è comunque']),
 definizione('Linguaggio di programmazione',
   'Un **linguaggio di programmazione** è **un linguaggio formale, con sintassi e semantica stabilite in modo esplicito, i cui enunciati descrivono un algoritmo in una forma che un computer può eseguire, direttamente o dopo una traduzione**.',
   [['languages', '**Formalizzare**: ogni istruzione ha una forma stabilita e **un solo significato**'],
    ['file-code', 'un algoritmo scritto in un linguaggio di programmazione è un **programma**']]),
 c.COD(['voti = [6, 8, 7, 9, 5]', 'massimo = voti[0]', 'for voto in voti:', '    if voto > massimo:', '        massimo = voto', 'print(massimo)'],
       'Il programma del voto più alto', [
   ['list', 'la prima riga è l’elenco dei voti (l’input)'],
   ['list-ordered', 'le altre seguono i tre passi dell’algoritmo']]),
 flusso('Dal problema alla macchina', [
   nd('Problema', 'il voto più alto'),
   nd('Algoritmo', 'i passi, in italiano'),
   nd('Programma', 'in un linguaggio'),
   nd('Macchina', 'istruzioni elementari: sommare, spostare, confrontare', tono='fine')],
   frecce=['si risolve', 'si formalizza', 'si traduce'],
   sotto=['il programma **non è ancora eseguibile direttamente**: va **tradotto** nelle istruzioni elementari del processore']),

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
]

BREVE = {'1.1': 'Dal problema al programma', '1.2': 'Macchina e assembly', '1.3': 'I livelli', '1.4': 'Compilatore e interprete'}
sezione = None
for s in S:
    if s['tipo'] == 'sezione': sezione = s['num']; continue
    if sezione and s['tipo'] not in ('domanda', 'errore', 'copertina'):
        s['occhiello'] = sezione + ' · ' + s.get('occhiello', BREVE[sezione])

if __name__ == '__main__':
    c.scrivi(OUT, S, stile='tema', supporto='quadretti', carattere='STIX Two Text')
