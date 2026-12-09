# Brainstorming – Logica e IA simbolica (Seconda liceo AI)

> **Legenda** · **grassetto** = idee chiave · *corsivo* = termini inglesi · blocchi tra parentesi quadre: **[FOTO]**, **[ANIMAZIONE]**, **[SCHEMA]**, **[WIDGET]**, **[ESEMPIO]**, **[NELLA STORIA]**, **[DOMANDA ALLA CLASSE]**, **[ERRORE TIPICO]**, **[RICORDA]**. Correggi scrivendo direttamente nel testo.

---

## 1. Macchine che seguono regole

*Prima di studiare la logica, guardiamo le macchine che la usano: sistemi che decidono applicando regole scritte da persone.*

### 1.1 Macchine che seguono regole

Una sera d'inverno entri in casa e la luce del soggiorno si accende da sola. Nessuno ha premuto un interruttore: **l'app della casa ha applicato una regola scritta da una persona**, del tipo «se è sera e c'è qualcuno in casa, accendi le luci».

> **[FOTO]** *Una regola in un'app per la casa* · da guardare nei dettagli
> Didascalia: osserva le due condizioni sotto *If* («quando tutte le condizioni sono vere»: sono le 6 **e** il terreno ha meno del 50% di umidità) e l'azione sotto *Then* (annaffia per 15 minuti).
> ![Una regola in un'app per la casa](https://www.holmanindustries.com.au/Holman-Home/Scene/WX1/Ex4_Point26.png)
> Fonte: https://www.holmanindustries.com.au/Holman-Home/Scene/WX1/HH_Example04.html

Regole di questo tipo sono ovunque:
- **casa**: le app di automazione (Google Home, Casa di Apple, IFTTT, *If This Then That*, «se questo allora quello») collegano **condizioni** (ora, presenza, temperatura, umidità) ad **azioni** (luci, riscaldamento, irrigazione);
- **banca**: il sistema antifrode blocca un pagamento con la carta se, per esempio, avviene all'estero pochi minuti dopo un pagamento fatto in Italia, perché nessuno può spostarsi così in fretta;
- **auto**: la spia dell'olio si accende se la pressione scende sotto una soglia;
- **videogiochi**: i personaggi controllati dal computer si muovono seguendo regole (vedi l'esempio di Pac-Man).

> **[ESEMPIO]** *I fantasmi di Pac-Man*
> In Pac-Man (1980) i quattro fantasmi sembrano una squadra che caccia insieme, ma **ognuno segue solo una regola semplice** per scegliere dove andare:
> - il **rosso** punta dritto alla casella in cui si trova Pac-Man;
> - il **rosa** punta quattro caselle davanti a Pac-Man, per tagliargli la strada;
> - l'**azzurro** calcola il suo bersaglio usando sia la posizione di Pac-Man sia quella del fantasma rosso;
> - l'**arancione** insegue Pac-Man finché è lontano, ma quando gli arriva vicino (meno di 8 caselle) torna verso il suo angolo.
>
> Nessun fantasma «pensa» né sa degli altri: **il comportamento da squadra nasce dall'insieme di regole semplici**.
> **[FOTO]** *Pac-Man (1980)* · di riconoscimento
> ![Pac-Man (1980)](https://www.techspot.com/images2/trivia/bigimage/2024/2024-12-16-image.jpg)
> Fonte: https://www.techspot.com/trivia/42-ghosts-original-pac-man-had-unique-ai-traits/

Tutti questi sistemi funzionano con due ingredienti:
- i **fatti**: **ciò che il sistema sa in questo momento** (sono le 19, fuori è buio, Marco è in casa). Arrivano dai sensori, dai dati o da chi usa il sistema;
- le **regole**: **frasi della forma SE condizioni ALLORA conclusione**, scritte da persone che conoscono il problema (chi progetta la casa, un esperto di frodi, il programmatore del gioco).

Il sistema confronta le condizioni di ogni regola con i fatti: **quando tutte le condizioni sono vere, la regola «scatta» e la sua conclusione si aggiunge ai fatti**. Il punto importante è che **la conclusione diventa un fatto nuovo, che può far scattare altre regole**: è il **ragionamento a catena**. Per questo con poche regole semplici il sistema arriva a conclusioni che nessuna regola, da sola, contiene.

Se invece manca anche un solo fatto, la regola non scatta: **il sistema conclude solo ciò che segue da ciò che sa**, senza «indovinare» come farebbe una persona.

> **[ANIMAZIONE]** *La casa che ragiona*
> **Fa capire:** come i fatti fanno scattare le regole e come una conclusione diventa un fatto nuovo che fa scattare la regola successiva; e che senza tutti i fatti la regola non scatta.
> **Scena iniziale (passo 0):** a sinistra il riquadro «Fatti» con due fatti: «è sera (19:00)», «fuori è buio». Al centro due regole: *Regola 1* «SE è sera E fuori è buio ALLORA serve la luce»; *Regola 2* «SE serve la luce E c'è qualcuno in casa ALLORA accendi le luci». A destra una casa disegnata con la luna fuori, una lampada spenta appesa al soffitto e un sensore di presenza spento sulla parete. Descrizione: «La casa conosce due fatti e ha due regole. Per ora la luce è spenta.»
> **Passo 1:** la Regola 1 si illumina (verde acqua) e nei Fatti compare, evidenziato, «serve la luce». Descrizione: «La regola 1 controlla i fatti: è sera e fuori è buio, quindi scatta e aggiunge un fatto nuovo.»
> **Passo 2:** la Regola 2 si colora d'ambra (controlla ma non scatta); la lampada resta spenta. Descrizione: «Il fatto nuovo interessa la regola 2, ma manca "c'è qualcuno in casa": la regola non scatta.»
> **Passo 3:** entra Marco (persona con volto minimo), il sensore si accende di verde e nei Fatti compare, evidenziato, «Marco è in casa». Descrizione: «Entra Marco: il sensore lo vede e aggiunge il fatto.»
> **Passo 4:** la Regola 2 si illumina, la lampada si accende con i raggi e nei Fatti compare «luci accese». Descrizione: «Ora la regola 2 ha tutti i fatti che le servono: scatta e la casa accende la luce.»

> **[ERRORE TIPICO]**
> ✗ «La casa accende la luce perché capisce che è buio e che serve.»
> ✓ La casa non capisce nulla: **controlla se i fatti che ha soddisfano le condizioni di una regola** che qualcuno ha scritto. Se la regola fosse sbagliata (per esempio senza la condizione «c'è qualcuno in casa»), accenderebbe la luce anche in una casa vuota, senza accorgersene.

> **[DOMANDA ALLA CLASSE]** · scopo: preconoscenze
> «Un programma decide se bloccare la vostra carta seguendo 200 regole scritte da esperti di frodi. È intelligenza artificiale?»
> **Risposta:** sì. È IA simbolica: una macchina che prende decisioni da esperto applicando conoscenza scritta in forma di regole. Non serve che impari da sola per essere IA.

Questo modo di costruire macchine «intelligenti» si chiama **IA simbolica**: **la conoscenza la scrivono le persone, sotto forma di fatti e regole, e la macchina la applica**. Si chiama simbolica perché lavora con simboli, cioè parole o segni che stanno per cose del mondo («buio», «Marco», «in casa»). È anche chiamata **GOFAI** (*Good Old-Fashioned Artificial Intelligence*, «la buona vecchia IA»), perché è stato il primo modo di fare IA, dagli anni Cinquanta. L'altro grande approccio, quello delle reti neurali che imparano dagli esempi, lo metteremo a confronto nel capitolo 12.

Per scrivere fatti e regole che una macchina possa applicare **senza ambiguità** serve un linguaggio preciso: la **logica**, l'argomento di questo modulo.

> **[RICORDA]**
> - Un sistema a regole parte dai **fatti** e applica regole **SE… ALLORA…** scritte da persone; ogni conclusione diventa un fatto nuovo che può farne scattare altre. È l'**IA simbolica**.
