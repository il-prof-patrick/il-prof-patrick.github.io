## 9. Git, GitHub e pubblicazione

*Che cos’è il controllo di versione, la differenza tra Git e GitHub, come si crea un repository e lo si collega alla cartella del sito con GitHub Desktop, come si pubblica il sito con GitHub Pages e come si lavora in gruppo senza merge conflict.*

### 9.1 Tenere traccia delle versioni

> **[DOMANDA ALLA CLASSE]** · scopo: preconoscenze
> «Lavorate in tre allo stesso sito e vi passate la cartella con una chiavetta, o la tenete su Google Drive. Che cosa può andare storto?»
> **Risposta:** Due persone modificano la stessa copia in momenti diversi e chi salva per ultimo cancella il lavoro dell’altro senza accorgersene. E se una modifica rompe il sito, non c’è modo di tornare alla versione che funzionava.

Chi ha scritto una relazione al computer conosce i file «relazione», «relazione_finale», «relazione_DEFINITIVA_vera». Con un sito è peggio: **i file sono decine, cambiano insieme e a cambiarli sono spesso più persone**. Per questo chi scrive codice usa un **sistema di controllo di versione**.

> **[CONCETTO]** *Controllo di versione, repository, commit*
> Un **sistema di controllo di versione** (*version control system*) è **un programma che registra nel tempo le modifiche a un insieme di file**, così che si possa sapere chi ha cambiato che cosa e quando, e tornare a qualunque versione precedente.
>
> Un **repository** (in breve *repo*) è **la cartella di un progetto messa sotto controllo di versione**: contiene i file e tutta la loro storia.
>
> Un **commit** è **un’istantanea del repository salvata in un certo momento**, con un **messaggio** che descrive la modifica, l’autore e la data. La sequenza dei commit è la **cronologia** (*history*) del progetto.
>
> In altre parole: un commit è un «salva» che non sovrascrive niente. Ogni versione resta nella cronologia, e a qualunque versione si può tornare.

> **[ESEMPIO]** *La cronologia di un sito*
> Il 3 marzo Giulia fa il commit «Prima versione della home»; il 4 marzo Marco fa «Aggiunta la pagina dei contatti»; il 6 marzo Giulia fa «Colori del menu più leggibili». Se il 6 marzo il menu non funziona più, nella cronologia si vede **che cosa è cambiato in quel commit**, riga per riga, e si può tornare alla versione del 4. Per questo il messaggio deve dire che cosa cambia: «modifiche» non aiuta nessuno.

> **[NELLA STORIA]** *Git e Linus Torvalds*
> Nel **2005** il finlandese **Linus Torvalds**, l’autore del sistema operativo Linux, non poté più usare gratis il programma con cui migliaia di sviluppatori gestivano il codice di Linux. In poche settimane ne scrisse uno nuovo, **Git**, gratuito e *open source*. Il nome è uno scherzo: in inglese britannico *git* vuol dire «persona sgradevole», e Torvalds disse di dare ai suoi progetti il proprio nome. Oggi Git è **il sistema di controllo di versione più usato al mondo**.
> **[FOTO]** *Linus Torvalds* · di riconoscimento
> ![Linus Torvalds](https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/LinuxCon_Europe_Linus_Torvalds_03_%28cropped%29.jpg/500px-LinuxCon_Europe_Linus_Torvalds_03_%28cropped%29.jpg)
> Fonte: commons:LinuxCon Europe Linus Torvalds 03 (cropped).jpg

### 9.2 Git e GitHub

> **[CONCETTO]** *Git e GitHub*
> **Git** è **un sistema di controllo di versione distribuito**: ogni persona che lavora al progetto ha sul proprio computer **una copia completa del repository**, con tutta la cronologia.
>
> **GitHub** è **un servizio web che ospita repository Git sui propri server** e aggiunge gli strumenti per lavorare insieme: account, permessi, pagine dei progetti e pubblicazione dei siti.
>
> In altre parole: Git è il programma che tiene la storia dei file; GitHub è il posto online dove quella storia si mette in comune.

