# Capitolo 8 · Sistemi a regole e sistemi esperti — scelte della pagina (il testo è quello del brainstorming).
# Nato il 07/11/2026 dai vecchi capitoli 7 e 8 e dai vecchi 9.1–9.3. Filo: l'idea (pensare è manipolare simboli) →
# rappresentare la conoscenza con la logica (fatti, regole, Horn) → con strutture (reti, frame, ontologie) → ragionare
# (il motore: in avanti e all'indietro) → mettere tutto insieme (sistemi esperti) → cercare (alberi, scacchi) → pregi e limiti.
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rendi import *
configura(modulo='Logica e IA simbolica')

ANIM = {
    'F8.3.1': anim_md(8, 'F8.3.1', 'f-rete', '0 0 720 370',
                      'Una rete semantica: Canarino è un Uccello, Squalo è un Pesce, Uccello e Pesce sono Animali, ognuno con le sue proprietà. Per sapere se il canarino ha le ali il sistema risale da Canarino a Uccello; per sapere se respira, fino ad Animale: è l’ereditarietà.'),
    'F8.4.1': anim_md(8, 'F8.4.1', 'f-nonni', '0 0 720 320',
                      'Quattro fatti Genitore e la regola del nonno. La regola scatta con mario, luigi e carla, poi con mario, luigi e paolo; con anna non scatta. Al secondo giro non si aggiunge niente e il motore si ferma.'),
    'F8.4.3': anim_md(8, 'F8.4.3', 'f-backward', '0 0 720 340',
                      'La domanda Nonno(mario, carla) diventa due sotto-obiettivi. Con Y = anna il secondo fallisce; si torna indietro e si prova Y = luigi: Genitore(mario, luigi) e Genitore(luigi, carla) sono fatti, quindi la risposta è sì.'),
    'F8.6.2': anim_md(8, 'F8.6.2', 'f-tris', '0 0 720 320',
                      'Una partita a tris a metà: la X ha quattro mosse possibili, la O tre risposte per ciascuna. I punteggi delle posizioni risalgono verso la radice e il computer sceglie la mossa che vince subito. Nel tris si esplora tutto l’albero, negli scacchi no.'),
    'F8.7.1': anim_md(8, 'F8.7.1', 'f-antispam', '0 0 720 350',
                      'Un filtro a regole e un filtro che ha imparato da mille email. L’email «Hai vinto un iPhone» la fermano tutti e due; «H4i v1nt0 un iPh0ne» solo il modello. Alla domanda «perché?» il filtro a regole mostra la regola, il modello solo un numero: 0,97 spam.'),
}
SCHEMI = {
    'F8.1.3': schema_js(8, 'F8.1.3', 's-linea', '0 0 720 180',
                        'Linea del tempo: 1956 Dartmouth, nasce l’espressione intelligenza artificiale; 1956 Logic Theorist, dimostra teoremi di logica; 1957 General Problem Solver, risolve problemi con sotto-obiettivi; 1970 SHRDLU, capisce comandi nel mondo dei blocchi.'),
    'F8.2.1': schema_js(8, 'F8.2.1', 's-famiglia', '0 0 720 360',
                        'Albero genealogico: Mario è genitore di Anna e Luigi, Luigi di Carla e Paolo. A destra i quattro fatti Genitore, la regola del nonno e, ricavati e non scritti, Nonno(mario, carla) e Nonno(mario, paolo).'),
    'F8.2.2': schema_js(8, 'F8.2.2', 's-horn', '0 0 720 270',
                        'La regola Nonno(X, Z) ← Genitore(X, Y) ∧ Genitore(Y, Z): a sinistra la testa, una sola conclusione; a destra il corpo, le condizioni in AND. Sono di Horn «Luce ← Sera ∧ Buio» e il fatto Genitore(mario, luigi); non lo è una regola con due conclusioni in OR.'),
    'F8.2.3': schema_js(8, 'F8.2.3', 's-risoluzione', '0 0 720 270',
                        'Da «piove o nevica» e «non nevica o fa freddo», nevica e non nevica si cancellano: resta «piove o fa freddo».'),
    'F8.4.2': dict(html=forma('riconoscimento|quali regole possono scattare?', 'più di una?', 'scelta|priorità, la più specifica, il fatto più recente', 'scatta', 'esecuzione|la conclusione è un fatto nuovo: si ricomincia')),
    'F8.4.4': schema_js(8, 'F8.4.4', 's-motore', '0 0 720 300',
                        'Un motore inferenziale, disegnato come un ingranaggio, con inserita la base di conoscenza della casa smart; in attesa quelle della famiglia e dei guasti dello scooter. Si possono scambiare senza toccare il motore.'),
    'F8.5.1': schema_js(8, 'F8.5.1', 's-esperto', '0 0 720 370',
                        'Le cinque parti di un sistema esperto: al centro il motore inferenziale, sopra la base di conoscenza, a destra la memoria di lavoro, a sinistra l’interfaccia con l’utente, sotto il modulo di spiegazione che risponde a «perché?» e «come?».'),
    'F8.5.3': dict(html=forma('il medico|«di solito, se la febbre è alta e il batterio ha una certa forma, sospetto uno streptococco»', 'l’ingegnere della conoscenza', 'la regola|SE febbre alta E batterio rotondo in catenelle ALLORA streptococco (certezza 0,7)')),
    'F8.6.1': schema_js(8, 'F8.6.1', 's-chiavi', '0 0 720 310',
                        'Due alberi uguali: casa, tre stanze, due mobili per stanza. In profondità si visitano la cucina e tutti i suoi mobili, poi la camera e così via; in ampiezza prima tutte le stanze, poi tutti i mobili.'),
    'F8.7.2': schema_js(8, 'F8.7.2', 's-scatole', '0 0 720 300',
                        'La domanda «concedo il prestito a Mario?» entra in due scatole. Nella scatola trasparente si vede la regola che scatta e la risposta è «no, per questa regola»; dalla scatola nera esce solo «no (91%)».'),
    'F8.7.3': schema_js(8, 'F8.7.3', 's-imbuto', '0 0 720 330',
                        'Un imbuto: sopra la conoscenza di un medico esperto, libri, casi, esperienza, intuizioni; nel collo stretto l’ingegnere della conoscenza; sotto escono poche gocce, 3 regole al giorno.'),
}
WIDGET = {'F8.5.2': 'scooter'}

