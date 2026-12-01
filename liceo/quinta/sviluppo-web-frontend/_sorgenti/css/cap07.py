# Tema 6.2 · Testo, link e liste (vecchio capitolo 7 del modulo CSS)
# Filo: quale carattere (famiglie) → un carattere che chi legge non ha (font web) → grandezza, peso, stile
#       → spazi e allineamento → decorazioni e trasformazioni → i link e i loro stati → gli elenchi
from lib import *

P.capo('Testo, link e liste', 7)

# ---------------------------------------------------------------- 7.1
P.sez('7.1', 'Famiglie di caratteri', ic='type',
      R='font-family è una lista in ordine di preferenza che finisce con una famiglia generica.')
P.dom('Scrivo `font-family: "Gill Sans"`. Tutti quelli che aprono la pagina vedranno Gill Sans?',
      'No: solo chi ha quel font **installato**. Gli altri vedranno il carattere predefinito del browser. Serve una lista che finisca con una famiglia generica: `"Gill Sans", "Segoe UI", sans-serif`.', aula=False)
P.p('La prima scelta, per il testo, è il carattere. `font-family` però non indica un solo carattere ma una **lista in ordine di preferenza**, separata da virgole. Il browser usa il **primo font della lista che è installato** sul computer di chi legge; se non ne trova nessuno, usa il suo predefinito. I nomi che contengono spazi vanno tra virgolette: `"Segoe UI"`, `"Times New Roman"`.')
P.es('`font-family: "Gill Sans", "Segoe UI", sans-serif;` · chi ha Gill Sans vede Gill Sans; chi non ce l’ha ma usa Windows vede Segoe UI; tutti gli altri un carattere senza grazie del loro sistema.')
P.p('Per questo la lista finisce sempre con una [[famiglia generica]], una parola chiave che c’è su ogni computer e che il browser traduce nel font adatto di quel sistema. `serif` indica i caratteri **con le grazie**, i piccoli tratti alle estremità delle lettere (Times, Georgia), tipici dei libri. `sans-serif` quelli **senza grazie** (Arial, Helvetica, Segoe UI), i più usati sugli schermi. `monospace` i caratteri a **larghezza fissa**, dove ogni lettera occupa lo stesso spazio (Consolas, Courier), adatti al codice. Ci sono poi `cursive`, `fantasy` e `system-ui`, il carattere dell’interfaccia del sistema operativo.')
P.svg('s7_grazie', 'Con e senza grazie', '0 0 720 280', 'Una I con le grazie evidenziate in ambra e una I senza grazie; sotto, la scritta Club di robotica in Georgia e in Arial')
P.widget('w7_fontstack', 'Quale font userà il browser?')
P.err('«Scrivo `font-family: "Gill Sans"` e tutti vedranno Gill Sans.»',
      'Il browser usa solo i font **installati sul computer di chi legge** (o scaricati con `@font-face`, più avanti). Senza alternative e senza famiglia generica, chi non ce l’ha vede il carattere predefinito.', aula=False)

# ---------------------------------------------------------------- 7.2
P.sez('7.2', 'Font web', ic='download',
      R='@font-face rende scaricabile un font, ma ogni font e peso è un file in più che rallenta la pagina.')
P.p('E se il carattere che vogliamo non è installato quasi da nessuno? Allora lo si fa **scaricare** insieme alla pagina.')
P.p('Il servizio più usato è **Google Fonts** (fonts.google.com), che offre centinaia di caratteri gratuiti con licenza libera. Si sceglie il carattere e gli stili (pesi), si copia il codice `<link>` nel `<head>` e si usa il nome in `font-family`.')
P.html('<!-- nel <head> -->\n<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700&display=swap" rel="stylesheet">', 'index.html')
P.css('body {\n  font-family: "Inter", sans-serif;\n}', 'style.css')
P.inizio_pratica()     # @font-face, WOFF2 e font-display: pratica (Patrick, 01/12/2026)
P.p('I file si possono anche scaricare e **ospitare sul proprio sito**: così il browser di chi visita non si collega ai server di Google, e molti siti europei preferiscono farlo. Il font allora si dichiara con la regola `@font-face`: si sceglie un nome, si indica il file e il peso, e poi quel nome si usa in `font-family` come qualunque altro.')
P.css('@font-face {\n  font-family: "Titoli";                     /* il nome che scegliamo noi */\n  src: url("font/titoli.woff2") format("woff2"); /* il file */\n  font-weight: 700;                         /* il peso contenuto nel file */\n  font-display: swap;                       /* nel frattempo, il font di riserva */\n}\nh1 {\n  font-family: "Titoli", Georgia, serif;\n}')
P.p('Il formato da usare è **WOFF2**, compresso e letto da tutti i browser moderni. Ogni font e **ogni peso** (normale, grassetto, corsivo…) è però un **file in più** da scaricare, e la pagina si appesantisce: meglio pochi pesi, solo quelli usati davvero.',
    'Finché il file del font non è arrivato, che cosa mostra il browser? Senza indicazioni, per qualche istante **nasconde il testo**. Con `font-display: swap` lo mostra **subito con il font di riserva** e lo sostituisce quando il font arriva.')
