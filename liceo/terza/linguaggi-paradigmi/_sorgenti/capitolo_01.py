# Capitolo 1 · I linguaggi di programmazione — scelte della pagina (il testo è quello di testi/cap-01.md).
# Filo: i linguaggi stanno tra le persone e la macchina → il gradino più basso (macchina, assembly) → si sale di livello
# → come si traduce (compilatore, interprete) → quando si controllano i tipi → a che scopo serve un linguaggio → lo stesso programma in tre linguaggi.
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rendi import *
configura(modulo='Linguaggi e paradigmi')

ANIM = {
    'F1.4.1': anim_md(1, 'F1.4.1', 'f-compila', '0 0 720 350',
                      'Lo stesso programma di cinque righe, con un errore alla riga 4, passato a un compilatore e a un interprete. Il compilatore legge tutto, trova l’errore e non produce nessun eseguibile. L’interprete esegue le righe 1, 2 e 3 e si ferma alla riga 4. Dopo la correzione i due danno lo stesso risultato, ma l’eseguibile del compilatore gira anche senza compilatore, mentre l’interprete serve a ogni esecuzione.'),
    'F1.5.2': anim_md(1, 'F1.5.2', 'f-tipi', '0 0 720 330',
                      'Un testo usato dove serve un numero in tre linguaggi. Java blocca l’errore prima dell’esecuzione. Python stampa «Inizio» e poi si ferma con un TypeError. JavaScript converte il numero in testo e stampa 35 senza errori.'),
}


def _riga(y, nome, gen, ling, evid=False):
    cl = 'nodo evid' if evid else 'nodo'
    return (f'<rect class="{cl}" x="20" y="{y}" width="440" height="50" rx="4"/>'
            f'<text class="t" x="38" y="{y + 22}" font-weight="700" text-anchor="start">{nome}</text>'
            f'<text class="t-s" x="38" y="{y + 39}" text-anchor="start">{gen}</text>'
            f'<text class="t" x="220" y="{y + 31}" text-anchor="start">{ling}</text>')


SVG_SCALA = ('      <svg viewBox="0 0 720 330" role="img" aria-label="Scala dei livelli, dal più alto al più basso: altissimo (SQL), alto (Python, Java), medio (C), basso (assembly), linguaggio macchina. Una freccia indica che salendo ci si avvicina alle persone e scendendo alla macchina.">'
             + _riga(14, 'altissimo', '4GL', 'SQL')
             + _riga(76, 'alto', '3GL', 'Python, Java', True)
             + _riga(138, 'medio', '', 'C')
             + _riga(200, 'basso', '2GL', 'assembly')
             + _riga(262, 'macchina', '1GL', 'linguaggio macchina: solo 0 e 1')
             + '<path class="lin" d="M690 14 V316"/><polygon points="690,6 683,20 697,20" fill="var(--ink-muted)"/><polygon points="690,324 683,310 697,310" fill="var(--ink-muted)"/>'
             + '<text class="t-m" x="672" y="34" text-anchor="end">più vicino</text><text class="t-m" x="672" y="52" text-anchor="end">alle persone</text>'
             + '<text class="t-m" x="672" y="292" text-anchor="end">più vicino</text><text class="t-m" x="672" y="310" text-anchor="end">alla macchina</text>'
             + '</svg>')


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

PY = '''def somma(n):
    s = 0
    for i in range(1, n + 1):
        s += i
    return s

print(somma(10))'''
C = '''#include <stdio.h>

int somma(int n) {
    int s = 0;
    for (int i = 1; i <= n; i++) {
        s += i;
    }
    return s;
}

int main(void) {
    printf("%d\\n", somma(10));
    return 0;
}'''
JAVA = '''public class Somma {
    static int somma(int n) {
        int s = 0;
        for (int i = 1; i <= n; i++) {
            s += i;
        }
        return s;
    }

    public static void main(String[] args) {
        System.out.println(somma(10));
    }
}'''