IC = {
    'Pensare è manipolare simboli': 'brain',
    'Mondi piccoli': 'box',
    'Fatti e regole': 'list',
    'Ricavare fatti che nessuno ha scritto': 'sparkles',
    'Le clausole di Horn': 'arrow-left',
    'La risoluzione': 'scissors',
    'Le reti semantiche': 'network',
    'I frame': 'square-pen',
    'Le ontologie': 'book-marked',
    'I grafi della conoscenza': 'globe',
    'Il motore inferenziale': 'cog',
    'Il *forward chaining*': 'arrow-right',
    'Il *backward chaining*': 'undo-2',
    'Quale strategia, e perché logica e controllo sono separati': 'split',
    "Che cos'è un sistema esperto": 'stethoscope',
    "Dall'esperto alla regola": 'user-pen',
    'Due ordini di ricerca': 'git-fork',
    'I giochi: lo spazio degli stati': 'gamepad-2',
    'Due modi di fare IA': 'scale',
    'I pregi delle regole': 'thumbs-up',
    'I limiti delle regole': 'thumbs-down',
}

FOTO = {}

if __name__ == '__main__':
    OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(QUI, '..')
    capitolo(8, dict(ANIM=ANIM, SCHEMI=SCHEMI, FOTO=FOTO, IC=IC, ESE=True, WIDGET=WIDGET), OUT)
