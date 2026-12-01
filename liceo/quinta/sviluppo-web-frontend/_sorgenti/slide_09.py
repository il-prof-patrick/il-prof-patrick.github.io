# Slide di Presenta in aula · Capitolo 9 · Git, GitHub e pubblicazione
# 23/11/2026: stile «tema» con la carta d'identità del modulo (finestra del browser, JetBrains Mono: vedi slide_01.py),
# stesso ordine di testi/cap-09.md. Regole: niente msg/riga/nota né «In altre parole»; un elemento per clic; contenuto = pagina.
# Le aperture di sezione sono senza medaglione (solo titolo e domanda): per questo capitolo non ci sono foto d'atmosfera per sezione.
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from slidelib import *
configura(modulo='Sviluppo Web - Front end')
c = Capitolo(9)
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(QUI, '..')
c.usati['fig'].add('F9.5.2')     # lo schema in una riga «Ogni sessione di lavoro» è il flusso della slide omonima


def sez(num, titolo, sotto):
    return {'tipo': 'sezione', 'num': num, 'titolo': titolo, 'sotto': sotto}


S = [
 {'tipo': 'copertina', 'titolo': 'Git, GitHub e pubblicazione', 'sotto': 'Dalla cartella del sito al Web, lavorando in gruppo',
  'foto': F('local:assets/copertine/cap-09.jpg|https://commons.wikimedia.org/wiki/File:Wikimedia_Morocco_Mini-Hackathon_2026_day_1_-_People_working_on_laptops_in_a_conference_room_-_0013.jpg', '', 'Ragazzi al lavoro con i portatili')},

 # ------------------------------------------------ 9.1 · tenere traccia delle versioni
 sez('9.1', 'Tenere traccia delle versioni', 'Come si lavora in tanti agli stessi file senza perdere niente?'),
 c.DOM(0),
 definizione('Controllo di versione, repository, commit',
   'Un **sistema di controllo di versione** è un programma che **registra nel tempo le modifiche a un insieme di file**: chi ha cambiato che cosa e quando, e si può tornare a qualunque versione.\n\n'
   'Un **repository** è **la cartella di un progetto messa sotto controllo di versione**, con i file e tutta la loro storia.\n\n'
   'Un **commit** è **un’istantanea del repository**, con un **messaggio**, l’autore e la data; la sequenza dei commit è la **cronologia**.'),
 {'tipo': 'linea', 'titolo': 'La cronologia di un sito', 'occhiello': 'Esempio', 'punti': [
   ['3 marzo', 'Giulia · «Prima versione della home»'],
   ['4 marzo', 'Marco · «Aggiunta la pagina dei contatti»'],
   ['6 marzo', 'Giulia · «Colori del menu più leggibili»: il menu non va, si torna al 4']]},
 gettoni('Git e Linus Torvalds', [], [
   ['2005', 'Non può più usare gratis il programma con cui si gestiva Linux: in poche settimane scrive **Git**. Il nome? In inglese britannico *git* è una «persona sgradevole»: Torvalds dà ai suoi progetti il proprio nome', '']],
   foto=c.FOBOX('9.1', 'Linus Torvalds'), occhiello='Nella storia'),

 # ------------------------------------------------ 9.2 · Git e GitHub
 sez('9.2', 'Git e GitHub', 'Il programma e il sito: che differenza c’è?'),
 definizione('Git e GitHub',
   '**Git** è **un sistema di controllo di versione distribuito**: ognuno ha sul proprio computer **una copia completa del repository**, con tutta la cronologia.\n\n'
   '**GitHub** è **un servizio web che ospita repository Git** e aggiunge gli strumenti per lavorare insieme: account, permessi, pubblicazione dei siti.'),
 casi('Locale e remoto', [
   caso('', 'Repository locale', icona='laptop', testo='sul **tuo computer**: qui si lavora'),
   caso('si', 'Repository remoto · origin', icona='server', testo='su **GitHub**: la **versione comune**, quella che vedono tutti')],
   aClic=True),
 {'tipo': 'tabella', 'titolo': 'Git e GitHub a confronto', 'righe': [
   ['', 'Git', 'GitHub'],
   ['Che cos’è', 'un programma', 'un servizio web (un sito)'],
   ['Dove sta', 'sul tuo computer', 'sui server di GitHub'],
   ['Da dove viene', 'Linus Torvalds, 2005, *open source*', 'azienda fondata nel 2008, di Microsoft dal 2018'],
   ['A che cosa serve', 'tenere la storia dei file, anche senza Internet', 'condividere i repository, collaborare, pubblicare']]},
 c.ERR(0),
 definizione('Clone, push e pull',
   '**Clonare** un repository significa **creare sul proprio computer una copia completa del repository remoto, che resta collegata a esso**.\n\n'
   'Il **push** **invia al repository remoto i commit locali** che il remoto non ha.\n\n'
   'Il **pull** **scarica dal remoto i commit che il locale non ha e li unisce ai file**; il **fetch** controlla soltanto se ci sono novità.'),
 c.AN('F9.3.3', 'Il giro di un commit'),
 c.ERR(1),
 # ------------------------------------------------ 9.3 · merge e conflitti
 sez('9.3', 'Unire il lavoro: merge e conflitti', 'Che cosa succede quando in due cambiano gli stessi file?'),
 casi('Al pull', [
   caso('', 'Due storie', icona='git-merge', testo='commit diversi partiti dalla **stessa versione**: al pull Git deve **unirle**'),
   caso('si', 'Da solo', icona='circle-check', testo='file diversi, o righe diverse dello stesso file: Git le unisce **da solo**')],
   aClic=True),
 c.DOM(1),
 definizione('Merge e merge conflict',
   'Un **merge** è **l’unione in un’unica versione di due serie di commit nate dalla stessa versione**.\n\n'
   'Un **merge conflict** è **la situazione in cui Git non riesce a fare il merge da solo**, perché due commit hanno cambiato in modo diverso **le stesse righe dello stesso file**: la scelta spetta a una persona.'),
 c.AN('F9.5.1', 'Come nasce un conflitto'),
 c.WG('conflitto', 'Prova tu · conflitto o no?'),
 # ------------------------------------------------ 9.4 · GitHub Desktop
 sez('9.4', 'In pratica: GitHub Desktop', 'Come si fa tutto questo con i pulsanti?'),
 {'tipo': 'foto', 'titolo': 'Un repository su GitHub', 'foto': [c.FO('F9.2.1', 'proprietario/repository, Public, i file, i commit, il README')]},
 casi('Pubblico o privato', [
   caso('', 'Pubblico', icona='eye', testo='**chiunque lo vede**, solo i collaboratori lo modificano'),
   caso('', 'Privato', icona='lock', testo='lo vedono **solo le persone invitate**'),
   caso('', 'README.md', icona='book-open', testo='la **presentazione** del progetto, sotto l’elenco dei file')],
   aClic=True),

 flusso('Creare il repository', [
   nd('New repository', 'su github.com, dal **+** in alto a destra', 'folder-plus'),
   nd('Repository name', 'un nome breve senza spazi; **Public** (Pages è gratis solo così) e *Add README*', 'pencil'),
   nd('Create repository', 'il repository remoto esiste', 'circle-check', tono='fine')]),
 {'tipo': 'foto', 'titolo': 'Clonare con GitHub Desktop', 'foto': [c.FO('F9.3.1', 'Clone a repository: il repository dall’elenco e, in basso, Local path')]},
 casi('Due strade', [
   caso('', 'Repository nuovo', icona='download', testo='*File* → *Clone repository* → *Local path* con *Choose…* → *Clone*; poi si copiano i file del sito'),
   caso('', 'Sito che esiste già', icona='folder-open', testo='*File* → *Add local repository*, si crea il repository nella cartella, poi *Publish repository*')],
   aClic=True),
 flusso('Ogni volta', [
   nd('Changes', 'i file modificati: righe tolte in rosso, aggiunte in verde', 'file-diff'),
   nd('Commit to main', 'con il messaggio in *Summary*', 'git-commit-horizontal'),
   nd('Push origin', 'i commit vanno su GitHub', 'upload', tono='fine')],
   sotto=['*Fetch origin* controlla le novità; se ce ne sono diventa *Pull origin*']),
 {'tipo': 'foto', 'titolo': 'Il commit in GitHub Desktop', 'foto': [c.FO('F9.3.2', 'Summary e Commit to main')]},
 # ------------------------------------------------ 9.5 · GitHub Pages
 sez('9.5', 'Pubblicare il sito con GitHub Pages', 'Come diventa un sito, un repository?'),
 definizione('GitHub Pages',
   '**GitHub Pages** è **il servizio di hosting di GitHub che pubblica come sito statico i file di un repository**, a un indirizzo come nomeutente.github.io/nome-repository.\n\n'
   'Invia i file **così come sono**: niente programmi né database, quindi solo **siti statici** (1.5).'),
 flusso('Pubblicare', [
   nd('Pages', 'nella scheda *Settings*, colonna a sinistra', 'settings'),
   nd('Source', '*Deploy from a branch*', 'git-branch'),
   nd('Branch', 'main e / (root), poi *Save*', 'save'),
   nd('Visit site', 'dopo qualche minuto, l’indirizzo del sito', 'globe', tono='fine')]),
 {'tipo': 'foto', 'titolo': 'Le impostazioni di GitHub Pages', 'foto': [c.FO('F9.4.1', 'il branch main e la cartella / (root), poi Save')]},
 casi('Da quel momento', [
   caso('', 'index.html', icona='file-code', testo='nella **cartella principale**: è la pagina che il server manda (1.2)'),
   caso('si', 'Ogni push aggiorna il sito', icona='refresh-cw', testo='commit e push in locale, e dopo qualche minuto il sito online è cambiato'),
   caso('', 'nomeutente.github.io', icona='globe', testo='un repository con questo nome diventa il **sito principale** dell’account')],
   aClic=True),
 casi('Online valgono le regole già viste', [
   caso('no', 'Maiuscole e minuscole', icona='case-sensitive', testo='il server le distingue: **Foto.JPG** non è foto.jpg (2.2)'),
   caso('no', 'Percorsi relativi', icona='folder-tree', testo='C:\\Users\\… esiste **solo sul computer** di chi l’ha scritto (3.3)')],
   aClic=True),
 c.ERR(2),
 casi('Le CDN', [
   caso('', 'Server originale', icona='server', testo='un solo posto: chi è **lontano** aspetta di più'),
   caso('si', 'Copie sparse nel mondo', icona='globe', testo='i file arrivano **dal server più vicino**: da Tokyo invece che dall’Europa'),
   caso('', 'Chi la usa', icona='network', testo='**GitHub Pages**, Netlify, Cloudflare; e le librerie come **Bootstrap** (7.6)')],
   aClic=True),
 # ------------------------------------------------ 9.6 · lavorare in gruppo
 sez('9.6', 'Lavorare in gruppo senza conflitti', 'Come si lavora in tanti sullo stesso repository?'),
 casi('Una versione comune', [
   caso('', 'Ognuno il suo locale', icona='laptop', testo='ogni compagno ha il **proprio repository locale**'),
   caso('si', 'GitHub, la versione comune', icona='server', testo='il proprietario invita da *Settings* → *Collaborators*: poi possono fare push tutti')],
   aClic=True),
 c.COD(['<<<<<<< HEAD', 'h1 { color: green; }', '=======', 'h1 { color: red; }', '>>>>>>> a1b2c3d'], 'Com’è fatto un conflitto', [
   ['laptop', 'tra `<<<<<<< HEAD` e `=======` la **tua** versione'],
   ['download', 'tra `=======` e `>>>>>>>` quella **arrivata** da GitHub'],
   ['eraser', 'si lascia la versione giusta e **si cancellano i tre segni**'],
   ['code', 'VS Code: *Accept Current*, *Accept Incoming*, *Accept Both Changes*']], ris=False),
 flusso('Ogni sessione di lavoro', [
   nd('Fetch e pull', 'l’**ultima versione comune**', 'download'),
   nd('Si lavora', 'sui **propri** file', 'pencil'),
   nd('Commit', 'un **messaggio chiaro**', 'git-commit-horizontal'),
   nd('Push subito', 'il lavoro **è di tutti**', 'upload', tono='fine')]),
 casi('Le regole del gruppo · 1', [
   caso('si', 'Pull prima di cominciare', icona='download', testo='si parte sempre dall’**ultima versione comune**'),
   caso('si', 'Ognuno i suoi file', icona='users', testo='una pagina a testa; style.css e il menu **una persona alla volta**, avvisando'),
   caso('si', 'Commit piccoli, push subito', icona='upload', testo='più una modifica resta solo sul tuo computer, **più è facile un conflitto**')],
   aClic=True),
 casi('Le regole del gruppo · 2', [
   caso('si', 'Commit prima del pull', icona='git-commit-horizontal', testo='le proprie modifiche si salvano **prima** di scaricare quelle degli altri'),
   caso('no', 'Mai cartelle sincronizzate', icona='cloud-off', testo='OneDrive, Drive, Dropbox, chiavette: **a sincronizzare pensano push e pull**'),
   caso('si', 'Un conflitto si risolve parlando', icona='message-circle', testo='si chiede al compagno quale versione tenere, **non si cancella il suo lavoro**')],
   aClic=True),
 c.ERR(3),
 c.ERR(4),
 casi('Come fanno i gruppi grandi', [
   caso('', 'Branch', icona='git-branch', testo='un **ramo**: una linea di commit separata da main, una per persona o per lavoro'),
   caso('', 'Pull request', icona='git-pull-request', testo='la **richiesta di unire** un ramo a main, che i compagni leggono prima del merge'),
   caso('si', 'In classe', icona='users', testo='basta **main** con le regole del gruppo; ed è main che GitHub Pages pubblica')],
   aClic=True),
]
c.scrivi(OUT, S, stile='tema', supporto='browser', carattere='JetBrains Mono',
         url='il-prof-patrick.github.io/liceo/quinta/sviluppo-web-frontend/capitolo-09.html')