def tre_codici():
    h = '<div class="tre-codici">'
    for nome, lingua, righe, cod in (('Python', 'python', '6 righe', PY), ('C', 'c', '12 righe', C), ('Java', 'java', '12 righe', JAVA)):
        h += f'<div><p class="etich"><b>{nome}</b><span>{righe}</span></p><pre class="codice"><code>{evidenzia_codice(lingua, cod)}</code></pre></div>'
    return '<div class="fuori-file">' + h + '</div></div>'


# ---------------------------------------------------------------- disegni aggiunti il 17/11/2026 (F1.2.2, F1.4.2, F1.6.1)
def _freccia(x1, x2, y, testo=''):
    """Linea orizzontale con la punta in x2; `testo` (facoltativo) sopra la linea."""
    h = f'<path class="lin" d="M{x1} {y} H{x2 - 8}"/><polygon points="{x2},{y} {x2 - 9},{y - 5} {x2 - 9},{y + 5}" fill="var(--ink-muted)"/>'
    if testo: h += f'<text class="t-m" x="{(x1 + x2) / 2:.0f}" y="{y - 8}" text-anchor="middle">{testo}</text>'
    return h


def _blocco(x, y, w, h, testo, evid=False, guasto=False):
    cl = 'nodo guasto' if guasto else ('nodo evid' if evid else 'nodo')
    righe = testo.split('|')            # «a|b» = due righe
    t = ''.join(f'<text class="t" x="{x + w / 2:.0f}" y="{y + h / 2 + 5 + (k - (len(righe) - 1) / 2) * 17:.0f}" text-anchor="middle">{r}</text>' for k, r in enumerate(righe))
    return f'<rect class="{cl}" x="{x}" y="{y}" width="{w}" height="{h}" rx="4"/>' + t


def _campi():
    """I sei campi dell'istruzione RISC-V `add x5, x6, x7` (32 bit): 7 + 5 + 5 + 3 + 5 + 7."""
    campi = [('funct7', '0000000', 7, 'variante', False), ('rs2', '00111', 5, 'x7|2° addendo', True), ('rs1', '00110', 5, 'x6|1° addendo', True),
             ('funct3', '000', 3, 'variante', False), ('rd', '00101', 5, 'x5|risultato', True), ('opcode', '0110011', 7, 'istruzione|tra registri', False)]
    u = 680 / 32
    h, x = '', 20.0
    for nome, bit, n, senso, ev in campi:
        w = n * u
        h += (f'<text class="t-eti" x="{x + w / 2:.0f}" y="72" text-anchor="middle">{nome}</text>'
              f'<rect class="{"nodo evid" if ev else "nodo"}" x="{x:.0f}" y="82" width="{w:.0f}" height="48"/>'
              f'<text class="t-mono" x="{x + w / 2:.0f}" y="112" text-anchor="middle">{bit}</text>'
              + ''.join(f'<text class="{"t" if k == 0 and "|" in senso and senso[0] == "x" else "t-m"}" x="{x + w / 2:.0f}" y="{154 + 18 * k}" text-anchor="middle">{r}</text>' for k, r in enumerate(senso.split('|'))))
        x += w
    return h


SVG_CAMPI = ('      <svg viewBox="0 0 720 240" role="img" aria-label="L’istruzione add x5, x6, x7 in linguaggio macchina RISC-V: 32 bit divisi in sei campi. Da sinistra: funct7 0000000, rs2 00111 (il registro x7), rs1 00110 (il registro x6), funct3 000, rd 00101 (il registro x5) e opcode 0110011.">'
             '<text class="t-mono" x="360" y="30" text-anchor="middle">add x5, x6, x7</text>'
             '<text class="t-m" x="360" y="52" text-anchor="middle">somma i registri x6 e x7 e metti il risultato in x5</text>'
             + _campi()
             + '<path class="lin" d="M20 196 V204 H700 V196"/><text class="t-eti" x="360" y="226" text-anchor="middle">32 BIT</text>'
             + '</svg>')


