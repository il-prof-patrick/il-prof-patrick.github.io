## 5. La logica dei predicati

*Aprire le proposizioni per vedere gli oggetti di cui parlano, le loro proprietà e le loro relazioni: il linguaggio delle basi di conoscenza.*

### 5.1 Quando le proposizioni non bastano

«Tutti gli abbonati entrano gratis. Anna è abbonata. Quindi Anna entra gratis.» Il ragionamento è ovviamente giusto. Proviamo però a scriverlo con la logica proposizionale: le tre frasi sono tre proposizioni atomiche diverse, p, q e r, e il ragionamento diventa «p, q, quindi r». **Non è valido**: niente collega r a p e q, e nella tavola c'è una riga in cui p e q sono vere e r è falsa, un controesempio.

Il problema è quello visto nel capitolo 2: **la logica proposizionale tratta ogni frase come un blocco chiuso**. Non vede gli **oggetti** di cui si parla (Anna), le loro **proprietà** e **relazioni** (essere abbonata, entrare gratis), né le parole **«tutti» e «qualcuno»**, che parlano di molti oggetti in una volta.

> **[ANIMAZIONE F5.1.1]** *Aprire i blocchi*
> **Fa capire:** che la logica proposizionale non vede ciò che le frasi hanno in comune, e che la logica dei predicati lo rende visibile.
> **Scena iniziale (passo 0):** tre frasi in colonna, nella forma premesse–riga–conclusione: «Tutti gli abbonati entrano gratis», «Anna è abbonata», «Anna entra gratis». Descrizione: «Un ragionamento chiaramente giusto.»
> **Passo 1:** ogni frase si chiude in un blocco grigio con sopra una lettera: p, q, r; i tre blocchi non si toccano. Descrizione: «Per la logica proposizionale sono tre blocchi chiusi: p, q, r. Niente li collega, e il ragionamento non risulta valido.»
> **Passo 2:** i blocchi q e r si aprono e diventano Abbonato(anna) ed EntraGratis(anna); «anna» si evidenzia in verde acqua nei due blocchi. Descrizione: «Apriamo i blocchi: dentro c'è un oggetto, Anna, che compare in entrambe le frasi.»
> **Passo 3:** anche il blocco p si apre: «per ogni x, Abbonato(x) → EntraGratis(x)»; Abbonato ed EntraGratis si evidenziano in ambra in tutte e tre le righe. Descrizione: «E la prima frase dice che chiunque abbia la proprietà "abbonato" ha anche la proprietà "entra gratis". Ora i pezzi in comune si vedono, e il ragionamento si può dimostrare.»

#### Che cos'è la logica dei predicati

> **[CONCETTO]** *Logica dei predicati*
> La **logica dei predicati** (o **logica del primo ordine**) è la parte della logica classica che **analizza la struttura interna delle proposizioni**: vi distingue gli **oggetti** di cui si parla, le loro **proprietà** e le **relazioni** tra loro, e con i **quantificatori** («per ogni», «esiste», capitolo 6) parla di molti oggetti in una volta.
>
> In altre parole: dove la logica proposizionale vede un blocco chiuso, q, la logica dei predicati vede Abbonato(anna): un oggetto e una sua proprietà. Comprende tutta la logica proposizionale, perché i connettivi restano gli stessi, e in più guarda dentro le frasi. Si dice «del primo ordine» perché i suoi quantificatori parlano soltanto di **oggetti**: si può dire «per ogni persona», non «per ogni proprietà». Una logica che permette anche questo si dice **del secondo ordine**.

Lo stesso problema c'è nella casa smart: per dire chi è in casa servirebbe una proposizione per ogni persona, «Marco è in casa», «Anna è in casa», «Luca è in casa»…, e una regola diversa per ciascuna. Con la logica dei predicati basta scrivere InCasa(x) e **una sola regola vale per tutti**. Per questo **le basi di conoscenza si scrivono con la logica dei predicati**.

### 5.2 Il linguaggio dei predicati

Per parlare di oggetti servono simboli nuovi, accanto ai connettivi che già conosciamo.

#### Dominio, costanti, variabili, predicati

> **[CONCETTO]** *I simboli della logica dei predicati*
> Nella logica dei predicati:
> - il **dominio** è l'**insieme non vuoto** degli oggetti di cui parlano le formule;
> - una **costante** è un simbolo che indica **un oggetto determinato** del dominio;
> - una **variabile** è un simbolo che può indicare **un oggetto qualsiasi** del dominio;
> - un **predicato** è un simbolo che, applicato a un numero fissato di argomenti, forma una frase vera o falsa: con un argomento esprime una **proprietà**, con più argomenti una **relazione**.
>
> In altre parole: il dominio può essere l'insieme degli studenti della classe, delle città d'Italia o dei numeri naturali. Le costanti sono i nomi (anna, roma, 7) e si scrivono con la minuscola; le variabili (x, y, z) stanno al posto di un oggetto qualsiasi, come la x in algebra; i predicati si scrivono con la maiuscola: Abbonato(anna), Genitore(anna, marco).