Il repository sul proprio computer è il **repository locale**; la sua copia su GitHub è il **repository remoto**, che nei programmi compare con il nome *origin*. **Si lavora sempre in locale; il remoto è la versione comune**, quella che vedono tutti.

| | Git | GitHub |
| --- | --- | --- |
| Che cos’è | Un programma | Un servizio web (un sito) |
| Dove sta | Sul tuo computer | Sui server di GitHub |
| Da dove viene | Linus Torvalds, 2005, *open source* | Un’azienda fondata nel 2008, di Microsoft dal 2018 |
| A che cosa serve | Tenere la storia dei file, anche senza Internet | Condividere i repository, collaborare, pubblicare |

> **[ERRORE TIPICO]**
> ✗ «Git e GitHub sono la stessa cosa.»
> ✓ **Git è un programma che si installa sul proprio computer**: registra i commit nella cartella nascosta .git del repository e funziona anche **senza Internet e senza un account**. **GitHub è un sito dove si carica una copia del repository per condividerla**, con account, permessi e pubblicazione dei siti. Come le foto e Google Foto: si scattano con il telefono anche senza rete, il servizio online serve a conservarle e a condividerle. Anche GitLab e Bitbucket ospitano repository Git, come GitHub.

#### Clone, push e pull

> **[CONCETTO]** *Clone, push e pull*
> **Clonare** un repository significa **creare sul proprio computer un repository locale che è la copia completa di un repository remoto e resta collegato a esso**.
>
> Il **push** è **l’operazione che invia al repository remoto i commit locali che il remoto non ha ancora**.
>
> Il **pull** è **l’operazione che scarica dal repository remoto i commit che il locale non ha e li unisce ai file locali**. Il **fetch** controlla soltanto se sul remoto ci sono novità, senza scaricarle nei file.
>
> In altre parole: con il commit salvo nella mia storia, con il push la mando a tutti, con il pull prendo quello che hanno fatto gli altri.

> **[ANIMAZIONE F9.3.3]** *Il giro di un commit*
> **Fa capire:** che il commit resta sul computer di chi lo fa, che il push lo porta su GitHub e che solo il pull lo porta ai compagni.
> **Scena iniziale (passo 0):** a sinistra il portatile di Giulia con la cartella sito-classe e la sua cronologia di due commit; al centro GitHub, con il repository remoto e la stessa cronologia; a destra il portatile di Marco, con la stessa cronologia. Descrizione: «Giulia, GitHub e Marco hanno la stessa cronologia: due commit.»
> **Passo 1:** Descrizione: «Giulia modifica index.html: il file è cambiato, ma non c’è ancora un commit.»
> **Passo 2:** Descrizione: «Giulia fa il commit: nella sua cronologia c’è un commit in più. Su GitHub e sul computer di Marco non è cambiato niente.»
> **Passo 3:** Descrizione: «Push: il commit viaggia fino a GitHub, che ora ha la stessa cronologia di Giulia.»
> **Passo 4:** Descrizione: «Marco fa fetch: vede che su GitHub c’è un commit nuovo, ma i suoi file non cambiano ancora.»
> **Passo 5:** Descrizione: «Pull: il commit arriva sul computer di Marco e il suo index.html si aggiorna.»

> **[ERRORE TIPICO]**
> ✗ «Ho fatto commit: adesso il mio lavoro è su GitHub.»
> ✓ Il commit salva **solo nel repository locale**. Finché non si fa **push**, su GitHub e sui computer dei compagni non arriva niente; e se il computer si rompe, quel lavoro è perso.

### 9.3 Unire il lavoro: merge e conflitti

Quando due persone hanno fatto commit diversi partendo dalla stessa versione, al pull Git deve **unire le due storie**. Se le modifiche toccano file diversi, o righe diverse dello stesso file, Git le unisce da solo.

> **[DOMANDA ALLA CLASSE]** · scopo: anticipa
> «Giulia cambia il colore dei titoli alla riga 3 di style.css; Marco, nello stesso file, cambia il carattere del testo alla riga 20. Quando Marco fa pull, che cosa succede?»
> **Risposta:** Niente di grave: le righe sono diverse e Git le unisce da solo. Il conflitto nasce solo quando due persone cambiano le stesse righe.

