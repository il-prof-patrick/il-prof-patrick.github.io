## 1. Come funziona il Web

*Internet e Web, la richiesta dal browser al server (URL, DNS, HTTP e HTTPS), come il browser costruisce la pagina, i tre linguaggi del front-end, siti statici e dinamici, hosting e dominio.*

### 1.1 Internet e Web

> **[DOMANDA ALLA CLASSE]** · scopo: riattivare le preconoscenze
> «Internet e Web sono la stessa cosa? Fate un esempio di qualcosa che usa Internet ma non è il Web.»
> **Risposta:** No: il Web è uno dei servizi che funzionano su Internet. WhatsApp, le e-mail, i videogiochi online e lo streaming di Spotify usano Internet senza passare dal Web.

> **[CONCETTO]** *Internet e Web*
> **Internet** è **la rete mondiale di reti che collega fra loro miliardi di dispositivi** (computer, telefoni, server, router) e permette di scambiare dati usando **regole comuni**, i protocolli della famiglia **TCP/IP**.
>
> Il **Web** (*World Wide Web*, “ragnatela grande quanto il mondo”) è **un servizio che funziona sopra Internet: un insieme enorme di documenti, le pagine web, collegati fra loro da link**. Ogni pagina ha un indirizzo, si chiede con il protocollo **HTTP** e si legge con un programma chiamato **browser**.
>
> In altre parole: Internet è l’infrastruttura, cioè cavi, fibre, antenne, router e le regole per far viaggiare i pacchetti di dati; il Web è uno dei servizi che la usano.

> **[ESEMPIO]**
> **Analogia.** Internet è la rete delle strade; il Web è uno dei servizi che usano quelle strade, come i corrieri che consegnano pacchi. Sulle stesse strade viaggiano anche autobus, ambulanze e taxi, cioè altri servizi (e-mail, chat, giochi online, videochiamate). L’analogia ha un limite: su Internet i servizi non hanno “mezzi” diversi, ma usano tutti gli stessi pacchetti di dati con protocolli diversi.

