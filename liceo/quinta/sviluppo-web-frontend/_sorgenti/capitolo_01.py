# Capitolo 1 · Come funziona il Web — scelte della pagina. Dal 23/11/2026 il testo è in testi/cap-01.md (unica fonte).
# Filo: Internet e il Web, chi chiede e chi risponde (client e server) → la richiesta: l'indirizzo, il DNS, HTTP e i codici,
# la cache, HTTPS, e il riepilogo animato dall'indirizzo alla pagina → la risposta: dai file ai pixel → i tre linguaggi che la descrivono →
# dove gira il codice (front-end e back-end), statico o dinamico, e come il sito finisce online (hosting e dominio).
# Animazioni con GSAP e schema client-server nello stile infografica (js_cap01_scene.js, kit in js_gsap.js).
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rendi import *
configura(modulo='Sviluppo Web - Front end')

ANIM = {
    'F1.4.1': anim_md(1, 'F1.4.1', 'f-chiamata', '0 0 960 470',
                      'Si scrive https://www.scuola.it/index.html: il browser ricava dall’URL protocollo, server e file, chiede al DNS l’indirizzo IP del server e lo riceve; si collega al server, che manda il certificato, e la connessione diventa cifrata; invia GET /index.html, il server risponde 200 OK con il file; il browser chiede style.css e logo.png e infine disegna la pagina.'),
    'F1.2.1': anim_md(1, 'F1.2.1', 'f-costruzione', '0 0 960 470',
                      'Con i file ricevuti il browser legge l’HTML e trova gli elementi annidati (body, header con titolo e logo, main con paragrafo e pulsante), applica gli stili del CSS, impagina gli elementi come rettangoli in base alla larghezza della finestra, li disegna in pixel; poi lo script, al clic su Tema scuro, fa ridisegnare la pagina scura.'),
    'F1.4.2': anim_md(1, 'F1.4.2', 'f-statico', '0 0 960 520',
                      'Il server statico invia il file già pronto, uguale per tutti; il server dinamico fa lavorare il programma, prende i dati dal database e genera una pagina diversa per Giulia e per Marco.'),
}
SCHEMI = {
    'F1.1.2': dict(id='s-clientserver', titolo='Il modello client-server',
                   svg='      <svg viewBox="0 0 960 400" role="img" aria-label="Tre client, un portatile, un telefono e un tablet con Chrome, Firefox e Safari, mandano le richieste attraverso Internet a un web server in un data center, che manda le risposte a ciascuno"></svg>'),
    'F1.5.1': dict(html=forma('i file del sito|sul tuo computer', 'caricare', 'server dell’hosting|sempre acceso', 'DNS', 'www.miosito.it|raggiungibile da tutti')),
}
WIDGET = {'F1.3.1': 'linguaggi'}
FOTO = {
    'F1.1.1': dict(modo='mg', tit='Un data center', alt='Corridoio di un data center con gli armadi pieni di server', dove='dopo'),
    'box1.1 Il registro di ARPANET': dict(tit='Il registro di ARPANET', alt='Il registro di ARPANET della sera del 29 ottobre 1969, con la riga «22:30 Talked to SRI Host to Host»'),
    'box1.1 Tim Berners-Lee': dict(tit='Tim Berners-Lee', alt='Tim Berners-Lee, inventore del Web'),
    'F1.1.4': dict(modo='grande', alt='Il computer NeXT usato da Tim Berners-Lee come primo web server, con l’etichetta «Questa macchina è un server. NON SPEGNERLA!!»'),
    'F1.1.5': dict(modo='grande', alt='La prima pagina web della storia su info.cern.ch: solo titoli, testo e link sottolineati'),
}
# icone dei sotto-titoli (scrittura-e-forma: una per idea)
IC = {
    'Client e server': 'arrow-left-right',
    'L’indirizzo: l’URL': 'link',
    'Dal nome all’indirizzo IP: il DNS': 'book-open',
    'Richiesta e risposta: HTTP': 'send',
    'La cache del browser': 'history',
    'HTTPS': 'lock',
    'I passi principali': 'list-ordered',
    'I browser e i loro motori': 'cpu',
    'Statico o dinamico': 'database',
    'Pubblicare un sito: hosting e dominio': 'upload',
}

if __name__ == '__main__':
    OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(QUI, '..')
    capitolo(1, dict(ANIM=ANIM, SCHEMI=SCHEMI, WIDGET=WIDGET, FOTO=FOTO, IC=IC, ESE=True, GSAP=True), OUT)
