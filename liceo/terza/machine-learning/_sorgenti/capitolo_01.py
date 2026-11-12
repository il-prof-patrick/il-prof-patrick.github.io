# Capitolo 1 · Che cos’è il machine learning e come impara — scelte della pagina (il testo è quello del brainstorming).
# Filo: un programma che migliora con l'esperienza → perché non bastano le regole scritte a mano → quando conviene
# → i tre modi di imparare (supervisionato, non supervisionato, per rinforzo) → riconoscere quale serve → le fasi dai dati al modello in uso.
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rendi import *
configura(modulo='Machine learning')

ANIM = {
    'F1.2.1': anim_md(1, 'F1.2.1', 'f-regole', '0 0 720 360',
                      'Al centro un computer. Nel sistema a regole entrano i dati e le regole scritte da una persona, ed esce la risposta; a ogni eccezione la persona aggiunge una riga. Nel machine learning entrano i dati insieme alle risposte giuste ed esce il modello, che poi risponde su un caso nuovo: «non vola (91%)».'),
    'F1.5.1': anim_md(1, 'F1.5.1', 'f-confine', '0 0 720 360',
                      'Piano con le ore di studio in orizzontale e le ore di sonno in verticale: venti studenti, punti verdi per chi ha superato la verifica e rossi per chi no. L’algoritmo prova due rette, poi trova quella che separa meglio i colori; uno studente nuovo cade nella regione verde e il modello predice «verifica superata».'),
    'F1.5.2': anim_md(1, 'F1.5.2', 'f-retta', '0 0 720 360',
                      'Piano con le ore di studio in orizzontale e il voto in verticale: venti studenti come punti grigi. L’algoritmo prova una retta orizzontale e una troppo ripida, con le distanze dei punti dalla retta; poi trova la retta che passa più vicino ai punti. Uno studente nuovo ha studiato 3 ore: sulla retta si legge il voto previsto, 6,3.'),
    'F1.6.1': anim_md(1, 'F1.6.1', 'f-gruppi', '0 0 720 360',
                      'Sessanta ascoltatori come punti grigi in un piano: ore di ascolto al giorno e canzoni diverse in un mese. L’algoritmo li divide in tre gruppi; una persona dà un nome a ogni gruppo.'),
    'F1.7.1': anim_md(1, 'F1.7.1', 'f-labirinto', '0 0 720 360',
                      'A sinistra un labirinto di sedici caselle con un robot, una buca e un’uscita; a destra il ciclo agente, azione, ambiente, ricompensa e il tabellone del punteggio. Ogni mossa vale −1, la buca −10, l’uscita +10, e il punteggio di ogni mossa compare nella casella. Primo tentativo: tre mosse e la buca, risultato −12. Secondo: otto mosse fino all’uscita, risultato +3. Dopo duecento tentativi il robot va per la strada più corta, sei mosse, risultato +5.'),
}

SCHEMI = {
    'F1.1.1': dict(html=tab([
        ['', 'Compito T', 'Esperienza E', 'Prestazione P'],
        ['<b>Tastiera del telefono</b>', 'proporre la parola successiva', 'i messaggi che hai scritto', 'quante volte scegli la parola proposta'],
        ['<b>Filtro antispam</b>', 'decidere se una mail è spam', 'le mail che gli utenti hanno segnalato', 'percentuale di mail classificate bene'],
        ['<b>Programma di dama</b>', 'giocare a dama', 'le partite giocate', 'percentuale di partite vinte']])),
    'F1.8.1': schema_js(1, 'F1.8.1', 's-albero', '0 0 720 350',
                        'Albero con due domande. Gli esempi hanno la risposta giusta? Se sì è apprendimento supervisionato: classificazione se la risposta è una categoria (filtro antispam), regressione se è un numero (prezzo di una casa). Se no: c’è un agente che agisce e riceve ricompense? Se sì è apprendimento per rinforzo (robot nel labirinto), se no è apprendimento non supervisionato (gruppi di ascoltatori).'),
    'F1.9.1': dict(id='d-pipeline', titolo='Le sei fasi della pipeline'),     # disegno: _brainstorming/disegni/machine-learning/pipeline.svg
}
WIDGET = {'F1.3.1': 'regoleoml', 'F1.8.2': 'tipoml'}

FOTO = {}

if __name__ == '__main__':
    OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(QUI, '..')
    capitolo(1, dict(ANIM=ANIM, SCHEMI=SCHEMI, FOTO=FOTO, ESE=True, IC={'Classificazione': 'shapes', 'Regressione': 'trending-up'}, WIDGET=WIDGET), OUT)