P.forma('pagina aperta|il font non c’è ancora', 'swap', 'font di riserva|il testo si legge subito', 'arriva il file', 'font scelto')
P.widget('w7_swap', 'Mentre il font sta arrivando')
P.err('«Più font e più pesi carico, più la pagina è bella.»',
      'Ogni font e ogni peso è un **file da scaricare**: la pagina diventa più lenta, soprattutto sul telefono. Due famiglie e pochi pesi bastano quasi sempre.')

# ---------------------------------------------------------------- 7.3
P.sez('7.3', 'Dimensione, peso e stile', ic='bold', pratica=True,
      R='Il peso del font esiste solo se il font lo contiene; italic è un corsivo disegnato, oblique un testo inclinato.')
P.p('Scelto il carattere, se ne decide l’aspetto. `font-size` fissa la dimensione del testo, con le unità del 5.5 (di solito `rem`). `font-weight` fissa il **peso**, cioè lo spessore dei tratti, con un numero **da 100** (sottilissimo) **a 900** (nerissimo): `normal` vale 400, `bold` vale 700, mentre `lighter` e `bolder` sono relativi al genitore.',
    'Ma un peso esiste solo se **il font lo contiene**: molti font hanno soltanto il normale e il grassetto. Se si chiede un peso che manca, il browser usa il **più vicino** disponibile, oppure **simula** il grassetto ispessendo le lettere, con un risultato peggiore.')
P.schema('s7_pesi', 'La scala dei pesi (se il font li contiene)', '''      <div class="s7p">''' + ''.join(f'<div style="font-weight:{w}">Aa<span>{w}</span></div>' for w in range(100, 1000, 100)) + '''</div>''', titolo_aula='La scala dei pesi')
P.p('`font-style`, infine, sceglie tra `normal`, `italic` e `oblique`, che sembrano uguali ma non lo sono.')
P.casi(('', '`italic`', 'Usa il **corsivo vero**, disegnato apposta, con forme diverse: guarda la «a» in molti font.'),
       ('', '`oblique`', 'Prende il carattere normale e lo **inclina**, senza cambiare le forme delle lettere.'))
P.widget('w7_testo', 'Dimensione, peso e stile')
P.err('«`font-weight: 900` rende più nero qualunque font.»',
      'Funziona solo se il font **ha quel peso**. Altrimenti il browser usa il peso più vicino (spesso il 700) o lo simula.')

# ---------------------------------------------------------------- 7.4
P.sez('7.4', 'Spaziatura e allineamento', ic='align-left', pratica=True,
      R='line-height senza unità scala col testo; text-align allinea il contenuto, non la scatola.')
P.p('Un testo si legge bene non solo per il carattere, ma anche per lo **spazio intorno alle lettere e alle righe**. `line-height` è l’**interlinea**, la distanza tra le righe. Si scrive **senza unità** (5.5), così scala con il testo di ogni elemento; per il testo continuo si usa di solito un valore **tra 1,4 e 1,6**. `letter-spacing` è lo spazio **tra le lettere** e `word-spacing` quello **tra le parole**: si usano con misura, soprattutto per i titoli in maiuscolo. `text-indent` è il **rientro della prima riga** di un paragrafo, come nei libri.',
    '`text-align` allinea le righe di testo: `left`, `right`, `center`, `justify` (giustificato, con le righe che arrivano tutte ai due margini). Attenzione: `text-align` allinea il **contenuto** dentro la scatola dell’elemento, **non la scatola nella pagina**.')
P.es('Un paragrafo con `text-align: center` ha le righe centrate, ma resta largo quanto prima. Per centrare un blocco nella pagina si usano i margini (6.3) o Flexbox (7.1).')
P.p('Il testo giustificato lascia spesso dei **buchi** tra le parole. Si attenuano con la sillabazione, `hyphens: auto`, che però funziona solo se la lingua della pagina è dichiarata (`<html lang="it">`).',
    'Le linee guida per l’accessibilità (WCAG, criterio 1.4.12) chiedono poi che il testo resti leggibile, senza tagli né sovrapposizioni, anche quando l’utente porta l’interlinea a **1,5**: quindi **niente altezze fisse** sui contenitori di testo.')
