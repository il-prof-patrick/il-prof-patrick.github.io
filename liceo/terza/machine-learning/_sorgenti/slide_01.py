# Slide di Presenta in aula · Capitolo 1 · Che cos’è il machine learning e come impara
# Forme «schema geometrico» (scrittura-e-forma.md, parte 2): contenuto = quello del sito.
# Ogni paragrafo è un discorso: domanda (apertura) → esempio o dimostrazione → nome (definizione formale) → domanda successiva.
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from slidelib import *
configura(modulo='Machine learning')
c = Capitolo(1)
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(QUI, '..')
c.usati['fig'].add('F1.1.1')     # lo schema dei tre pezzi è la tabella «I tre pezzi della definizione»

S = [
 c.COP('Che cosa vuol dire che un programma impara, e in quali modi lo fa.'),

 # ------------------------------------------------ 1.1 · domanda: che cosa vuol dire «imparare»?
 c.SEZ('1.1', 'Che cosa vuol dire, con precisione, che un programma «impara»?', 'graduation-cap'),
 c.DOM(0),
 dict(definizione('Il *machine learning* in simboli', '**⟨T, P, E⟩**<br>**E₁ ⊂ E₂ ⟹ p(E₂) > p(E₁)**',
   msg='La definizione di Tom Mitchell (1997), che si usa ancora oggi'), ruolo='formula'),
 gettoni('I tre pezzi: ⟨T, P, E⟩', [], [
   ['target', 'T · il compito', 'ciò che il programma deve fare'],
   ['gauge', 'P · la misura di prestazione', 'dice con un numero quanto bene il programma svolge T'],
   ['database', 'E · l’esperienza', 'gli esempi o le prove su cui il programma si esercita']],
   foto=c.FOBOX('1.1', 'Tom Mitchell'), msg='⟨T, P, E⟩ è la terna che descrive un **problema di apprendimento**'),
 dict(gettoni('Come si legge la formula', [], [
   ['ruler', 'p(E)', 'il valore che la misura P assegna al programma nel compito T dopo l’esperienza E'],
   ['layers', 'E₁ ⊂ E₂', 'l’esperienza E₂ comprende tutta E₁ e qualcosa in più'],
   ['arrow-right', '⟹', 'si legge «allora»: il programma **impara** se, quando l’esperienza cresce, il valore della prestazione cresce']]), ruolo='simboli'),
 definizione('Il *machine learning*', 'Un programma **impara dall’esperienza E**, rispetto a un **compito T** e a una **misura di prestazione P**, se la sua prestazione nel compito T, misurata da P, **migliora con l’esperienza E**.',
   parafrasi='Per dire che un programma ha imparato bisogna saper indicare il compito, l’esperienza e la prestazione. Se una delle tre manca, non si può parlare di apprendimento.',
   nota='Il *machine learning* (apprendimento automatico) è il settore dell’IA che studia i programmi capaci di migliorare la propria prestazione attraverso l’esperienza.'),
 {'tipo': 'tabella', 'titolo': 'I tre pezzi della definizione', 'msg': 'La prestazione è **un numero**: il programma ha imparato se, dopo l’esperienza, quel numero è migliore di prima', 'righe': [
   ['', 'Compito T', 'Esperienza E', 'Prestazione P'],
   ['**Tastiera del telefono**', 'proporre la parola successiva', 'i messaggi che hai scritto', 'quante volte scegli la parola proposta'],
   ['**Filtro antispam**', 'decidere se una mail è spam', 'le mail che gli utenti hanno segnalato', 'percentuale di mail classificate bene'],
   ['**Programma di dama**', 'giocare a dama', 'le partite giocate', 'percentuale di partite vinte']]},
 gettoni('Arthur Samuel e la dama', [], [
   ['gamepad-2', '1952', 'Arthur Samuel, ingegnere dell’IBM, comincia un programma che gioca a dama e **migliora giocando**'],
   ['tag', '1959', 'il termine *machine learning* compare nel titolo di un suo articolo'],
   ['trophy', '1962', 'il programma vince una partita contro Robert Nealey, un forte giocatore del Connecticut']],
   foto=c.FOBOX('1.1', 'Arthur Samuel e un IBM 7090 (1959)', 1), occhiello='Nella storia',
   msg='Dopo qualche anno il programma batteva regolarmente il suo autore'),

 # ------------------------------------------------ 1.2 · domanda: e se le eccezioni non finiscono mai?
 c.SEZ('1.2', 'Le regole le può scrivere una persona. E se le eccezioni non finiscono mai?', 'bird'),
 gettoni('Il limite delle regole scritte a mano', [], [
   ['scroll-text', 'Sistema a regole', 'una persona scrive i fatti e le regole, il computer le applica'],
   ['bird', 'Le eccezioni', '«gli uccelli volano», ma non i pinguini. E poi gli struzzi, i kiwi, un passero con un’ala ferita'],
   ['hourglass', 'Il collo di bottiglia', 'ogni eccezione deve essere prevista e scritta da una persona']],
   msg='È il collo di bottiglia dell’acquisizione della conoscenza: tutto ciò che il programma sa passa da qualcuno che lo scrive'),
 dict(c.AN('F1.2.1', 'Chi scrive le regole?'), msg='Il machine learning rovescia il procedimento: **le regole non si scrivono, si ricavano dagli esempi**'),
 {'tipo': 'tabella', 'titolo': 'Il cambio ha un prezzo', 'msg': 'Ciò che il programma ricava dagli esempi si chiama **modello** (1.4). Un modello dà **la risposta più probabile**, e spesso non sa dire perché', 'righe': [
   ['', 'Sistema a regole', 'Modello di machine learning'],
   ['Da dove viene la conoscenza', 'da un esperto, che la scrive', 'dagli esempi'],
   ['Che cosa serve', 'un esperto e molto tempo', 'molti dati'],
   ['Risposta', '**certa**: segue dalle regole', '**probabile**: può essere sbagliata'],
   ['Spiegazione', 'la catena delle regole applicate', 'spesso difficile da ottenere'],
   ['Caso mai previsto', 'nessuna risposta, o risposta sbagliata', 'una risposta per somiglianza con i casi visti']]},

 # ------------------------------------------------ 1.3 · domanda: conviene sempre?
 c.SEZ('1.3', 'Conviene sempre far imparare la macchina?', 'scale'),
 c.ERR(0),
 gettoni('Quando il machine learning serve', [], [
   ['scan-face', 'La regola esiste ma nessuno la sa scrivere', 'riconoscere un volto, capire una frase detta a voce'],
   ['refresh-cw', 'La regola cambia nel tempo', 'chi manda spam cambia le parole appena un filtro le blocca'],
   ['users', 'I casi sono troppi e troppo personali', 'quale video proporre a ciascuno di milioni di utenti']]),
 gettoni('Quando non serve, o è sbagliato usarlo', [], [
   ['calculator', 'La regola è nota ed esatta', 'calcolare l’IVA, ordinare una rubrica: un modello lo farebbe peggio e con più fatica'],
   ['database', 'I dati sono pochi', 'senza esempi non c’è nulla da cui imparare'],
   ['shield-check', 'Serve una risposta certa o spiegabile', 'il dosaggio di un farmaco che ha una formula, una decisione che per legge va motivata']]),
 c.WG('regoleoml', 'Regole o machine learning?'),

 # ------------------------------------------------ 1.4 · domanda: come si impara dagli esempi con la risposta?
 c.SEZ('1.4', 'Come si impara da esempi che hanno già la risposta giusta?', 'tag'),
 dict(definizione('Il modello in simboli', '**D = {(x₁, y₁), (x₂, y₂), …, (xₙ, yₙ)}**<br>**f : X → Y,  f(xᵢ) ≈ yᵢ**<br>**ŷₙ₊₁ = f(xₙ₊₁)**',
   msg='Dagli esempi con la risposta giusta il programma ricava un modello. Che cos’è, con precisione?'), ruolo='formula'),
 dict(gettoni('Come si legge', [], [
   ['database', 'D = {(x₁, y₁), …, (xₙ, yₙ)}', 'i **dati**: n esempi, ciascuno un ingresso xᵢ con la sua risposta giusta yᵢ'],
   ['function-square', 'f : X → Y,  f(xᵢ) ≈ yᵢ', 'il **modello**: una funzione dagli ingressi possibili X alle risposte possibili Y, scelta perché sugli esempi dia la risposta giusta il più spesso possibile'],
   ['wand', 'ŷₙ₊₁ = f(xₙ₊₁)', 'la **risposta del modello** per un ingresso nuovo, il numero n + 1, che in D non c’è. Il cappello dice che è calcolata, e può essere sbagliata']]), ruolo='simboli'),
 definizione('Modello', 'Un **modello** è una **funzione f : X → Y ricavata da un insieme di esempi D**, scelta in modo da dare sugli esempi la risposta giusta il più spesso possibile, che si usa per ottenere la risposta **ŷₙ₊₁ = f(xₙ₊₁)** per un ingresso nuovo xₙ₊₁.',
   parafrasi='È ciò che resta al programma dopo aver esaminato gli esempi, e che userà per rispondere sui casi nuovi.'),
 casi('Il modello dell’animazione del 1.2', [
   caso('si', 'I dati', icona='database', testo='**D** = {(passero, vola),<br>(pinguino, non vola),<br>(aquila, vola), …}'),
   caso('si', 'Il modello', icona='function-square', testo='**X** = {uccelli}<br>**Y** = {vola, non vola}<br>**f**(pinguino) = non vola'),
   caso('si', 'Un uccello nuovo', icona='bird', testo='non era tra le schede: è xₙ₊₁<br>**ŷₙ₊₁ = f(xₙ₊₁)** = non vola')],
   occhiello='Esempio', msg='Una risposta che nessuno aveva scritto, calcolata dalla funzione'),
 definizione('Apprendimento supervisionato', 'L’**apprendimento supervisionato** è il tipo di apprendimento automatico in cui il modello si costruisce a partire da **esempi accompagnati dall’uscita corretta y**, detta **etichetta** (*label*).',
   [['tag', 'Etichetta y: la risposta giusta di ogni esempio'], ['wand', 'Predizione: applicare il modello a un esempio nuovo xₙ₊₁, senza etichetta, per ottenere ŷₙ₊₁ = f(xₙ₊₁)']],
   parafrasi='È studiare su un eserciziario con le soluzioni: qualcuno, prima, ha scritto la soluzione di ogni esercizio.'),

 # ------------------------------------------------ 1.5 · domanda: categoria o numero?
 c.SEZ('1.5', 'La risposta da predire è una categoria o un numero?', 'binary'),
 {'tipo': 'tabella', 'titolo': 'Classificazione e regressione', 'msg': 'La differenza sta **solo nel tipo di etichetta**', 'righe': [
   ['', 'Classificazione', 'Regressione'],
   ['L’etichetta è', 'una **categoria**, scelta in un insieme finito', 'un **numero**'],
   ['La domanda è', '«quale?»', '«quanto?»'],
   ['Con gli studenti e una verifica', 'la verifica sarà superata o no?', 'che voto prenderà?'],
   ['Altri esempi', 'spam o non spam · quale cifra è scritta', 'prezzo di una casa · temperatura di domani'],
   ['Il modello produce', 'un confine tra le categorie', 'una linea che passa tra i punti']]},
 casi('Quante classi?', [
   caso('si', 'Binaria', icona='toggle-left', testo='le classi sono **due**: spam o non spam'),
   caso('si', 'Multiclasse', icona='layers', testo='le classi sono **più di due**: quale cifra è scritta')],
   msg='Le categorie di una classificazione si chiamano **classi**'),
 dict(c.AN('F1.5.1', 'Il confine di decisione'), msg='Il **confine di decisione** è la linea che divide il piano nelle regioni a cui il modello assegna **classi diverse**'),
 definizione('La retta che divide il piano', 'Una retta di equazione **y = mx + q** divide il piano in due semipiani: i punti con **y > mx + q** stanno **sopra** la retta, quelli con **y < mx + q** stanno **sotto**.',
   [['arrow-up', 'Retta y = −2x + 12 e studente (3; 8): −2·3 + 12 = 6, e 8 > 6: sta sopra'],
    ['arrow-down', 'Studente (1; 7): −2·1 + 12 = 10, e 7 < 10: sta sotto']],
   occhiello='Sotto il cofano'),
 dict(c.AN('F1.5.2', 'La retta di regressione'), msg='Regressione: non c’è un confine, il modello cerca **una linea che passi il più vicino possibile ai punti**'),
 c.DOM(1),

 # ------------------------------------------------ 1.6 · domanda: e senza risposte giuste?
 c.SEZ('1.6', 'Le etichette costano, e spesso non ci sono. Che cosa si può imparare senza?', 'shapes'),
 dict(c.AN('F1.6.1', 'Gruppi senza etichette'), msg='Un servizio di musica sa che cosa ascolta ogni utente, ma nessuno ha scritto «che tipo di ascoltatore è»'),
 definizione('Apprendimento non supervisionato', 'L’**apprendimento non supervisionato** è il tipo di apprendimento automatico in cui **gli esempi non hanno etichetta** e l’algoritmo ne **ricerca la struttura**.',
   [['shapes', '*Clustering*: dividere gli esempi in gruppi (*cluster*) di esempi simili tra loro e diversi dagli altri']],
   parafrasi='È riordinare un cassetto senza che nessuno abbia detto quali categorie usare: si mettono insieme le cose che si somigliano.'),
 c.ERR(1),

 # ------------------------------------------------ 1.7 · domanda: e se nessuno sa la mossa giusta?
 c.SEZ('1.7', 'Come si impara quando nessuno sa dire qual è la mossa giusta?', 'gamepad-2'),
 dict(c.AN('F1.7.1', 'Il ciclo agente–ambiente'), msg='Il programma di Samuel sapeva solo, a fine partita, se aveva vinto o perso'),
 definizione('Apprendimento per rinforzo', 'L’**apprendimento per rinforzo** (*reinforcement learning*) è il tipo di apprendimento automatico in cui un **agente** impara quali **azioni** compiere in un **ambiente**, sulla base delle **ricompense** che riceve in conseguenza delle proprie azioni.',
   [['bot', 'Agente: il programma che decide e agisce'], ['grid-3x3', 'Ambiente: tutto ciò con cui l’agente interagisce'],
    ['move', 'Azione: una delle mosse che l’agente può compiere'], ['trophy', 'Ricompensa (*reward*): il numero con cui l’ambiente valuta l’effetto di un’azione']],
   parafrasi='È imparare per tentativi, come si impara ad andare in bicicletta: si prova, si cade, e si ripete ciò che ha funzionato.'),
 gettoni('Il programma che gioca contro se stesso', [], [
   ['copy', 'Una copia di se stesso', 'Samuel non poteva giocare migliaia di partite di persona: fa giocare il programma contro una sua copia'],
   ['trophy', 'Chi vince resta', 'la versione che vinceva veniva tenuta, l’altra scartata'],
   ['history', '*Self-play*', 'l’idea è ancora alla base dei programmi che giocano meglio degli esseri umani']],
   occhiello='Nella storia'),

 # ------------------------------------------------ 1.8 · domanda: quale tipo?
 c.SEZ('1.8', 'Davanti a un problema, come si riconosce il tipo di apprendimento?', 'git-branch'),
 dict(c.SC('F1.8.1', 'Due domande per scegliere'), msg='Gli esempi hanno la risposta giusta? C’è un agente che riceve ricompense?'),
 {'tipo': 'tabella', 'titolo': 'I tipi a confronto', 'righe': [
   ['Tipo', 'Che cosa riceve', 'Che cosa produce', 'Dove lo incontri'],
   ['**Classificazione**', 'esempi con etichetta a categorie', 'la categoria di un caso nuovo', 'filtro antispam, sblocco con il volto'],
   ['**Regressione**', 'esempi con etichetta numerica', 'un numero per un caso nuovo', 'tempo di arrivo sul navigatore, prezzo di un’auto usata'],
   ['**Non supervisionato**', 'esempi senza etichetta', 'gruppi di esempi simili', 'album di foto per persona, gruppi di clienti'],
   ['**Per rinforzo**', 'ricompense dopo le azioni', 'una strategia di azione', 'programmi che giocano, robot che imparano a camminare']]},
 c.WG('tipoml', 'Che tipo di apprendimento è?'),

 # ------------------------------------------------ 1.9 · domanda: per quali fasi si passa?
 c.SEZ('1.9', 'Dai dati al modello in uso: per quali fasi si passa?', 'workflow'),
 dict(c.SC('F1.9.1', 'Le sei fasi della pipeline'), msg='Sono le fasi dell’apprendimento supervisionato, sempre nello stesso ordine'),
 {'tipo': 'tabella', 'titolo': 'Che cosa si fa in ogni fase', 'righe': [
   ['Fase', 'Che cosa si fa', 'Dove si approfondisce'],
   ['**Dati**', 'si raccolgono gli esempi, ciascuno con la sua etichetta', 'capitolo 2'],
   ['**Preparazione** (*preprocessing*)', 'si puliscono i dati grezzi e si portano in una forma che l’algoritmo sa leggere', '2.6 e 2.7'],
   ['**Divisione** (*split*)', 'una parte grande per costruire il modello (*training set*), una piccola messa da parte per controllarlo (*test set*)', '5.2'],
   ['**Addestramento** (*training*)', 'un algoritmo di apprendimento costruisce il modello dagli esempi del *training set*', 'capitolo 4'],
   ['**Valutazione** (*testing*)', 'si misura la prestazione sugli esempi del *test set*, che il modello non ha mai visto', 'capitolo 5'],
   ['**Utilizzo**', 'il modello riceve casi nuovi, senza etichetta, e ne predice l’uscita', 'capitolo 11']]},
 definizione('*Pipeline*', 'Una ***pipeline*** di machine learning è la **sequenza ordinata delle fasi** che portano dai dati grezzi a un modello in uso, nella quale **il risultato di ogni fase è l’ingresso della successiva**.',
   parafrasi='È una catena di montaggio: a un capo entrano i dati così come sono stati raccolti, all’altro esce un modello che risponde sui casi nuovi.'),
]

BREVE = {'1.1': 'La definizione', '1.2': 'Dalle regole ai dati', '1.3': 'Quando serve', '1.4': 'Supervisionato', '1.5': 'Classificazione e regressione',
         '1.6': 'Non supervisionato', '1.7': 'Per rinforzo', '1.8': 'Quale tipo?', '1.9': 'La pipeline'}
sez = None
for s in S:
    if s['tipo'] == 'sezione': sez = s['num']; continue
    if sez and s['tipo'] not in ('domanda', 'errore', 'copertina'):
        s['occhiello'] = sez + ' · ' + s.get('occhiello', BREVE[sez])

if __name__ == '__main__':
    c.scrivi(OUT, S, stile='schema')
