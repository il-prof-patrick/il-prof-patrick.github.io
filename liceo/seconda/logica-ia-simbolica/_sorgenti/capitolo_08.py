# Capitolo 8 · La logica dentro la macchina: i sistemi a regole — scelte della pagina (il testo è in testi/cap-08.md).
# 03/12/2026, rifatto con Patrick: il centro è il legame tra logica e IA simbolica. Filo: come si scrive ciò che la
# macchina sa (fatti e regole) → come li usa (il motore inferenziale applica istanziazione universale e modus ponens,
# in avanti o all'indietro) → che cosa sanno fare le regole e che cosa no → altri modi di rappresentare la conoscenza.
# Tolti: Dartmouth, SHRDLU e linea del tempo (resta un «Nella storia»), Horn e risoluzione, ciclo riconoscimento-azione,
# la sezione sui sistemi esperti (MYCIN va nel «Nella storia» del 8.3, il widget dello scooter nel 8.2), la ricerca e il tris.
# Animazioni e schemi in GSAP / SVG con il kit di js_aiuti.js (js_cap08_scene.js), come i cap. 4–7.
# 09/12/2026, su richiesta di Patrick: via la tabella database/base di conoscenza e il suo errore; forward chaining con la
# casa smart (i fatti ricavati fanno scattare altre regole); backward senza backtracking, sulla stessa casa; meccanico
# con le regole in vista; limiti come paragrafi, confronto simbolica/connessionista dopo pregi e limiti; via il collo di
# bottiglia; paradosso di Moravec con schema; rete della Monna Lisa, frame e ontologia animati; Wikidata con la Gioconda.
# 10/12/2026: via lo schema F8.4.4 (logica e controllo separati); via il meccanico, i frame e i conflitti tra regole (anche la domanda delle luci); backward anche con Antonio (risposta no);
# nodi delle reti disegnati; ontologia confrontata con la rete semantica; Wikidata e Google affiancati (FOTO in coppia).
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rendi import *
configura(modulo='Logica e IA simbolica')