> **[CONCETTO]** *Merge e merge conflict*
> Un **merge** è **l’unione in un’unica versione di due serie di commit nate dalla stessa versione di partenza**.
>
> Un **merge conflict** (conflitto) è **la situazione in cui Git non riesce a fare il merge da solo perché due commit hanno modificato in modo diverso le stesse righe dello stesso file**, oppure uno ha cancellato un file che l’altro ha modificato: la scelta spetta a una persona.
>
> In altre parole: Git sa mettere insieme lavori su parti diverse; se due persone hanno riscritto la stessa riga, non sa quale tenere e lo chiede a voi.

> **[ANIMAZIONE F9.5.1]** *Come nasce un conflitto*
> **Fa capire:** che il conflitto nasce da due modifiche alle stesse righe partite dalla stessa versione, e che deve risolverlo chi arriva per secondo.
> **Scena iniziale (passo 0):** Giulia e Marco, ognuno con il suo portatile, hanno la stessa versione di style.css, con la riga «h1 { color: navy; }»; al centro GitHub, con lo stesso file. Descrizione: «Giulia, Marco e GitHub hanno la stessa versione di style.css.»
> **Passo 1:** Descrizione: «Giulia cambia la riga in color: red, fa commit e push: GitHub ora ha la sua versione.»
> **Passo 2:** Descrizione: «Intanto Marco, che non ha fatto pull, cambia la stessa riga in color: green e fa commit.»
> **Passo 3:** Descrizione: «Marco prova a fare push: Git lo rifiuta, perché su GitHub c’è un commit che lui non ha. Prima deve fare pull.»
> **Passo 4:** Descrizione: «Pull: Git prova a unire le due versioni, ma la stessa riga è diversa nelle due. È un merge conflict: nel file compaiono i segni <<<<<<<, ======= e >>>>>>>.»
> **Passo 5:** Descrizione: «Marco, d’accordo con Giulia, sceglie la riga da tenere, cancella i segni, fa il commit del merge e il push: la storia è di nuovo una sola.»

> **[WIDGET F9.5.3]** *Prova tu · conflitto o no?*
> Una carta per volta, ciascuna con una situazione di Giulia e Marco; due pulsanti «Nessun conflitto» e «Conflitto». Dopo la scelta compare la risposta con il perché; in fondo il punteggio.
> 1. «Giulia modifica index.html, Marco modifica contatti.html.» → **Nessun conflitto**, file diversi: Git unisce le modifiche da solo.
> 2. «Giulia e Marco cambiano in due colori diversi la stessa regola h1 di style.css.» → **Conflitto**, le stesse righe hanno due contenuti diversi: deve scegliere una persona.
> 3. «Giulia aggiunge una regola in fondo a style.css, Marco ne cambia una all’inizio dello stesso file.» → **Nessun conflitto**, righe lontane dello stesso file: Git le unisce da solo.
> 4. «Marco cancella foto.jpg; intanto Giulia la sostituisce con una versione più leggera.» → **Conflitto**, uno ha cancellato un file che l’altro ha modificato.
> 5. «Giulia cambia il titolo della home e fa push; Marco fa pull e solo dopo cambia lo stesso titolo.» → **Nessun conflitto**, Marco è partito dalla versione di Giulia: le modifiche sono una dopo l’altra, non in parallelo.
> 6. «Giulia e Marco aggiungono tutti e due una voce nello stesso punto del menu, nello stesso file.» → **Conflitto**, due righe nuove nello stesso punto: Git non sa quale mettere prima.
> 7. «Marco ha modificato index.html senza fare commit; fa pull di un commit di Giulia che cambia solo contatti.html.» → **Nessun conflitto**, il commit di Giulia tocca un altro file: il pull va a buon fine.
> Alla fine: Regola pratica: il conflitto nasce solo quando due persone, partite dalla stessa versione, cambiano le stesse righe dello stesso file.

