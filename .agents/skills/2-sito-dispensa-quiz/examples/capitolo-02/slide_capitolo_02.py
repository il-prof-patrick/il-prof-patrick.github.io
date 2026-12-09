# Slide di Presenta in aula per il capitolo 2 (assets/capitolo-02-aula.js).
# Uso: python3 slide_capitolo_02.py <cartella del sito>
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'scripts'))
from sitolib import *
configura(modulo='Reti e Internet')
OUT = sys.argv[1] if len(sys.argv) > 1 else '.'

# Errori tipici e domande: gli stessi testi del Word di brainstorming (c2.js).
ERRS = [
 ['«Il cavo del telefono e il cavo di rete sono due cose completamente diverse.»', 'Sono **entrambi doppini di rame**: cambiano il numero di coppie, la qualità dell’intreccio e il connettore (**RJ11** per il telefono, **RJ45** per la rete).'],
 ['«Ho il Wi-Fi, quindi ho Internet.»', 'Il Wi-Fi è solo il **collegamento senza fili tra il dispositivo e il router**: si può essere connessi al Wi-Fi senza Internet (linea del router guasta) e usare Internet senza Wi-Fi (cavo o rete cellulare).'],
 ['«Le generazioni del cellulare cambiano solo la velocità.»', 'Il passaggio 1G → 2G è stato **da analogico a digitale**; il 3G ha portato **Internet** sul telefono; il 5G punta soprattutto su **latenza** e **numero di dispositivi**.'],
 ['«Internet passa dal cielo, tramite i satelliti e il *cloud*.»', 'Internet è fatta soprattutto di **cavi**, sotto terra e **sotto il mare**, e di edifici pieni di computer. La parola “*cloud*” inganna.'],
]
def ERR(k, titolo=None):
    d = {'tipo': 'errore', 'no': ERRS[k][0], 'si': ERRS[k][1]}
    if titolo: d['titolo'] = titolo
    return d
def DOM(testo, risposta): return {'tipo': 'domanda', 'testo': testo, 'risposta': risposta}

