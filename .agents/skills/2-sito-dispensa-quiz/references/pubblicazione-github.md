# Pubblicazione del sito su GitHub

Il sito non va sul Desktop: va su **git**, pubblicato con **GitHub Pages** (Patrick ha già siti su `il-prof-patrick.github.io`, es. `/von-neumann`, `/logica`).

## Deciso con Patrick
- Account: **il-prof-patrick** (GitHub Pages `il-prof-patrick.github.io`).
- **Un repository unico** per tutti i moduli, una cartella per modulo (es. `/reti-internet/`). La home generale con l'elenco delle lezioni si fa una volta sola, fuori da questa skill.
- **Pubblica Claude** di volta in volta in quel repository (se la sessione non ha accesso a GitHub, chiedi a Patrick di collegarlo).
- Nome esatto del repository e cartelle: verificali la prima volta che pubblichi e scrivili qui.
- Finché Patrick non dice diversamente può chiedere di salvare temporaneamente sul Desktop (`Sito - <Modulo>`). In quel caso copia **sempre la cartella completa** (tutte le pagine e tutti gli `assets/`, anche dei capitoli già fatti) e controlla con l'elenco dei file che non manchi niente: se manca `capitolo-NN.js` le animazioni restano bianche.

## Procedura (quando è deciso)
1. Lavora su una copia locale del repository (clone via `gh`/git se la sessione ha accesso; altrimenti prepara la cartella e consegnala).
2. Struttura: `index.html`, `capitolo-NN.html`, `assets/` (motore + `capitolo-NN.js` + `capitolo-NN-aula.js` + `modulo.js`). Tieni nel repository anche gli **script di generazione** del modulo (`_sorgenti/`), così si possono rigenerare le pagine in un'altra sessione. Alla **radice del repository** (non nel modulo) c'è `assets/aula/` con `aula.js` e `aula.css`, il motore di Presenta in aula condiviso da tutti i moduli: va committato e pubblicato insieme ai moduli, altrimenti le slide non si aprono online.
3. Prima del commit: `scripts/prova_sito.js` senza errori.
4. Commit con un messaggio chiaro ("Capitolo 4: dispositivi di rete") e push; GitHub Pages pubblica in un paio di minuti.
5. Controlla la pagina online con il browser integrato (lì le foto si caricano davvero) e dai a Patrick il link.
