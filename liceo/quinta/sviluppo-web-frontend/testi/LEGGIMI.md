# I testi dei capitoli

Qui c'è **tutto il testo** delle pagine del modulo che sono già passate a questo sistema: per ora i capitoli 1 e 9 (`cap-01.md`, `cap-09.md`, dal 23/11/2026). Gli altri capitoli prendono ancora il testo dal Word (`_sorgenti/contenuto.json`) e passano qui quando lo chiedi.
Quello che scrivi qui compare **identico** sulla pagina; se una riga non può andarci (scritta in un modo che il programma non capisce), la costruzione si ferma e la fascia rossa dice file e riga.
Non stanno qui, per ora: le scritte dentro i disegni e le animazioni (`_sorgenti/js_cap01_scene.js`, `js_cap09_scene.js`), il mini sito del widget *Prova tu · e se spegnessi un linguaggio?* (`_sorgenti/js_widget_linguaggi.js`) e i blocchi degli schemi in una riga *Dal computer al Web* e *Ogni sessione di lavoro* (`_sorgenti/capitolo_01.py`, `capitolo_09.py`). Per cambiarli, chiedi.

## Come si lavora

1. Apri un terminale in `_sorgenti/` e scrivi `python lavora.py`: si apre il sito nel browser.
2. Apri il `cap-NN.md` che ti serve, correggi, **salva**.
3. Dopo un paio di secondi la pagina si ricarica da sola con il testo nuovo (anche le slide).
4. Se qualcosa non va, compare una **fascia rossa** in fondo alla pagina che dice file e riga.

Per fermare: Ctrl+C nel terminale.

## Come si scrive

- `## N. Titolo` del capitolo, sotto una riga in *corsivo*: è la descrizione del capitolo nell'indice del modulo. Prima del primo `### N.1` non va nient'altro (al massimo `> **Nota …**`, che non compare).
- `### N.k` i paragrafi, `####` i sotto-titoli.
- **grassetto** = idee chiave · *corsivo* = termini inglesi.
- Riquadri: una riga che comincia con `>` e l'etichetta in grassetto:
  `**[CONCETTO]**` (l'ultimo paragrafo che comincia con «In altre parole:» va nella fascia sotto),
  `**[ESEMPIO]**`, `**[NELLA STORIA]**`, `**[DOMANDA ALLA CLASSE]**` (la domanda tra «…», poi `**Risposta:**`),
  `**[ERRORE TIPICO]**` (riga `✗` sbagliata, riga `✓` corretta), `**[RICORDA]**` (elenco in fondo al capitolo), `**[IN LABORATORIO]**`.
- Il codice sta tra due righe ```` ``` ````: si vede con i colori, così com'è.
- Due concetti = due paragrafi: dentro un riquadro, una riga `>` vuota tra l'uno e l'altro.

## Per la pratica, non per la verifica

Una parte che serve solo per la pratica si segna scrivendo `{pratica}` in fondo al suo titolo:
- `### 9.4 In pratica: GitHub Desktop {pratica}`: tutto il paragrafo;
- `#### Le CDN {pratica}`: il sotto-paragrafo, **fino al sotto-titolo `####` dopo** (o alla fine del paragrafo): quello che sta in mezzo, riquadri compresi, fa parte della pratica;
- `## 9. Titolo {pratica}`: tutto il capitolo;
- `#### Le CDN {teoria}` dentro un paragrafo segnato `{pratica}`: quel sotto-paragrafo, fino al `####` dopo, resta teoria (va studiato e con «Solo verifica» non si nasconde).

Sulla pagina la parte ha una riga grigia tratteggiata a sinistra e, sotto il titolo, «Per la pratica · non per la verifica»; nell'indice c'è una chiave inglese accanto alla voce. Il pulsante **Solo verifica** nella barra in alto (c'è in tutte le pagine del modulo) nasconde queste parti e lascia solo il titolo; si riaprono premendolo di nuovo, e la scelta resta passando da un capitolo all'altro. Il Ricorda e le slide non cambiano.

## Le figure (foto, animazioni, schemi, widget)

Ogni figura ha un **nome fisso** nell'etichetta: `> **[SCHEMA F1.8.1]** *Titolo*` (capitolo, paragrafo, numero d'ordine nel paragrafo). Una `[FOTO]` subito dopo un riquadro va dentro il riquadro e non ha nome.
- **Non cambiare il nome**: è quello che la collega al suo disegno. Puoi spostare la figura dove vuoi (nel capitolo 1 i nomi vengono dal vecchio ordine: F1.4.1 ora sta nel 1.2, F1.2.1 nel 1.3).
- **Figura nuova**: scrivi l'etichetta senza nome (`> **[SCHEMA]** *Titolo*`) e sotto, a parole, che cosa deve mostrare.
  La pagina si costruisce lo stesso con un riquadro vuoto e la fascia dice «figura da realizzare».
- Le righe che descrivono un disegno sono indicazioni per chi lo realizza: non vanno sulla pagina.
- `**[IMMAGINE DA CERCARE]**` è una foto ancora da trovare e non compare sulla pagina.

## Le carte dei widget «Prova tu»

Nel capitolo 9 il widget *Prova tu · conflitto o no?* è a carte: le carte sono le righe numerate dentro il blocco `[WIDGET]`, ed è il testo che vede lo studente:
- `1. «situazione» → **Conflitto**, spiegazione` oppure `→ **Nessun conflitto**, spiegazione` (la parola in grassetto deve essere uno dei due pulsanti);
- `Alla fine: …` è il messaggio quando si finiscono le carte.
La parola in **grassetto** dopo la freccia è la risposta giusta.