> **[NELLA STORIA]** *Internet nasce da ARPANET*
> Alla fine degli anni Sessanta l’**ARPA**, l’agenzia per la ricerca del Dipartimento della Difesa degli Stati Uniti, finanziò **ARPANET**, una rete per collegare i computer delle università e dei centri di ricerca e condividerne le risorse. I dati viaggiavano divisi in **pacchetti**, ciascuno con l’indirizzo del destinatario. Il **29 ottobre 1969** partì il primo messaggio, dall’Università della California a Los Angeles allo Stanford Research Institute: si voleva scrivere LOGIN, ma il sistema si bloccò dopo le prime due lettere, «LO». Negli anni Settanta **Vint Cerf** e **Bob Kahn** progettarono i protocolli **TCP/IP**, con cui reti diverse potevano scambiarsi i dati: il **1° gennaio 1983** ARPANET passò a TCP/IP e nacque Internet, la rete di reti. In Italia il primo collegamento arrivò il **30 aprile 1986**, dal CNUCE di Pisa.
> **[FOTO]** *Il registro di ARPANET* · di riconoscimento
> ![Il registro della sera del 29 ottobre 1969: «22:30 Talked to SRI Host to Host»](https://upload.wikimedia.org/wikipedia/commons/e/e4/First-arpanet-imp-log.jpg)
> Fonte: commons:First-arpanet-imp-log.jpg

> **[NELLA STORIA]** *Il Web nasce al CERN*
> Il Web nasce al **CERN** di Ginevra, il laboratorio europeo di fisica delle particelle. Nel **marzo 1989** il fisico e informatico inglese **Tim Berners-Lee** propose un sistema per condividere documenti fra i ricercatori, collegandoli con link (**ipertesto**). Il suo responsabile, Mike Sendall, scrisse sulla proposta «*Vague but exciting*», vago ma entusiasmante. Alla fine del **1990** funzionavano già il primo browser, il primo web server e il primo sito, **info.cern.ch (https://info.cern.ch/)**; nell’**agosto 1991** il Web fu annunciato pubblicamente. Il **30 aprile 1993** il CERN rese il Web di pubblico dominio, gratis e senza brevetti: per questo si è diffuso in tutto il mondo.
> **[FOTO]** *Tim Berners-Lee* · di riconoscimento
> ![Tim Berners-Lee, inventore del Web](https://upload.wikimedia.org/wikipedia/commons/4/4e/Sir_Tim_Berners-Lee_%28cropped%29.jpg)
> Fonte: commons:Sir_Tim_Berners-Lee_(cropped).jpg

> **[FOTO F1.1.4]** *Il primo web server* · da guardare nei dettagli
> ![Il computer NeXT usato da Berners-Lee come primo web server](https://upload.wikimedia.org/wikipedia/commons/d/d1/First_Web_Server.jpg)
> Fonte: commons:First_Web_Server.jpg
> Didascalia: il computer NeXT usato da Berners-Lee al CERN come primo web server della storia, oggi in un museo. Osservare l’etichetta incollata sopra: «Questa macchina è un server. NON SPEGNERLA!!».

> **[FOTO F1.1.5]** *La prima pagina web* · da guardare nei dettagli
> ![La prima pagina web della storia su info.cern.ch](assets/immagini/cap-01-prima-pagina.png)
> Fonte: https://commons.wikimedia.org/wiki/File:The_first_website,_info.cern.ch,_in_2025.PNG
> Didascalia: la prima pagina web della storia, ricostruita dal CERN su info.cern.ch e ancora online. Osservare che ci sono solo titoli, testo e link sottolineati.

| | Internet | Web |
| --- | --- | --- |
| Che cos’è | La rete fisica e logica che collega i dispositivi | Un servizio: pagine collegate da link |
| Nasce | 1969 (ARPANET), TCP/IP dal 1983 | 1989–1991 (Tim Berners-Lee, CERN) |
| Regole principali | TCP/IP | HTTP/HTTPS, URL, HTML |
| Programma per usarlo | Dipende dal servizio (app di chat, client di posta…) | Il browser |

> **[ERRORE TIPICO]**
> ✗ «Se non funziona Google, non funziona Internet.»
> ✓ Google è **un sito**, cioè un servizio del Web ospitato su certi server. Se quei server hanno un problema, **Internet continua a funzionare**: WhatsApp, la posta e gli altri siti funzionano lo stesso. Se invece manca la connessione, non funziona nessun servizio.

#### Client e server

> **[CONCETTO]** *Client e server*
> Il **client** è **il programma che chiede una risorsa** (una pagina, un’immagine, un video): nel Web il client è il **browser**, come Chrome, Edge, Firefox o Safari.
>
> Il **server** è **il programma che resta in attesa delle richieste e risponde inviando la risorsa**: nel Web si chiama **web server** (i più diffusi sono Nginx e Apache).
>
> In altre parole: il client prende l’iniziativa e chiede, il server risponde. Il server non manda pagine di sua spontanea volontà: se nessuno chiede, non succede niente.

> **[FOTO F1.1.1]** *Un data center* · di riconoscimento
> ![Data center: corridoio di armadi pieni di server](https://office.sysracks.com/storage/kgbsr4DUTuJzCkNw8eXpMZsSyD8pSxpc0kmjFxhh.jpg)
> Fonte: https://sysracks.com/blog/how-are-data-centers-cooled/

Si parla di **modello client-server**. Con “server” si indica spesso anche il computer su cui gira il programma server: di solito è una macchina in un **data center**, accesa giorno e notte e collegata a Internet con linee molto veloci.

**Ruolo e macchina sono cose diverse.** Lo stesso computer può fare sia da client sia da server: in laboratorio, con l’estensione Live Server di VS Code, il computer dello studente fa partire un piccolo web server e il suo stesso browser gli fa da client.

> **[SCHEMA F1.1.2]** *Il modello client-server*
> Tre client (un portatile, un telefono e un tablet, ciascuno con il suo browser) mandano le richieste attraverso Internet a un web server in un data center, che risponde a ciascuno.

### 1.2 La richiesta

Quando si scrive un indirizzo come www.scuola.it/corsi/index.html e si preme Invio, il browser fa da client: **deve capire a quale server chiedere la pagina e come chiederla**. Lo fa in tre passi: legge l’indirizzo, trova il server, gli manda la richiesta.

#### L’indirizzo: l’URL

> **[CONCETTO]** *URL*
> Un **URL** (*Uniform Resource Locator*) è **l’indirizzo unico di una risorsa del Web**: una stringa che dice **con quale protocollo** chiedere la risorsa, **a quale server** e **dove si trova** sul server.
>
> In altre parole: è l’indirizzo che si scrive nella barra del browser, e contiene tutto ciò che serve al browser per sapere a chi chiedere e che cosa.

```
https://www.scuola.it:443/corsi/informatica/index.html?classe=5#programma
```

| Parte | Esempio | Significato |
| --- | --- | --- |
| Protocollo (*scheme*) | https:// | Le regole con cui chiedere la risorsa |
| Nome dell’host (dominio) | www.scuola.it | Il server a cui chiedere |
| Porta | :443 | Il “numero di sportello” sul server; di solito si omette (80 per HTTP, 443 per HTTPS) |
| Percorso (*path*) | /corsi/informatica/index.html | Cartelle e file sul server |
| Parametri (*query string*) | ?classe=5 | Dati aggiuntivi passati al server, nella forma nome=valore separati da & |
| Frammento | #programma | Un punto all’interno della pagina; non viene inviato al server |

Se il percorso finisce con una cartella (www.scuola.it/corsi/), **il server manda il file predefinito di quella cartella, di solito index.html**. Per questo la pagina principale di un sito si chiama sempre index.html.

#### Dal nome all’indirizzo IP: il DNS

I dispositivi su Internet si identificano con **indirizzi IP**, numeri come 193.205.86.10, che le persone non ricordano.

> **[CONCETTO]** *DNS*
> Il **DNS** (*Domain Name System*) è **il servizio di Internet che traduce un nome di dominio nell’indirizzo IP del server** a cui corrisponde.
>
> In altre parole: il browser, prima di tutto, chiede al DNS “qual è l’IP di www.scuola.it?”; poi contatta il server a quell’indirizzo.

> **[ESEMPIO]**
> **Analogia.** Il DNS funziona come la rubrica del telefono: si cerca il nome della persona e la rubrica restituisce il numero da chiamare. Il limite: la rubrica del DNS non sta in un unico posto, ma è distribuita su migliaia di server nel mondo, e le risposte vengono memorizzate per un po’ (*cache*) per non chiedere ogni volta.

#### Richiesta e risposta: HTTP

> **[CONCETTO]** *HTTP*
> **HTTP** (*HyperText Transfer Protocol*) è **il protocollo con cui il browser chiede le risorse e il server le invia**. Ogni scambio è formato da una **richiesta** (il metodo, per esempio **GET** “dammi”, e il percorso della risorsa) e da una **risposta**, che contiene un **codice di stato** e, se tutto va bene, il contenuto del file.
>
> In altre parole: HTTP è la lingua comune di browser e server. Il browser dice che cosa vuole; il server risponde con un numero che dice com’è andata e, se può, con il file.

```
GET /corsi/index.html HTTP/1.1
Host: www.scuola.it

HTTP/1.1 200 OK
Content-Type: text/html; charset=utf-8

<!DOCTYPE html>
<html lang="it"> ...
```

**HTTP è senza memoria** (*stateless*): ogni richiesta è indipendente dalle precedenti e il server, di per sé, non ricorda chi ha chiesto che cosa. Per “ricordare” un utente (per esempio il carrello o il login) i siti usano i **cookie**, piccoli dati che il browser rimanda al server a ogni richiesta.

| Codice | Significato | Quando capita |
| --- | --- | --- |
| **200** OK | Tutto bene, ecco la risorsa | Quasi sempre |
| **301** / **302** | Spostata: la risorsa è a un altro indirizzo | Un sito cambia dominio o passa da http a https |
| **304** Not Modified | Non è cambiata: usa la copia che hai già | Ricaricando una pagina, per immagini e CSS |
| **403** Forbidden | Vietato: la risorsa esiste ma non puoi vederla | Area riservata, cartella protetta |
| **404** Not Found | Non trovata | Link sbagliato, file rinominato o cancellato |
| **500** Internal Server Error | Errore del server | Il programma sul server si è bloccato |
| **503** Service Unavailable | Server non disponibile | Server sovraccarico o in manutenzione |

**Le famiglie si riconoscono dalla prima cifra**: 2xx successo, 3xx reindirizzamento, 4xx errore del client (la richiesta è sbagliata), 5xx errore del server.

> **[ERRORE TIPICO]**
> ✗ «Errore 404: il sito è rotto, il server non funziona.»
> ✓ Il 404 è un errore **della richiesta**: il server funziona benissimo, tanto che risponde, ma **il file chiesto non esiste a quell’indirizzo** (link sbagliato, file rinominato). Se il server fosse guasto si avrebbe un 5xx, oppure nessuna risposta.

> **[NELLA STORIA]** *La stanza 404*
> Si racconta che il codice 404 venga dalla “stanza 404” del CERN in cui stava il primo server. Non ci sono prove ed è considerata **una leggenda**: i codici furono scelti a famiglie: il 4 iniziale indica gli errori del client, e 04 è semplicemente il quarto della serie.

#### La cache del browser

Il browser conserva una copia dei file che ha già scaricato: è la **cache** del browser. Quando si torna su una pagina, per i file che ha già **non li riscarica**: a volte li usa senza chiedere niente, altre volte chiede al server se sono cambiati e, se la risposta è **304**, usa la sua copia. Per questo una pagina, la seconda volta, si apre più in fretta.

> **[ERRORE TIPICO]**
> ✗ «Ho cambiato il CSS ma la pagina è uguale: il server non ha preso il file nuovo.»
> ✓ Il file nuovo c’è, ma **il browser sta usando la copia che ha nella cache**. Si ricarica la pagina senza cache con **Ctrl+F5** (sul Mac Cmd+Maiusc+R), oppure, negli strumenti per sviluppatori, scheda *Network*, si spunta *Disable cache*.

#### HTTPS

**HTTPS** è **HTTP con i dati cifrati** (la S sta per *Secure*): nessuno tra il browser e il server può leggere o modificare ciò che si scambiano, e il server dimostra la sua identità con un **certificato digitale**. Il lucchetto nella barra degli indirizzi dice che **la connessione è cifrata**, non che il sito è onesto: anche un sito truffa può avere HTTPS.

L’animazione che segue è il **riepilogo di tutto il paragrafo**: mostra, passo per passo, che cosa succede **da quando si scrive un indirizzo nella barra a quando la pagina compare sullo schermo**.

> **[ANIMAZIONE F1.4.1]** *Dall’indirizzo alla pagina*
> **Fa capire:** in ordine, tutto ciò che succede da quando si scrive un indirizzo a quando la pagina compare: URL, DNS, connessione cifrata, richiesta HTTP, risposta, altri file, disegno.
> **Scena iniziale (passo 0):** a sinistra un portatile con il browser e la barra degli indirizzi vuota; in alto al centro un server con l’etichetta “DNS” e la sua rubrica; a destra un server del data center con l’etichetta “web server www.scuola.it” e la cartella del sito. Descrizione: «A sinistra il portatile, con la barra degli indirizzi vuota; in alto il server DNS con la sua rubrica; a destra il web server di www.scuola.it con la cartella del sito.»
> **Passo 1:** Descrizione: «Si scrive https://www.scuola.it/index.html e si preme Invio. Il browser legge l’URL e ne ricava il protocollo (https), il server a cui chiedere (www.scuola.it) e il file (/index.html).»
> **Passo 2:** Descrizione: «Il browser non conosce l’indirizzo IP di www.scuola.it: lo chiede al server DNS.»
> **Passo 3:** Descrizione: «Il DNS cerca il nome nella sua rubrica e risponde: 193.205.86.10.»
> **Passo 4:** Descrizione: «Il browser si collega al server a quell’indirizzo. Il server manda il suo certificato e la connessione diventa cifrata (HTTPS): nella barra compare il lucchetto.»
> **Passo 5:** Descrizione: «Sulla connessione cifrata il browser invia la richiesta GET /index.html.»
> **Passo 6:** Descrizione: «Il server trova il file nella sua cartella e risponde 200 OK, con il file index.html.»
> **Passo 7:** Descrizione: «Il browser legge l’HTML e trova altri due file da chiedere, style.css e logo.png: due nuove richieste, due nuove risposte 200 OK.»
> **Passo 8:** Descrizione: «Con tutti i file, il browser costruisce la pagina e la disegna sullo schermo: come lo fa, si vede nel 1.3.»

### 1.3 La risposta: il browser costruisce la pagina

> **[DOMANDA ALLA CLASSE]** · scopo: far anticipare il ragionamento
> «Quando aprite una pagina, secondo voi il browser riceve dal server un’“immagine” della pagina già pronta?»
> **Risposta:** No: riceve file di testo con le istruzioni (HTML, CSS, JavaScript) e i file delle immagini, e la pagina la disegna lui. Per questo la stessa pagina appare diversa su un telefono e su un computer.

Il server **non manda una “fotografia” della pagina**, ma **file di testo con istruzioni**, più i file delle immagini, dei video e dei caratteri. **È il browser a costruire e disegnare la pagina sullo schermo**, seguendo quelle istruzioni. Per questo la stessa pagina può apparire diversa su uno schermo grande e su uno piccolo, o su due browser diversi.

#### I passi principali

1. **Il browser riceve il file HTML** e lo legge dall’alto in basso, riga per riga: scopre quali elementi ci sono (titoli, paragrafi, immagini, link) e come sono annidati uno dentro l’altro.
2. **Mentre legge, trova i riferimenti ad altri file** (fogli di stile CSS, immagini, script JavaScript, caratteri) e **li chiede al server, uno per uno**: ogni file è una richiesta separata.
3. **Applica gli stili**: per ogni elemento calcola colore, dimensione, carattere, margini e posizione, combinando le regole CSS.
4. **Calcola l’impaginazione** (*layout*): dove va ogni elemento e quanto spazio occupa, in base alla larghezza della finestra.
5. **Disegna i pixel sullo schermo** (*rendering*, in inglese anche *paint*).
6. **Esegue gli script JavaScript**, che possono cambiare la pagina anche dopo che è stata disegnata (per esempio quando l’utente clicca un pulsante): a ogni modifica il browser ricalcola e ridisegna la parte interessata.

L’animazione che segue mostra questi passi uno per uno: che cosa fa il browser **da quando ha ricevuto i file a quando la pagina è disegnata sullo schermo**.

> **[ANIMAZIONE F1.2.1]** *Dai file ai pixel*
> **Fa capire:** che cosa fa il browser con i file ricevuti, dall’HTML ai pixel sullo schermo: elementi, stili, impaginazione, disegno, script.
> **Scena iniziale (passo 0):** a sinistra la cartella dei file ricevuti (index.html, style.css, logo.png, script.js); al centro uno spazio vuoto; a destra la finestra del browser, ancora bianca. Descrizione: «Sono arrivati tutti i file: index.html, style.css, logo.png e script.js. La finestra del browser è ancora bianca.»
> **Passo 1:** Descrizione: «Il browser legge index.html dall’alto in basso e scopre quali elementi ci sono e come sono annidati: dentro body ci sono header e main, dentro header il titolo e il logo, dentro main un paragrafo e un pulsante.»
> **Passo 2:** Descrizione: «Legge style.css e applica gli stili: per ogni elemento calcola colore, dimensione e carattere. Il titolo è blu e grande, il pulsante verde.»
> **Passo 3:** Descrizione: «Impagina (layout): in base alla larghezza della finestra decide dove va ogni elemento e quanto spazio occupa. Per ora sono solo rettangoli vuoti.»
> **Passo 4:** Descrizione: «Disegna (rendering): riempie i rettangoli di pixel, con i colori, il testo e l’immagine di logo.png. Ora la pagina si vede.»
> **Passo 5:** Descrizione: «Esegue script.js: al clic su “Tema scuro” lo script cambia lo stile della pagina, e il browser ricalcola e ridisegna senza chiedere niente al server.»

**Un’unica pagina comporta molte richieste**: una pagina di un sito di notizie può richiedere più di cento file. Per questo il **peso** dei file, soprattutto delle immagini, influisce tanto sulla velocità con cui la pagina compare (3.4).

> **[ERRORE TIPICO]**
> ✗ «Il mio sito è uguale su tutti i computer, perché l’ho visto sul mio.»
> ✓ Ogni browser **disegna la pagina da solo**, con la larghezza della sua finestra, i caratteri installati e le sue regole predefinite. Una pagina va **provata su più browser e più larghezze di schermo**, a partire dal telefono.

#### I browser e i loro motori

> **[CONCETTO]** *Motore di rendering*
> Il **motore di rendering** è **il componente del browser che legge HTML e CSS e disegna la pagina**; è affiancato dal **motore JavaScript**, il componente che esegue gli script.
>
> In altre parole: il motore di rendering è il cuore del browser. Browser diversi con lo stesso motore disegnano le pagine quasi allo stesso modo.

Quote di utilizzo indicative (2025–2026): Chrome circa due terzi della navigazione mondiale, Safari intorno al 15–20%, Edge e Firefox sotto il 10%. Oltre metà del traffico web proviene da **telefoni**: per questo si progetta prima per lo schermo piccolo (7.3).

### 1.4 I tre linguaggi del front-end

Una pagina web moderna è scritta con **tre linguaggi, ciascuno con un compito preciso**. Separare i compiti rende il codice più ordinato: si può cambiare l’aspetto di tutto un sito senza toccare i contenuti, o aggiungere un comportamento senza riscrivere la pagina.

| Linguaggio | Compito | Risponde alla domanda | Esempio |
| --- | --- | --- | --- |
| **HTML** | Struttura e contenuto | Che cosa c’è nella pagina? | «Questo è un titolo, questo un paragrafo, questa un’immagine» |
| **CSS** | Presentazione | Come appare? | «Il titolo è blu, grande 32 pixel, centrato» |
| **JavaScript** | Comportamento | Che cosa fa quando…? | «Quando clicchi il pulsante, mostra il menu» |

> **[CONCETTO]** *Markup, stile, programmazione*
> Un **linguaggio di markup** (di “marcatura”) è **un linguaggio artificiale che etichetta le parti di un testo dicendo che cosa sono**, senza dare ordini al computer. **HTML** (*HyperText Markup Language*) è il linguaggio di markup del Web: scrivere <h1>Ricette</h1> significa “questo testo è il titolo principale”, non “disegnalo grande”.
>
> Un **linguaggio di stile** è **un linguaggio artificiale che descrive l’aspetto degli elementi** con regole del tipo “a questi elementi dai queste caratteristiche”. **CSS** (*Cascading Style Sheets*, fogli di stile a cascata) è il linguaggio di stile del Web: non decide che cosa c’è nella pagina e non contiene istruzioni da eseguire in ordine.
>
> Un **linguaggio di programmazione** è **un linguaggio artificiale con cui si scrivono algoritmi**: istruzioni eseguite in ordine, con **variabili, condizioni, cicli e funzioni**. **JavaScript** è il linguaggio di programmazione del Web: permette di **far reagire la pagina** a ciò che fa l’utente, di calcolare, di modificare il contenuto e di scaricare dati. È l’unico dei tre con cui si scrivono algoritmi.
>
> In altre parole: HTML dice che cosa c’è nella pagina, CSS come appare, JavaScript che cosa fa.

> **[ERRORE TIPICO]**
> ✗ «Programmo in HTML.»
> ✓ HTML **non è un linguaggio di programmazione**: non ha variabili, condizioni né cicli e non esegue calcoli; **descrive la struttura di un documento**. Si dice “scrivo una pagina in HTML”. Anche il CSS non è un linguaggio di programmazione; lo è JavaScript.

> **[ESEMPIO]**
> **Analogia: la casa.** L’HTML è la struttura in muratura (muri, stanze, porte, finestre); il CSS è l’arredamento e la tinteggiatura; JavaScript è l’impianto elettrico e la domotica, che fa accendere la luce quando premi l’interruttore. Si può ridipingere la casa senza spostare i muri, come si può cambiare il CSS senza toccare l’HTML. Il limite: in una casa vera l’impianto non può spostare i muri, mentre JavaScript può aggiungere e togliere elementi HTML.

> **[WIDGET F1.3.1]** *Prova tu · e se spegnessi un linguaggio?*
> Un mini sito vero (una caffetteria) con tre interruttori, HTML, CSS e JS: si accendono e si spengono in ogni combinazione e il sito si ricompone con i soli linguaggi accesi. Senza CSS resta il contenuto senza aspetto; senza JS i pulsanti (tema scuro, filtri, ordine) non fanno niente.

> **[ERRORE TIPICO]**
> ✗ «Java e JavaScript sono lo stesso linguaggio, o almeno parenti stretti.»
> ✓ Sono **due linguaggi diversi**, con regole e usi diversi. Il nome “JavaScript” fu scelto nel 1995 per **ragioni di marketing**, sfruttando la popolarità che Java aveva allora. Come si dice tra programmatori: Java sta a JavaScript come *car* sta a *carpet*.

### 1.5 Front-end e back-end

> **[CONCETTO]** *Front-end e back-end*
> Il **front-end** è **la parte di un sito che arriva al browser e viene eseguita lì**: HTML, CSS, JavaScript, immagini.
>
> Il **back-end** è **la parte di un sito che gira sul server**: programmi scritti in linguaggi come PHP, Python, Java o JavaScript (con Node.js), che leggono e scrivono nei database e preparano le risposte.
>
> In altre parole: il front-end è ciò che il browser riceve e mostra; il back-end resta sul server e lavora dietro le quinte.

Questo modulo riguarda **solo il front-end**.

**Il codice del front-end è pubblico**: chiunque può leggerlo dal browser (con “Visualizza sorgente” o con gli strumenti per sviluppatori). Il back-end invece resta sul server e l’utente vede solo il risultato. Ne segue una regola importante: **nel codice del front-end non si mettono mai password o dati riservati**.

> **[DOMANDA ALLA CLASSE]** · scopo: verificare la comprensione
> «Volete vedere il codice HTML di Instagram o di Wikipedia. Si può fare? E quello che gestisce le password degli utenti?»
> **Risposta:** Il codice HTML, CSS e JavaScript sì, perché arriva al nostro browser (Ctrl+U o F12). Il codice che controlla le password no: è nel back-end, sul server, e non viene mai inviato.

#### Statico o dinamico

> **[CONCETTO]** *Sito statico e sito dinamico*
> Un **sito statico** è **un sito formato da file già pronti** (HTML, CSS, JavaScript, immagini) **che il server invia così come sono**, uguali per tutti.
>
> Un **sito dinamico** è **un sito che costruisce la pagina al momento della richiesta**: sul server un programma legge i dati da un **database**, li inserisce in un modello e genera l’HTML.
>
> In altre parole: il server di un sito statico prende un foglio già stampato dallo scaffale; quello di un sito dinamico scrive il foglio apposta per chi lo chiede.

Per cambiare il contenuto di un sito statico bisogna modificare i file e ricaricarli sul server. Un sito statico può comunque essere interattivo: **JavaScript gira nel browser** e può far reagire la pagina, fare calcoli e perfino scaricare dati. **Pagine diverse per utenti diversi** (il proprio profilo, il proprio carrello, i propri voti sul registro elettronico) richiedono invece un sito dinamico.

| | Sito statico | Sito dinamico |
| --- | --- | --- |
| Pagina | File già pronto | Generata a ogni richiesta |
| Contenuto | Uguale per tutti | Può cambiare per ogni utente |
| Sul server | Solo un web server che invia file | Web server + programma (PHP, Python, Node.js…) + database |
| Velocità e costo | Molto veloce, hosting anche gratuito | Più lento e costoso da ospitare |
| Sicurezza | Poche parti attaccabili | Più parti da proteggere (programma, database) |
| Esempi | Sito di presentazione, portfolio, documentazione, sito di un evento | Social network, e-commerce, registro elettronico, home banking |

> **[ANIMAZIONE F1.4.2]** *Sito statico e sito dinamico*
> **Fa capire:** la differenza tra un server che invia un file già pronto e uno che costruisce la pagina al momento.
> **Scena iniziale (passo 0):** due coppie affiancate. In alto: un browser e un server “statico” con uno scaffale di fogli HTML già stampati. In basso: un browser e un server “dinamico” con un ingranaggio (il programma) e un cilindro (il database); accanto a ciascun browser l’utente “Giulia”. Descrizione: «In alto un browser e un server statico con uno scaffale di file HTML già pronti; in basso un browser e un server dinamico con un programma e un database; l’utente è Giulia.»
> **Passo 1:** Descrizione: «Giulia chiede “/profilo” a entrambi.»
> **Passo 2:** Descrizione: «Il server statico prende dallo scaffale il foglio “profilo.html” e lo invia così com’è: è uguale per chiunque.»
> **Passo 3:** Descrizione: «Il server dinamico fa girare l’ingranaggio, chiede al database “i dati di Giulia”, riceve nome e foto e li inserisce in un modello di pagina.»
> **Passo 4:** Descrizione: «Il server dinamico invia una pagina con scritto “Ciao Giulia”.»
> **Passo 5:** Descrizione: «Ora chiede la pagina Marco: il server statico invia lo stesso identico foglio, quello dinamico genera “Ciao Marco”.»

> **[ERRORE TIPICO]**
> ✗ «Un sito statico è un sito dove non si muove niente.»
> ✓ “Statico” si riferisce **a come il server fornisce le pagine** (file già pronti), non all’aspetto. Un sito statico può avere animazioni, giochi, quiz e menu interattivi, perché **tutto questo lo fa JavaScript nel browser**. Non può invece salvare dati sul server o mostrare a ogni utente contenuti diversi presi da un database.

> **[DOMANDA ALLA CLASSE]** · scopo: verificare la comprensione
> «Il sito che costruiremo noi: statico o dinamico? E il registro elettronico?»
> **Risposta:** Il nostro è statico: file HTML, CSS e JS pubblicati così come sono. Il registro elettronico è dinamico, perché mostra a ogni utente i suoi voti presi da un database.

Molti siti oggi sono **ibridi**: le pagine sono file statici, e JavaScript chiede i dati a un servizio esterno (un’**API**, cap. 8) quando servono. Anche i grandi siti “di contenuti” (blog, documentazione) spesso generano in anticipo tutte le pagine come file statici, perché così sono più veloci e sicuri.

#### Pubblicare un sito: hosting e dominio

Finché i file stanno sul computer di chi li scrive, il sito lo vede solo lui: con Live Server il browser li chiede a un web server che gira sullo stesso computer, e quando il computer si spegne il sito sparisce. Per metterlo online servono **un posto dove stare** e **un nome con cui trovarlo**.

> **[CONCETTO]** *Hosting e nome di dominio*
> L’**hosting** è **il servizio con cui un fornitore tiene i file di un sito su un server sempre acceso e collegato a Internet**, così che chiunque possa chiederli in ogni momento.
>
> Un **nome di dominio** è **un nome unico sul Web, come scuola.it, che si registra a pagamento presso un fornitore autorizzato** (il *registrar*) per un periodo, di solito un anno, e si rinnova; il DNS lo collega all’indirizzo IP del server dell’hosting.
>
> In altre parole: l’hosting è la casa del sito, il dominio è il suo indirizzo, e il DNS è la rubrica che porta dall’indirizzo alla casa.

> **[SCHEMA F1.5.1]** *Dal computer al Web*
> In una riga: i file del sito (sul tuo computer) ⟶ caricare ⟶ server dell’hosting (acceso sempre) ⟶ DNS ⟶ www.miosito.it (raggiungibile da tutti).

Un sito statico si può pubblicare anche **gratis**, per esempio con **GitHub Pages**, che dà un indirizzo del tipo nome.github.io (capitolo 9); un dominio tutto proprio, come www.miosito.it, si registra a parte e costa qualche euro l’anno. Un sito dinamico ha bisogno di un hosting più costoso, che faccia girare anche il programma e il database.

> **[ERRORE TIPICO]**
> ✗ «Il mio sito è online: lo vedo con Live Server.»
> ✓ Live Server è **un web server che gira sul tuo computer**: l’indirizzo comincia con 127.0.0.1 o localhost, e quel sito lo vede **solo il tuo browser**. Per gli altri il sito esiste quando i file stanno sul server di un hosting.

> **[RICORDA]**
> - Internet è la rete mondiale che collega i dispositivi; il Web è un servizio che funziona su Internet, fatto di pagine collegate da link.
> - Nel modello client-server il client (il browser) chiede una risorsa e il server (il web server) risponde inviandola; ruolo e macchina sono cose diverse.
> - Internet nasce da ARPANET, il cui primo messaggio partì nel 1969, e diventa la rete di reti nel 1983, con il passaggio a TCP/IP.
> - Il Web è stato inventato da Tim Berners-Lee al CERN tra il 1989 e il 1991 ed è stato reso libero nel 1993.
> - L’URL indica protocollo, dominio, eventuale porta, percorso, parametri e frammento; il file predefinito di una cartella è index.html.
> - Il DNS traduce il nome di dominio nell’indirizzo IP del server; poi il browser invia una richiesta HTTP e riceve una risposta con un codice di stato (2xx successo, 3xx reindirizzamento, 4xx errore del client, 5xx errore del server).
> - Il browser tiene nella cache i file già scaricati: se una modifica non si vede, si ricarica senza cache (Ctrl+F5).
> - HTTPS cifra la comunicazione e verifica il server con un certificato; il lucchetto non garantisce che il sito sia onesto.
> - Il server non invia una pagina già disegnata ma file di testo con istruzioni: il browser chiede uno per uno i file collegati, applica gli stili, impagina, disegna ed esegue gli script.
> - Ogni browser disegna la pagina da solo: una pagina va provata su più browser e più larghezze di schermo, a partire dal telefono.
> - HTML descrive la struttura e il contenuto, CSS l’aspetto, JavaScript il comportamento; solo JavaScript è un linguaggio di programmazione.
> - Il front-end (HTML, CSS, JS) arriva al browser ed è leggibile da tutti; il back-end gira sul server; nel front-end non si mettono mai dati riservati.
> - Un sito statico è fatto di file già pronti inviati uguali a tutti, ma può essere interattivo grazie a JavaScript; un sito dinamico genera le pagine sul server con un programma e un database.
> - Per essere online un sito ha bisogno di un hosting, cioè di un server sempre acceso, e di un nome di dominio registrato e collegato all’IP dal DNS.