c2 = [
 {'tipo': 'copertina', 'titolo': 'I mezzi trasmissivi', 'sotto': 'Su che cosa viaggiano davvero i bit.',
  'indice': [['2.1', 'Guidati e non guidati'], ['2.2', 'Il rame'], ['2.3', 'La fibra ottica'], ['2.4', 'Wi-Fi e Bluetooth'], ['2.5', 'La rete cellulare'], ['2.6', 'I satelliti'], ['2.7', 'I cavi sottomarini']],
  'foto': F('web:https://static.vecteezy.com/system/resources/previews/024/549/250/non_2x/blue-light-streak-fiber-optic-speed-line-futuristic-background-for-5g-or-6g-technology-wireless-data-transmission-high-speed-internet-in-abstract-internet-network-concept-design-vector.jpg|https://www.vecteezy.com/vector-art/24549250-blue-light-streak-fiber-optic-speed-line-futuristic-background-for-5g-or-6g-technology-wireless-data-transmission-high-speed-internet-in-abstract-internet-network-concept-vector-design', '', 'Fibre ottiche illuminate')},
 DOM('In questo momento, nella nostra aula, quali mezzi trasmissivi stanno trasportando dati?', 'Il Wi-Fi della scuola, la rete cellulare dei telefoni, il Bluetooth di cuffie e smartwatch, i cavi Ethernet di computer e access point.'),

 # 2.1
 {'tipo': 'sezione', 'num': '2.1', 'titolo': 'Guidati e non guidati', 'sotto': 'Dentro un cavo o nell’aria', 'foto': F('web:https://cdn.pixabay.com/video/2025/03/29/268399_tiny.jpg|https://pixabay.com/videos/search/data%20transfer/', '', 'Immagine di apertura')},
 {'tipo': 'confronto', 'titolo': 'Due famiglie di mezzi',
  'a': {'icona': 'cable', 'titolo': 'Guidati', 'tono': 'buono', 'righe': ['• il segnale corre **in un cavo**', '• rame (doppino, coassiale) · fibra', '+ **veloci, stabili, sicuri**', '+ il cavo protegge dai disturbi']},
  'b': {'icona': 'wifi', 'titolo': 'Non guidati', 'tono': 'buono', 'righe': ['• **onde elettromagnetiche** nell’aria', '• Wi-Fi · Bluetooth · cellulare · satellite', '+ **comodi**, ci si muove', '- distanza, ostacoli, interferenze: l’aria è di tutti']},
  'verdetto': 'Mezzo trasmissivo = il supporto fisico su cui viaggia il segnale'},
 {'tipo': 'schema', 'titolo': 'La mappa dei mezzi trasmissivi', 'sel': '#s-mezzi'},

 # 2.2
 {'tipo': 'sezione', 'num': '2.2', 'titolo': 'Il rame', 'sotto': 'Doppino e cavo coassiale', 'foto': F('web:https://images.stockcake.com/public/7/8/b/78b45392-da3a-494b-85b4-4f59654fa68f/copper-wire-symphony-stockcake.jpg|https://stockcake.com/i/copper-wire-macro_3019683_1570419', '', 'Immagine di apertura')},
 {'tipo': 'punti', 'titolo': 'Il doppino (twisted pair)', 'punti': [
   ['cable', 'Coppie di fili di rame **intrecciati**'], ['network', 'Cavo **Ethernet**: 4 coppie, connettore **RJ45**'], ['smartphone', 'Stesso principio della vecchia **linea telefonica**']],
  'foto': F('web:https://stl.tech/wp-content/uploads/2022/05/twistedCable.jpg|https://stl.tech/blog/network-connectivity-with-twisted-pair-cables/', 'Le quattro coppie intrecciate')},
 {'tipo': 'punti', 'titolo': 'Perché intrecciarli?', 'punti': [
   ['arrow-left-right', 'Stesso segnale sui due fili, **con versi opposti**'], ['zap', 'Un disturbo colpisce **entrambi allo stesso modo**: l’intreccio li alterna di posto'], ['circle-check', 'Il ricevitore fa la **differenza** → il disturbo **si annulla**'], ['circle-x', 'Fili paralleli: uno è più vicino al disturbo → non si annulla']]},
 {'tipo': 'anim', 'titolo': 'Perché i fili sono intrecciati', 'id': 'f-intreccio'},
 {'tipo': 'tessere', 'titolo': 'Cavi Ethernet e coassiale', 'tessere': [
   ['layers', 'Categorie', 'Cat 5e · 6 · 6a: intreccio e schermatura migliori → **1–10 Gbps**'], ['move-right', '100 metri', 'oltre, il segnale si **attenua** troppo'], ['shield', 'Coassiale', 'la **calza metallica** fa da scudo · antenna TV']]},
 {'tipo': 'foto', 'titolo': 'Il cavo coassiale in sezione', 'foto': [F('web:https://www.amphenolrf.com/getattachment/2b8b4836-6fbc-4047-8925-530846e442d2/coaxial_cable.jpg|https://www.amphenolrf.com/en-us/engineering-center/engineering-resources/coaxial-cable-guide/', 'Conduttore · isolante · schermo (calza) · guaina')]},
 ERR(0),
 {'tipo': 'foto', 'titolo': 'RJ45 e RJ11', 'foto': [F('web:https://www.linx-com.com/wp-content/uploads/2021/07/RJ11-RJ45.jpg|https://www.linx-com.com/rj45-connector-what-is-it-and-how-does-it-differ-from-rj11/', 'RJ45 · rete, 8 contatti  ·  RJ11 · telefono, più stretto')]},

 # 2.3
 {'tipo': 'sezione', 'num': '2.3', 'titolo': 'La fibra ottica', 'sotto': 'Bit fatti di luce', 'foto': F('web:https://cdn.pixabay.com/photo/2016/07/14/02/01/fibre-1515964_1280.jpg|https://pixabay.com/photos/fibre-fiber-optics-blender-1515964/', '', 'Immagine di apertura')},
 {'tipo': 'punti', 'titolo': 'Fibra ottica', 'punti': [
   ['sparkles', 'Filo di **vetro** sottile come un capello'], ['lightbulb', 'Impulsi di **luce**: accesa = 1, spenta = 0'], ['layers', '**Nucleo** al centro, **mantello** intorno']],
  'foto': F('web:https://www.rochester.edu/newscenter/wp-content/uploads/2025/06/fea-how-fiber-optics-works-2025-06-16_fiber_optics_0325.jpg|https://www.rochester.edu/newscenter/what-is-fiber-optics-how-fiber-optics-works-658492/', 'La luce esce solo dalle punte')},
 {'tipo': 'punti', 'titolo': 'La riflessione totale', 'punti': [
   ['repeat', 'Angolo radente sulla parete → la luce **rimbalza dentro**'], ['route', 'Segue la fibra anche **in curva**, per decine di km'], ['triangle-alert', 'Piegata **a gomito** → angolo troppo ripido, la luce **esce**']],
  'nota': 'Come uno **specchio perfetto**'},
 {'tipo': 'anim', 'titolo': 'La luce intrappolata nella fibra', 'id': 'f-fibra'},
 {'tipo': 'tessere', 'titolo': 'Perché la fibra è migliore', 'tessere': [
   ['gauge', 'Banda enorme', 'luce accesa e spenta **miliardi di volte** al secondo, **più colori** insieme'], ['move-right', 'Distanze lunghe', 'il vetro puro **assorbe pochissimo**'], ['zap', 'Niente disturbi', 'luce, **non corrente**'], ['lock', 'Sicura', 'la luce **non trapela**']]},
 {'tipo': 'confronto', 'titolo': 'I limiti della fibra', 'a': {'icona': 'triangle-alert', 'titolo': 'Delicata', 'tono': 'vecchio', 'righe': ['- non si piega troppo', '- giunzioni complesse']},
  'b': {'icona': 'shovel', 'titolo': 'Il costo vero', 'tono': 'vecchio', 'righe': ['- non è la fibra…', '- … è lo **scavo** fino alle case']}},
 {'tipo': 'foto', 'titolo': 'Fibra in centrale e armadio in strada', 'foto': [F('pexels:4486718', 'Fibre in una centrale'), F('web:https://www.tariffando.it/wp-content/uploads/2017/02/11122494_10205447308395468_418905393_n-optimized.jpg|https://www.tariffando.it/guida-alla-fibra-ottica-verificare-copertura/', 'L’armadio di strada')]},
 {'tipo': 'confronto', 'titolo': 'FTTC o FTTH?',
  'a': {'icona': 'cable', 'titolo': 'FTTC', 'tono': 'vecchio', 'righe': ['• fibra fino all’**armadio**', '- ultimo tratto in **rame**', '- max **≈ 200 Mbps**', '- **cala con la distanza**'], 'piede': 'Fiber To The Cabinet'},
  'b': {'icona': 'house', 'titolo': 'FTTH', 'tono': 'buono', 'righe': ['• fibra fino **in casa**', '+ niente rame', '+ **1–10 Gbps**', '+ la distanza non conta'], 'piede': 'Fiber To The Home'},
  'verdetto': 'Il rame si attenua alle frequenze alte: più è lungo, più è lento'},
 {'tipo': 'anim', 'titolo': 'Dove finisce la fibra', 'id': 'f-ftth'},
 {'tipo': 'widget', 'titolo': 'Prova tu: quanto sei lontano dall’armadio?', 'w': 'distanza'},
 {'tipo': 'storia', 'titolo': 'Guidare la luce', 'anno': '1841 · 1966', 'foto': F("DanielColladon's_Lightfountain_or_Lightpipe,LaNature(magazine),1884.JPG", 'La fontana di luce di Colladon'),
  'punti': [['lightbulb', '**Colladon** (1841): la luce segue un **getto d’acqua**'], ['sparkles', '**Charles Kao** (1966): con un vetro purissimo, la luce va per km'], ['history', '**Nobel per la fisica** a Kao nel **2009**']]},
 {'tipo': 'foto', 'titolo': 'Charles Kao', 'foto': [F('Charles_K._Kao_cropped_2.jpg', 'Nobel per la fisica 2009')]},
 DOM('“Fibra fino a 200 Mega” e “fibra fino a 2,5 Giga”: che cosa sospettate sulla prima?', 'Che sia FTTC: fibra solo fino all’armadio e poi rame, con la velocità che cala con la distanza. La seconda è FTTH.'),

 # 2.4
 {'tipo': 'sezione', 'num': '2.4', 'titolo': 'Wi-Fi e Bluetooth', 'sotto': 'Le onde radio', 'foto': F('web:https://www.lifewire.com/thmb/Hv8WSnhW4gPGGEYUIcGdHrKBH-8=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/hand-holding-tablet-with-wifi-icon-on-city-and-network-connection-concept--bangkok-smart-city-and-wireless-communication-network--abstract-image-visual--internet-of-things--627698790-593f28255f9b58d58add7427.jpg|https://www.lifewire.com/types-of-network-connections-4059835', '', 'Immagine di apertura')},
 {'tipo': 'punti', 'titolo': 'Onde radio', 'punti': [
   ['waves', 'Onde elettromagnetiche **come la luce**, ma invisibili'], ['house', 'Attraversano **in parte** i muri'], ['activity', '**Frequenza** = oscillazioni al secondo · GHz = miliardi']]},
 {'tipo': 'punti', 'titolo': 'Il Wi-Fi', 'punti': [
   ['wifi', 'Collega i dispositivi a una **rete locale** senza cavi'], ['router', 'Tramite un **access point**, di solito nel router'], ['list', '**IEEE 802.11** · Wi-Fi 5, 6, 6E, 7'], ['move-right', 'Decine di metri in casa, ~100 m all’aperto']]},
 {'tipo': 'confronto', 'titolo': 'Due bande, un compromesso',
  'a': {'icona': 'signal', 'titolo': '2,4 GHz', 'tono': 'buono', 'righe': ['+ arriva **più lontano**', '+ attraversa meglio i muri (frequenza bassa, assorbita meno)', '- **più lenta e affollata**']},
  'b': {'icona': 'gauge', 'titolo': '5 · 6 GHz', 'tono': 'buono', 'righe': ['+ **più veloce**: canali più larghi', '- **portata minore**', '- i muri la fermano di più']}},
 {'tipo': 'schema', 'titolo': 'La stessa casa a 2,4 e a 5 GHz', 'sel': '#s-wifi'},
 {'tipo': 'punti', 'titolo': 'Il Bluetooth', 'punti': [
   ['bluetooth', 'Collega dispositivi **vicinissimi** (~10 m)'], ['headphones', 'Cuffie, auricolari, smartwatch, tastiere, casse'], ['zap', '**Pochissima potenza**: poca batteria, poca portata, pochi dati'], ['users', 'Crea le **PAN** (capitolo 3)']],
  'foto': F('pexels:10104833', 'Auricolari Bluetooth')},
 {'tipo': 'tabella', 'titolo': 'Wi-Fi e Bluetooth', 'righe': [['', 'Wi-Fi', 'Bluetooth'], ['Scopo', 'rete locale e Internet', 'accessori di un dispositivo'], ['Portata', 'decine di metri', 'circa 10 m'], ['Banda', 'centinaia di Mbps e oltre', 'pochi Mbps'], ['Consumo', 'più alto', 'molto basso'], ['Esempi', 'computer, smartphone, smart TV', 'cuffie, smartwatch, tastiere']]},
 {'tipo': 'storia', 'titolo': 'Un re vichingo', 'anno': 'X secolo', 'icona': 'bluetooth',
  'punti': [['users', '**Harald “Dente Blu”** unificò Danimarca e Norvegia'], ['bluetooth', 'Il Bluetooth doveva **unire** dispositivi diversi'], ['sparkles', 'Il logo = le **rune** di H e B']]},
 ERR(1),
 DOM('Wi-Fi al massimo, ma le pagine non si caricano. Come è possibile?', 'Il collegamento radio con il router funziona, ma il router non è collegato a Internet: linea guasta, problema dell’operatore o contratto scaduto.'),

 # 2.5
 {'tipo': 'sezione', 'num': '2.5', 'titolo': 'La rete cellulare', 'sotto': 'Dalla 1G al 5G', 'foto': F('web:https://img.corrierecomunicazioni.it/wp-content/uploads/2021/10/06184216/5g-wireless.jpg|https://www.corrierecomunicazioni.it/europa/5g-leuropa-armonizza-lo-spettro-radio-connettivita-migliore-per-favorire-linnovazione/', '', 'Immagine di apertura')},
 {'tipo': 'punti', 'titolo': 'Celle e antenne', 'punti': [
   ['radio-tower', 'Il territorio è diviso in **celle**, ognuna con un’**antenna**'], ['car', 'Ti sposti → passi alla cella vicina: ***handover***, senza interruzioni'], ['users', 'Ogni antenna **divide la sua capacità** tra i telefoni della cella'], ['building-2', 'Città: celle **piccole** · campagna: celle **grandi**']],
  'foto': F('web:https://lxantenna.com/wp-content/uploads/2025/05/custom_antenna_solutions_bespoke_rf_design_manufacturing-%E6%81%A2%E5%A4%8D%E7%9A%84-%E6%81%A2%E5%A4%8D%E7%9A%84-1024x683.webp|https://lxantenna.com/cell-tower-antennas-the-backbone-of-modern-wireless-communication/', 'Antenne su un traliccio')},
 {'tipo': 'anim', 'titolo': 'Celle e *handover*', 'id': 'f-handover'},
 {'tipo': 'tabella', 'titolo': 'Le generazioni: ognuna ha cambiato gli usi', 'righe': [['', 'Anni', 'Novità', 'Banda'], ['1G', 'fine ’80', '**analogica**, solo voce', '—'], ['2G', '’90', '**digitale**, **SMS**', 'decine di kbps'], ['3G', '2000', '**Internet** sul telefono', 'alcuni Mbps'], ['4G', '2012', '**streaming, social, app**', 'decine–centinaia di Mbps'], ['5G', '2019', '**latenza bassissima**, tanti dispositivi', 'fino a oltre 1 Gbps']]},
 {'tipo': 'tessere', 'titolo': 'Che cosa cambia davvero con il 5G', 'tessere': [
   ['gauge', 'Banda altissima', 'video 8K, realtà virtuale, casa senza fibra'], ['timer', 'Latenza bassissima', 'pochi ms: guida assistita, robot, *cloud* gaming'], ['sparkles', 'Tanti dispositivi', 'per km²: l’Internet delle cose']],
  'nota': 'Frequenze più alte = più dati ma meno portata → **più antenne, più piccole**'},
 {'tipo': 'storia', 'titolo': 'La prima telefonata da cellulare', 'anno': '1973', 'foto': F('DynaTAC8000X.jpg', 'Motorola DynaTAC 8000X'),
  'punti': [['smartphone', '**Martin Cooper** (Motorola) chiama il rivale dei Bell Labs'], ['clock', '≈ **1 kg**, batteria da **30 minuti**'], ['message-square', 'Primo **SMS** (1992): “Merry Christmas”']]},
 {'tipo': 'foto', 'titolo': 'Il primo cellulare', 'foto': [F('DynaTAC8000X.jpg', 'DynaTAC 8000X, in vendita dal 1983'), F('2007Computex_e21Forum-MartinCooper.jpg', 'Martin Cooper con il DynaTAC')]},
 ERR(2),
 DOM('Che cosa porterà il 6G? A che cosa servirebbe una connessione ancora più veloce e con meno ritardo?', 'Domanda aperta: realtà aumentata ovunque, veicoli autonomi, sensori ovunque. Gli standard sono attesi intorno al 2030.'),

 # 2.6
 {'tipo': 'sezione', 'num': '2.6', 'titolo': 'I satelliti', 'sotto': 'Dove i cavi non arrivano', 'foto': F('web:https://wallpapers.com/images/hd/satellite-technology-1256-x-756-wallpaper-rujciqel91e8ajbl.jpg|https://wallpapers.com/wallpapers/satellite-technology-1256-x-756-wallpaper-rujciqel91e8ajbl.html', '', 'Immagine di apertura')},
 {'tipo': 'confronto', 'titolo': 'Due tipi di satelliti',
  'a': {'icona': 'satellite', 'titolo': 'Geostazionari', 'tono': 'vecchio', 'righe': ['• **36.000 km** · sembrano **fermi**', '+ ne bastano **pochi**', '- 4 tratti = 144.000 km', '- latenza **> 0,5 s**']},
  'b': {'icona': 'satellite-dish', 'titolo': 'Orbita bassa (LEO)', 'tono': 'buono', 'righe': ['• **≈ 550 km** · es. Starlink', '+ latenza **decine di ms**', '- si muovono veloci', '- ne servono **migliaia**']},
  'verdetto': 'Navi · aerei · montagne · zone rurali · disastri'},
 {'tipo': 'anim', 'titolo': 'Geostazionari e orbita bassa', 'id': 'f-satelliti'},
 {'tipo': 'foto', 'titolo': 'Starlink', 'foto': [F('web:https://www.dishytech.com/wp-content/uploads/2026/03/DSC00011-scaled.jpg|https://www.dishytech.com/starlink-mounting-options-a-guide-to-official-and-3rd-party-mounts/', 'L’antenna di casa'), F('Starlink_Satellites_Imaged_from_CTIO.jpg', 'Le scie dei satelliti che passano')]},
 DOM('Perché non usiamo solo i satelliti al posto dei cavi, visto che non serve scavare?', 'Perché la loro capacità totale è molto più bassa di quella dei cavi in fibra, i geostazionari hanno latenza alta e i satelliti costano, durano pochi anni e vanno sostituiti.'),

 # 2.7
 {'tipo': 'sezione', 'num': '2.7', 'titolo': 'I cavi sottomarini', 'sotto': 'Internet passa sotto il mare', 'foto': F('web:https://media.wired.com/photos/67b4b39c4fd77dbcf08dcad6/3:2/w_2532,h_1688,c_limit/Cable%20submarino%20Meta1362710800.jpg|https://www.wired.com/story/meta-undersea-cables-internet-connectivity-india/', '', 'Immagine di apertura')},
 {'tipo': 'punti', 'titolo': 'Cavi sottomarini', 'punti': [
   ['globe', '**> 95%** del traffico tra continenti'], ['gauge', 'Una coppia di fibre porta **più di un intero satellite**, con meno ritardo'], ['ship', '**> 500 cavi**, oltre un milione di km'], ['cable', 'Grossi come un **tubo da giardino**, con **ripetitori**']],
  'foto': F('web:https://www.circleid.com/images/uploads/13954a.jpg|https://circleid.com/posts/20230314-submarine-cable-resiliency-in-the-face-of-disruptions', 'Fibre al centro, armatura d’acciaio intorno')},
 {'tipo': 'punti', 'titolo': 'Infrastrutture strategiche', 'punti': [
   ['anchor', 'Danni: **ancore**, reti da pesca, terremoti, **sabotaggi**'], ['route', 'Un cavo si rompe → traffico **deviato** su altri cavi'], ['triangle-alert', 'Pochi cavi = rischio isolamento: **Tonga, 2022**'], ['map', 'L’**Italia** è un approdo chiave: Sicilia, Genova']]},
 {'tipo': 'anim', 'titolo': 'Da Roma a New York, sotto il mare', 'id': 'f-cavi'},
 {'tipo': 'foto', 'titolo': 'La mappa dei cavi', 'foto': [F('web:https://www2.telegeography.com/hubfs/2025/Blog%20Assets/Submarine_Cable_Map_2025_Global-656609b2ac4cce708aa8385ae0ff644b-1.jpg|https://resources.telegeography.com/2025-submarine-cable-map', 'Tanti nell’Atlantico, pochissimi verso alcune isole')]},
 {'tipo': 'storia', 'titolo': 'Il primo cavo transatlantico', 'anno': '1858 · 1866', 'foto': F('Great_Eastern_1866-crop.jpg', 'La Great Eastern'),
  'punti': [['mail', '1858: il saluto della regina Vittoria impiega **16 ore**'], ['circle-x', 'Il cavo si guasta dopo **tre settimane**'], ['ship', '1866: la **Great Eastern** posa il primo cavo duraturo'], ['building-2', 'Oggi molti cavi sono di **Google** e **Meta**']]},
 ERR(3),
 DOM('Che cosa succederebbe se venissero tagliati i cavi tra Europa e America?', 'Il traffico verrebbe deviato su altri percorsi (per esempio attraverso l’Asia), con forti rallentamenti; Internet non si fermerebbe, perché la rete ha strade alternative.'),
]

scrivi_aula(os.path.join(OUT, 'assets', 'capitolo-02-aula.js'), '02', 'I mezzi trasmissivi', c2)