P.widget('w7_spazio', 'Spaziatura e allineamento')
P.err('«`text-align: center` centra il paragrafo nella pagina.»',
      'Centra le **righe di testo** dentro il paragrafo; la scatola del paragrafo non si sposta. Per centrare un blocco servono `margin: 0 auto` con una larghezza, o Flexbox.')

# ---------------------------------------------------------------- 7.5
P.sez('7.5', 'Decorazioni e trasformazioni', ic='underline', pratica=True,
      R='I puntini di text-overflow compaiono solo con overflow hidden e white-space nowrap.')
P.p('Altre proprietà cambiano il testo in modi più particolari. `text-decoration` disegna una **linea sul testo**: tipo (`underline`, `line-through`, `none`), stile (`wavy`, `dotted`…), colore e spessore; `text-underline-offset` sposta la sottolineatura più in basso, lontano dalle lettere. `text-transform` (`uppercase`, `lowercase`, `capitalize`) cambia **l’aspetto, non il testo**: chi copia il testo o usa uno screen reader trova le lettere come sono scritte nell’HTML.',
    '`overflow-wrap: anywhere` permette di spezzare le **parole lunghissime**, come un indirizzo web, che altrimenti uscirebbero dal riquadro.')
P.p('Un caso frequente è tagliare un titolo troppo lungo con i **puntini di sospensione**. Lo fa `text-overflow: ellipsis`, che però **da solo non fa niente**: il testo deve stare **su una riga** (`white-space: nowrap`) e la parte che avanza deve essere **nascosta** (`overflow: hidden`).')
P.css('.titolo-card {\n  white-space: nowrap;      /* su una riga */\n  overflow: hidden;         /* ciò che avanza è nascosto */\n  text-overflow: ellipsis;  /* … al posto del taglio */\n}', prova='<div style="width:240px;border:1px solid #9aa8b6;border-radius:8px;padding:10px 14px;background:#f4f7fa">\n  <h3 class="titolo-card">Corso avanzato di stampa 3D e modellazione</h3>\n</div>')
P.widget('w7_ellipsis', 'Tre dichiarazioni per i puntini')
P.err('«`text-overflow: ellipsis` basta per avere i puntini.»',
      'Servono anche `white-space: nowrap`, perché il testo non vada a capo, e `overflow: hidden`, perché la parte in eccesso sia tagliata.')

# ---------------------------------------------------------------- 7.6
P.sez('7.6', 'Stile dei link', ic='link', pratica=True,
      R='Gli stati dei link hanno la stessa specificità: decide l’ordine, LVHA.')
P.p('Tra i pezzi di testo, i link sono speciali, perché cambiano **stato**. Hanno pseudo-classi tutte loro: `:link` (link non ancora visitato) e `:visited` (già visitato), a cui si aggiungono `:hover`, `:focus` e `:active` (5.3).')
P.dom('Un link già visitato, con il mouse sopra. Prima c’è `a:hover { color: red; }`, poi `a:visited { color: purple; }`. Di che colore è?',
      '**Viola**: le due regole hanno la stessa specificità e vince l’ultima. Per questo si scrive nell’ordine LVHA.', prima=True)
P.p('Queste pseudo-classi hanno **tutte la stessa specificità**, e un link può essere in più stati insieme (visitato e con il mouse sopra). Quindi decide l’**ordine di scrittura** (5.4), e l’ordine giusto è **LVHA**: `:link`, `:visited`, `:hover`, `:active` (in inglese si ricorda con *LoVe HAte*). Se `:hover` venisse prima di `:visited`, un link visitato non cambierebbe mai colore al passaggio del mouse.')
P.css('a:link    { color: #0a6f66; }\na:visited { color: #6b4fa0; }\na:hover   { color: #c2410c; }\na:active  { color: #e9a313; }', prova='<p><a href="#">Passa sopra questo link</a> · <a href="#">premilo e tieni premuto</a></p>')
P.widget('w7_lvha', 'L’ordine delle regole dei link')
P.p('Ci sono poi due attenzioni. La prima: non si toglie l’`outline` che segnala il fuoco (6.1). La seconda: il colore da solo non basta a riconoscere un link, perché chi non distingue i colori non lo vede; di solito si tiene la **sottolineatura**.',
    'Infine `cursor` sceglie la forma del puntatore del mouse: con `cursor: pointer` compare la **manina** dei link anche su un elemento che si clicca ma non è un link.')
