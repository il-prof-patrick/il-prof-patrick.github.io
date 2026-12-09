const U = require('./foto.js');
const foto = (file) => {
  if (file.startsWith('pexels:')) { const i = file.split(':')[1]; return { file: 'Pexels ' + i, url: `https://images.pexels.com/photos/${i}/pexels-photo-${i}.jpeg?auto=compress&cs=tinysrgb&w=1200`, pagina: `https://www.pexels.com/photo/${i}/` }; }
  if (file.startsWith('web:')) { const [url, pagina] = file.slice(4).split('|'); return { file: new URL(pagina).hostname.replace('www.', ''), url, pagina }; }
  if (file.startsWith('unsplash:')) { const i = file.split(':')[1]; return { file: 'Unsplash ' + i, url: `https://images.unsplash.com/${i}?w=1200&q=80&fm=jpg`, pagina: 'https://unsplash.com/' }; }
  return { file, url: U[file] };
};

module.exports = ({ P, H, L, N, F, T, S, E, LAB, ERR, D, FIG }) => ({
  titolo: 'I mezzi trasmissivi',
  intro: 'I bit viaggiano sempre su qualcosa di fisico: fili di rame, fibre di vetro, onde radio. Ogni mezzo ha vantaggi, limiti e usi tipici.',
  sezioni: [
  {
    titolo: 'Mezzi guidati e non guidati',
    blocchi: [
      P('Il **mezzo trasmissivo** è **il supporto fisico su cui viaggia il segnale** che trasporta i bit. I mezzi si dividono in due grandi famiglie:'),
      L([
        '**mezzi guidati** (cablati): **il segnale viaggia dentro un cavo**, che lo guida da un capo all’altro; sono il **rame** (doppino e coassiale) e la **fibra ottica**;',
        '**mezzi non guidati** (*wireless*, “senza fili”): **il segnale viaggia nell’aria o nello spazio come onda elettromagnetica**; sono il Wi-Fi, il Bluetooth, la rete cellulare e i satelliti.',
      ]),
      P('**I mezzi guidati sono più veloci, stabili e sicuri**: il cavo protegge il segnale dai disturbi e, per intercettare i dati, bisogna arrivare fisicamente al cavo. **I mezzi non guidati sono più comodi e permettono di muoversi**, ma il segnale **si indebolisce con la distanza e con gli ostacoli** e subisce le interferenze degli altri apparecchi, perché l’aria è condivisa da tutti.'),
      FIG('schema', 'Mappa a due rami: “guidati” (rame: doppino, coassiale; fibra ottica) e “non guidati” (Wi-Fi, Bluetooth, rete cellulare, satellite), con una piccola icona e l’uso tipico per ciascuno.'),
      D('In questo momento, nella nostra aula, quali mezzi trasmissivi stanno trasportando dati?', 'preconoscenze', 'Il Wi-Fi della scuola, la rete cellulare dei telefoni, il Bluetooth di eventuali cuffie o smartwatch e i cavi Ethernet di computer e access point.'),
    ],
  },
  {
    titolo: 'Il rame: doppino e cavo coassiale',
    blocchi: [
      P('Il **doppino** (*twisted pair*) è formato da **coppie di fili di rame intrecciati**. Il cavo di rete **Ethernet** ne contiene quattro coppie e si collega al computer con il connettore **RJ45**; la vecchia linea telefonica usa lo stesso principio.'),
      FIG('foto', 'Un cavo di rete sguainato: le quattro coppie di fili colorati intrecciati.', null, foto('web:https://stl.tech/wp-content/uploads/2022/05/twistedCable.jpg|https://stl.tech/blog/network-connectivity-with-twisted-pair-cables/')),
      P('**L’intreccio serve a cancellare i disturbi.** I due fili di una coppia portano lo stesso segnale con versi opposti, e chi riceve **misura la differenza tra i due fili**. Un disturbo esterno (un motore, un altro cavo) colpisce allo stesso modo entrambi i fili, perché grazie all’intreccio si alternano continuamente nella stessa posizione: **nella differenza il disturbo si annulla**, mentre il segnale resta. Se i fili fossero paralleli, uno sarebbe sempre più vicino alla fonte del disturbo dell’altro e il disturbo non si cancellerebbe.'),
      FIG('animazione', 'Fa capire: perché i fili del doppino sono intrecciati: un disturbo che colpisce entrambi i fili allo stesso modo sparisce quando il ricevitore fa la differenza. Scena iniziale: due fili di una coppia, uno rosso e uno blu, che portano lo stesso segnale con versi opposti; a destra il ricevitore con scritto “differenza”; in alto un fulmine-icona “disturbo”.', [
        'Sui due fili viaggia il segnale: sul rosso un’onda, sul blu la stessa onda capovolta.',
        'Arriva il disturbo: su entrambi i fili compare lo stesso “gradino” in più.',
        'Il ricevitore fa la differenza tra i due fili: i due gradini uguali si annullano e resta il segnale pulito.',
        'Confronto: con due fili paralleli il disturbo colpisce soprattutto il filo più vicino; i gradini sono diversi e nella differenza ne resta un pezzo.',
      ]),
      P('I cavi Ethernet sono divisi in **categorie** (Cat 5e, Cat 6, Cat 6a…): **le categorie più alte hanno un intreccio più curato e una migliore schermatura, e quindi reggono velocità maggiori**, da 1 a 10 Gbps. Un singolo cavo Ethernet può essere lungo al massimo circa **100 metri**: oltre, il segnale si attenua troppo.'),
      P('Il **cavo coassiale** ha un **filo centrale di rame circondato da un isolante, da una calza metallica e da una guaina**. **La calza fa da scudo**: i disturbi esterni si fermano su di lei e non raggiungono il filo centrale. Si usa per l’**antenna della TV** e, in alcuni paesi, per Internet via cavo.'),
      FIG('foto', 'Un cavo coassiale spellato a gradini, con gli strati etichettati in inglese. Osservare dall’interno all’esterno: conduttore centrale (center conductor), isolante (dielectric), schermo (foil e braided shield, la calza), guaina (jacket).', null, foto('web:https://www.amphenolrf.com/getattachment/2b8b4836-6fbc-4047-8925-530846e442d2/coaxial_cable.jpg|https://www.amphenolrf.com/en-us/engineering-center/engineering-resources/coaxial-cable-guide/')),
      ERR('«Il cavo del telefono e il cavo di rete sono due cose completamente diverse.»', 'Sono **entrambi doppini di rame**: cambiano il numero di coppie, la qualità dell’intreccio e il connettore (**RJ11** per il telefono, **RJ45** per la rete).'),
      FIG('foto', 'RJ45 e RJ11 a confronto: il connettore del cavo di rete è più largo, con 8 contatti; quello del telefono più stretto, con meno contatti.', null, foto('web:https://www.linx-com.com/wp-content/uploads/2021/07/RJ11-RJ45.jpg|https://www.linx-com.com/rj45-connector-what-is-it-and-how-does-it-differ-from-rj11/')),
    ],
  },
  {
    titolo: 'La fibra ottica',
    blocchi: [
      P('La **fibra ottica** è **un filo di vetro sottile come un capello in cui i dati viaggiano come impulsi di luce**: luce accesa = 1, luce spenta = 0. Il vetro centrale (il **nucleo**) è avvolto da un altro strato di vetro (il **mantello**) che ha caratteristiche ottiche diverse.'),
      FIG('foto', 'Fibre ottiche illuminate: la luce esce solo dalle punte, perché lungo il filo resta intrappolata dentro.', null, foto('web:https://www.rochester.edu/newscenter/wp-content/uploads/2025/06/fea-how-fiber-optics-works-2025-06-16_fiber_optics_0325.jpg|https://www.rochester.edu/newscenter/what-is-fiber-optics-how-fiber-optics-works-658492/')),
      P('**La luce resta dentro la fibra grazie alla riflessione totale**: quando la luce passa dal nucleo al mantello con un angolo abbastanza radente, **non esce ma viene riflessa del tutto all’interno**, come su uno specchio perfetto. Rimbalzando così, percorre decine di chilometri anche se la fibra è curva. Se però la fibra si **piega troppo**, l’angolo diventa troppo ripido, la luce esce e il segnale si perde: per questo **la fibra non si può piegare a gomito**.'),
      FIG('animazione', 'Fa capire: la luce non esce dalla fibra perché rimbalza sulle pareti (riflessione totale), ma se la fibra è piegata troppo esce e il segnale si perde. Scena iniziale: una fibra in sezione longitudinale, con il nucleo chiaro e il mantello più scuro, leggermente curva; a sinistra un laser.', [
        'Il laser emette un impulso di luce che entra nel nucleo.',
        'L’impulso colpisce la parete con un angolo radente e rimbalza: compare la scritta “riflessione totale”.',
        'Rimbalzo dopo rimbalzo, l’impulso segue la curva e arriva in fondo alla fibra.',
        'La fibra viene piegata a gomito: l’impulso colpisce la parete troppo di fronte, esce dal nucleo e si disperde; all’uscita non arriva niente.',
      ]),
      P('Vantaggi della fibra, ciascuno con il suo perché:'),
      L([
        '**banda enorme**: la luce può essere accesa e spenta miliardi di volte al secondo e nella stessa fibra possono viaggiare **più colori di luce insieme**, ognuno con i suoi dati; una fibra porta decine di terabit al secondo;',
        '**distanze lunghe**: il vetro purissimo assorbe pochissima luce, quindi il segnale arriva lontano senza essere amplificato;',
        '**nessun disturbo elettromagnetico**: nella fibra viaggia luce, non corrente elettrica, quindi motori, fulmini e altri cavi non la disturbano;',
        '**sicurezza**: la luce non “trapela” all’esterno, e per intercettarla bisogna intervenire sulla fibra, cosa che si nota.',
      ]),
      P('Svantaggi: è più **delicata** (non si piega troppo) ed è più complessa da giuntare. **Il costo principale però non è la fibra, ma lo scavo** per portarla fino alle case.'),
      FIG('foto', 'Un pannello di permutazione in fibra: i cavi gialli e azzurri collegano gli apparati della centrale.', null, foto('pexels:4486718')),
      H('FTTC e FTTH'),
      P('Nelle offerte per la casa, “fibra” può voler dire due cose molto diverse:'),
      L([
        '**FTTC** (*Fiber To The Cabinet*): **la fibra arriva fino all’armadio grigio in strada; l’ultimo tratto fino a casa è ancora in rame**;',
        '**FTTH** (*Fiber To The Home*): **la fibra arriva fino all’appartamento**.',
      ]),
      FIG('foto', 'Armadi di strada: in FTTC nell’armadio dell’operatore arriva la fibra e da lì parte il rame verso le case.', null, foto('web:https://www.tariffando.it/wp-content/uploads/2017/02/11122494_10205447308395468_418905393_n-optimized.jpg|https://www.tariffando.it/guida-alla-fibra-ottica-verificare-copertura/')),
      P('**La differenza la fa l’ultimo tratto in rame**: per andare veloce il segnale sul doppino usa frequenze alte, che **si attenuano rapidamente con la lunghezza del filo**. Per questo in FTTC la velocità arriva al massimo a circa **200 Mbps** e **cala quanto più la casa è lontana dall’armadio**; in FTTH non c’è rame e si arriva a **1–10 Gbps**, indipendentemente dalla distanza.'),
      FIG('animazione', 'Fa capire: in FTTC la velocità è limitata dal tratto di rame tra armadio e casa, e cala con la distanza; in FTTH no. Scena iniziale: a sinistra la centrale, al centro l’armadio in strada, a destra due case (una vicina e una lontana all’armadio); tra centrale e armadio una linea arancione “fibra”.', [
        'FTTC: dall’armadio alle case la linea diventa marrone, “rame”; i pacchetti viaggiano veloci in fibra e rallentano nel rame.',
        'Sulle case compaiono le velocità: casa vicina circa 200 Mbps, casa lontana circa 50 Mbps.',
        'FTTH: la linea arancione prosegue fino dentro le case, il rame sparisce.',
        'Su entrambe le case compare la stessa velocità: fino a 2,5 Gbps, qualunque sia la distanza.',
      ]),
      S('L’idea di “guidare” la luce dentro un materiale trasparente fu mostrata nel **1841** da **Daniel Colladon** con un getto d’acqua illuminato: la luce seguiva la curva dell’acqua. Le fibre per le telecomunicazioni arrivarono solo dopo il **1966**, quando **Charles Kao** dimostrò che con un vetro abbastanza puro la luce poteva viaggiare per chilometri. Per questo ricevette il **Premio Nobel per la fisica nel 2009**.'),
      FIG('foto', 'La “fontana di luce” di Colladon in un’illustrazione del 1884: la luce resta dentro il getto d’acqua.', null, foto("DanielColladon's_Lightfountain_or_Lightpipe,LaNature(magazine),1884.JPG")),
      FIG('foto', 'Charles Kao, premio Nobel 2009 per gli studi sulla fibra ottica.', null, foto('Charles_K._Kao_cropped_2.jpg')),
      D('Un’offerta pubblicizza “fibra fino a 200 Mega”, un’altra “fibra fino a 2,5 Giga”. Che cosa sospettate sulla prima?', 'verifica', 'Che sia FTTC: fibra solo fino all’armadio e poi rame, con la velocità che cala con la distanza. La seconda è FTTH.'),
    ],
  },
  {
    titolo: 'Le onde radio: Wi-Fi e Bluetooth',
    blocchi: [
      P('Le reti **wireless** trasmettono i dati con **onde radio**, cioè **onde elettromagnetiche della stessa natura della luce, ma invisibili e capaci di attraversare (in parte) i muri**. Ogni tecnologia usa una certa **frequenza**, cioè quante volte al secondo oscilla l’onda, misurata in hertz (GHz = miliardi di oscillazioni al secondo).'),
      H('Il Wi-Fi'),
      P('Il **Wi-Fi** **collega computer, telefoni e altri dispositivi a una rete locale senza cavi**, tramite un **access point** (capitolo 4), di solito integrato nel router di casa. Il nome tecnico è **IEEE 802.11**; le versioni recenti si chiamano Wi-Fi 5, 6, 6E, 7. La portata va da qualche decina di metri in casa a un centinaio all’aperto.'),
      P('Il Wi-Fi usa soprattutto due **bande di frequenza**, e la scelta è un compromesso:'),
      L([
        '**2,4 GHz**: **arriva più lontano e attraversa meglio i muri**, perché le onde a frequenza più bassa vengono assorbite meno dai materiali; però è **più lenta e affollata** (pochi canali, usati anche da vicini, Bluetooth e microonde);',
        '**5 GHz** (e **6 GHz** nelle versioni recenti): **più veloce**, perché ha più spazio e canali più larghi in cui trasmettere dati, ma **la portata è minore** e i muri la fermano di più.',
      ]),
      FIG('schema', 'Pianta di un appartamento con il router in un angolo e, affiancate, due versioni della copertura: a 2,4 GHz cerchi grandi che attraversano più muri (etichetta “più lontano, più lento”), a 5 GHz cerchi più piccoli che si fermano ai muri (etichetta “più veloce, più vicino”).'),
      E('Se in camera il Wi-Fi a 5 GHz “prende male” ma quello a 2,4 GHz sì, non è un guasto: la camera è troppo lontana o dietro troppi muri per i 5 GHz. Molti router uniscono le due bande e fanno scegliere al telefono.'),
      H('Il Bluetooth'),
      P('Il **Bluetooth** **collega dispositivi vicinissimi** (pochi metri): cuffie, auricolari, smartwatch, tastiere, casse. **Trasmette con pochissima potenza**: per questo consuma poca batteria, ma arriva vicino e trasporta pochi dati. Le reti che crea sono le **PAN** (capitolo 3).'),
      FIG('foto', 'Auricolari Bluetooth e telefono: una rete di pochi centimetri.', null, foto('pexels:10104833')),
      T([
        ['', 'Wi-Fi', 'Bluetooth'],
        ['Scopo', 'collegare dispositivi a una rete locale e a Internet', 'collegare accessori a un dispositivo'],
        ['Portata tipica', 'decine di metri', 'pochi metri (circa 10 m)'],
        ['Banda', 'alta (centinaia di Mbps e oltre)', 'bassa (pochi Mbps)'],
        ['Consumo', 'più alto', 'molto basso'],
        ['Esempi', 'computer, smartphone, smart TV', 'cuffie, smartwatch, tastiere'],
      ], [2000, 3500, 3500]),
      S('Il Bluetooth prende il nome da **Harald “Dente Blu” Gormsson**, re vichingo del X secolo che unificò le tribù di Danimarca e Norvegia: come lui, la tecnologia doveva “unire” dispositivi diversi. Il logo unisce le due rune delle sue iniziali, H e B.'),
      ERR('«Ho il Wi-Fi, quindi ho Internet.»', 'Il Wi-Fi è solo il **collegamento senza fili tra il dispositivo e il router**: si può essere connessi al Wi-Fi senza Internet (se la linea del router è guasta) e usare Internet senza Wi-Fi (con il cavo o la rete cellulare).'),
      D('Il telefono segna Wi-Fi al massimo, ma le pagine non si caricano. Come è possibile?', 'verifica', 'Il collegamento radio con il router funziona, ma il router non è collegato a Internet: linea guasta, problema dell’operatore o contratto scaduto.'),
    ],
  },
  {
    titolo: 'La rete cellulare: dalla 1G al 5G',
    blocchi: [
      P('La **rete cellulare** **copre il territorio con tante celle, ciascuna servita da un’antenna** (stazione radio base). Il telefono parla sempre con l’antenna della cella in cui si trova; **quando ci si sposta, passa a quella della cella vicina senza interrompere la comunicazione**: questo passaggio si chiama **handover**.'),
      FIG('foto', 'Una stazione radio base: le antenne in cima al traliccio servono le celle intorno.', null, foto('web:https://lxantenna.com/wp-content/uploads/2025/05/custom_antenna_solutions_bespoke_rf_design_manufacturing-%E6%81%A2%E5%A4%8D%E7%9A%84-%E6%81%A2%E5%A4%8D%E7%9A%84-1024x683.webp|https://lxantenna.com/cell-tower-antennas-the-backbone-of-modern-*wireless*-communication/')),
      P('**Ogni antenna ha una capacità limitata, che si divide tra tutti i telefoni della sua cella.** Per questo **in città le celle sono piccole** (tante antenne, ognuna con pochi utenti da servire) e **in campagna sono grandi** (pochi utenti, servono meno antenne).'),
      FIG('animazione', 'Fa capire: il telefono in movimento passa da un’antenna all’altra senza interrompere la chiamata, e in città le celle sono più piccole perché ogni antenna ha pochi utenti da servire. Scena iniziale: una mappa con celle esagonali, ognuna con la sua antenna al centro; a sinistra celle grandi (“campagna”), a destra celle piccole (“città”); un’auto con un telefono nella prima cella, collegata all’antenna con un tratteggio.', [
        'L’auto si sposta verso il bordo della cella: il collegamento con l’antenna si indebolisce.',
        'Handover: il collegamento passa all’antenna della cella vicina, la chiamata continua.',
        'L’auto entra in città: le celle sono piccole e gli *handover* sono più frequenti.',
        'In ogni cella cittadina compaiono pochi telefoni: ogni antenna divide la sua capacità tra pochi utenti.',
      ]),
      P('Le tecnologie mobili si sono evolute in **generazioni** (la “G” di 4G e 5G sta per *generation*), circa una ogni dieci anni, e **ogni generazione ha cambiato che cosa si poteva fare con il telefono**, non solo la velocità:'),
      T([
        ['Generazione', 'In Italia, circa', 'Novità principale', 'Banda indicativa'],
        ['1G (TACS)', 'fine anni ’80 – ’90', 'telefonia mobile **analogica**, solo voce', '—'],
        ['2G (GSM)', 'anni ’90', 'telefonia **digitale**, **SMS**, primi dati', 'decine di kbps'],
        ['3G (UMTS)', 'anni 2000', '**Internet sul telefono**, videochiamate', 'alcuni Mbps'],
        ['4G (LTE)', 'dal 2012', 'Internet mobile veloce: **streaming, social, app**', 'decine–centinaia di Mbps'],
        ['5G', 'dal 2019', '**latenza bassissima**, moltissimi dispositivi connessi', 'centinaia di Mbps – oltre 1 Gbps'],
      ], [1600, 2100, 3500, 1800]),
      H('Che cosa cambia davvero con il 5G'),
      P('Il 5G non è solo “un 4G più veloce”. Porta tre miglioramenti distinti:'),
      L([
        '**banda molto più alta**: video in altissima definizione, realtà virtuale, Internet a casa senza fibra;',
        '**latenza bassissima**, pochi millisecondi: guida assistita, robot industriali, giochi in *cloud*;',
        '**moltissimi dispositivi per chilometro quadrato**: indispensabile per l’**Internet delle cose** (capitolo 9).',
      ]),
      P('Per le prestazioni migliori il 5G usa anche **frequenze più alte, che portano più dati ma arrivano meno lontano** (come i 5 GHz del Wi-Fi): servono quindi **più antenne, più piccole e più vicine tra loro**.'),
      S('La prima telefonata da un cellulare portatile fu fatta a New York il **3 aprile 1973** da **Martin Cooper**, ingegnere della Motorola, che chiamò per scherzo il rivale dei Bell Labs. Il telefono pesava circa un chilo e la batteria durava 30 minuti. Il primo **SMS** fu inviato nel **1992** nel Regno Unito: diceva “Merry Christmas”.'),
      FIG('foto', 'Il Motorola DynaTAC 8000X (1983), il primo cellulare in vendita, derivato dal prototipo di Cooper.', null, foto('DynaTAC8000X.jpg')),
      FIG('foto', 'Martin Cooper con il DynaTAC, nel 2007.', null, foto('2007Computex_e21Forum-MartinCooper.jpg')),
      ERR('«Le generazioni del cellulare cambiano solo la velocità.»', 'Il passaggio 1G → 2G è stato **da analogico a digitale**; il 3G ha portato **Internet** sul telefono; il 5G punta soprattutto su **latenza** e **numero di dispositivi**.'),
      D('Secondo voi che cosa porterà il 6G? A che cosa potrebbe servire una connessione ancora più veloce e con ancora meno ritardo?', 'opinione', 'Domanda aperta: realtà aumentata ovunque, veicoli autonomi, sensori ovunque. La ricerca è in corso e gli standard sono attesi intorno al 2030.'),
    ],
  },
  {
    titolo: 'I satelliti',
    blocchi: [
      P('I **satelliti per telecomunicazioni** **ricevono il segnale da Terra e lo ritrasmettono verso un altro punto**, superando montagne e oceani. Sono indispensabili dove i cavi non arrivano: navi, aerei, montagne, zone rurali, zone colpite da disastri.'),
      L([
        '**satelliti geostazionari**: a circa **36.000 km** di altezza, girano alla stessa velocità della Terra e quindi **sembrano fermi nel cielo**: l’antenna di casa può restare puntata sempre nello stesso punto e ne bastano pochi per coprire il pianeta. Ma **il segnale deve percorrere andata e ritorno quattro volte quella distanza** (casa → satellite → stazione a terra, e la risposta all’indietro), cioè circa 144.000 km: anche alla velocità della luce servono **oltre mezzo secondo** di **latenza**;',
        '**satelliti in orbita bassa** (LEO, *Low Earth Orbit*): a circa **550 km**, quindi **la latenza è bassa** (qualche decina di millisecondi). Però si muovono velocemente e ognuno resta visibile pochi minuti: **ne servono migliaia** che si passano il collegamento. È il caso delle costellazioni come **Starlink**.',
      ]),
      FIG('animazione', 'Fa capire: il ritardo dipende dalla distanza che il segnale deve percorrere; i geostazionari sono lontanissimi, quelli in orbita bassa vicini ma devono essere tantissimi. Scena iniziale: la Terra a sinistra con una casa; in alto lontano un satellite geostazionario (36.000 km), vicino alla Terra una fila di piccoli satelliti in orbita bassa (550 km); un orologio a lato segna 0 ms.', [
        'Una richiesta parte dalla casa verso il geostazionario e torna giù alla stazione a terra; poi la risposta rifà il viaggio al contrario. L’orologio segna circa 600 ms.',
        'La stessa richiesta via orbita bassa: il percorso è brevissimo, l’orologio segna circa 30 ms.',
        'I satelliti in orbita bassa scorrono: quello sopra la casa se ne va e il collegamento passa al successivo.',
        'Si vede tutta la costellazione: migliaia di satelliti per coprire la Terra.',
      ]),
      FIG('foto', 'Un’antenna Starlink su un tetto: punta il cielo e segue i satelliti che passano.', null, foto('web:https://www.dishytech.com/wp-content/uploads/2026/03/DSC00011-scaled.jpg|https://www.dishytech.com/starlink-mounting-options-a-guide-to-official-and-3rd-party-mounts/')),
      FIG('foto', 'Le scie di un treno di satelliti Starlink in una foto astronomica: si vedono passare in fila.', null, foto('Starlink_Satellites_Imaged_from_CTIO.jpg')),
      D('Perché non usiamo solo i satelliti al posto dei cavi, visto che non serve scavare?', 'anticipa', 'Perché la loro capacità totale è molto più bassa di quella dei cavi in fibra, i geostazionari hanno latenza alta e i satelliti costano, durano pochi anni e vanno sostituiti.'),
    ],
  },
  {
    titolo: 'I cavi sottomarini',
    blocchi: [
      P('Contrariamente a quanto molti pensano, **quasi tutto il traffico Internet tra i continenti (oltre il 95%) non passa dai satelliti, ma da cavi in fibra ottica posati sul fondo degli oceani**. Il motivo è la domanda precedente: **una coppia di fibre porta più dati di un intero satellite, con meno ritardo e a costi più bassi**. Nel mondo i cavi sono oltre 500, per più di un milione di chilometri.'),
      FIG('foto', 'Un cavo sottomarino in sezione: al centro poche fibre, intorno strati di protezione e armatura d’acciaio.', null, foto('web:https://www.circleid.com/images/uploads/13954a.jpg|https://circleid.com/posts/20230314-submarine-cable-resiliency-in-the-face-of-disruptions')),
      P('Un cavo sottomarino è grosso più o meno come un tubo da giardino, più spesso vicino alla costa dove è protetto da armature. Lungo il percorso ci sono **ripetitori** che amplificano la luce. **Ancore, reti da pesca, terremoti e anche sabotaggi possono danneggiarli**: per questo sono **infrastrutture strategiche**. Quando un cavo si rompe, **il traffico viene deviato su altri cavi**: la rete rallenta, ma non si ferma. Solo i paesi collegati da pochissimi cavi rischiano di restare isolati, come accadde a **Tonga nel 2022** dopo un’eruzione vulcanica.'),
      FIG('animazione', 'Fa capire: un messaggio da Roma a New York viaggia sotto il mare in fibra, e se un cavo si rompe il traffico prende un altro cavo. Scena iniziale: mappa stilizzata dell’Atlantico con Europa a destra e America a sinistra; tre cavi sottomarini (A, B, C) tra le due coste; un computer a Roma e un server a New York.', [
        'Un pacchetto parte da Roma, attraversa l’Europa fino alla costa e scende nel cavo A.',
        'Il pacchetto attraversa l’oceano nel cavo A e arriva al server di New York.',
        'Un’ancora danneggia il cavo A (X rossa).',
        'Il pacchetto successivo viene deviato sul cavo B e arriva lo stesso; compare la scritta “più traffico su B: un po’ più lento”.',
      ]),
      FIG('foto', 'La mappa mondiale dei cavi sottomarini. Osservare: quanti cavi attraversano l’Atlantico e il Mediterraneo, e quanti pochi raggiungono alcune isole del Pacifico.', null, foto('web:https://www2.telegeography.com/hubfs/2025/Blog%20Assets/Submarine_Cable_Map_2025_Global-656609b2ac4cce708aa8385ae0ff644b-1.jpg|https://resources.telegeography.com/2025-submarine-cable-map')),
      P('**L’Italia, al centro del Mediterraneo, è un punto di approdo importante** per i cavi tra Europa, Africa, Medio Oriente e Asia: ad esempio in Sicilia (Mazara del Vallo, Catania) e a Genova.'),
      S('Il primo cavo telegrafico transatlantico fu posato nel **1858** tra Irlanda e Terranova: il messaggio di saluto della regina Vittoria al presidente americano impiegò oltre 16 ore per essere trasmesso e il cavo si guastò dopo tre settimane. Il primo collegamento duraturo arrivò nel **1866**, posato dalla gigantesca nave **Great Eastern**. Oggi molti cavi appartengono alle grandi aziende del web, come Google e Meta.'),
      FIG('foto', 'La Great Eastern nel 1866, la nave che posò il primo cavo transatlantico duraturo.', null, foto('Great_Eastern_1866-crop.jpg')),
      ERR('«Internet passa dal cielo, tramite i satelliti e il *cloud*.»', 'Internet è fatta soprattutto di **cavi**, posati sotto terra e **sotto il mare**, e di edifici pieni di computer (capitolo 6). La parola *cloud* inganna.'),
      D('Che cosa succederebbe se venissero tagliati i cavi tra Europa e America?', 'anticipa', 'Il traffico verrebbe deviato su altri percorsi (per esempio attraverso l’Asia), con forti rallentamenti; Internet non si fermerebbe, perché la rete ha strade alternative.'),
    ],
  },
  ],
  ricorda: [
    'I **mezzi guidati** (rame, fibra) portano il segnale dentro un cavo: più **veloci, stabili e sicuri**; i **non guidati** (Wi-Fi, Bluetooth, cellulare, satellite) usano onde elettromagnetiche: più **comodi**, ma sensibili a distanza, ostacoli e interferenze.',
    'Il **doppino** ha coppie di fili **intrecciati**: il ricevitore fa la **differenza** tra i due fili e il disturbo, uguale su entrambi, si annulla. Cavo Ethernet: connettore **RJ45**, categorie, massimo circa **100 m**.',
    'Il **coassiale** protegge il filo centrale con una **calza metallica** che fa da scudo.',
    'La **fibra ottica** porta **impulsi di luce** che restano dentro per **riflessione totale**: banda enorme, lunghe distanze, nessun disturbo elettromagnetico; non va piegata troppo.',
    'In **FTTC** l’ultimo tratto è in **rame** e la velocità (fino a ~200 Mbps) **cala con la distanza**; in **FTTH** la fibra arriva in casa (1–10 Gbps).',
    'Il **Wi-Fi** a **2,4 GHz** arriva più lontano ma è più lento; a **5–6 GHz** è più veloce ma con meno portata. Il **Bluetooth** collega dispositivi vicinissimi con pochissimo consumo. **Wi-Fi ≠ Internet.**',
    'La **rete cellulare** è fatta di **celle** con un’antenna; spostandosi si passa da una all’altra con l’**handover**; in città le celle sono **piccole** perché ogni antenna serve pochi utenti.',
    'Ogni **generazione** (1G → 5G) ha cambiato gli usi: analogico → digitale e SMS → Internet → app e streaming → **latenza bassissima** e moltissimi dispositivi.',
    'I satelliti **geostazionari** (36.000 km) sembrano fermi ma hanno **oltre mezzo secondo** di latenza; quelli in **orbita bassa** (~550 km) hanno latenza bassa ma ne servono **migliaia**.',
    'Oltre il **95%** del traffico tra continenti passa dai **cavi sottomarini** in fibra; se uno si rompe, il traffico viene **deviato su altri cavi**.',
  ],
});
