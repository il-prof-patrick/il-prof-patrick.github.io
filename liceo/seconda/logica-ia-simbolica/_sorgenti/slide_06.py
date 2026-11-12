# Slide di Presenta in aula · Capitolo 6 · I quantificatori
# Fatte il 07/11/2026 con le forme «schema geometrico» (scrittura-e-forma.md, parte 2), come i cap. 1–5: contenuto = quello del sito.
# Ogni paragrafo è un discorso: domanda → esempio o dimostrazione → nome (definizione formale) → domanda successiva.
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from slidelib import *
configura(modulo='Logica e IA simbolica')
c = Capitolo(6)
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(QUI, '..')

S = [
 c.COP('«Tutti» e «qualcuno» in formula'),

 # ------------------------------------------------ 6.1 · domanda: come si scrivono «tutti» e «qualcuno»?
 c.SEZ('6.1', '«Tutti hanno la giustificazione», «qualcuno ha dimenticato il libretto»: come si scrivono in formula?', 'users'),
 definizione('I quantificatori', 'Il **quantificatore universale ∀** e il **quantificatore esistenziale ∃**, messi davanti a una variabile x e a una formula, ne formano una nuova: **∀x P(x)** è vera se P(x) è vera **per ogni oggetto del dominio**; **∃x P(x)** è vera se lo è **per almeno un oggetto**.',
   [['users', '∀ «per ogni»: una A rovesciata, da *All*'], ['user-check', '∃ «esiste almeno un»: una E rovesciata, da *Exists* (Peano)']],
   parafrasi='∀x Giustificato(x): «per ogni x, x è giustificato». ∃x Giustificato(x): «esiste almeno un x tale che x è giustificato».'),
 dict(c.AN('F6.1.1', 'Il controllore'), msg='Per falsificare «tutti» basta **un controesempio**, per verificare «qualcuno» basta **un esempio**'),
 casi('Un grande AND, un grande OR', [
   caso('si', '∀ in un dominio finito', titolo='un grande AND', testo='«tutti ce l’hanno» = Anna ce l’ha **e** Bea ce l’ha **e** Carla ce l’ha…'),
   caso('si', '∃ in un dominio finito', titolo='un grande OR', testo='«qualcuno ce l’ha» = Anna **o** Bea **o** Carla…')]),
 definizione('Vincolata, libera, chiusa', 'Una variabile è **vincolata** se compare nel **campo d’azione** di un quantificatore sulla stessa variabile, **libera** altrimenti. Una formula **senza variabili libere** si dice **chiusa**.',
   [['lock', '∀x Giustificato(x): chiusa'], ['tag', 'Giustificato(anna): chiusa'], ['square-dashed', 'Giustificato(x): aperta']],
   parafrasi='Una formula chiusa è una **proposizione**: in un’interpretazione è vera o falsa.'),
 anatomia('Variabili vincolate e libere', '∀x Giustificato(x)', [
   ['∀x', 'Quantificatore', 'dice di quali oggetti si parla'],
   ['Giustificato(x)', 'Campo d’azione', 'la formula a cui si applica'],
   ['x', 'Variabile vincolata', 'sta nel campo d’azione di ∀x', 2]],
   msg='∀x Giustificato(x), pezzo per pezzo'),

 # ------------------------------------------------ 6.2 · domanda: come si traducono «tutti», «nessuno», «qualcuno»?
 c.SEZ('6.2', 'Tutti, nessuno, qualcuno: in quanti modi si possono collegare due classi?', 'shapes'),
 definizione('Le forme categoriche', 'Le **forme categoriche** sono le quattro forme di proposizione che collegano **due classi** con un quantificatore: **universali** o **particolari**, **affermative** o **negative**. Si indicano con le lettere A, E, I, O.',
   [['history', 'Risalgono ad Aristotele'], ['shapes', 'Quasi tutte le frasi con «tutti», «nessuno», «qualcuno» seguono una delle quattro']],
   parafrasi='«Tutti gli studenti sono promossi» è universale e affermativa, «qualche studente non è promosso» è particolare e negativa.'),
 {'tipo': 'tabella', 'titolo': 'Le quattro forme', 'fissa': 2, 'righe': [
   ['Forma', 'Frase', 'Formula', 'Nel diagramma'],
   ['**A** universale affermativa', '«Tutti gli studenti sono promossi»', '∀x(Studente(x) → Promosso(x))', 'studenti dentro promossi'],
   ['**E** universale negativa', '«Nessuno studente è bocciato»', '∀x(Studente(x) → ¬Bocciato(x))', 'i cerchi non si toccano'],
   ['**I** particolare affermativa', '«Qualche studente è promosso»', '∃x(Studente(x) ∧ Promosso(x))', 'almeno un punto in comune'],
   ['**O** particolare negativa', '«Qualche studente non è promosso»', '∃x(Studente(x) ∧ ¬Promosso(x))', 'uno studente fuori dai promossi']]},
 casi('∀ va con →, ∃ va con ∧', [
   caso('si', '∀ con →', titolo='∀x(Studente(x) → …)', testo='«**se** qualcosa è uno studente, allora…»: non pretende che tutto il dominio sia fatto di studenti'),
   caso('si', '∃ con ∧', titolo='∃x(Studente(x) ∧ …)', testo='«c’è qualcosa che è uno studente **e**…»')],
   msg='La regola pratica per tradurre'),
 casi('Due parole che ingannano', [
   caso('forse', '«Solo gli abbonati entrano gratis»', titolo='∀x(EntraGratis(x) → Abbonato(x))', testo='la freccia al contrario: essere abbonato è condizione **necessaria**, come nel capitolo 4'),
   caso('forse', '«Nessuno studente è bocciato»', titolo='¬∃x(Studente(x) ∧ Bocciato(x))', testo='«non esiste uno studente bocciato»: come ∀x(Studente(x) → ¬Bocciato(x))')],
   occhiello='Esempio'),
 c.ERR(0),
 c.ERR(1),

 # ------------------------------------------------ 6.3 · domanda: qual è il contrario di «tutti»?
 c.SEZ('6.3', 'Il contrario di «tutti hanno lo smartphone» è «nessuno ha lo smartphone»?', 'repeat'),
 c.DOM(0),
 casi('Negare un quantificatore', [
   caso('si', '«Non tutti» = «qualcuno no»', titolo='¬∀x P(x) ≡ ∃x ¬P(x)', testo='«non tutti hanno la giustificazione» = «qualcuno non ce l’ha»'),
   caso('si', '«Nessuno» = «ognuno no»', titolo='¬∃x P(x) ≡ ∀x ¬P(x)', testo='«nessuno ha la giustificazione» = «ognuno ne è senza»')],
   msg='Si **cambia quantificatore** e si **sposta la negazione dentro**',
   riga='Sono le leggi di De Morgan del capitolo 3, allargate a tutto il dominio: ∀ è un grande AND, ∃ un grande OR.'),
 {'tipo': 'linea', 'titolo': 'Il quadrato delle opposizioni', 'occhiello': 'Nella storia', 'punti': [
   ['Aristotele', 'l’inventore del sillogismo studia come le forme A, E, I, O si oppongono'],
   ['Apuleio e Boezio', 'nella tarda antichità le dispongono ai quattro angoli di un quadrato'],
   ['Dal Medioevo', 'il quadrato delle opposizioni si studia nelle scuole, per secoli']]},
 definizione('Contraddittorie e contrarie', 'Due proposizioni sono **contraddittorie** se una è vera **esattamente quando** l’altra è falsa; sono **contrarie** se **non possono essere vere insieme**, ma possono essere **false insieme**.',
   [['circle-slash', 'Contraddittorie: come una frase e la sua negazione'], ['users', 'Contrarie: «tutti» e «nessuno» sono false se ce l’ha metà della classe']],
   parafrasi='Di due contraddittorie ne è vera sempre una e una sola; due contrarie si escludono, ma possono sbagliare tutte e due.'),
 dict(c.SC('F6.3.1', 'Il quadrato delle opposizioni'), msg='Le diagonali sono contraddittorie, il lato in alto unisce due contrarie'),
 bivio('Tutti… non…', '«**Tutti** gli studenti **non** hanno fatto i compiti»', [
   nd('Nessuno li ha fatti', '∀x ¬Compiti(x)', 'circle-x'),
   nd('Non tutti li hanno fatti', '¬∀x Compiti(x): qualcuno sì e qualcuno no', 'circle-help')],
   msg='L’ambiguità del capitolo 1: la formula costringe a scegliere'),
 c.DOM(1),

 # ------------------------------------------------ 6.4 · domanda: l'ordine dei quantificatori conta?
 c.SEZ('6.4', '«Ognuno ha un compagno di banco», «c’è un professore che conosce tutti»: se i quantificatori sono due, l’ordine conta?', 'arrow-left-right'),
 casi('L’ordine dei quantificatori', [
   caso('si', 'Ognuno ha il suo', titolo='∀x ∃y CompagnoDiBanco(y, x)', testo='per ogni studente esiste un compagno di banco'),
   caso('forse', 'Uno solo per tutti', titolo='∃y ∀x CompagnoDiBanco(y, x)', testo='esiste uno studente compagno di banco di tutti')],
   msg='**L’ordine dei quantificatori cambia il significato**'),
 c.DOM(2),
 c.AN('F6.4.1', 'Ognuno ha il suo compagno di banco'),
 c.ERR(2),

 # ------------------------------------------------ 6.5 · domanda: ora il ragionamento di Anna si può dimostrare?
 c.SEZ('6.5', '«Tutti gli abbonati entrano gratis; Anna è abbonata»: ora si può dimostrare che Anna entra gratis?', 'arrow-down-to-dot'),
 c.AN('F6.5.1', 'Dalla regola al caso'),
 definizione('L’istanziazione universale', 'L’**istanziazione universale** (o eliminazione di ∀) è la regola di inferenza che da **∀x P(x)** permette di ricavare **P(c)** per **qualunque costante c**.',
   [['users', 'Se vale per tutti…'], ['user', '…vale anche per ciascuno']],
   parafrasi='Da «per ogni x, se x è abbonato entra gratis» si passa a «se Anna è abbonata, Anna entra gratis»: con lei si dimostra finalmente il sillogismo di Socrate.'),
 {'tipo': 'tabella', 'titolo': 'Le quattro regole dei quantificatori', 'msg': '**La sostituzione della variabile è il cuore dei motori inferenziali** (capitolo 8) e di DLV (capitolo 9)', 'righe': [
   ['Regola', 'Che cosa permette', 'Esempio'],
   ['**eliminazione di ∀** (istanziazione universale)', 'da «vale per ogni x» a «vale per questo oggetto»', 'da ∀x(Uomo(x) → Mortale(x)) a Uomo(socrate) → Mortale(socrate)'],
   ['**introduzione di ∃** (generalizzazione esistenziale)', 'da «vale per questo oggetto» a «esiste qualcuno per cui vale»', 'da EntraGratis(anna) a ∃x EntraGratis(x)'],
   ['**introduzione di ∀**', 'dimostrata per un x **qualsiasi**, vale per tutti', '«preso un triangolo qualsiasi, la somma degli angoli è 180°»'],
   ['**eliminazione di ∃**', 'se esiste qualcuno con una proprietà, gli si dà un nome nuovo', 'da ∃x HaDimenticatoIlLibretto(x): «chiamiamolo c»']]},
]

BREVE = {'6.1': '∀ ed ∃', '6.2': 'Tradurre', '6.3': 'Negare i quantificatori', '6.4': 'Più quantificatori', '6.5': 'Ragionare con i quantificatori'}
sez = None
for s in S:
    if s['tipo'] == 'sezione': sez = s['num']; continue
    if sez and s['tipo'] not in ('domanda', 'errore', 'copertina'):
        s['occhiello'] = sez + ' · ' + s.get('occhiello', BREVE[sez])

if __name__ == '__main__':
    c.scrivi(OUT, S, stile='schema')