#### La formula atomica

> **[CONCETTO]** *Formula atomica e arità*
> Una **formula atomica** è un **predicato** seguito, tra parentesi, da **tanti argomenti quanti ne richiede**. Il numero di argomenti di un predicato è la sua **arità**.
>
> In altre parole: Genitore(anna, marco) è una formula atomica. È il «mattone» della logica dei predicati, come la proposizione atomica lo era della logica proposizionale. Genitore ha arità 2, come i connettivi binari del capitolo 2.

> **[SCHEMA F5.2.1]** *Anatomia di una formula atomica*
> La formula Genitore(anna, marco) in grande. Sopra «Genitore» l'etichetta «predicato» (ambra); sopra «anna» e «marco» l'etichetta «argomenti» (verde acqua), con i numeri 1 e 2; sotto, «arità 2». Sotto ancora, la lettura in italiano: «Anna è genitore di Marco».

| Arità | Esempio | Che cosa dice |
|---|---|---|
| 1 (proprietà) | Abbonato(anna) | Anna è abbonata |
| 2 (relazione) | Genitore(anna, marco) | Anna è genitore di Marco |
| 3 (relazione) | Tra(firenze, bologna, roma) | Firenze sta tra Bologna e Roma |

**L'ordine degli argomenti conta**: Genitore(anna, marco) e Genitore(marco, anna) dicono cose diverse. Chi scrive una base di conoscenza deve decidere un ordine e usarlo sempre.

Le convenzioni di scrittura (maiuscole per i predicati, minuscole per le costanti) sono quelle dei libri di logica; in DLV, nel capitolo 9, saranno un po' diverse.

> **[DOMANDA ALLA CLASSE]** · scopo: errore
> «Segue(luca, giulia): vuol dire anche che Giulia segue Luca?»
> **Risposta:** no. Dice che Luca segue Giulia (per esempio su Instagram); Giulia può non seguire Luca. L'ordine degli argomenti cambia il significato.

> **[ERRORE TIPICO]**
> ✗ «Genitore(anna, marco) e Genitore(marco, anna) sono la stessa cosa.»
> ✓ **L'ordine degli argomenti conta**: la prima dice che Anna è genitore di Marco, la seconda che Marco è genitore di Anna.

