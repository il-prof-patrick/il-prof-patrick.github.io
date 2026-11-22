# Disegni tolti dal capitolo 1 (18/11/2026) per il capitolo 3: tipizzazione (F1.5.1) e SQL injection (F1.6.1).
# Usano _blocco/_freccia di capitolo_01.py; vanno rinumerati F3.x.y quando il capitolo 3 si scrive.

def _cella(x, y, ling, codice, nota, evid=False):
    cl = 'nodo evid' if evid else 'nodo'
    return (f'<rect class="{cl}" x="{x}" y="{y}" width="262" height="116" rx="4"/>'
            f'<text class="t" x="{x + 131}" y="{y + 30}" font-weight="700" text-anchor="middle">{ling}</text>'
            f'<text class="t-s" x="{x + 131}" y="{y + 62}" text-anchor="middle">{codice}</text>'
            f'<text class="t-m" x="{x + 131}" y="{y + 92}" text-anchor="middle">{nota}</text>')


SVG_TIPI = ('      <svg viewBox="0 0 720 330" role="img" aria-label="Quadrato con due assi: quando si controllano i tipi (statica o dinamica) e quanto severamente (forte o debole). Statica e forte: Java. Dinamica e forte: Python. Statica e debole: C. Dinamica e debole: JavaScript.">'
            '<text class="t-eti" x="420" y="16" text-anchor="middle">quando si controllano i tipi</text>'
            '<text class="t" x="281" y="42" font-weight="700" text-anchor="middle">statica (prima)</text><text class="t" x="559" y="42" font-weight="700" text-anchor="middle">dinamica (durante)</text>'
            '<text class="t-eti" x="22" y="170" text-anchor="middle" transform="rotate(-90 22 170)">quanto severamente</text>'
            '<text class="t" x="138" y="116" text-anchor="end" font-weight="700">forte</text><text class="t" x="138" y="238" text-anchor="end" font-weight="700">debole</text>'
            + _cella(150, 54, 'Java', 'int x = "3";', 'errore: non compila')
            + _cella(428, 54, 'Python', '"3" + 5', 'TypeError', True)
            + _cella(150, 176, 'C', 'int x = 3.7;', 'accetta e memorizza 3')
            + _cella(428, 176, 'JavaScript', '"3" + 5', 'dà "35"')
            + '</svg>')

SVG_INIEZIONE = ('      <svg viewBox="0 0 720 262" role="img" aria-label="Una richiesta SQL che cerca un utente per nome. Se il campo contiene Anna, la richiesta cerca l’utente Anna. Se il campo contiene il testo scritto da un malintenzionato, apice, OR, apice 1 apice uguale apice 1, la condizione diventa sempre vera e la base di dati restituisce tutti gli utenti: il dato è diventato codice.">'
                 '<rect class="nodo" x="8" y="8" width="704" height="108" rx="4"/>'
                 '<text class="t-eti" x="24" y="34">1 · IL CAMPO CONTIENE UN NOME</text>'
                 '<text class="t-mono" x="24" y="66">SELECT * FROM utenti WHERE nome = \'<tspan class="t-b">Anna</tspan>\';</text>'
                 '<text class="t-m" x="24" y="98">la base di dati cerca l’utente che si chiama Anna</text>'
                 '<rect class="nodo guasto" x="8" y="132" width="704" height="122" rx="4"/>'
                 '<text class="t-eti" x="24" y="158">2 · IL CAMPO CONTIENE UN PEZZO DI ISTRUZIONE</text>'
                 '<text class="t-mono" x="24" y="190">SELECT * FROM utenti WHERE nome = \'<tspan class="t-e">\' OR \'1\'=\'1</tspan>\';</text>'
                 '<text class="t-e" x="24" y="222">«\'1\'=\'1\'» è sempre vera: la base di dati restituisce tutti gli utenti</text>'
                 '<text class="t-m" x="24" y="244">il dato scritto dall’utente è diventato codice</text>'
                 '</svg>')


