# Slide di Presenta in aula · Capitolo 1 · Come funziona il Web
# 23/11/2026: rifatte nello stile «tema» (references/linguaggio-visivo.md della skill 2), stesso ordine di testi/cap-01.md.
# Carta d'identità visiva del modulo (approvata da Patrick il 23/11/2026):
#   supporto      finestra del browser: barra con i tre pallini e l'indirizzo, fondo a griglia fine come il righello dei DevTools
#   motivo        la finestra del browser, che fa anche da contenitore
#   gesto         richiesta → risposta: frecce di andata e ritorno tra client e server
#   protagonisti  Tim Berners-Lee, Brendan Eich (JS), Håkon Wium Lie (CSS), il NeXT del CERN
#   colore        verde acqua del sito in 4 tinte; rosso = errore (4xx/5xx, sbagliato)
#   caratteri     JetBrains Mono per i titoli (il codice), Inter per il testo
# Regole: niente msg/riga/nota né «In altre parole»; un elemento per clic; tabelle una riga per clic; contenuto = pagina.
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from slidelib import *
configura(modulo='Sviluppo Web - Front end')
c = Capitolo(1)
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(QUI, '..')
c.usati['fig'].add('F1.5.1')     # lo schema in una riga «Dal computer al Web» è il flusso della slide sull'hosting


# foto delle slide: copie in assets/foto-slide/ (originali su Wikimedia Commons, licenza nella pagina)
def FS(nome, pagina, alt):
    return F('local:assets/foto-slide/cap-01-%s.jpg|https://commons.wikimedia.org/wiki/File:%s' % (nome, pagina.replace(' ', '_')), '', alt)


def sez(num, titolo, sotto, nome, pagina, alt):
    """Apertura di sezione: il numero accanto al titolo, nel medaglione la foto del concetto della sezione."""
    return {'tipo': 'sezione', 'num': num, 'titolo': titolo, 'sotto': sotto, 'foto': FS(nome, pagina, alt)}