> **[NELLA STORIA]** *Frege, Peano e la nascita della logica moderna*
> Il matematico tedesco Gottlob Frege (1848–1925), nella sua *Ideografia* (1879), inventò la logica dei predicati e i quantificatori, «tutti» e «qualcuno» scritti con simboli: è considerato il fondatore della logica moderna. Negli stessi anni il matematico italiano Giuseppe Peano (1858–1932), professore a Torino, cercava di scrivere tutta la matematica con simboli precisi, e inventò segni che usiamo ancora oggi, come ∈ («appartiene a») ed ∃ («esiste»). Bertrand Russell, che abbiamo incontrato con il paradosso del barbiere, partì dai loro lavori.
> **[FOTO]** *Gottlob Frege* · di riconoscimento
> ![Gottlob Frege](https://upload.wikimedia.org/wikipedia/commons/9/99/Young_frege.jpg)
> Fonte: commons:Young frege.jpg
> **[FOTO]** *Giuseppe Peano* · di riconoscimento
> ![Giuseppe Peano](https://upload.wikimedia.org/wikipedia/commons/3/3a/Giuseppe_Peano.jpg)
> Fonte: commons:Giuseppe Peano.jpg

### 5.3 Le proprietà delle relazioni

Alcune relazioni hanno proprietà che permettono di **ricavare fatti nuovi senza scriverli**.

#### Riflessiva, simmetrica, transitiva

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

Se un sistema sa che una relazione è transitiva, da pochi fatti ne ricava molti altri. È così che nel capitolo 9, in DLV, una sola regola ricaverà tutta la **catena alimentare** di uno zoo dai soli fatti «chi mangia chi».

> **[WIDGET F5.3.1]** *Prova tu · che proprietà ha?*
> Quattro persone (Anna, Bea, Carla, Dario) disegnate in cerchio. Un menu per scegliere la relazione: «segue su Instagram», «è nella stessa classe di», «è più alto di», «è genitore di». Scelta la relazione, il widget disegna le frecce tra le persone (anche le frecce da una persona a sé stessa) e accende tre spie, «riflessiva», «simmetrica», «transitiva», verdi se la proprietà vale e rosse se non vale, con la coppia di frecce che lo dimostra evidenziata.

> **[DOMANDA ALLA CLASSE]** · scopo: errore
> «Anna è amica di Bea e Bea è amica di Carla: allora Anna è amica di Carla?»
> **Risposta:** non per forza: l'amicizia non è transitiva (Anna e Carla potrebbero non conoscersi). «Più alto di», invece, è transitiva.

### 5.4 Formule aperte e insiemi di verità

«x è maggiore di 3», o Abbonato(x), non è una proposizione: finché non sappiamo chi è x, non è né vera né falsa.

#### La formula aperta

> **[CONCETTO]** *Formula aperta*
> Una **formula aperta** è una formula in cui compare almeno una **variabile non legata** da «per ogni» o da «esiste» (una variabile *libera*, come diremo nel capitolo 6). **Non è una proposizione**, ma **lo diventa** quando al posto di ogni variabile si mette un oggetto del dominio.
>
> In altre parole: «x è maggiore di 3» è come una frase con un buco. Riempito il buco, si può dire se è vera: «7 è maggiore di 3» è vera, «2 è maggiore di 3» è falsa.
> **[SCHEMA F5.4.1]** *Dalla formula aperta alla proposizione* · in una riga
> Blocco «x è maggiore di 3» (sottotitolo «formula aperta») ⟶ freccia con sotto «x = 7» ⟶ blocco «7 è maggiore di 3» (sottotitolo «proposizione: vera»).

#### L'insieme di verità

> **[CONCETTO]** *Insieme di verità*
> L'**insieme di verità** di una formula aperta P(x) è il **sottoinsieme del dominio** formato dagli oggetti che, messi al posto di x, **rendono vera** la formula.
>
> In altre parole: se il dominio sono i numeri da 1 a 10, l'insieme di verità di «x è maggiore di 3» è {4, 5, 6, 7, 8, 9, 10}.

#### I connettivi come operazioni tra insiemi

Grazie agli insiemi di verità, **i connettivi diventano operazioni tra insiemi**, e si possono vedere con i diagrammi di Venn:

| Connettivo | Operazione tra insiemi | Nel diagramma |
|---|---|---|
| P(x) ∧ Q(x) | intersezione P ∩ Q | la parte comune ai due cerchi |
| P(x) ∨ Q(x) | unione P ∪ Q | tutto ciò che sta in almeno un cerchio |
| ¬P(x) | complementare | tutto ciò che sta fuori dal cerchio P |
| P(x) ⊕ Q(x) | differenza simmetrica | i due cerchi senza la parte comune |
| P(x) → Q(x) vera per ogni x | inclusione P ⊆ Q | il cerchio P sta dentro il cerchio Q |

L'ultima riga è Roma e l'Italia del capitolo 4: «se sei a Roma sei in Italia» vale per tutti perché Roma sta dentro l'Italia.

> **[ANIMAZIONE F5.4.2]** *La classe e gli insiemi*
> **Fa capire:** che una formula aperta ha un insieme di verità e che i connettivi corrispondono a intersezione, unione, complementare e differenza simmetrica.
> **Scena iniziale (passo 0):** un rettangolo «Dominio: la classe» con dodici studenti disegnati come piccole persone; due cerchi che si sovrappongono, «O = porta gli occhiali» (viola) e «C = gioca a calcio» (verde acqua); alcuni studenti in O, alcuni in C, due nell'intersezione, alcuni fuori da tutti e due. Descrizione: «Il dominio è la classe. Ogni studente rende vera o falsa la formula aperta "x porta gli occhiali", O(x), e "x gioca a calcio", C(x).»
> **Passo 1:** si accendono (ambra) gli studenti in O, gli altri si sbiadiscono. Descrizione: «Insieme di verità di O(x): gli studenti con gli occhiali.»
> **Passo 2:** si accendono quelli in C. Descrizione: «Insieme di verità di C(x): chi gioca a calcio.»
> **Passo 3:** si accendono solo i due nell'intersezione. Descrizione: «O(x) ∧ C(x): occhiali e calcio insieme. È l'intersezione dei due insiemi.»
> **Passo 4:** si accendono tutti quelli in almeno un cerchio. Descrizione: «O(x) ∨ C(x): almeno una delle due. È l'unione.»
> **Passo 5:** si accendono tutti quelli fuori da O. Descrizione: «¬O(x): chi non porta gli occhiali. È il complementare, tutto ciò che sta fuori dal cerchio O.»
> **Passo 6:** si accendono quelli in un solo cerchio. Descrizione: «O(x) ⊕ C(x): una sola delle due. È la differenza simmetrica: l'unione senza l'intersezione.»
> **Passo 7:** si accendono solo i due studenti fuori da entrambi i cerchi; in alto compare ¬(O ∨ C) ≡ ¬O ∧ ¬C. Descrizione: «De Morgan con gli insiemi: chi non è in nessuno dei due cerchi è chi non porta gli occhiali e non gioca a calcio.»

> **[ERRORE TIPICO]**
> ✗ «"x è maggiore di 3" è falsa.»
> ✓ Non è né vera né falsa: è una **formula aperta**, non una proposizione. Diventa vera o falsa solo quando al posto di x si mette un numero.

### 5.5 Interpretazioni e mondi

Il valore di verità di una formula **dipende dal mondo di cui si parla**: dal dominio e dal significato che diamo a costanti e predicati.

#### L'interpretazione

> **[CONCETTO]** *Interpretazione*
> Un'**interpretazione** è la scelta di un **dominio** e di un **significato** per i simboli: a ogni costante si assegna un **oggetto** del dominio, a ogni predicato la **proprietà** o la **relazione** che esprime.
>
> In altre parole: è decidere di quale mondo si parla. **La stessa formula può essere vera in un'interpretazione e falsa in un'altra**: InCasa(marco) è vera stasera e falsa domattina. Nella logica proposizionale un'interpretazione era più semplice: una riga della tavola di verità, cioè un valore di verità per ogni variabile.

Una base di conoscenza è proprio la **descrizione di un mondo**: un elenco di formule vere in quel mondo. Il sistema ragiona su quella descrizione, non sul mondo reale: se la descrizione è sbagliata o incompleta, anche le conclusioni lo saranno.

#### Il mondo dei blocchi

Per allenarsi a leggere le formule in un mondo si usa spesso il **mondo dei blocchi**: un piccolo mondo di forme geometriche disposte su una scacchiera, su cui si scrivono formule come Cubo(a) o ASinistraDi(a, b). È il mondo di un programma didattico molto usato per insegnare la logica, *Tarski's World*, e lo ritroveremo nel capitolo 8 con SHRDLU, uno dei primi programmi di IA.

> **[FOTO F5.5.1]** *Tarski's World* · da guardare nei dettagli
> Didascalia: a sinistra il mondo dei blocchi sulla scacchiera, a destra l'elenco delle formule; il programma dice se ciascuna è vera o falsa in quel mondo.
> ![Tarski's World](https://www.gradegrinder.net/images/static-page-img/Tarskis-main-win7.png)
> Fonte: https://www.gradegrinder.net/Support/documentation.html

> **[WIDGET F5.5.2]** *Prova tu · il mondo dei blocchi*
> Due mondi affiancati, ciascuno con alcune forme su una scacchiera 4 × 4 (cubi, piramidi e sfere, grandi e piccole, con un nome: a, b, c, d) disposte in modo diverso. Sotto, un elenco di formule (Cubo(a), Grande(b), ASinistraDi(a, b), Piramide(c) ∧ Piccola(c), ¬Sfera(d), ASinistraDi(c, d) ∨ Cubo(d)); per ogni formula lo studente sceglie V o F in ciascun mondo e al clic il widget mostra la risposta, evidenziando gli oggetti coinvolti.

> **[RICORDA]**
> - La logica proposizionale tratta le frasi come blocchi chiusi: non vede **oggetti**, **proprietà**, **relazioni** né le parole «tutti» e «qualcuno». La **logica dei predicati** (o del primo ordine) analizza l'interno delle proposizioni, ed è il linguaggio delle basi di conoscenza.
> - Il **dominio** è l'insieme degli oggetti di cui si parla; le **costanti** indicano oggetti precisi, le **variabili** oggetti qualsiasi, i **predicati** esprimono proprietà o relazioni. Una **formula atomica** è un predicato con i suoi argomenti; l'**arità** è il numero di argomenti, e il loro **ordine conta**.
> - Una relazione può essere **riflessiva**, **simmetrica** o **transitiva**; conoscere queste proprietà permette di ricavare fatti nuovi.
> - Una **formula aperta** diventa una proposizione quando le variabili prendono un valore; gli oggetti che la rendono vera formano il suo **insieme di verità**. AND, OR, NOT e XOR diventano intersezione, unione, complementare e differenza simmetrica.
> - Il valore di una formula dipende dall'**interpretazione**, cioè dal mondo di cui si parla; una base di conoscenza è la descrizione di un mondo.
