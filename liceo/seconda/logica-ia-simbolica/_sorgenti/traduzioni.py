# Le carte dei due widget «scrivi tu» del 2.5: scrive il blocco del brainstorming e il codice JS dalle stesse righe.
# Uso: python traduzioni.py blocco.md blocco.js (poi si incollano: il .md nel brainstorming in fondo al 2.5, il .js in fondo a js_cap02_scene.js).
import json, sys
# (frase o formula, legenda, soluzione, spiegazione)
TRADUCI = [
 ('«Piove e fa freddo»', 'p = «piove», f = «fa freddo»', 'p ∧ f',
  '«e» è la congiunzione: la frase è vera solo se sono vere tutte e due.'),
 ('«Non piove, ma fa freddo»', 'p = «piove», f = «fa freddo»', '¬p ∧ f',
  '«ma» è un ∧ con una sfumatura di contrasto, che in logica si perde. Il «non» vale solo per «piove».'),
 ('«Né studio né ascolto musica»', 's = «studio», m = «ascolto musica»', '¬s ∧ ¬m',
  '«né… né…» vuol dire «non… e non…»: non studio e non ascolto musica.'),
 ('«Non è vero che studio e ascolto musica»', 's = «studio», m = «ascolto musica»', '¬(s ∧ m)',
  '«non è vero che» vale per tutta la frase: servono le parentesi. Senza, ¬s ∧ m direbbe «non studio e ascolto musica».'),
 ('«O prendi il bus o vai a piedi»', 'b = «prendi il bus», a = «vai a piedi»', 'b ⊕ a',
  '«o… o…» indica che si fa una cosa sola delle due: è lo XOR.'),
 ('«Esci solo se hai finito i compiti»', 'e = «esci», c = «hai finito i compiti»', 'e → c',
  '«p solo se q» è p → q: finire i compiti serve per uscire, ma non basta. c → e direbbe «se hai finito i compiti, esci».'),
 ('«Hai lo sconto se hai meno di 18 anni o sei studente»', 's = «hai lo sconto», m = «hai meno di 18 anni», t = «sei studente»', '(m ∨ t) → s',
  'la condizione, dopo il «se», è tutta «m o t»: le parentesi la tengono insieme. È un OR inclusivo: chi ha 16 anni ed è studente ha lo sconto.'),
 ('«Vado al mare, a meno che piova»', 'm = «vado al mare», p = «piove»', '¬p → m',
  '«a meno che piova» vuol dire «se non piove»: ¬p → m.'),
 ('«Se suona la sveglia e non è domenica, mi alzo»', 's = «suona la sveglia», d = «è domenica», a = «mi alzo»', '(s ∧ ¬d) → a',
  'la condizione è tutta «s e non d»: le parentesi la racchiudono, e la conclusione è a.'),
 ('«Se non studi, non passi la verifica»', 's = «studi», v = «passi la verifica»', '¬s → ¬v',
  'ogni «non» vale per la sua proposizione: ¬s nella condizione, ¬v nella conclusione. ¬(s → v) negherebbe tutta la regola.'),
 ('«Il telefono si sblocca se e solo se l’impronta è giusta»', 't = «il telefono si sblocca», i = «l’impronta è giusta»', 't ↔ i',
  '«se e solo se» è la doppia implicazione: l’impronta giusta basta e serve.'),
 ('«Esco anche se piove»', 'e = «esco», p = «piove»', 'e ∧ p',
  'come «ma», «anche se» afferma tutte e due le cose: esco, e piove. È un ∧.'),
]
LEGGI = [
 ('p ∧ ¬o', 'p = «piove», o = «prendo l’ombrello»', '«Piove e non prendo l’ombrello»',
  '∧ si legge «e», e il ¬ vale solo per o.'),
 ('¬(p ∧ f)', 'p = «piove», f = «fa freddo»', '«Non è vero che piove e fa freddo»',
  'il ¬ davanti alla parentesi nega tutto «piove e fa freddo»: si legge «non è vero che…». Va bene anche «non è vero che piove e insieme fa freddo».'),
 ('¬p ∧ ¬f', 'p = «piove», f = «fa freddo»', '«Né piove né fa freddo»',
  '«non p e non f» si dice, in italiano, «né… né…».'),
 ('s → v', 's = «studi», v = «passi la verifica»', '«Se studi, passi la verifica»',
  's è l’antecedente, quello dopo il «se»; v è il conseguente. Va bene anche «quando studi, passi la verifica».'),
 ('v → s', 's = «studi», v = «passi la verifica»', '«Passi la verifica solo se studi»',
  'p → q si legge anche «p solo se q»: studiare serve per passare la verifica. «Passi la verifica se studi» sarebbe s → v.'),
 ('b ⊕ a', 'b = «prendo il bus», a = «vado a piedi»', '«O prendo il bus o vado a piedi»',
  'lo XOR si dice «o… o…»: una cosa sola delle due. Va bene anche «prendo il bus oppure vado a piedi, ma non tutte e due».'),
 ('t ∨ d', 't = «hai la tessera», d = «hai un documento»', '«Hai la tessera o un documento, anche tutti e due»',
  'l’OR è inclusivo: basta una delle due, ma vanno bene anche tutte e due.'),
 ('¬p → m', 'p = «piove», m = «vado al mare»', '«Vado al mare, a meno che piova»',
  '«se non piove, vado al mare» va bene così com’è; si dice anche «vado al mare, a meno che piova».'),
 ('(a ∧ p) → u', 'a = «hai l’autorizzazione dei genitori», p = «hai il permesso della presidenza», u = «puoi uscire prima»', '«Se hai l’autorizzazione dei genitori e il permesso della presidenza, puoi uscire prima»',
  'la parentesi dice che la condizione è tutta «a e p»: servono tutte e due.'),
 ('t ↔ i', 't = «il telefono si sblocca», i = «l’impronta è giusta»', '«Il telefono si sblocca se e solo se l’impronta è giusta»',
  '↔ si legge «se e solo se»: vale nei due sensi. «Se l’impronta è giusta, il telefono si sblocca» è solo i → t.'),
 ('¬(s ∨ g)', 's = «guardo una serie», g = «gioco ai videogiochi»', '«Non è vero che guardo una serie o gioco ai videogiochi»',
  'il ¬ davanti alla parentesi nega tutto l’OR. «Non guardo una serie, oppure gioco ai videogiochi» sarebbe ¬s ∨ g, l’altra ¬s ∨ ¬g.'),
 ('p → ¬e', 'p = «piove», e = «esco»', '«Se piove, non esco»',
  'il ¬ vale solo per e, nella conclusione. Va bene anche «quando piove, non esco».'),
]