S = [
 {'tipo': 'copertina', 'titolo': 'Come funziona il Web', 'sotto': 'Che cosa succede tra il clic e la pagina sullo schermo',
  'foto': F('local:assets/copertine/cap-01.jpg|https://commons.wikimedia.org/wiki/File:Fibreoptic.jpg', '', 'Fibre ottiche illuminate')},

 # ------------------------------------------------ 1.1 · Internet e Web
 sez('1.1', 'Internet e Web', 'Che cos’è il Web, e chi c’è dall’altra parte?', 'strade',
     'M4 motorway at Wanborough Plain - geograph.org.uk - 1421768.jpg', 'Un’autostrada con i camion'),
 c.DOM(0),
 definizione('Internet e Web',
   '**Internet** è la **rete mondiale di reti** che collega fra loro miliardi di dispositivi e permette di scambiare dati con regole comuni, i protocolli **TCP/IP**.\n\n'
   'Il **Web** (*World Wide Web*) è **un servizio che funziona sopra Internet**: un insieme enorme di documenti, le **pagine web**, collegati fra loro da **link**.'),
 casi('Le strade e i corrieri', [
   caso('', 'Internet', icona='route', testo='la rete delle **strade**'),
   caso('', 'Il Web', icona='truck', testo='uno dei servizi che usano quelle strade, come i **corrieri** che consegnano pacchi'),
   caso('', 'Altri servizi', icona='bus', testo='autobus, ambulanze e taxi: **e-mail, chat, giochi online, videochiamate**'),
   caso('forse', 'Il limite', icona='package', testo='su Internet i servizi usano **tutti gli stessi pacchetti** di dati, con protocolli diversi')],
   aClic=True, occhiello='Esempio'),
 gettoni('Internet nasce da ARPANET', [], [
   ['1969', 'ARPANET collega università e centri di ricerca; i dati viaggiano in **pacchetti**. Il primo messaggio, il 29 ottobre: doveva essere LOGIN, arrivò «LO»', ''],
   ['1983', 'Il 1° gennaio ARPANET passa a **TCP/IP** (Vint Cerf e Bob Kahn): nasce Internet, la **rete di reti**', ''],
   ['1986', 'Il 30 aprile il primo collegamento italiano, dal CNUCE di Pisa', '']],
   foto=c.FOBOX('1.1', 'Il registro di ARPANET'), occhiello='Nella storia'),
 gettoni('Il Web nasce al CERN', [], [
   ['1989', 'La proposta: documenti collegati da link (ipertesto). «*Vague but exciting*»', ''],
   ['1990', 'Il primo browser, il primo web server, il primo sito: info.cern.ch', ''],
   ['1993', 'Annunciato nel 1991, il 30 aprile 1993 il CERN lo rende di pubblico dominio, gratis e senza brevetti', '']],
   foto=c.FOBOX('1.1', 'Tim Berners-Lee'), occhiello='Nella storia'),
 {'tipo': 'foto', 'titolo': 'Il primo web server', 'foto': [c.FO('F1.1.4', 'L’etichetta: «Questa macchina è un server. NON SPEGNERLA!!»')]},
 {'tipo': 'foto', 'titolo': 'La prima pagina web', 'foto': [c.FO('F1.1.5', 'Solo titoli, testo e link sottolineati')]},

 {'tipo': 'tabella', 'titolo': 'Internet e Web a confronto', 'righe': [
   ['', 'Internet', 'Web'],
   ['Che cos’è', 'la rete fisica e logica che collega i dispositivi', 'un servizio: pagine collegate da link'],
   ['Nasce', '1969 (ARPANET), TCP/IP dal 1983', '1989–1991 (Tim Berners-Lee, CERN)'],
   ['Regole principali', 'TCP/IP', 'HTTP/HTTPS, URL, HTML'],
   ['Programma per usarlo', 'dipende dal servizio (app di chat, client di posta…)', 'il browser']]},
 c.ERR(0),
 definizione('Client e server',
   'Il **client** è il programma che **chiede una risorsa** (una pagina, un’immagine, un video): nel Web è il **browser**, come Chrome, Edge, Firefox o Safari.\n\n'
   'Il **server** è il programma che **resta in attesa delle richieste e risponde inviando la risorsa**: nel Web è il **web server** (Nginx, Apache).'),
 {'tipo': 'foto', 'titolo': 'Il modello client-server', 'foto': [c.FO('F1.1.1', 'Un data center: le macchine dei server, accese giorno e notte')]},
 casi('Ruolo e macchina', [
   caso('', 'Il modello client-server', icona='arrow-left-right', testo='il client **prende l’iniziativa e chiede**, il server **risponde**: se nessuno chiede, non succede niente'),
   caso('', 'Ruolo e macchina sono cose diverse', icona='laptop', testo='con **Live Server** di VS Code il computer dello studente fa da web server e il suo stesso browser gli fa da client')],
   aClic=True),
 c.SC('F1.1.2', 'Il modello client-server'),
 # ------------------------------------------------ 1.2 · La richiesta
 sez('1.2', 'La richiesta', 'Che cosa parte dal browser quando si preme Invio?', 'rubrica', 'Telefonbog ubt-1.JPG', 'Un elenco telefonico aperto'),
 flusso('Tre passi prima della pagina', [
   nd('L’indirizzo', 'il browser legge l’URL: **a chi** chiedere e **che cosa**', 'link'),
   nd('Il server', 'il DNS trova l’**indirizzo IP** del server', 'book-open'),
   nd('La richiesta', 'il browser la manda con **HTTP** e aspetta la risposta', 'send')]),
 definizione('L’URL',
   'Un **URL** (*Uniform Resource Locator*) è **l’indirizzo unico di una risorsa del Web**: dice **con quale protocollo** chiederla, **a quale server** e **dove si trova** sul server.'),
 anatomia('Le parti di un URL', 'https://www.scuola.it:443/corsi/informatica/index.html?classe=5#programma', [
   ['https://', 'protocollo', 'le regole con cui chiedere'],
   ['www.scuola.it', 'dominio', 'il server a cui chiedere'],
   [':443', 'porta', 'il «numero di sportello» (80 HTTP, 443 HTTPS)'],
   ['/corsi/informatica/index.html', 'percorso', 'cartelle e file sul server'],
   ['?classe=5', 'parametri', 'dati nella forma nome=valore'],
   ['#programma', 'frammento', 'un punto della pagina: non va al server']],
   effetto='Il percorso finisce con una cartella? Il server manda il file predefinito: **index.html**'),
 definizione('Il DNS',
   'I dispositivi su Internet si identificano con **indirizzi IP**, numeri come 193.205.86.10.\n\n'
   'Il **DNS** (*Domain Name System*) è **il servizio di Internet che traduce un nome di dominio nell’indirizzo IP del server** a cui corrisponde.'),
 casi('Come la rubrica del telefono', [
   caso('', 'La rubrica', icona='book-open', testo='si cerca il **nome** della persona e la rubrica restituisce il **numero** da chiamare'),
   caso('forse', 'Il limite', icona='network', testo='la rubrica del DNS è **distribuita su migliaia di server**, e le risposte restano per un po’ in **cache**')],
   aClic=True, occhiello='Esempio'),
 definizione('HTTP',
   '**HTTP** (*HyperText Transfer Protocol*) è **il protocollo con cui il browser chiede le risorse e il server le invia**.\n\n'
   'Ogni scambio è una **richiesta** (il metodo, per esempio **GET** «dammi», e il percorso) e una **risposta**, con un **codice di stato** e, se tutto va bene, il file.'),
 c.COD(['GET /corsi/index.html HTTP/1.1', 'Host: www.scuola.it', '', 'HTTP/1.1 200 OK', 'Content-Type: text/html; charset=utf-8', '', '<!DOCTYPE html>', '<html lang="it"> ...'],
       'Richiesta e risposta', ris=False),
 casi('HTTP è senza memoria', [
   caso('', 'Senza memoria', icona='history', testo='(*stateless*) ogni richiesta è **indipendente**: il server, di per sé, non ricorda chi ha chiesto che cosa'),
   caso('', 'I cookie', icona='cookie', testo='per «ricordare» un utente (il carrello, il login) piccoli dati che il browser **rimanda al server a ogni richiesta**')],
   aClic=True),
 {'tipo': 'tabella', 'titolo': 'I codici di stato', 'righe': [
   ['Codice', 'Significato', 'Quando capita'],
   ['**200** OK', 'tutto bene, ecco la risorsa', 'quasi sempre'],
   ['**301** / **302**', 'spostata a un altro indirizzo', 'un sito cambia dominio o passa a https'],
   ['**304** Not Modified', 'non è cambiata: usa la copia che hai', 'ricaricando, per immagini e CSS'],
   ['**403** Forbidden', 'vietato', 'area riservata'],
   ['**404** Not Found', 'non trovata', 'link sbagliato, file rinominato'],
   ['**500** Internal Server Error', 'errore del server', 'il programma sul server si è bloccato'],
   ['**503** Service Unavailable', 'server non disponibile', 'sovraccarico o manutenzione']]},
 casi('Le famiglie: la prima cifra', [
   caso('si', '2xx', icona='circle-check', testo='**successo**'),
   caso('', '3xx', icona='arrow-right', testo='**reindirizzamento**'),
   caso('no', '4xx', icona='circle-x', testo='errore del **client**: la richiesta è sbagliata'),
   caso('no', '5xx', icona='server-crash', testo='errore del **server**')],
   aClic=True),
 c.ERR(1),
 bivio('La stanza 404', 'Da dove viene il codice 404?', [
   nd('Si racconta', 'dalla «**stanza 404**» del CERN in cui stava il primo server', 'door-open', tono='forse'),
   nd('In realtà', 'non ci sono prove: i codici sono **a famiglie**, il 4 indica gli errori del client e 04 è il quarto della serie', 'list-ordered', tono='si')],
   occhiello='Nella storia'),
 flusso('La cache del browser', [
   nd('Prima visita', 'il browser scarica i file e ne **tiene una copia**: la **cache**', 'download'),
   nd('Visita dopo', 'i file che ha già **non li riscarica**, oppure chiede se sono cambiati', 'history'),
   nd('304', '«non è cambiato»: usa la sua copia, e la pagina si apre **più in fretta**', 'zap', tono='fine')]),
 c.ERR(2),
 casi('HTTPS', [
   caso('si', 'HTTPS', icona='lock', testo='**HTTP con i dati cifrati**: nessuno in mezzo può leggere o modificare; il server dimostra chi è con un **certificato digitale**'),
   caso('forse', 'Il lucchetto', icona='triangle-alert', testo='dice che la **connessione è cifrata**, non che il sito è **onesto**: anche un sito truffa può avere HTTPS')],
   aClic=True),
 c.AN('F1.4.1', 'Dall’indirizzo alla pagina'),

 # ------------------------------------------------ 1.3 · La risposta
 sez('1.3', 'La risposta: il browser costruisce la pagina', 'Che cosa arriva al browser, e chi disegna la pagina?', 'schermi',
     'Browsing for Holiday Reviews.jpg', 'La stessa pagina su un portatile e su un telefono'),
 c.DOM(1),
 casi('Nessuna fotografia', [
   caso('', 'Il server manda', icona='file-code', testo='**file di testo con istruzioni**, più i file di immagini, video e caratteri'),
   caso('si', 'Il browser', icona='monitor', testo='**costruisce e disegna la pagina**: per questo appare diversa su schermi e browser diversi')],
   aClic=True),
 flusso('I passi del browser · 1', [
   nd('Riceve l’HTML', 'lo legge dall’alto in basso: **quali elementi** e come sono annidati', 'file-code'),
   nd('Chiede gli altri file', 'CSS, immagini, script, caratteri: **uno per uno**, ogni file è una richiesta', 'download'),
   nd('Applica gli stili', 'per ogni elemento: colore, dimensione, carattere, margini', 'palette')]),
 flusso('I passi del browser · 2', [
   nd('Impagina', '**layout**: dove va ogni elemento e quanto spazio occupa', 'layout-template'),
   nd('Disegna', '**rendering**: i pixel sullo schermo', 'monitor'),
   nd('Esegue gli script', 'JavaScript cambia la pagina anche dopo: il browser **ricalcola e ridisegna**', 'braces')]),
 c.AN('F1.2.1', 'Dai file ai pixel'),
 {'tipo': 'cifra', 'titolo': 'Molte richieste', 'a': ['file-code', 'Una pagina', 'ogni file collegato è una richiesta in più'],
  'b': ['image', 'Il peso', 'soprattutto le immagini decidono la velocità (3.4)'], 'cifra': '100+', 'testo': 'file per una pagina di un sito di notizie'},
 c.ERR(3),
 definizione('Il motore di rendering',
   'Il **motore di rendering** è **il componente del browser che legge HTML e CSS e disegna la pagina**.\n\n'
   'È affiancato dal **motore JavaScript**, il componente che esegue gli script.'),
 {'tipo': 'cifra', 'titolo': 'Chi naviga, e con che cosa', 'a': ['globe', 'Chrome', 'circa due terzi della navigazione mondiale'],
  'b': ['compass', 'Safari', 'intorno al 15–20%; Edge e Firefox sotto il 10%'], 'cifra': '> 50%',
  'testo': 'del traffico web arriva dai **telefoni**: si progetta prima per lo schermo piccolo (7.3)', 'cautela': 'quote indicative, 2025–2026'},

 # ------------------------------------------------ 1.4 · I tre linguaggi
 sez('1.4', 'I tre linguaggi del front-end', 'Con quali linguaggi si scrive una pagina web?', 'muri',
     '-2022-05-26 Construction of a brick and flint house, Northrepps, England.JPG', 'I muri di una casa in costruzione'),
 {'tipo': 'tabella', 'titolo': 'Tre linguaggi, tre compiti', 'righe': [
   ['Linguaggio', 'Compito', 'Risponde alla domanda', 'Esempio'],
   ['**HTML**', 'struttura e contenuto', 'che cosa c’è nella pagina?', '«questo è un titolo, questo un paragrafo»'],
   ['**CSS**', 'presentazione', 'come appare?', '«il titolo è blu, grande 32 pixel, centrato»'],
   ['**JavaScript**', 'comportamento', 'che cosa fa quando…?', '«quando clicchi il pulsante, mostra il menu»']]},
 definizione('Markup, stile, programmazione',
   'Un **linguaggio di markup** è un linguaggio artificiale che **etichetta le parti di un testo dicendo che cosa sono**: **HTML** è quello del Web.\n\n'
   'Un **linguaggio di stile** è un linguaggio artificiale che **descrive l’aspetto degli elementi**: **CSS** è quello del Web.\n\n'
   'Un **linguaggio di programmazione** è un linguaggio artificiale **con cui si scrivono algoritmi**, con variabili, condizioni, cicli e funzioni: **JavaScript** è quello del Web.'),
 c.ERR(4),
 casi('La casa', [
   caso('', 'HTML', icona='house', testo='la **struttura in muratura**: muri, stanze, porte, finestre'),
   caso('', 'CSS', icona='paintbrush', testo='l’**arredamento** e la tinteggiatura'),
   caso('', 'JavaScript', icona='zap', testo='l’**impianto elettrico** e la domotica: la luce si accende quando premi l’interruttore'),
   caso('forse', 'Il limite', icona='triangle-alert', testo='l’impianto non sposta i muri, **JavaScript può aggiungere e togliere elementi HTML**')],
   aClic=True, occhiello='Esempio'),
 c.WG('linguaggi', 'Prova tu: e se spegnessi un linguaggio?'),
 c.ERR(5),

 # ------------------------------------------------ 1.5 · Front-end e back-end
 sez('1.5', 'Front-end e back-end', 'Dove gira il codice di un sito, e come si mette online?', 'server',
     'Wikimedia Foundation Servers-8055 13.jpg', 'Armadi di server in un data center'),
 definizione('Front-end e back-end',
   'Il **front-end** è **la parte di un sito che arriva al browser e viene eseguita lì**: HTML, CSS, JavaScript, immagini.\n\n'
   'Il **back-end** è **la parte di un sito che gira sul server**: programmi in PHP, Python, Java o JavaScript (Node.js) che usano i database e preparano le risposte.'),
 casi('Il front-end è pubblico', [
   caso('', 'Il front-end', icona='eye', testo='chiunque lo legge: «Visualizza sorgente» o gli strumenti per sviluppatori'),
   caso('', 'Il back-end', icona='server', testo='**resta sul server**: l’utente vede solo il risultato'),
   caso('no', 'La regola', icona='key', testo='nel codice del front-end **mai password o dati riservati**')],
   aClic=True),
 c.DOM(2),
 definizione('Sito statico e sito dinamico',
   'Un **sito statico** è formato da **file già pronti che il server invia così come sono**, uguali per tutti.\n\n'
   'Un **sito dinamico** **costruisce la pagina al momento della richiesta**: un programma sul server legge i dati da un **database** e genera l’HTML.'),
 {'tipo': 'tabella', 'titolo': 'Statico e dinamico a confronto', 'righe': [
   ['', 'Sito statico', 'Sito dinamico'],
   ['Pagina', 'file già pronto', 'generata a ogni richiesta'],
   ['Contenuto', 'uguale per tutti', 'può cambiare per ogni utente'],
   ['Sul server', 'solo un web server che invia file', 'web server + programma + database'],
   ['Velocità e costo', 'molto veloce, hosting anche gratuito', 'più lento e costoso da ospitare'],
   ['Sicurezza', 'poche parti attaccabili', 'più parti da proteggere'],
   ['Esempi', 'portfolio, documentazione, sito di un evento', 'social, e-commerce, registro elettronico']]},
 c.AN('F1.4.2', 'Sito statico e sito dinamico'),
 c.ERR(6),
 c.DOM(3),
 casi('Molti siti sono ibridi', [
   caso('', 'Pagine statiche + dati', icona='download', testo='le pagine sono file statici e JavaScript chiede i dati a un servizio esterno, un’**API** (cap. 8)'),
   caso('', 'Generate in anticipo', icona='zap', testo='blog e documentazione preparano tutte le pagine come file statici: **più veloci e sicure**')],
   aClic=True),
 definizione('Hosting e nome di dominio',
   'L’**hosting** è **il servizio con cui un fornitore tiene i file di un sito su un server sempre acceso e collegato a Internet**.\n\n'
   'Un **nome di dominio** è **un nome unico sul Web, come scuola.it, che si registra a pagamento** presso un fornitore autorizzato (*registrar*), di solito per un anno; il **DNS** lo collega all’IP del server.'),
 flusso('Dal computer al Web', [
   nd('I file del sito', 'sul tuo computer: li vede **solo il tuo browser**', 'laptop'),
   nd('Server dell’hosting', '**sempre acceso** e collegato a Internet', 'server'),
   nd('Il sito online', 'il **DNS** porta da www.miosito.it al server: **raggiungibile da tutti**', 'globe', tono='fine')],
   frecce=['caricare', 'DNS']),
 casi('Quanto costa', [
   caso('si', 'Sito statico', icona='git-branch', testo='anche **gratis**, per esempio con **GitHub Pages**: un indirizzo come nome.github.io (capitolo 9)'),
   caso('', 'Dominio proprio', icona='globe', testo='un nome come www.miosito.it si registra a parte: **qualche euro l’anno**'),
   caso('forse', 'Sito dinamico', icona='database', testo='serve un hosting **più costoso**, che faccia girare anche il programma e il database')],
   aClic=True),
 c.ERR(7),
]
c.scrivi(OUT, S, stile='tema', supporto='browser', carattere='JetBrains Mono',
         url='il-prof-patrick.github.io/liceo/quinta/sviluppo-web-frontend/capitolo-01.html')
