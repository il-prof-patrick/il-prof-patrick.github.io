## 9. DLV: costruire una base di conoscenza

*Scrivere fatti e regole in un vero linguaggio e lasciare che il computer ricavi tutto ciò che ne segue. Un unico esempio accompagna tutto il capitolo: lo zoo.*

> **Nota per la fase 2:** tutto il codice di questo capitolo è stato provato con il DLV classico (build del 17 dicembre 2012), che si scarica dal sito di DLVSystem; le risposte riportate sono quelle stampate da DLV.

### 9.1 Che cos'è DLV

**DLV** è un linguaggio in cui un programma è fatto soltanto di **fatti e regole**, scritti in qualunque ordine. Dentro DLV c'è un **motore inferenziale** (capitolo 8) che applica le regole ai fatti finché non ricava più niente di nuovo: il programma descrive il mondo, e il computer ricava da solo tutto ciò che ne segue.

DLV appartiene a una famiglia di linguaggi logici: **Prolog** (1972), il primo; **Datalog**, usato nelle basi di dati; e l'***Answer Set Programming***, nato negli anni '90, di cui DLV è uno dei sistemi più importanti. DLV è stato sviluppato a partire dalla fine degli anni '90 all'**Università della Calabria**, dal gruppo di Nicola Leone, insieme al Politecnico di Vienna.

#### Il programma e la sua risposta

Un programma DLV è un semplice **file di testo** con estensione `.dl` (per esempio `zoo.dl`), scritto con qualunque editor, anche il Blocco note. Si esegue dal terminale con il comando `dlv zoo.dl`. Le righe che iniziano con `%` sono **commenti**: DLV le ignora, servono a chi legge.