def _corsia(y, nome, passi, salto=None):
    """Una corsia: `passi` = [(colonna 0-4, testo, evidenziato)], frecce tra colonne vicine; `salto` = (da, a, testo) per una freccia lunga."""
    X = lambda c: 21 + c * 140
    h = f'<text class="t-b" x="21" y="{y + 12}">{nome}</text>'
    for c, t, ev in passi: h += _blocco(X(c), y + 22, 118, 44, t, ev)
    for (c1, _, _), (c2, _, _) in zip(passi, passi[1:]):
        if c2 == c1 + 1: h += _freccia(X(c1) + 118, X(c2), y + 44)
    if salto: h += _freccia(X(salto[0]) + 118, X(salto[1]), y + 44, salto[2])
    return h


SVG_STRADE = ('      <svg viewBox="0 0 720 330" role="img" aria-label="Tre strade dal codice sorgente alla CPU. Compilato (C): il compilatore produce un eseguibile che gira da solo sulla CPU. Interpretato (uno script della shell): l’interprete legge ed esegue le istruzioni una alla volta. Misto (Java, Python): il compilatore produce il bytecode, che una macchina virtuale esegue sulla CPU.">'
              + _corsia(8, 'Compilato · C', [(0, 'codice sorgente', False), (1, 'compilatore', True), (2, 'eseguibile', False), (4, 'CPU', False)], (2, 4, 'gira da solo'))
              + _corsia(118, 'Interpretato · uno script della shell', [(0, 'codice sorgente', False), (1, 'interprete', True), (4, 'CPU', False)], (1, 4, 'traduce ed esegue riga per riga'))
              + _corsia(228, 'Misto · Java, Python', [(0, 'codice sorgente', False), (1, 'compilatore', True), (2, 'bytecode', False), (3, 'macchina|virtuale', True), (4, 'CPU', False)])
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


SCHEMI = {
    'F1.1.1': dict(html=forma('Problema|ordina questa lista', 'si descrive', 'Algoritmo|i passi da fare', 'si scrive', 'Programma|in un linguaggio', 'si traduce',
                              'Istruzioni macchina|sommare, spostare, confrontare')),
    'F1.2.2': dict(titolo='Dentro l’istruzione di 32 bit', svg=SVG_CAMPI, id='s-campi'),
    'F1.4.2': dict(titolo='Tre strade dal sorgente alla CPU', svg=SVG_STRADE, id='s-strade'),
    'F1.6.1': dict(titolo='Quando i dati diventano codice', svg=SVG_INIEZIONE, id='s-iniezione'),
    'F1.2.1': dict(titolo='La stessa somma in tre forme', id='s-tre-forme', svg='<div class="fuori-file">' + tab([
        ['Forma', 'Come si scrive', 'Che cosa dice'],
        ['<b>Python</b> (alto livello)', '<code>z = x + y</code>', 'somma x e y e metti il risultato in z'],
        ['<b>Assembly</b> RISC-V', '<code>add x5, x6, x7</code>', 'somma i registri x6 e x7 e metti il risultato nel registro x5'],
        ['<b>Linguaggio macchina</b> RISC-V (32 bit)', '<code>0000000 00111 00110 000 00101 0110011</code>',
         'i campi, da sinistra: <i>funct7</i>, <i>rs2</i> (x7), <i>rs1</i> (x6), <i>funct3</i>, <i>rd</i> (x5), <i>opcode</i>'],
        ['<b>x86</b> (un’altra CPU)', '<code>add eax, ebx</code> → <code>01 D8</code>', 'la stessa operazione, con un’altra codifica']]) + '</div>'),
    'F1.3.1': dict(titolo='La scala dei livelli', svg=SVG_SCALA, id='s-scala'),
    'F1.5.1': dict(titolo='Le due domande sui tipi', svg=SVG_TIPI, id='s-tipi'),
    'F1.7.1': dict(titolo='Somma da 1 a n in tre linguaggi', svg=tre_codici(), id='s-somma'),
}
WIDGET = {}
FOTO = {}

if __name__ == '__main__':
    OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(QUI, '..')
    capitolo(1, dict(ANIM=ANIM, SCHEMI=SCHEMI, FOTO=FOTO, ESE=True, IC={'Statica e dinamica': 'clock', 'Forte e debole': 'shield-check'}, WIDGET=WIDGET), OUT)