ANIM = {
    'F8.4.1': anim_md(8, 'F8.4.1', 'f-catena', '0 0 960 540',
                      'Una casa smart con sette fatti e tre regole. Giro 1: fumo e caldo in cucina fanno scattare R1, Incendio(cucina); nel bagno solo fumo, R1 non scatta. Giro 2: Incendio(cucina) e Accanto(cucina, salotto) fanno scattare R2, Pericolo(salotto). Giro 3: Pericolo(salotto) e In(sara, salotto) fanno scattare R3, Avvisa(sara). Giro 4: niente di nuovo, il motore si ferma.'),
    'F8.4.3': anim_md(8, 'F8.4.3', 'f-backward', '0 0 960 540',
                      'La domanda Avvisa(sara) diventa, con R3, i sotto-obiettivi In(sara, Y) e Pericolo(Y). In(sara, salotto) è un fatto; Pericolo(salotto) diventa una domanda per R2: Accanto(cucina, salotto) è un fatto, Incendio(cucina) diventa una domanda per R1, e Fumo(cucina) e Caldo(cucina) sono fatti. Le risposte risalgono: sì, avvisa Sara. Poi la domanda Avvisa(antonio): Antonio è in camera, il bagno è accanto alla camera, nel bagno c’è fumo ma Caldo(bagno) non è un fatto e nessuna regola lo ricava: il no risale, Antonio non va avvisato.'),
    'F8.7.1': anim_md(8, 'F8.7.1', 'f-antispam', '0 0 960 460',
                      'Un filtro a regole e un filtro che ha imparato da mille email. L’email «Hai vinto un iPhone» la fermano tutti e due; «H4i v1nt0 un iPh0ne» solo il modello. Alla domanda «perché?» il filtro a regole mostra la regola, il modello solo un numero: 0,97 spam.'),
    'F8.3.1': anim_md(8, 'F8.3.1', 'f-rete', '0 0 960 540',
                      'Una rete semantica: Canarino è un Uccello, Squalo è un Pesce, Uccello e Pesce sono Animali, ognuno con le sue proprietà. I concetti sono disegnati: una zampa, un uccello, un pesce, un canarino giallo, uno squalo. Per sapere se il canarino ha le ali il sistema risale da Canarino a Uccello; per sapere se respira, fino ad Animale: è l’ereditarietà.'),
    'F8.3.3': anim_md(8, 'F8.3.3', 'f-rete2', '0 0 960 560',
                      'Una rete semantica sull’arte, con i nodi disegnati: Leonardo da Vinci dipinge la Monna Lisa, la Monna Lisa si trova al Louvre, il Louvre si trova a Parigi. Per sapere chi ha dipinto la Monna Lisa il sistema percorre all’indietro l’arco «dipinge»; per sapere in che città si trova segue due archi «si trova in» di fila. Ogni arco è un fatto con due argomenti.'),
    'F8.3.5': anim_md(8, 'F8.3.5', 'f-ontologia', '0 0 960 520',
                      'Un’ontologia della medicina: le classi Paziente, Malattia, Sintomo; le sottoclassi Malattia infettiva e Influenza, Tosse e Febbre; le relazioni è malato di e ha come sintomo; l’istanza Mario Rossi, malato di influenza, quindi di una malattia infettiva; l’assioma che nessuno è sano e malato della stessa malattia, che segnala come contraddizione «Mario Rossi è sano di influenza».'),
}
SCHEMI = {
    'F8.2.1': schema_js(8, 'F8.2.1', 's-famiglia', '0 0 960 460',
                        'Albero genealogico: Mario è genitore di Anna e Luigi, Luigi di Carla e Paolo. A destra i quattro fatti Genitore, la regola del nonno e, ricavati e non scritti, Nonno(mario, carla) e Nonno(mario, paolo).'),
    'F8.2.2': schema_js(8, 'F8.2.2', 's-anatomia8', '0 0 960 270',
                        'La regola Nonno(X, Z) ← Genitore(X, Y) ∧ Genitore(Y, Z): a sinistra la testa, la conclusione, una sola; la freccia si legge «se»; a destra il corpo, le due condizioni in AND.'),
    'F8.7.4': schema_js(8, 'F8.7.4', 's-moravec', '0 0 960 530',
                        'Sei abilità con due barre ciascuna, difficile per noi e difficile per un computer: calcolare, giocare a scacchi e dimostrare un teorema sono difficili per noi e facili per un computer; riconoscere un volto, camminare su un sentiero e piegare una maglietta il contrario. Sotto: vedere e muoversi li sappiamo fare da centinaia di milioni di anni, ragionare con i simboli da qualche decina di migliaia.'),
}
WIDGET = {}

IC = {
    'Fatti e regole': 'list',
    'Ricavare fatti che nessuno ha scritto': 'sparkles',
    'Il motore inferenziale': 'cog',
    'Il *forward chaining*': 'arrow-right',
    'Il *backward chaining*': 'undo-2',
    'Quale strategia': 'split',
    'Due modi di fare IA': 'scale',
    'Simbolica e connessionista a confronto': 'columns-2',
    'Il paradosso di Moravec': 'footprints',
    'I pregi delle regole': 'thumbs-up',
    'I limiti delle regole': 'thumbs-down',
    'Le reti semantiche': 'network',
    'Le ontologie': 'book-marked',
    'I grafi della conoscenza': 'globe',
}

# la copertina del libro di Simon (1965): copia locale dall'Internet Archive, il link porta alla pagina del libro
FOTO = {'box8.1': dict(chiave='local:assets/immagini/simon-1965.jpg|https://archive.org/details/shapeofautomatio00simo'),
        # la voce della Gioconda su Wikidata: schermata ritagliata (solo cinque righe), il link porta alla voce
        'F8.3.2': dict(modo='coppia', n=2, classe='schermate', chiave='local:assets/immagini/wikidata-gioconda.png|https://www.wikidata.org/wiki/Q12418'),
        'F8.3.6': dict(chiave='local:assets/immagini/google-gioconda.png|https://www.google.com/search?q=gioconda')}

if __name__ == '__main__':
    OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(QUI, '..')
    capitolo(8, dict(ANIM=ANIM, SCHEMI=SCHEMI, FOTO=FOTO, IC=IC, ESE=True, WIDGET=WIDGET, GSAP=True), OUT)