DLV si scarica gratis dal [sito di DLVSystem](https://www.dlvsystem.it/dlvsite/dlv/): per Windows il file si chiama `dlv.mingw.exe`. Conviene **rinominarlo `dlv.exe`** e metterlo **nella stessa cartella** dei programmi `.dl`. Per aprire il terminale in quella cartella basta scrivere `cmd` nella barra dell'indirizzo di Esplora file e premere Invio.

Quando esegue un programma, DLV risponde con il suo ***answer set***: l'insieme di **tutto ciò che è vero secondo il programma**, cioè i fatti scritti più quelli che le regole **obbligano** a ricavare, **e niente di più**. DLV lo stampa tra parentesi graffe.

### 9.2 I fatti

Un **fatto** si scrive come un predicato con i suoi argomenti (capitolo 5) seguito da un **punto**:

```
% caratteristiche degli animali (predicati con un argomento)
ha_pelo(leone).    ha_pelo(gazzella).   ha_pelo(topo).    ha_pelo(orso).
ha_piume(aquila).  ha_piume(canarino).  ha_piume(pinguino).
ha_squame(serpente).
allatta(delfino).
depone_uova(aquila).  depone_uova(canarino).  depone_uova(pinguino).  depone_uova(serpente).
pianta(erba).  pianta(grano).  pianta(bacche).

% relazioni (predicati con più argomenti)
mangia(leone, gazzella).   mangia(gazzella, erba).   mangia(aquila, serpente).
mangia(serpente, topo).    mangia(topo, grano).      mangia(canarino, grano).
peso(leone, 190).   peso(gazzella, 25).   peso(aquila, 5).   peso(topo, 1).
vive_in(leone, savana).   vive_in(gazzella, savana).   vive_in(aquila, montagna).
```

Le regole di scrittura sono poche e rigide:
- **predicati e costanti si scrivono in minuscolo** (`ha_pelo`, `leone`); le parole composte si uniscono con il trattino basso (`depone_uova`);
- **ogni fatto termina con un punto**;
- un predicato può avere **un argomento** (una proprietà: `ha_pelo(leone)`) o **più argomenti** (una relazione: `mangia(leone, gazzella)`), e **l'ordine degli argomenti conta** (capitolo 5): `mangia(leone, gazzella)` non è `mangia(gazzella, leone)`;
- gli argomenti possono essere anche **numeri interi**, come in `peso(leone, 190)`. Nel DLV classico i numeri devono essere **positivi o zero**: un numero negativo non è accettato, perché il segno `-` serve alla negazione forte (9.5).

Quando un dato può essere negativo, ci sono tre strategie:
- **spostare lo zero**: si aggiunge a tutti i valori lo stesso numero, abbastanza grande perché nessuno resti negativo. Le temperature, per esempio, si scrivono in gradi Kelvin (0 °C = 273 K, quindi −60 °C = 213 K). È la strategia più comoda, perché i confronti (9.3) continuano a funzionare: «sotto zero» diventa «meno di 273»;
- **scrivere il segno a parte**: si aggiunge un argomento, come in `temperatura(marte, 60, sotto_zero)`;
- **usare un predicato dal significato opposto**: invece di un saldo di −20 euro, `debito(luca, 20)`; invece di un'altezza di −10 metri, `profondita(relitto, 10)`.

Senza regole, DLV risponde con un *answer set* che contiene soltanto i fatti scritti.

> **[ERRORE TIPICO]**
> ✗ «Scrivo `Mammifero(Leone)`»
> ✓ In DLV predicati e costanti vanno **in minuscolo**: con la maiuscola, `Leone` sarebbe una **variabile** (9.3). E ogni fatto e ogni regola finiscono con il **punto**: senza, DLV segnala un errore di sintassi. Il fatto giusto è `mammifero(leone).`

### 9.3 Le regole

Una **regola** si scrive `testa :- corpo.`: a sinistra la conclusione, a destra le condizioni. Il simbolo `:-` si legge «**se**». È la forma «testa se corpo» del capitolo 8.

```
mammifero(X) :- ha_pelo(X).
```

«X è un mammifero **se** X ha il pelo.» **Le variabili si scrivono con la maiuscola** (`X`, `Y`, `P`) e **valgono per tutti** (capitolo 6): DLV applica la regola a ogni animale che ha il pelo.

#### I connettivi con le regole

Con le regole si costruiscono tutti i connettivi del capitolo 2.

> **[ESEMPIO]** *AND nelle condizioni*
> Le condizioni del corpo si separano con la **virgola**, che vale «e». «X è un rettile se ha le squame **e** depone le uova.»

```
rettile(X) :- ha_squame(X), depone_uova(X).
```

> **[ESEMPIO]** *OR nelle condizioni*
> Si scrivono **più regole con la stessa testa**: basta che una delle due scatti. «X è un mammifero se ha il pelo **oppure** se allatta»: così anche il delfino, che non ha il pelo, risulta un mammifero.

```
mammifero(X) :- ha_pelo(X).
mammifero(X) :- allatta(X).
```

> **[ESEMPIO]** *AND nella conclusione*
> In DLV la testa di una regola **non può contenere un «e»**. Per dire che dalle stesse condizioni seguono due conclusioni si scrivono **due regole con lo stesso corpo**. «Un carnivoro che pesa più di 100 kg è grande **e** pericoloso.»

```
grande(X) :- carnivoro(X), peso(X, P), P > 100.
pericoloso(X) :- carnivoro(X), peso(X, P), P > 100.
```

> **[DOMANDA ALLA CLASSE]** · scopo: errore
> «Se scrivo due regole con la stessa testa, DLV le usa tutte e due o solo la prima, come in un "Se… altrimenti"?»
> **Risposta:** tutte e due: in DLV l'ordine delle regole non conta, e basta che una delle due scatti. Insieme fanno un OR.

#### Regole a strati e confronti

Le regole possono usare le conclusioni di altre regole, e così si costruisce la conoscenza a strati:

```
animale(X) :- mammifero(X).
animale(X) :- uccello(X).
animale(X) :- rettile(X).
uccello(X) :- ha_piume(X).
carnivoro(X) :- mangia(X, Y), animale(Y).
erbivoro(X) :- mangia(X, Y), pianta(Y).
```

Nessun fatto e nessuna regola dicono direttamente che il leone è carnivoro: DLV ci arriva in tre passaggi, e ognuno usa la conclusione di quello prima.
- **Primo strato**: la gazzella ha il pelo, quindi è un mammifero (la regola `mammifero(X) :- ha_pelo(X).`).
- **Secondo strato**: la gazzella è un mammifero, quindi è un animale.
- **Terzo strato**: il leone mangia la gazzella, che ora risulta un animale, quindi il leone è carnivoro.

Allo stesso modo la gazzella risulta erbivora, perché mangia l'erba, che è una pianta.

**I confronti** si scrivono nel corpo con `<`, `>`, `<=`, `>=`, `=` e `!=` («diverso da»):
- `piccolo(X) :- peso(X, P), P < 10.` «X è piccolo se pesa meno di 10 kg.»
- `competono(X, Y) :- mangia(X, Z), mangia(Y, Z), X != Y.` «Due animali competono se mangiano la stessa cosa e **sono diversi**.» Senza `X != Y` ogni animale risulterebbe in competizione con sé stesso.

> **[ANIMAZIONE F9.3.1]** *DLV al lavoro*
> **Fa capire:** che DLV applica tutte le regole ai fatti, giro dopo giro, aggiungendo all'*answer set* ogni fatto ricavato, finché non cambia più niente.
> **Scena iniziale (passo 0):** a sinistra un piccolo programma: i fatti `ha_pelo(leone).`, `allatta(delfino).`, `ha_piume(aquila).`, `mangia(leone, gazzella).`, `ha_pelo(gazzella).` e le regole `mammifero(X) :- ha_pelo(X).`, `mammifero(X) :- allatta(X).`, `uccello(X) :- ha_piume(X).`, `animale(X) :- mammifero(X).`, `carnivoro(X) :- mangia(X, Y), animale(Y).`. A destra l'*answer set* con i soli fatti, in grigio. In alto «giro 1». Descrizione: «All'inizio l'*answer set* contiene solo i fatti.»
> **Passo 1:** si evidenziano le due regole di `mammifero`; nell'*answer set* compaiono in verde acqua `mammifero(leone)`, `mammifero(gazzella)`, `mammifero(delfino)`, e con la regola di `uccello` anche `uccello(aquila)`. Descrizione: «Primo giro: scattano le regole che usano solo fatti. Il delfino è un mammifero grazie alla seconda regola.»
> **Passo 2:** «giro 2»; si evidenzia la regola di `animale`: compaiono `animale(leone)`, `animale(gazzella)`, `animale(delfino)`. Descrizione: «Secondo giro: ora ci sono i mammiferi, e scatta la regola degli animali.»
> **Passo 3:** «giro 3»; si evidenzia la regola di `carnivoro`: compare `carnivoro(leone)`. Descrizione: «Terzo giro: il leone mangia la gazzella, che ora risulta un animale: il leone è carnivoro.»
> **Passo 4:** «giro 4»; nessuna regola aggiunge niente; l'*answer set* si incornicia. Descrizione: «Un giro senza novità: DLV si ferma e stampa l'*answer set*.»

### 9.4 Regole riflessive, simmetriche e transitive

Alcune relazioni hanno proprietà che permettono di **ricavare fatti nuovi senza scriverli**.

#### Le proprietà delle relazioni

> **[CONCETTO]** *Relazione riflessiva, simmetrica, transitiva*
> Una relazione R tra gli oggetti di un dominio è:
> - **riflessiva** se **R(x, x)** vale per ogni oggetto x del dominio;
> - **simmetrica** se, per ogni x e y, **da R(x, y) segue R(y, x)**;
> - **transitiva** se, per ogni x, y e z, **da R(x, y) e R(y, z) segue R(x, z)**.
>
> In altre parole: riflessiva vuol dire che ogni oggetto è in relazione con sé stesso; simmetrica, che la relazione vale nei due versi; transitiva, che si può «saltare» un passaggio.

> **[ESEMPIO]** *Tre relazioni*
> - «È nella stessa classe di» è riflessiva (ognuno è nella stessa classe di sé stesso), simmetrica (se Anna è nella stessa classe di Bea, Bea è nella stessa classe di Anna) e transitiva.
> - «Segue su Instagram» non è simmetrica: Luca può seguire Giulia senza che Giulia segua lui.
> - «È più alto di» è transitiva (se Anna è più alta di Bea e Bea di Carla, Anna è più alta di Carla), ma non è né riflessiva né simmetrica.

> **[WIDGET F5.3.1]** *Prova tu · che proprietà ha?*
> Quattro persone (Anna, Bea, Carla, Dario) disegnate in cerchio. Un menu per scegliere la relazione: «segue su Instagram», «è nella stessa classe di», «è più alto di», «è genitore di». Scelta la relazione, il widget disegna le frecce tra le persone (anche le frecce da una persona a sé stessa) e accende tre spie, «riflessiva», «simmetrica», «transitiva», verdi se la proprietà vale e rosse se non vale, con la coppia di frecce che lo dimostra evidenziata.

> **[DOMANDA ALLA CLASSE]** · scopo: errore
> «Anna è amica di Bea e Bea è amica di Carla: allora Anna è amica di Carla?»
> **Risposta:** non per forza: l'amicizia non è transitiva (Anna e Carla potrebbero non conoscersi). «Più alto di», invece, è transitiva.

In DLV queste proprietà si scrivono come regole. Ognuna aggiunge alla relazione le coppie che le mancano.

#### Riflessiva

Nello zoo, `convive(X, Y)` dice che gli animali della specie X possono stare nello stesso recinto di quelli della specie Y. Ogni specie può certamente stare con sé stessa: invece di scrivere un fatto per ogni animale, lo dice una regola riflessiva.

```
convive(gazzella, zebra).
convive(X, X) :- animale(X).
```

La regola ricava `convive(leone, leone)`, `convive(aquila, aquila)` e così via, per ogni animale dello zoo.

#### Simmetrica

Se la relazione vale in un verso, vale anche nell'altro. Con i fatti `confina(savana, foresta).` e `confina(foresta, montagna).`, la regola simmetrica ricava anche `confina(foresta, savana)` e `confina(montagna, foresta)`, che nessuno ha scritto.

```
confina(X, Y) :- confina(Y, X).
```

#### Transitiva

Se la relazione vale tra X e Y e tra Y e Z, vale anche tra X e Z. «Se X dipende da Y per nutrirsi e Y dipende da Z, allora X dipende da Z»: l'aquila mangia il serpente e il serpente mangia il topo, quindi anche l'aquila dipende dal topo. Se i topi sparissero, ne soffrirebbero anche le aquile.

```
dipende_da(X, Y) :- mangia(X, Y).
dipende_da(X, Z) :- dipende_da(X, Y), dipende_da(Y, Z).
```

La prima regola trasforma ogni `mangia` in un `dipende_da`; la seconda, quella transitiva, basta a ricavare **tutta la catena alimentare** da pochi fatti «mangia».

> **[ANIMAZIONE F9.4.1]** *La catena alimentare*
> **Fa capire:** come la regola transitiva ricava, giro dopo giro, tutte le relazioni che seguono dai fatti, e che DLV si ferma quando non c'è più niente di nuovo.
> **Scena iniziale (passo 0):** a sinistra il programma: `mangia(aquila, serpente).`, `mangia(serpente, topo).`, `mangia(topo, grano).`, la regola 1 `dipende_da(X, Y) :- mangia(X, Y).` e la regola 2 (transitiva) `dipende_da(X, Z) :- dipende_da(X, Y), dipende_da(Y, Z).`. A destra quattro riquadri in colonna, aquila, serpente, topo, grano, ancora senza frecce; in basso il contatore «*answer set*: solo i fatti». Descrizione: «Tre fatti su chi mangia chi e due regole. La regola 2 è quella transitiva.»
> **Passo 1:** si evidenzia la regola 1; compaiono tre frecce ambra tra elementi vicini (aquila → serpente, serpente → topo, topo → grano); contatore «giro 1: +3 fatti». Descrizione: «Giro 1, regola 1: ogni mangia diventa un dipende_da. Tre fatti nuovi.»
> **Passo 2:** si evidenzia la regola 2; le frecce vecchie diventano grigie, compaiono due frecce ambra più lunghe (aquila → topo, serpente → grano); «giro 2: +2 fatti». Descrizione: «Giro 2, regola 2: l'aquila dipende dal serpente e il serpente dal topo, quindi l'aquila dipende dal topo. Allo stesso modo il serpente dipende dal grano.»
> **Passo 3:** compare la freccia più lunga (aquila → grano); «giro 3: +1 fatto». Descrizione: «Giro 3, di nuovo la regola 2: l'aquila dipende dal topo e il topo dal grano, quindi l'aquila dipende dal grano.»
> **Passo 4:** tutte le frecce grigie, il contatore diventa verde acqua: «giro 4: nessun fatto nuovo, fine». Descrizione: «Giro 4: nessuna regola aggiunge fatti nuovi, e DLV si ferma.»

### 9.5 Negazione debole e negazione forte

In DLV ci sono **due modi di dire «non»**, e non vanno confusi.

#### Due «non»

> **[CONCETTO]** *Negazione debole e negazione forte*
> La **negazione debole**, **`not a`**, è vera quando **a non appartiene all'*answer set***: vuol dire «**non risulta**». La **negazione forte**, **`-a`**, è una formula che afferma che **a è falsa**: vuol dire «**è falso che**», e come ogni altra formula deve **risultare** dai fatti o dalle regole.
>
> In altre parole: la negazione debole è l'ipotesi del mondo chiuso del capitolo 7: ciò che non si può ricavare si considera falso. La negazione forte invece va scritta esplicitamente: dice che una cosa **non** vale, non solo che non si sa.

```
domestico(canarino).
selvatico(X) :- animale(X), not domestico(X).
```

«X è selvatico se è un animale e **non risulta** che sia domestico.» Il leone è selvatico non perché qualcuno l'abbia scritto, ma perché da nessuna parte risulta domestico. `not` si può usare **solo nel corpo** delle regole.

```
-vola(pinguino).
```

«È falso che il pinguino voli.» A differenza di `not`, la negazione forte si può usare anche nei fatti e nelle teste delle regole.

#### Non risulta o è falso?

La differenza si vede con una domanda su cui il programma non dice niente. Nello zoo non c'è nessuna informazione sul volo del leone: `vola(leone)` non risulta, ma non risulta nemmeno `-vola(leone)`. Così `not vola(leone)` è **vero**, perché `vola(leone)` non risulta; `-vola(leone)` invece è **falso**, perché nessuno ha scritto che il leone non vola.

| | `not vola(X)` (negazione debole) | `-vola(X)` (negazione forte) |
|---|---|---|
| Significa | «non risulta che X voli» | «è falso che X voli» |
| Dove si usa | solo nel corpo delle regole | nei fatti, nelle teste e nei corpi |
| Per il leone (nessuna informazione) | vero: non risulta | falso: nessuno ha detto che non vola |

Insieme permettono di scrivere la regola del pinguino del capitolo 7:

```
vola(X) :- uccello(X), not -vola(X).
```

«Un uccello vola, **a meno che non risulti che non vola**.» L'aquila e il canarino volano; il pinguino no, perché `-vola(pinguino)` è un fatto. Se domani si scopre un altro uccello che non vola, basta aggiungere un fatto, senza toccare la regola.

> **[DOMANDA ALLA CLASSE]** · scopo: anticipa
> «Il programma non dice niente sul fatto che il leone voli. Chiedendo a DLV "vola il leone?", che cosa risponde? E chiedendo "è falso che il leone voli?"»
> **Risposta:** risponde «no» a tutte e due: `vola(leone)` non risulta, ma non risulta nemmeno `-vola(leone)`. Per DLV sono false tutte e due.

> **[ERRORE TIPICO]**
> ✗ «`not vola(leone)` e `-vola(leone)` sono la stessa cosa.»
> ✓ `not` vuol dire «**non risulta**», `-` vuol dire «**è falso che**». Se il programma non dice niente sul leone, `not vola(leone)` è vero, mentre `-vola(leone)` è falso.

#### Le regole sicure

Con `not` bisogna fare attenzione. Prendiamo la regola:

```
selvatico(X) :- not domestico(X).
```

«È selvatico tutto ciò che non risulta domestico.» Sembra giusta, ma per DLV «tutto» vuol dire **ogni costante del programma**: non solo gli animali, ma anche la savana, l'erba e il numero 190, che non risultano domestici e quindi diventerebbero selvatici. Una regola così DLV **non la accetta** e si ferma con l'errore «Rule is not safe», cioè «la regola non è sicura».

Per renderla **sicura** basta aggiungere nel corpo una condizione normale, senza `not`, che dica **di chi si parla**:

```
selvatico(X) :- animale(X), not domestico(X).
```

Ora DLV prende solo gli animali e, tra questi, quelli che non risultano domestici. La regola da ricordare è una sola: **ogni variabile deve comparire almeno una volta nel corpo, in una condizione senza `not`**. Non basta nemmeno un confronto, perché un confronto controlla un valore ma non dice dove prenderlo.

> **[ERRORE TIPICO]**
> ✗ «`pesante(X) :- P > 100.` vuol dire: è pesante chi pesa più di 100 kg.»
> ✓ Non è una regola sicura: X non compare nel corpo e P compare solo in un confronto, quindi DLV non sa né di chi si parla né quanto pesa. Serve la condizione che lo dice: `pesante(X) :- peso(X, P), P > 100.`

### 9.6 Più mondi possibili: disgiunzione e vincoli

Finora ogni programma aveva un solo *answer set*. Con la disgiunzione nella testa le cose cambiano: DLV costruisce più mondi possibili, e i vincoli scartano quelli che non devono esistere.

#### La disgiunzione

La **disgiunzione** si scrive con la lettera **`v`** («vel», il «o» del capitolo 2):

```
diurno(X) v notturno(X) :- uccello(X).
```

«Ogni uccello è diurno **oppure** notturno.» DLV non sa quale delle due sia vera, e allora **costruisce un *answer set* per ogni scelta possibile**: uno in cui l'aquila è diurna, uno in cui è notturna, e così via per ogni uccello. Con tre uccelli e due scelte ciascuno, gli *answer set* sono 2 × 2 × 2 = **8**. Ogni *answer set* è **un mondo possibile**, coerente con tutto ciò che il programma dice.

DLV sceglie sempre **il minimo indispensabile**: in un *answer set* un uccello è diurno **o** notturno, mai tutte e due le cose, perché nessuna regola lo obbliga.

> **[SCHEMA F9.6.1]** *Un mondo per ogni scelta*
> In alto la regola `diurno(X) v notturno(X) :- uccello(X).` e i tre uccelli (aquila, canarino, pinguino). Sotto, otto riquadri piccoli in due file, numerati da 1 a 8: in ognuno i tre uccelli con un sole (diurno) o una luna (notturno), in tutte le combinazioni possibili.

#### I vincoli

> **[CONCETTO]** *Vincolo*
> Un **vincolo** è una **regola senza testa**: inizia direttamente con `:-` e **scarta ogni *answer set* in cui il suo corpo è vero**.
>
> In altre parole: un vincolo dice **che cosa non deve mai succedere**, e si legge «non può essere che…».

```
canta_di_giorno(canarino).
:- notturno(X), canta_di_giorno(X).
```

«Non può essere che un animale che canta di giorno sia notturno.» Il vincolo elimina i mondi possibili sbagliati nati dalla disgiunzione: degli 8 *answer set* restano solo i 4 in cui il canarino è diurno.

> **[SCHEMA F9.6.2]** *Il vincolo che scarta*
> Gli 8 riquadri dello schema precedente. Il vincolo `:- notturno(X), canta_di_giorno(X).` passa sopra come un filtro: i 4 riquadri in cui il canarino ha la luna si sbarrano in rosso, i 4 in cui ha il sole restano in verde acqua.

I vincoli servono anche a **controllare che la base di conoscenza sia coerente**:
- `:- peso(X, P), P <= 0.` «Nessun animale può pesare zero o meno.»
- `:- pianta(X), animale(X).` «Niente può essere insieme una pianta e un animale.»

Se un vincolo è violato in **tutti** i casi, DLV **non trova nessun *answer set* e non stampa niente**: la base di conoscenza è **incoerente**. Di solito vuol dire che c'è un errore, nei fatti o nel vincolo stesso.

> **[DOMANDA ALLA CLASSE]** · scopo: anticipa
> «Il programma ha il vincolo `:- carnivoro(X), erbivoro(X).` Aggiungo l'orso, che mangia sia pesce sia bacche, e DLV non stampa più niente. Perché?»
> **Risposta:** l'orso risulta sia carnivoro sia erbivoro e viola il vincolo: non esiste più nessun *answer set*. Ma l'errore è nel vincolo, non nell'orso: esistono gli animali onnivori.

> **[ERRORE TIPICO]**
> ✗ «Ho scritto `vola(pinguino).` e `-vola(pinguino).`: DLV non stampa niente.»
> ✓ Una cosa e il suo contrario non possono essere vere insieme: un mondo in cui risultano sia `a` sia `-a` viene scartato, come quando è violato un vincolo. Se succede in tutti i mondi, DLV **non trova nessun *answer set*** e non stampa niente. Succede anche quando uno dei due viene da una regola: bisogna cercare nei fatti e nelle regole da dove nasce la contraddizione.

### 9.7 Le query: chiedere a DLV

Un *answer set* può essere molto lungo. Per avere una risposta precisa si fa una **domanda**, la **query**, che si scrive **in fondo al programma** e termina con il **punto interrogativo**.

#### Query chiuse e aperte

> **[CONCETTO]** *Query chiusa e query aperta*
> Una **query** è un predicato con i suoi argomenti seguito dal **punto interrogativo**. È **chiusa** se **non ha variabili** e chiede se una cosa è vera; è **aperta** se **ha una variabile** e chiede **per quali oggetti** è vera.
>
> In altre parole: `carnivoro(leone)?` chiede «il leone è carnivoro?»; `carnivoro(X)?` chiede «chi è carnivoro?».

La query si scrive come un fatto, con il punto interrogativo al posto del punto e **senza altri simboli davanti**. DLV considera **una sola query per volta**: se ce ne sono due nel programma, usa l'ultima. Per fare un'altra domanda si cambia la query e si esegue di nuovo; per tenere tutte le domande nello stesso file si mette `%` davanti a quelle che non servono: diventano commenti, e resta attiva una sola query.

#### *Brave* e *cautious*

Quando gli *answer set* sono più di uno (9.6), una cosa può essere vera in alcuni mondi possibili e falsa in altri. Per questo, quando si fa una query, si dice a DLV **come ragionare**, con un'opzione nel comando:
- il ragionamento ***brave*** («coraggioso»), con `dlv -brave zoo.dl`: la risposta è sì se la query è vera **in almeno un** *answer set*. «È possibile?»
- il ragionamento ***cautious*** («prudente»), con `dlv -cautious zoo.dl`: la risposta è sì solo se la query è vera **in tutti** gli *answer set*. «È sicuro?»

Le risposte di DLV sono molto chiare. Per una query chiusa scrive se è vera o falsa nel modo scelto; per una query aperta elenca gli oggetti per cui è vera.

| Query | `dlv -brave zoo.dl` | `dlv -cautious zoo.dl` |
|---|---|---|
| `carnivoro(leone)?` | `carnivoro(leone) is bravely true.` | `carnivoro(leone) is cautiously true.` |
| `diurno(pinguino)?` | `diurno(pinguino) is bravely true.` | `diurno(pinguino) is cautiously false.` |
| `carnivoro(X)?` | `leone aquila pinguino serpente delfino` | `leone aquila pinguino serpente delfino` |
| `notturno(X)?` | `aquila pinguino` | (nessuno) |

La tabella mostra il punto chiave: **quando un fatto non dipende dalla disgiunzione** (il leone è carnivoro in ogni mondo possibile) **le due risposte coincidono**; **quando dipende da una scelta**, *brave* e *cautious* rispondono in modo diverso. Il pinguino è diurno in qualche mondo possibile (*brave*: sì), ma non in tutti (*cautious*: no).

> **[DOMANDA ALLA CLASSE]** · scopo: anticipa
> «Nello zoo il canarino canta di giorno, quindi è diurno; aquila e pinguino possono essere diurni o notturni. "Il pinguino è notturno?": che cosa risponde DLV con *brave*? E con *cautious*?»
> **Risposta:** con *brave* sì, perché c'è almeno un mondo possibile in cui il pinguino è notturno; con *cautious* no, perché non lo è in tutti.

> **[ERRORE TIPICO]**
> ✗ «Con *cautious* DLV ha risposto "false": quindi il pinguino non è diurno.»
> ✓ «*Cautiously false*» vuol dire che **non è diurno in tutti** i mondi possibili, non che è notturno. Con *brave* la stessa query risponde «true»: il pinguino **può** essere diurno.

#### Il programma completo

> **[ESEMPIO]** *Il programma completo dello zoo*
> Tutti i pezzi del capitolo messi insieme (provato con il DLV classico: 4 *answer set*; le risposte della tabella del 9.7 vengono da questo programma, con la query aggiunta in fondo).

```
% ----- FATTI -----
ha_pelo(leone). ha_pelo(gazzella). ha_pelo(topo). ha_pelo(orso).
ha_piume(aquila). ha_piume(canarino). ha_piume(pinguino).
ha_squame(serpente).
allatta(delfino).
depone_uova(aquila). depone_uova(canarino). depone_uova(pinguino). depone_uova(serpente).
pianta(erba). pianta(grano). pianta(bacche).
animale(pesce).
domestico(canarino).
canta_di_giorno(canarino).
-vola(pinguino).
mangia(leone, gazzella). mangia(gazzella, erba). mangia(aquila, serpente).
mangia(serpente, topo). mangia(topo, grano). mangia(canarino, grano).
mangia(pinguino, pesce). mangia(delfino, pesce).
peso(leone, 190). peso(gazzella, 25). peso(aquila, 5). peso(serpente, 2).
peso(topo, 1). peso(canarino, 1). peso(pinguino, 30). peso(delfino, 150).
vive_in(leone, savana). vive_in(gazzella, savana). vive_in(pinguino, antartide).
vive_in(aquila, montagna). vive_in(serpente, montagna). vive_in(delfino, mare).
convive(gazzella, zebra).
confina(savana, foresta). confina(foresta, montagna).
% ----- REGOLE -----
mammifero(X) :- ha_pelo(X).
mammifero(X) :- allatta(X).
uccello(X) :- ha_piume(X).
rettile(X) :- ha_squame(X), depone_uova(X).
animale(X) :- mammifero(X).
animale(X) :- uccello(X).
animale(X) :- rettile(X).
carnivoro(X) :- mangia(X, Y), animale(Y).
erbivoro(X) :- mangia(X, Y), pianta(Y).
grande(X) :- carnivoro(X), peso(X, P), P > 100.
pericoloso(X) :- carnivoro(X), peso(X, P), P > 100.
piccolo(X) :- peso(X, P), P < 10.
competono(X, Y) :- mangia(X, Z), mangia(Y, Z), X != Y.
convive(X, X) :- animale(X).
confina(X, Y) :- confina(Y, X).
dipende_da(X, Y) :- mangia(X, Y).
dipende_da(X, Z) :- dipende_da(X, Y), dipende_da(Y, Z).
selvatico(X) :- animale(X), not domestico(X).
vola(X) :- uccello(X), not -vola(X).
diurno(X) v notturno(X) :- uccello(X).
% ----- VINCOLI -----
:- notturno(X), canta_di_giorno(X).
:- peso(X, P), P <= 0.
:- pianta(X), animale(X).
```

Un programma lungo come questo si può dividere in **più file**, per esempio uno per i fatti, uno per le regole e i vincoli e uno per le query: DLV li legge tutti insieme se si scrivono uno dopo l'altro nel comando, `dlv -brave fatti.dl regole.dl query.dl`.

> **[RICORDA]**
> - In DLV un programma è fatto di **fatti e regole**, in qualunque ordine, e DLV ricava l'***answer set***, l'insieme di tutto ciò che è vero secondo il programma.
> - I **fatti** si scrivono in minuscolo con il punto finale; i predicati possono avere uno o più argomenti, anche numeri interi non negativi: un dato negativo si scrive spostando lo zero, con il segno a parte o con un predicato opposto.
> - Una **regola** si scrive `testa :- corpo.`: la virgola vale AND, più regole con la stessa testa valgono OR, due regole con lo stesso corpo danno un AND nella conclusione. Le variabili sono maiuscole; le regole possono usare le conclusioni di altre regole, a strati.
> - Le proprietà **riflessiva**, **simmetrica** e **transitiva** si scrivono come regole; con la transitiva DLV ricava giro dopo giro tutta la catena, e si ferma quando non ricava più niente.
> - **`not`** vuol dire «non risulta» (negazione debole), **`-`** vuol dire «è falso che» (negazione forte). Ogni regola deve essere **sicura**: ogni variabile compare nel corpo in una condizione senza `not`.
> - La **disgiunzione** `v` nella testa crea **più *answer set***, uno per ogni mondo possibile; i **vincoli** (regole senza testa) scartano quelli che non devono esistere. Se non ne resta nessuno, o se risultano sia `a` sia `-a`, DLV non stampa niente.
> - Una **query** si scrive in fondo con il `?`, una per volta: **chiusa** senza variabili, **aperta** con una variabile. Con ***brave*** è vera se lo è in almeno un *answer set*, con ***cautious*** se lo è in tutti.