### 9.4 In pratica: GitHub Desktop {pratica}

Git si può usare scrivendo comandi nel terminale. **GitHub Desktop** è **un programma gratuito di GitHub, per Windows e macOS, che fa le stesse operazioni con i pulsanti**. È in inglese: i nomi dei pulsanti qui sono scritti come compaiono nel programma.

#### Com’è fatto un repository su GitHub

> **[FOTO F9.2.1]** *Un repository su GitHub* · da guardare nei dettagli
> ![Il repository octocat/Spoon-Knife su GitHub](assets/immagini/cap-09-repository.png)
> Fonte: https://github.com/octocat/Spoon-Knife
> Didascalia: il repository di esempio octocat/Spoon-Knife su GitHub. Osservare il nome nella forma proprietario/repository, l’etichetta *Public*, l’elenco dei file con il messaggio dell’ultimo commit che li ha cambiati, il numero dei commit e, sotto, il README.

Ogni repository ha un indirizzo della forma github.com/proprietario/nome. Può essere **pubblico**, e allora chiunque lo vede ma solo i collaboratori lo modificano, oppure **privato**, e allora lo vedono solo le persone invitate. Il file README.md è la presentazione del progetto: GitHub lo mostra sotto l’elenco dei file.

#### Creare il repository

1. Su github.com, in alto a destra, **+** → *New repository*.
2. In *Repository name* si scrive un nome breve, senza spazi (per esempio sito-classe). Si sceglie **Public**, perché GitHub Pages è gratuito solo per i repository pubblici, e si attiva *Add README*.
3. *Create repository*.

#### Collegare la cartella: clone, commit, push e pull

