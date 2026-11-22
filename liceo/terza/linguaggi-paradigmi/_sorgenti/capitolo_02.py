# Capitolo 2 · Dal programma all'esecuzione — scelte della pagina (il testo è quello di testi/cap-02.md).
# Filo: il traduttore capisce il programma per fasi (e trova gli errori) → collegamento e caricamento: dal file al processo
# → la memoria del processo (stack e heap) → lo stesso programma in C, Java e Python.
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rendi import *
configura(modulo='Python e linguaggi di programmazione')

ANIM = {
    'F2.1.1': anim_md(2, 'F2.1.1', 'f-fasi', '0 0 720 360',
                      'Una riga, z = x + y * 2, attraversa le quattro fasi della traduzione. Analisi lessicale: il testo è spezzato in sette token. Analisi sintattica: i token diventano un albero, con la moltiplicazione sotto la somma. Analisi semantica: si controlla che x e y esistano, che i tipi siano compatibili e che z possa ricevere il valore. Generazione del codice: dall’albero si ricavano sei istruzioni in forma di bytecode.'),
    'F2.3.2': anim_md(2, 'F2.3.2', 'f-pila', '0 0 720 350',
                      'La pila delle chiamate nel programma che calcola la somma dei quadrati di 3 e di 4. Parte main; chiama somma_quadrati, che chiama quadrato con n uguale a 3 e poi con n uguale a 4. Ogni chiamata aggiunge un blocco in cima allo stack e ogni ritorno lo toglie; alla fine main stampa 25.'),
}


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


def _fascia(y, nome, sotto, evid=False, freccia=None):
    """Una fascia dello schema della memoria; `freccia` = ('giu'|'su', testo) disegnata a destra."""
    h = (f'<rect class="{"nodo evid" if evid else "nodo"}" x="20" y="{y}" width="440" height="52" rx="4"/>'
         f'<text class="t" x="38" y="{y + 22}" font-weight="700" text-anchor="start">{nome}</text>'
         f'<text class="t-s" x="38" y="{y + 40}" text-anchor="start">{sotto}</text>')
    if freccia:
        verso, testo = freccia
        a, b = (y + 8, y + 44) if verso == 'giu' else (y + 44, y + 8)
        punta = f'490,{b} 483,{b - 12 if verso == "giu" else b + 12} 497,{b - 12 if verso == "giu" else b + 12}'
        h += (f'<path class="lin ok" d="M490 {a} V{b - 10 if verso == "giu" else b + 10}"/><polygon points="{punta}" fill="var(--brand-600)"/>'
              f'<text class="t-m" x="508" y="{y + 31}" text-anchor="start">{testo}</text>')
    return h


SVG_MEMORIA = ('      <svg viewBox="0 0 720 320" role="img" aria-label="Le aree di memoria di un processo, dall’alto: lo stack, che cresce verso il basso; lo spazio libero; l’heap, che cresce verso l’alto; i dati; il codice.">'
               + _fascia(8, 'stack', 'variabili locali e chiamate di funzione', True, ('giu', 'cresce verso il basso'))
               + '<rect class="nodo" x="20" y="66" width="440" height="52" rx="4" style="fill:none;stroke-dasharray:6 5"/>'
               + '<text class="t-m" x="240" y="97" text-anchor="middle">spazio libero</text>'
               + _fascia(124, 'heap', 'la memoria chiesta durante l’esecuzione', True, ('su', 'cresce verso l’alto'))
               + _fascia(182, 'dati', 'le variabili globali')
               + _fascia(240, 'codice', 'le istruzioni del programma')
               + '</svg>')


SCHEMI = {
    'F2.2.1': dict(html=forma('Sorgente|somma.c', 'si compila', 'Codice oggetto|somma.o', 'si collega', 'Eseguibile|somma', 'si carica',
                              'Processo|in memoria, in esecuzione')),
    'F2.3.1': dict(titolo='Le aree di memoria di un processo', svg=SVG_MEMORIA, id='s-memoria'),
    'F2.4.1': dict(titolo='Somma da 1 a n in tre linguaggi', svg=tre_codici(), id='s-somma'),
}
WIDGET = {}
FOTO = {}

if __name__ == '__main__':
    OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(QUI, '..')
    capitolo(2, dict(ANIM=ANIM, SCHEMI=SCHEMI, FOTO=FOTO, ESE=True, IC={}, WIDGET=WIDGET), OUT)