def md(titolo, intro, carte):
    r = ['> **[WIDGET]** *%s*' % titolo, '> ' + intro]
    for i, (t, l, s, sp) in enumerate(carte, 1):
        r.append('> %d. %s (%s) → **%s**. %s' % (i, t, l, s, sp[0].upper() + sp[1:]))
    return '\n'.join(r)


def js(nome, titolo, carte, formula, fine):
    righe = ['    { testo: %s, legenda: %s, sol: %s, spiega: %s }' % tuple(json.dumps(x, ensure_ascii=False) for x in c) for c in carte]
    return "  widgetScrivi(%s, %s, [\n%s\n  ], %s, %s);\n" % (
        json.dumps(nome), json.dumps(titolo, ensure_ascii=False), ',\n'.join(righe), 'true' if formula else 'false', json.dumps(fine, ensure_ascii=False))


if __name__ == '__main__':      # importato da slide_02.py solo per le carte
    assert len(TRADUCI) >= 10 and len(LEGGI) >= 10
    M = '\n\n'.join([
        '#### Prova tu: tradurre',
        'Formalizzare si impara facendolo, nelle due direzioni: dall’italiano alla formula e dalla formula all’italiano, cioè leggere a parole una formula.',
        md('Prova tu: dall’italiano alla formula', 'Dodici carte con una frase e la legenda delle lettere. Lo studente scrive la formula (con i tasti dei connettivi o con la tastiera) e la controlla: il widget la confronta con la soluzione riga per riga della tavola di verità, quindi va bene anche ogni formula equivalente. Se sbaglia può riprovare o vedere la soluzione.', TRADUCI),
        md('Prova tu: dalla formula all’italiano', 'Dodici carte con una formula e la legenda delle lettere. Lo studente scrive la frase in italiano, poi la confronta con la soluzione e la spiegazione e dice lui se la sua diceva la stessa cosa.', LEGGI)])
    J = ('\n  /* ===================== 2.5 · tradurre nelle due direzioni (carte generate da traduzioni.py) ===================== */\n'
         + js('traduci', 'Prova tu · dall’italiano alla formula', TRADUCI, True, 'Atomiche con la loro lettera, connettivi anche nascosti, parentesi dove servono.')
         + js('leggi', 'Prova tu · dalla formula all’italiano', LEGGI, False, 'Ogni connettivo ha il suo modo di dirlo in italiano; il ¬ davanti a una parentesi nega tutto ciò che c’è dentro.'))
    open(sys.argv[1], 'w', encoding='utf8').write(M)
    open(sys.argv[2], 'w', encoding='utf8').write(J)
    print(len(TRADUCI), len(LEGGI))