> **[FOTO F9.3.1]** *Clonare con GitHub Desktop* · da guardare nei dettagli
> ![La finestra Clone a repository di GitHub Desktop](https://docs.github.com/assets/images/help/desktop/windows-clone-repository-list.png)
> Fonte: https://docs.github.com/en/desktop/adding-and-cloning-repositories/cloning-and-forking-repositories-from-github-desktop
> Didascalia: la finestra *Clone a repository* di GitHub Desktop. Osservare l’elenco dei repository dell’account e, in basso, *Local path*: la cartella del computer che diventerà il repository locale.

1. In GitHub Desktop: *File* → *Clone repository*, scheda *GitHub*, e si sceglie il repository dall’elenco.
2. In *Local path*, con *Choose…*, si sceglie la cartella del computer in cui metterlo (per esempio Documenti\GitHub\sito-classe), poi *Clone*.
3. Si copiano nella cartella i file del sito, con index.html nella cartella principale.

Se il sito esiste già in una cartella si parte dall’altra parte: *File* → *Add local repository*; se la cartella non è ancora un repository, GitHub Desktop propone di crearlo, e poi *Publish repository* lo crea su GitHub con quei file.

> **[FOTO F9.3.2]** *Il commit in GitHub Desktop* · di riconoscimento
> ![Il riquadro del commit in GitHub Desktop](https://docs.github.com/assets/images/help/desktop/create-commit-details.png)
> Fonte: https://docs.github.com/en/desktop/making-changes-in-a-branch/committing-and-reviewing-changes-to-your-project-in-github-desktop

Da quel momento si lavora sempre allo stesso modo:

1. Nella scheda *Changes* compaiono i file modificati, con le righe tolte in rosso e quelle aggiunte in verde.
2. In basso a sinistra, in *Summary*, si scrive il messaggio del commit, poi si preme *Commit to main*.
3. In alto, *Push origin* manda i commit su GitHub. Il pulsante accanto, *Fetch origin*, controlla se ci sono novità; se ce ne sono diventa *Pull origin* e le scarica.

### 9.5 Pubblicare il sito con GitHub Pages {pratica}

> **[CONCETTO]** *GitHub Pages*
> **GitHub Pages** è **il servizio di hosting di GitHub che pubblica come sito statico i file di un repository**, a un indirizzo del tipo https://nomeutente.github.io/nome-repository/.
>
> In altre parole: GitHub fa da web server ai file del repository. Ciò che sta nel repository diventa un sito raggiungibile da tutti: è l’hosting del 1.5, gratuito per i repository pubblici.

GitHub Pages **invia i file così come sono e non fa girare programmi né database**: va bene per i siti statici, come quelli di questo modulo (1.5).

1. Sul repository, scheda *Settings* → nella colonna a sinistra *Pages*.
2. In *Build and deployment*, alla voce *Source*, si sceglie *Deploy from a branch*.
3. In *Branch* si sceglie main e la cartella / (root), poi *Save*.
4. Dopo qualche minuto, in cima alla stessa pagina compare l’indirizzo del sito, con il pulsante *Visit site*.

> **[FOTO F9.4.1]** *Le impostazioni di GitHub Pages* · da guardare nei dettagli
> ![La sezione Branch delle impostazioni di GitHub Pages](https://docs.github.com/assets/images/help/pages/publishing-source-folder-drop-down.png)
> Fonte: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
> Didascalia: la sezione *Branch* delle impostazioni di GitHub Pages. Osservare i due menu, il branch (main) e la cartella da pubblicare (/ (root)), e il pulsante *Save*.

La pagina principale deve chiamarsi **index.html** e stare nella cartella principale del repository: è il file che il server manda quando l’indirizzo finisce con il nome del repository (1.2). Da quel momento **ogni push aggiorna il sito**: si lavora in locale, si fa commit e push e, dopo qualche minuto, il sito online è cambiato. Un repository che si chiama nomeutente.github.io diventa il sito principale dell’account, all’indirizzo https://nomeutente.github.io.

Online valgono le regole già viste: **i nomi dei file vanno scritti con le stesse maiuscole e minuscole** usate nel codice (2.2), perché il server le distingue, e **i percorsi devono essere relativi** (3.3), perché un percorso come C:\Users\… esiste solo sul computer di chi l’ha scritto.

> **[ERRORE TIPICO]**
> ✗ «Ho fatto push ma il sito non è cambiato: GitHub Pages non funziona.»
> ✓ La pubblicazione richiede **qualche minuto, fino a una decina**: l’avanzamento si vede nella scheda *Actions* del repository. Poi il browser può star mostrando la **copia nella cache** (1.2): si ricarica con Ctrl+F5. E il push deve esserci stato davvero: un commit senza push non arriva.

#### Le CDN {teoria}

Una **CDN**, *Content Delivery Network*, è **una rete di server sparsi nel mondo che conservano copie dei file di un sito** e li consegnano **dal server più vicino** a chi li chiede. Un visitatore in Giappone riceve i file da Tokyo invece che dall’Europa, con meno ritardo. GitHub Pages, Netlify e Cloudflare usano già una CDN; anche le librerie come Bootstrap si caricano spesso da una CDN pubblica (7.6).

### 9.6 Lavorare in gruppo senza conflitti

In un gruppo **ognuno ha il proprio repository locale e il repository su GitHub è la versione comune**. Il proprietario invita i compagni da *Settings* → *Collaborators* (*Add people*): una volta accettato l’invito, possono fare push anche loro.

#### Risolvere un conflitto

Nel file in conflitto Git scrive tutte e due le versioni, separate da tre segni:

```
<<<<<<< HEAD
h1 { color: green; }
=======
h1 { color: red; }
>>>>>>> a1b2c3d
```

Tra <<<<<<< HEAD e ======= c’è **la propria versione**, tra ======= e >>>>>>> quella **arrivata da GitHub**, seguita dal codice del suo commit. **Si risolve lasciando nel file la versione giusta** (una delle due, o un’unione delle due) **e cancellando i tre segni**. In VS Code, sopra il conflitto, compaiono i comandi *Accept Current Change* (tiene la propria), *Accept Incoming Change* (tiene quella arrivata) e *Accept Both Changes* (tiene tutte e due). GitHub Desktop elenca i file in conflitto; quando in tutti i segni sono stati tolti, si conclude il merge con il suo commit e si fa push.

#### Le regole del gruppo

Un conflitto si risolve, ma fa perdere tempo e, se risolto in fretta, cancella il lavoro di qualcuno. **Il modo migliore per gestire i conflitti è non crearli**, e per non crearli il gruppo deve lavorare in modo coordinato, con poche regole rispettate da tutti.

> **[SCHEMA F9.5.2]** *Ogni sessione di lavoro*
> In una riga: Fetch e pull (l’ultima versione comune) ⟶ si lavora ⟶ commit (un messaggio chiaro) ⟶ subito ⟶ push (il lavoro è di tutti).

1. **Pull prima di cominciare.** All’inizio di ogni sessione *Fetch origin* e, se serve, *Pull origin*: si parte sempre dall’ultima versione comune.
2. **Ognuno i suoi file.** Il gruppo si divide il lavoro per file, per esempio una pagina a testa. I file che servono a tutti (style.css, il menu ripetuto in ogni pagina) li modifica **una persona alla volta**, avvisando gli altri prima e dopo.
3. **Commit piccoli e frequenti, push subito.** Un commit per ogni modifica che ha senso da sola, con un messaggio chiaro, e il push appena finito: **più a lungo una modifica resta solo sul proprio computer, più è probabile che qualcun altro tocchi le stesse righe**.
4. **Commit prima del pull.** Prima di scaricare il lavoro degli altri, le proprie modifiche si salvano in un commit.
5. **Mai il repository in una cartella sincronizzata** (OneDrive, Google Drive, Dropbox) o su una chiavetta passata di mano in mano: due sistemi che copiano gli stessi file si danneggiano a vicenda. A sincronizzare ci pensano push e pull.
6. **Un conflitto si risolve parlando.** Chi lo trova chiede al compagno quale versione tenere, invece di premere *Accept Current Change* per fare prima e cancellare così il suo lavoro.

> **[ERRORE TIPICO]**
> ✗ «Il merge conflict è un errore di GitHub: il programma ha sbagliato.»
> ✓ Non è un errore: **Git si rifiuta di scegliere al posto delle persone** tra due modifiche diverse delle stesse righe. Il conflitto si previene coordinandosi e si risolve scegliendo insieme la versione giusta.

> **[ERRORE TIPICO]**
> ✗ «GitHub Desktop non mi fa fare push: uso Force push origin e risolvo.»
> ✓ Il *force push* **sostituisce la cronologia di GitHub con la propria** e cancella i commit dei compagni che non si hanno. Si fa pull, si risolvono gli eventuali conflitti e poi si fa push normalmente.

Nei gruppi grandi e nelle aziende ognuno lavora su un **branch** (ramo), una linea di commit separata da main, e chiede di unirla con una **pull request**, che i compagni leggono prima del merge. In un gruppo di classe basta main con le regole di sopra; main è anche il ramo che GitHub Pages pubblica.

> **[RICORDA]**
> - Un sistema di controllo di versione registra ogni modifica ai file di un repository: ogni commit è un’istantanea con messaggio, autore e data, e si può sempre tornare indietro.
> - Git è il programma che tiene la storia dei file sul computer di ciascuno; GitHub è il servizio web che ospita i repository e li mette in comune.
> - Si lavora nel repository locale; il repository remoto su GitHub è la versione comune.
> - Un merge conflict nasce quando due persone, partite dalla stessa versione, cambiano le stesse righe dello stesso file: lo risolve una persona, scegliendo la versione e cancellando i segni.
> - Con GitHub Desktop si clona il repository in una cartella del computer, poi si fa commit (salva in locale), push (manda su GitHub) e pull (prende il lavoro degli altri).
> - GitHub Pages pubblica gratis come sito statico i file di un repository pubblico; ogni push aggiorna il sito dopo qualche minuto.
> - Una CDN è una rete di server sparsi nel mondo che conservano copie dei file di un sito e li consegnano dal server più vicino a chi li chiede; GitHub Pages ne usa già una.
> - Per non creare conflitti: pull prima di cominciare, ognuno i suoi file, commit piccoli e push subito, mai cartelle sincronizzate, e i conflitti si risolvono parlando.
