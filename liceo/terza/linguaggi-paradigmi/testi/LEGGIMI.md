# I testi dei capitoli

Qui c'è **tutto il testo** delle pagine del modulo, un file per capitolo (`cap-01.md`, …). Per ora ci sono i capitoli 1 e 2; i capitoli 3 (Classificazione dei linguaggi) e 4 (Python) non sono ancora scritti. In `_bozze/` c'è il materiale tolto dal capitolo 1 che servirà per il capitolo 3 (non viene letto dalla costruzione).
Quello che scrivi qui compare **identico** sulla pagina; se una riga non può andarci (scritta in un modo che il programma non capisce), la costruzione si ferma e la fascia rossa dice file e riga.
Non stanno qui, per ora: le scritte dentro i disegni e le scene delle animazioni (nel loro JS), il codice mostrato negli schemi *La stessa somma in tre forme* e *Somma da 1 a n in tre linguaggi*. Per cambiarli, chiedi.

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
  `**[ERRORE TIPICO]**` (riga `✗` sbagliata, riga `✓` corretta), `**[RICORDA]**` (elenco in fondo al capitolo),
  `**[MATEMATICA]**` (il riquadro «Sotto il cofano»: ogni riga, formula o esempio, è un paragrafo a parte).
- Le formule in simboli stanno tra `$…$` su una riga a sé (`$E₁ ⊂ E₂ ⟹ p(E₂) > p(E₁)$`).
- Due concetti = due paragrafi: dentro un riquadro, una riga `>` vuota tra l'uno e l'altro.
- Tabelle con la colonna «Schema»: `p → q, p ∴ q` diventa lo schema con le premesse sopra la riga e la conclusione sotto.

## Le figure (foto, animazioni, schemi, widget)

Ogni figura ha un **nome fisso** nell'etichetta: `> **[SCHEMA F1.8.1]** *Titolo*` (capitolo, paragrafo, numero d'ordine nel paragrafo). Una `[FOTO]` subito dopo un riquadro va dentro il riquadro e non ha nome.
- **Non cambiare il nome**: è quello che la collega al suo disegno. Puoi spostare la figura dove vuoi.
- **Figura nuova**: scrivi l'etichetta senza nome (`> **[SCHEMA]** *Titolo*`) e sotto, a parole, che cosa deve mostrare.
  La pagina si costruisce lo stesso con un riquadro vuoto e la fascia dice «figura da realizzare».
- Le righe che descrivono un disegno sono indicazioni per chi lo realizza: non vanno sulla pagina.
- `**[DISEGNO F1.9.1]**` è un'infografica già disegnata (`File:` e `Didascalia:` sotto l'etichetta); `**[IMMAGINE DA CERCARE]**` è una foto ancora da trovare e non compare sulla pagina.

## Le carte dei widget «Prova tu»

Nel modulo Linguaggi e paradigmi non ci sono widget a carte. Se un giorno lo saranno, le carte sono le righe numerate dentro il blocco `[WIDGET]`, ed è il testo che vede lo studente:
- risposta da scegliere: `1. «frase» → **sì**, spiegazione` oppure `1. «frase» → **fallacia** (nome): spiegazione`;
- risposta da scrivere: `1. frase o formula (p = «…», q = «…») → **soluzione**. spiegazione`;
- `Alla fine: …` è il messaggio quando si finiscono le carte.
La parola in **grassetto** dopo la freccia è la risposta giusta.