P.err('«L’ordine delle regole sui link non conta.»',
      'Le pseudo-classi dei link hanno la **stessa specificità**: a parità vince l’ultima. Con un ordine diverso da LVHA alcuni stati non si vedono mai.', aula=False)

# ---------------------------------------------------------------- 7.7
P.sez('7.7', 'Liste', ic='list', pratica=True,
      R='list-style none toglie il simbolo ma non il rientro, che viene dal padding-left del browser.')
P.p('L’ultimo tipo di testo con regole proprie sono gli elenchi. `list-style` imposta il **simbolo** delle voci (`list-style-type`: `disc`, `circle`, `square`, `decimal`, `lower-alpha`, `lower-roman`, `none`), la sua **posizione** (fuori o dentro il testo) ed eventualmente un’**immagine**. Lo pseudo-elemento `::marker` permette di colorare e ingrandire il simbolo: `li::marker { color: #0a6f66; }`.',
    'Il **rientro** a sinistra degli elenchi non viene dal simbolo ma dal **`padding-left`** che il foglio di stile del browser dà a `ul` e `ol` (circa 40px). Per questo, nelle barre di navigazione fatte con un elenco, si scrivono sia `list-style: none` sia `padding-left: 0`.')
P.schema('s7_rientro', 'Da dove viene il rientro degli elenchi', '''      <div class="s7r">
        <div class="kit-cella"><ul><li>Arduino</li><li>Stampa 3D</li><li>Robot</li></ul><span>in ambra il <code>padding-left</code> del foglio del browser</span></div>
        <div class="kit-cella"><ul class="senza"><li>Arduino</li><li>Stampa 3D</li><li>Robot</li></ul><span>con <code>list-style: none</code> i pallini spariscono, il rientro resta</span></div>
      </div>''', titolo_aula='Il rientro degli elenchi')
P.err('«`list-style: none` toglie anche il rientro dell’elenco.»',
      'Toglie solo il simbolo. Il rientro viene dal `padding-left` del browser: serve anche `padding-left: 0`.')
P.p('Il rientro degli elenchi ci ha già portato dentro la scatola di un elemento: un padding. È il momento di guardare com’è fatta questa scatola.')


