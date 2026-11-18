# Slide di Presenta in aula · Capitolo 1 · Che cos’è il machine learning e come impara
# 17/11/2026: rifatte con lo stile «tema» come Logica e IA simbolica (references/linguaggio-visivo.md della skill 2).
# CARTA D'IDENTITÀ VISIVA del modulo (da far approvare a Patrick):
#   Supporto: foglio a quadretti, dove si segnano i punti di un grafico · Motivo: il punto (l'esempio) e la tabella degli esempi
#   Gesto: imparare = dagli esempi si ricava una funzione (il filo va dai dati al modello) · Protagonisti: Mitchell, Samuel (cap. 1);
#   Gorman, Anscombe, Wald (cap. 2) nel medaglione · Colore: verde acqua del modulo; rosso = errore ·
#   Caratteri: STIX Two Text per i titoli (come i libri di statistica e matematica) + Inter per il testo.
# Regole: niente msg/riga/nota né «In altre parole»; un elemento per clic; formule in anatomia (ogni simbolo collegato al suo
# significato); domande-richiamo prima della spiegazione; ogni idea una volta sola. Contenuto = testi/cap-01.md, stesso ordine.
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from slidelib import *
configura(modulo='Machine learning')
c = Capitolo(1)
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(QUI, '..')
c.usati['fig'].add('F1.1.1')     # lo schema dei tre pezzi è la tabella «I tre pezzi della definizione»


def FS(nome, alt):
    """Foto del medaglione: file di Wikimedia Commons (licenza e autore sulla pagina del file)."""
    from urllib.parse import quote
    return {'src': 'https://commons.wikimedia.org/wiki/Special:FilePath/%s?width=960' % quote(nome, safe=''), 'tit': '', 'alt': alt}


def sez(num, sotto, icona, foto=None):
    """Apertura di sezione; con `foto` il medaglione a sinistra (persona o oggetto del concetto)."""
    d = c.SEZ(num, sotto, icona)
    if foto: d['foto'] = foto
    return d


