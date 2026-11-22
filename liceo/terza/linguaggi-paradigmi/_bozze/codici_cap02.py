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


