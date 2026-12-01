# Capitolo 6 · I quantificatori — scelte della pagina (il testo è in testi/cap-06.md).
# Filo (07/11/2026): ∀ ed ∃ → tradurre le frasi con «tutti», «nessuno», «qualcuno» → negarle → più quantificatori nella
# stessa frase → ragionare: eliminare ∀ e introdurre ∃.
# 25/11/2026 (Patrick): via le lettere A, E, I, O, la colonna «Nel diagramma» (ora animazione F6.2.1), il quadrato delle
# opposizioni e «Tutti… non…»; ragazze al posto del compagno di banco; le quattro regole spiegate una per una con
# un'animazione ciascuna. Tutte le animazioni in GSAP come i cap. 4 e 5.
# 27/11/2026 (Patrick): via introduzione di ∀ ed eliminazione di ∃ (con F6.5.3 e F6.5.4).
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rendi import *
configura(modulo='Logica e IA simbolica')

ANIM = {
    'F6.1.1': anim_md(6, 'F6.1.1', 'f-controllore', '0 0 960 400',
                      'Un controllore e sei studenti, il terzo e il quinto senza giustificazione. Per «tutti hanno la giustificazione» si ferma al terzo: basta un controesempio, la frase è falsa. Per «qualcuno ha la giustificazione» si ferma al primo: basta un esempio, la frase è vera.'),
    'F6.2.1': anim_md(6, 'F6.2.1', 'f-forme', '0 0 960 460',
                      'Il cerchio degli studenti e quello dei promossi. Universale affermativa: il cerchio degli studenti sta dentro quello dei promossi. Universale negativa: il cerchio degli studenti e quello dei bocciati non si toccano. Particolare affermativa: i cerchi si sovrappongono e uno studente sta nella parte comune. Particolare negativa: uno studente sta fuori dal cerchio dei promossi.'),
    'F6.3.2': anim_md(6, 'F6.3.2', 'f-negare', '0 0 960 400',
                      'La formula «non per ogni x, Giustificato(x)»: la negazione salta dentro e il per ogni diventa esiste, «qualcuno non ce l’ha». Poi «non esiste x, Giustificato(x)»: la negazione salta dentro ed esiste diventa per ogni, «ognuno ne è senza».'),
    'F6.4.1': anim_md(6, 'F6.4.1', 'f-ragazze', '0 0 960 480',
                      'Tre ragazzi e tre ragazze. Con per ogni x esiste y, da ogni ragazzo parte una freccia verso una ragazza diversa: a ciascuno la sua. Con esiste y per ogni x, tutte le frecce vanno verso la stessa ragazza: una per tutti.'),
    'F6.5.1': anim_md(6, 'F6.5.1', 'f-istanza', '0 0 960 400',
                      'La regola «per ogni x, se x è abbonato entra gratis» e il fatto «Anna è abbonata». Primo passo: anna prende il posto di x (istanziazione universale). Secondo: con il modus ponens, Anna entra gratis. È ciò che fa un motore inferenziale.'),
    'F6.5.2': anim_md(6, 'F6.5.2', 'f-esiste', '0 0 960 390',
                      'Il fatto «Anna entra gratis». Al posto di anna si mette x e davanti esiste x: qualcuno entra gratis, giusto. Con per ogni x invece no: tutti entrano gratis non si ricava da un caso solo.'),
}
SCHEMI = {}
WIDGET = {}

IC = {
    'I due quantificatori': 'users',
    'Un controesempio, un esempio': 'search-check',
    'Variabili vincolate e libere': 'link-2',
    'Le forme categoriche': 'shapes',
    'Due parole che ingannano': 'triangle-alert',
    'Cambiare quantificatore': 'repeat',
    'Eliminare ∀: dalla regola al caso': 'arrow-down-to-dot',
    'Introdurre ∃: da un caso a «qualcuno»': 'user-check',
    'Le due regole dei quantificatori': 'list-checks',
}

FOTO = {}

if __name__ == '__main__':
    OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(QUI, '..')
    capitolo(6, dict(ANIM=ANIM, SCHEMI=SCHEMI, FOTO=FOTO, IC=IC, ESE=True, WIDGET=WIDGET, GSAP=True), OUT)