S = [
 c.COP('Che cosa vuol dire che un programma impara, e in quali modi lo fa.', foto=c.FOBOX('1.1', '', 1)),

 # ------------------------------------------------ 1.1 · domanda: che cosa vuol dire «imparare»?
 sez('1.1', 'Che cosa vuol dire, con precisione, che un programma «impara»?', 'graduation-cap', c.FOBOX('1.1', 'Tom Mitchell')),
 c.DOM(0),
 anatomia('Il machine learning in simboli', '⟨T, P, E⟩', [
   ['T', 'T · il compito', 'ciò che il programma deve fare'],
   ['P', 'P · la misura di prestazione', 'dice con un numero quanto bene il programma svolge T'],
   ['E', 'E · l’esperienza', 'gli esempi o le prove su cui il programma si esercita']],
   effetto='la terna ⟨T, P, E⟩ descrive un problema di apprendimento (Tom Mitchell, 1997)'),
 anatomia('Quando un programma impara', 'E₁ ⊂ E₂ ⟹ p(E₂) > p(E₁)', [
   ['E₁ ⊂ E₂', 'più esperienza', 'l’esperienza E₂ comprende tutta E₁ e qualcosa in più'],
   ['⟹', 'allora', 'si legge «allora»'],
   ['p(E₂) > p(E₁)', 'la prestazione cresce', 'p(E) è il valore che la misura P assegna al programma nel compito T dopo l’esperienza E']]),
 definizione('Il *machine learning*',
   'Il *machine learning* (apprendimento automatico) è il settore dell’IA che studia i programmi capaci di **migliorare la propria prestazione attraverso l’esperienza**.\n\n'
   'Un programma **impara dall’esperienza E**, rispetto a un **compito T** e a una **misura di prestazione P**, se la sua prestazione nel compito T, misurata da P, **migliora con l’esperienza E**.'),
 {'tipo': 'tabella', 'titolo': 'I tre pezzi della definizione', 'righe': [
   ['', 'Compito T', 'Esperienza E', 'Prestazione P'],
   ['**Tastiera del telefono**', 'proporre la parola successiva', 'i messaggi che hai scritto', 'quante volte scegli la parola proposta'],
   ['**Filtro antispam**', 'decidere se una mail è spam', 'le mail che gli utenti hanno segnalato', 'percentuale di mail classificate bene'],
   ['**Programma di dama**', 'giocare a dama', 'le partite giocate', 'percentuale di partite vinte']]},
 gettoni('Arthur Samuel e la dama', [], [
   ['1952', 'Un programma che gioca a dama', 'Arthur Samuel, ingegnere dell’IBM, comincia a scriverlo: **migliora giocando**'],
   ['1959', 'Il nome', 'il termine *machine learning* compare nel titolo di un suo articolo'],
   ['1962', 'La sfida', 'il programma vince una partita contro Robert Nealey, un forte giocatore del Connecticut']],
   foto=c.FOBOX('1.1', 'Arthur Samuel e un IBM 7090 (1959)', 1), occhiello='Nella storia'),

 # ------------------------------------------------ 1.2 · domanda: e se le eccezioni non finiscono mai?
 sez('1.2', 'Le regole le può scrivere una persona. E se le eccezioni non finiscono mai?', 'bird', FS('Struthio camelus portrait Whipsnade Zoo.jpg', 'Uno struzzo: un uccello che non vola')),
 gettoni('Il limite delle regole scritte a mano', [], [
   ['scroll-text', 'Sistema a regole', 'una persona scrive i fatti e le regole, il computer le applica'],
   ['bird', 'Le eccezioni', '«gli uccelli volano», ma non i pinguini. E poi gli struzzi, i kiwi, un passero con un’ala ferita'],
   ['hourglass', 'Il collo di bottiglia', 'ogni eccezione deve essere prevista e scritta da una persona: tutto ciò che il programma sa passa da qualcuno che lo scrive']]),
 c.AN('F1.2.1', 'Chi scrive le regole?'),
 {'tipo': 'tabella', 'titolo': 'Il cambio ha un prezzo', 'righe': [
   ['', 'Sistema a regole', 'Modello di machine learning'],
   ['Da dove viene la conoscenza', 'da un esperto, che la scrive', 'dagli esempi'],
   ['Che cosa serve', 'un esperto e molto tempo', 'molti dati'],
   ['Risposta', '**certa**: segue dalle regole', '**probabile**: può essere sbagliata'],
   ['Spiegazione', 'la catena delle regole applicate', 'spesso difficile da ottenere'],
   ['Caso mai previsto', 'nessuna risposta, o risposta sbagliata', 'una risposta per somiglianza con i casi visti']]},

 # ------------------------------------------------ 1.3 · domanda: conviene sempre?
 sez('1.3', 'Conviene sempre far imparare la macchina?', 'scale', FS('Sharp Scientific Calculator.jpg', 'Una calcolatrice scientifica')),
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
 sez('1.4', 'Come si impara da esempi che hanno già la risposta giusta?', 'tag', FS('EnglishFlashCardsSample.jpg', 'Schede con la domanda e la risposta')),
 anatomia('Il modello in simboli', 'D = {(x₁, y₁), …, (xₙ, yₙ)}\nf : X → Y,  f(xᵢ) ≈ yᵢ\nŷₙ₊₁ = f(xₙ₊₁)', [
   ['D = {(x₁, y₁), …, (xₙ, yₙ)}', 'D · i dati', 'n esempi, ciascuno un ingresso xᵢ con la sua risposta giusta yᵢ'],
   ['f : X → Y,  f(xᵢ) ≈ yᵢ', 'f · il modello', 'una funzione dagli ingressi possibili X alle risposte possibili Y, scelta perché sugli esempi dia la risposta giusta il più spesso possibile'],
   ['ŷₙ₊₁ = f(xₙ₊₁)', 'la risposta del modello', 'per un ingresso nuovo, il numero n + 1, che in D non c’è: il cappello dice che è calcolata, e può essere sbagliata']]),
 definizione('Modello', 'Un **modello** è una **funzione f : X → Y ricavata da un insieme di esempi D**, scelta in modo da dare sugli esempi la risposta giusta il più spesso possibile, che si usa per ottenere la risposta **ŷₙ₊₁ = f(xₙ₊₁)** per un ingresso nuovo xₙ₊₁.'),
 casi('Il modello dell’animazione del 1.2', [
   caso('si', 'I dati', icona='database', testo='**D** = {(passero, vola),<br>(pinguino, non vola),<br>(aquila, vola), …}'),
   caso('si', 'Il modello', icona='function-square', testo='**X** = {uccelli}<br>**Y** = {vola, non vola}<br>**f**(pinguino) = non vola'),
   caso('si', 'Un uccello nuovo', icona='bird', testo='non era tra le schede: è xₙ₊₁<br>**ŷₙ₊₁ = f(xₙ₊₁)** = non vola')],
   occhiello='Esempio', aClic=True),
 definizione('Apprendimento supervisionato', 'L’**apprendimento supervisionato** è il tipo di apprendimento automatico in cui il modello si costruisce a partire da **esempi accompagnati dall’uscita corretta y**, detta **etichetta** (*label*).',
   [['tag', 'Etichetta y: la risposta giusta di ogni esempio'], ['wand', 'Predizione: applicare il modello a un esempio nuovo xₙ₊₁, senza etichetta, per ottenere ŷₙ₊₁ = f(xₙ₊₁)']]),

 # ------------------------------------------------ 1.5 · domanda: categoria o numero?
 sez('1.5', 'La risposta da predire è una categoria o un numero?', 'binary', FS('Mail Room Crew Sorts Letters (BOND 0603).jpg', 'Persone che smistano le lettere in categorie')),
 {'tipo': 'tabella', 'titolo': 'Classificazione e regressione', 'righe': [
   ['', 'Classificazione', 'Regressione'],
   ['L’etichetta è', 'una **categoria**, scelta in un insieme finito', 'un **numero**'],
   ['La domanda è', '«quale?»', '«quanto?»'],
   ['Con gli studenti e una verifica', 'la verifica sarà superata o no?', 'che voto prenderà?'],
   ['Altri esempi', 'spam o non spam · quale cifra è scritta', 'prezzo di una casa · temperatura di domani'],
   ['Il modello produce', 'un confine tra le categorie', 'una linea che passa tra i punti']]},
 casi('Quante classi?', [
   caso('si', 'Binaria', icona='toggle-left', testo='le classi sono **due**: spam o non spam'),
   caso('si', 'Multiclasse', icona='layers', testo='le classi sono **più di due**: quale cifra è scritta')],
   aClic=True),
 c.AN('F1.5.1', 'Il confine di decisione'),
 definizione('La retta che divide il piano', 'Una retta di equazione **y = mx + q** divide il piano in due semipiani: i punti con **y > mx + q** stanno **sopra** la retta, quelli con **y < mx + q** stanno **sotto**.',
   [['arrow-up', 'Retta y = −2x + 12 e studente (3; 8): −2·3 + 12 = 6, e 8 > 6: sta sopra'],
    ['arrow-down', 'Studente (1; 7): −2·1 + 12 = 10, e 7 < 10: sta sotto']],
   occhiello='Sotto il cofano'),
 c.AN('F1.5.2', 'La retta di regressione'),
 c.DOM(1),

 # ------------------------------------------------ 1.6 · domanda: e senza risposte giuste?
 sez('1.6', 'Le etichette costano, e spesso non ci sono. Che cosa si può imparare senza?', 'shapes', FS('Plastic buttons 20190306.jpg', 'Bottoni di forme e colori diversi')),
 c.AN('F1.6.1', 'Gruppi senza etichette'),
 definizione('Apprendimento non supervisionato', 'L’**apprendimento non supervisionato** è il tipo di apprendimento automatico in cui **gli esempi non hanno etichetta** e l’algoritmo ne **ricerca la struttura**.',
   [['shapes', '*Clustering*: dividere gli esempi in gruppi (*cluster*) di esempi simili tra loro e diversi dagli altri']]),
 c.ERR(1),

 # ------------------------------------------------ 1.7 · domanda: e se nessuno sa la mossa giusta?
 sez('1.7', 'Come si impara quando nessuno sa dire qual è la mossa giusta?', 'gamepad-2', FS('Checkers (Draughts) Board.jpg', 'Una scacchiera con le pedine della dama')),
 c.AN('F1.7.1', 'Il ciclo agente–ambiente'),
 definizione('Apprendimento per rinforzo', 'L’**apprendimento per rinforzo** (*reinforcement learning*) è il tipo di apprendimento automatico in cui un **agente** impara quali **azioni** compiere in un **ambiente**, sulla base delle **ricompense** che riceve in conseguenza delle proprie azioni.',
   [['bot', 'Agente: il programma che decide e agisce'], ['grid-3x3', 'Ambiente: tutto ciò con cui l’agente interagisce'],
    ['move', 'Azione: una delle mosse che l’agente può compiere'], ['trophy', 'Ricompensa (*reward*): il numero con cui l’ambiente valuta l’effetto di un’azione']]),
 gettoni('Il programma che gioca contro se stesso', [], [
   ['copy', 'Una copia di se stesso', 'Samuel non poteva giocare migliaia di partite di persona: fa giocare il programma contro una sua copia'],
   ['trophy', 'Chi vince resta', 'la versione che vinceva veniva tenuta, l’altra scartata'],
   ['history', '*Self-play*', 'l’idea è ancora alla base dei programmi che giocano meglio degli esseri umani']],
   occhiello='Nella storia'),

 # ------------------------------------------------ 1.8 · domanda: quale tipo?
 sez('1.8', 'Davanti a un problema, come si riconosce il tipo di apprendimento?', 'git-branch', FS('Crossroads Signpost - geograph.org.uk - 5217734.jpg', 'Un cartello a un incrocio')),
 c.SC('F1.8.1', 'Due domande per scegliere'),
 {'tipo': 'tabella', 'titolo': 'I tipi a confronto', 'righe': [
   ['Tipo', 'Che cosa riceve', 'Che cosa produce', 'Dove lo incontri'],
   ['**Classificazione**', 'esempi con etichetta a categorie', 'la categoria di un caso nuovo', 'filtro antispam, sblocco con il volto'],
   ['**Regressione**', 'esempi con etichetta numerica', 'un numero per un caso nuovo', 'tempo di arrivo sul navigatore, prezzo di un’auto usata'],
   ['**Non supervisionato**', 'esempi senza etichetta', 'gruppi di esempi simili', 'album di foto per persona, gruppi di clienti'],
   ['**Per rinforzo**', 'ricompense dopo le azioni', 'una strategia di azione', 'programmi che giocano, robot che imparano a camminare']]},
 c.WG('tipoml', 'Che tipo di apprendimento è?'),

 # ------------------------------------------------ 1.9 · domanda: per quali fasi si passa?
 sez('1.9', 'Dai dati al modello in uso: per quali fasi si passa?', 'workflow', FS('001 Car factory assembly line - Opel factory in Gliwice, Poland.jpg', 'Una catena di montaggio')),
 c.SC('F1.9.1', 'Le sei fasi della pipeline'),
 {'tipo': 'tabella', 'titolo': 'Che cosa si fa in ogni fase', 'righe': [
   ['Fase', 'Che cosa si fa', 'Dove si approfondisce'],
   ['**Dati**', 'si raccolgono gli esempi, ciascuno con la sua etichetta', 'capitolo 2'],
   ['**Preparazione** (*preprocessing*)', 'si puliscono i dati grezzi e si portano in una forma che l’algoritmo sa leggere', '2.6 e 2.7'],
   ['**Divisione** (*split*)', 'una parte grande per costruire il modello (*training set*), una piccola messa da parte per controllarlo (*test set*)', '5.2'],
   ['**Addestramento** (*training*)', 'un algoritmo di apprendimento costruisce il modello dagli esempi del *training set*', 'capitolo 4'],
   ['**Valutazione** (*testing*)', 'si misura la prestazione sugli esempi del *test set*, che il modello non ha mai visto', 'capitolo 5'],
   ['**Utilizzo**', 'il modello riceve casi nuovi, senza etichetta, e ne predice l’uscita', 'capitolo 11']]},
 definizione('*Pipeline*', 'Una ***pipeline*** di machine learning è la **sequenza ordinata delle fasi** che portano dai dati grezzi a un modello in uso, nella quale **il risultato di ogni fase è l’ingresso della successiva**.'),
]

BREVE = {'1.1': 'La definizione', '1.2': 'Dalle regole ai dati', '1.3': 'Quando serve', '1.4': 'Supervisionato', '1.5': 'Classificazione e regressione',
         '1.6': 'Non supervisionato', '1.7': 'Per rinforzo', '1.8': 'Quale tipo?', '1.9': 'La pipeline'}
sezione = None
for s in S:
    if s['tipo'] == 'sezione': sezione = s['num']; continue
    if sezione and s['tipo'] not in ('domanda', 'errore', 'copertina'):
        s['occhiello'] = sezione + ' · ' + s.get('occhiello', BREVE[sezione])

if __name__ == '__main__':
    c.scrivi(OUT, S, stile='tema', supporto='quadretti', carattere='STIX Two Text')