# ---------------------------------------------------------------- slide
SP = {
 '7.1': [
  flusso('Una lista in ordine di preferenza', [
    nd('`"Gill Sans"`', 'installato? lo usa', 'type'),
    nd('`"Segoe UI"`', 'altrimenti il successivo', 'type'),
    nd('`sans-serif`', 'la **famiglia generica**: c’è su ogni computer', 'shield-check', tono='fine')],
    frecce=['non c’è', 'non c’è'],
    riga='Il browser usa il **primo font installato** sul computer di chi legge; nomi con spazi tra virgolette.'),
  's7_grazie',
  casi('Le famiglie generiche', [
    nd('`serif`', 'con le grazie: Times, Georgia', 'book-open', nota='i libri'),
    nd('`sans-serif`', 'senza grazie: Arial, Helvetica, Segoe UI', 'monitor', nota='gli schermi'),
    nd('`monospace`', 'larghezza fissa: Consolas, Courier', 'code', nota='il codice')],
    msg='E poi `cursive`, `fantasy`, `system-ui`'),
  'w7_fontstack',
 ],
 '7.2': [
  codice('Google Fonts', None, '<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700&display=swap"\n      rel="stylesheet">', [
    ['mouse-pointer-click', 'su **fonts.google.com** si scelgono il carattere e i pesi'],
    ['clipboard', 'si copia il `<link>` nel `<head>`'],
    ['type', 'si usa il nome in `font-family`: `"Inter", sans-serif`']], lingua='html'),
  anatomia('La regola @font-face', '@font-face {\n  font-family: "Titoli";\n  src: url("font/titoli.woff2");\n  font-weight: 700;\n  font-display: swap;\n}', [
    ['"Titoli"', 'il nome', 'lo scegliamo noi'],
    ['url("font/titoli.woff2")', 'il file', 'formato WOFF2'],
    ['700', 'il peso', 'ogni peso è un file in più'],
    ['swap', 'nel frattempo', 'subito il font di riserva']],
    msg='Un font che chi legge non ha, scaricato con la pagina'),
  flusso('Mentre il font arriva', [
    nd('Pagina aperta', 'il file del font non c’è ancora', 'clock'),
    nd('Font di riserva', 'con `swap` il testo si legge subito', 'type', tono='si'),
    nd('Font scelto', 'arriva il file e il browser lo sostituisce', 'circle-check')],
    riga='Senza indicazioni, per qualche istante il testo resta **nascosto**.'),
  'w7_swap',
 ],
 '7.3': [
  's7_pesi',
  casi('Il peso che manca', [
    nd('Il font ce l’ha', '`font-weight: 900` → il nero più nero', 'circle-check', tono='si'),
    nd('Il font non ce l’ha', 'il browser usa il peso **più vicino**, o lo **simula** ispessendo le lettere', 'circle-alert', tono='forse')],
    msg='Da 100 a 900: `normal` = 400, `bold` = 700'),
  casi('italic e oblique', [
    nd('`italic`', 'il **corsivo vero**, disegnato apposta: forme diverse (la «a»)', 'italic'),
    nd('`oblique`', 'il carattere normale **inclinato**', 'slash')]),
  'w7_testo',
 ],
 '7.4': [
  gettoni('Spazi nel testo', [], [
    ['between-horizontal-start', '`line-height`', 'l’interlinea, **senza unità**: tra 1,4 e 1,6 per il testo continuo'],
    ['letter-text', '`letter-spacing` · `word-spacing`', 'tra le lettere e tra le parole, con misura'],
    ['indent-increase', '`text-indent`', 'il rientro della prima riga, come nei libri'],
    ['accessibility', 'WCAG 1.4.12', 'con l’interlinea a 1,5 il testo non deve rompersi: niente altezze fisse']]),
  casi('text-align allinea il contenuto', [
    caso('no', 'non fa questo', titolo='Centrare il paragrafo nella pagina', testo='la scatola resta larga e ferma dov’era'),
    caso('si', 'fa questo', titolo='Centrare le righe nel paragrafo', testo='per il blocco: `margin: 0 auto` o Flexbox')],
    msg='`left`, `right`, `center`, `justify` · con `justify` aiuta `hyphens: auto`'),
  'w7_spazio',
 ],
 '7.5': [
  gettoni('Decorazioni e trasformazioni', [], [
    ['underline', '`text-decoration`', 'una linea sul testo; `text-underline-offset` la allontana dalle lettere'],
    ['case-upper', '`text-transform`', 'cambia l’**aspetto**, non il testo: chi copia trova le lettere dell’HTML'],
    ['scissors', '`overflow-wrap: anywhere`', 'spezza le parole lunghissime, come un indirizzo web']]),
  flusso('Tre dichiarazioni per i puntini', [
    nd('Su una riga', css='white-space: nowrap;', icona='move-horizontal'),
    nd('Nascondi ciò che avanza', css='overflow: hidden;', icona='eye-off'),
    nd('I puntini', css='text-overflow: ellipsis;', icona='ellipsis', tono='si')],
    riga='`text-overflow` **da solo non fa niente**.'),
  'w7_ellipsis',
 ],
 '7.6': [
  flusso('L’ordine LVHA', [
    nd('`:link`', 'non visitato', 'link'),
    nd('`:visited`', 'già visitato', 'history'),
    nd('`:hover`', 'il mouse sopra', 'mouse-pointer'),
    nd('`:active`', 'mentre lo si preme', 'pointer')],
    riga='Stessa specificità: vince l’ultima. In inglese si ricorda con *LoVe HAte*.'),
  'w7_lvha',
  gettoni('Due attenzioni e il puntatore', [], [
    ['keyboard', 'L’`outline` del fuoco', 'non toglierlo senza un altro segno ben visibile (6.1)'],
    ['underline', 'Non solo il colore', 'chi non distingue i colori non vede il link: si tiene la sottolineatura'],
    ['pointer', '`cursor: pointer`', 'la manina dei link su ciò che si clicca']]),
 ],
 '7.7': [
  anatomia('Simbolo e rientro', 'ul {\n  list-style: none;\n  padding-left: 0;\n}', [
    ['list-style: none;', 'toglie il simbolo', '`disc`, `square`, `decimal`… o `none`'],
    ['padding-left: 0;', 'toglie il rientro', 'il browser dà circa 40px a `ul` e `ol`']],
    msg='Per una barra di navigazione servono tutte e due'),
  's7_rientro',
 ],
}
P.aula('Caratteri, spazi, link ed elenchi.', SP,
       apertura=('Due computer aprono la stessa pagina: su uno il titolo è in Gill Sans, sull’altro in Arial. Com’è possibile?',
                 'Il browser usa i font **installati** sul computer di chi legge: dove Gill Sans manca, passa al font successivo della lista.'))
