const U = require('./foto.js');
const foto = (file) => {
  if (file.startsWith('pexels:')) { const i = file.split(':')[1]; return { file: 'Pexels ' + i, url: `https://images.pexels.com/photos/${i}/pexels-photo-${i}.jpeg?auto=compress&cs=tinysrgb&w=1200`, pagina: `https://www.pexels.com/photo/${i}/` }; }
  if (file.startsWith('unsplash:')) { const i = file.split(':')[1]; return { file: 'Unsplash ' + i, url: `https://images.unsplash.com/${i}?w=1200&q=80&fm=jpg`, pagina: 'https://unsplash.com/' }; }
  return { file, url: U[file] };
};

module.exports = ({ P, H, L, N, F, T, S, E, LAB, ERR, D, FIG }) => ({
  titolo: 'I dispositivi di rete',
  intro: 'Gli apparati che collegano i computer tra loro e con Internet: che cosa fa ciascuno, in che cosa differiscono e come sono combinati nella rete di casa.',
  sezioni: [
  {
    titolo: 'La scheda di rete',
    blocchi: [
      P('La **scheda di rete** (NIC, *Network Interface Card*) è **il componente che permette a un dispositivo di collegarsi a una rete**. Può essere **cablata**, con la presa RJ45 per il cavo Ethernet, oppure **wireless**, per il Wi-Fi. Nei portatili e nei telefoni è integrata nella scheda madre; nei computer fissi può essere una scheda aggiuntiva o una chiavetta USB.'),
      FIG('foto', 'Una scheda di rete Ethernet da inserire in un computer fisso: si vedono la presa RJ45 e i chip.', null, foto('Ethernet_pci_card.jpg')),
      FIG('foto', 'Una chiavetta USB Wi-Fi: anche questa è una scheda di rete, ma senza fili.', null, foto('USB-wireless-adapter.jpg')),
      P('Ogni scheda di rete ha un **identificativo unico al mondo, assegnato dal produttore: l’indirizzo MAC** (*Media Access Control*). È formato da 48 bit, scritti come 6 coppie di cifre esadecimali, ad esempio `3C:22:FB:7A:10:9E`; le prime tre coppie identificano il produttore.'),
      P('L’indirizzo MAC funziona come il codice fiscale della scheda: **dice chi è il dispositivo, ma non dove si trova**. Per sapere dove mandare i dati in Internet serve un altro indirizzo, l’**indirizzo IP**, che **cambia a seconda della rete** a cui ci si collega (capitolo 5).'),
      T([
        ['', 'Indirizzo MAC', 'Indirizzo IP'],
        ['Che cosa indica', 'chi è il dispositivo', 'dove si trova nella rete'],
        ['Chi lo assegna', 'il produttore della scheda', 'la rete a cui ci si collega'],
        ['Cambia?', 'no (salvo il MAC casuale dei telefoni)', 'sì, a ogni rete diversa'],
        ['Esempio', '`3C:22:FB:7A:10:9E`', '`192.168.1.4`'],
        ['Analogia', 'codice fiscale', 'indirizzo di casa'],
      ], [2200, 3400, 3400]),
      E('Per trovare il proprio indirizzo MAC: sul telefono, nelle impostazioni Wi-Fi o nelle informazioni sul dispositivo; su Windows, nelle proprietà della connessione di rete. Molti telefoni moderni usano un **MAC casuale** diverso per ogni rete Wi-Fi, per non essere “seguiti” da una rete all’altra.'),
      D('Se porto il telefono da casa a scuola, che cosa cambia tra MAC e IP?', 'anticipa', 'Il MAC resta uguale, perché dice chi è il telefono; l’IP cambia, perché lo assegna la rete a cui ci si collega.'),
    ],
  },
  {
    titolo: 'Hub e switch',
    blocchi: [
      P('Hub e switch **collegano tra loro più computer della stessa rete locale (LAN)** con topologia a stella. Da fuori sembrano identici, una scatola con molte prese RJ45, ma **il comportamento è molto diverso**.'),
      L([
        'L’**hub** è un dispositivo “stupido”: quando riceve dati da una porta **li ripete su tutte le altre porte**. Ogni computer riceve tutto e scarta ciò che non è per lui. Può trasmettere un solo computer alla volta (half-duplex), perché tutte le porte dell’hub condividono lo stesso “filo”: **se due trasmettono insieme, i segnali si sovrappongono e diventano illeggibili**. È una **collisione**, e i dati vanno ritrasmessi.',
        'Lo **switch** è “intelligente”: **impara quale computer è collegato a quale porta e invia i dati solo alla porta del destinatario**. Più coppie di computer possono comunicare contemporaneamente, in full-duplex.',
      ]),
      FIG('foto', 'Un vecchio hub Ethernet a 8 porte (anni ’90): da fuori è quasi identico a uno switch.', null, foto('HP_EtherTwist_Hub8.jpg')),
      FIG('foto', 'Uno switch con i cavi collegati: tante prese RJ45, una per ogni computer.', null, foto('pexels:32698413')), FIG('foto', 'Switch in un armadio di rete, con decine di cavi: così sono fatte le reti di scuole e uffici.', null, foto('pexels:13963756')),
      P('L’analogia: **l’hub è un postino che legge ad alta voce ogni lettera nel cortile** del condominio, e ognuno ascolta per capire se è per lui; **lo switch è un postino che mette ogni lettera nella cassetta giusta**.'),
      FIG('animazione', 'Fa capire: hub e switch sembrano uguali ma si comportano in modo opposto; con l’hub tutti ricevono tutto e due trasmissioni insieme si distruggono, con lo switch ogni pacchetto va solo al destinatario e più conversazioni avvengono insieme. Scena iniziale: quattro computer A, B, C, D collegati a una scatola centrale con scritto “hub”.', [
        'A invia un pacchetto per C: il pacchetto arriva all’hub.',
        'L’hub lo copia su tutte le porte: C lo tiene, B e D lo ricevono e lo scartano (una X su ciascuno).',
        'A e B trasmettono nello stesso momento: i due pacchetti si scontrano nell’hub e vanno persi (collisione).',
        'La scatola diventa uno switch: A invia a C e il pacchetto va solo a C; B e D non ricevono niente.',
        'Contemporaneamente B invia a D: due conversazioni insieme, senza disturbarsi.',
      ]),
      T([
        ['', 'Hub', 'Switch'],
        ['Come inoltra i dati', 'a tutte le porte', 'solo alla porta del destinatario'],
        ['Usa l’indirizzo MAC?', 'no', 'sì, tiene una tabella MAC–porta'],
        ['Collisioni', 'frequenti', 'praticamente assenti'],
        ['Prestazioni', 'basse: la banda è condivisa tra tutti', 'alte: ogni porta ha la sua banda'],
        ['Sicurezza', 'bassa: tutti “sentono” tutto', 'migliore'],
        ['Oggi', 'praticamente scomparso', 'standard in ogni rete'],
      ], [2600, 3200, 3200]),
      H('Come impara lo switch'),
      P('Lo switch non viene programmato a mano: **impara da solo leggendo l’indirizzo MAC del mittente** di ogni pacchetto che riceve e **annotando in una tabella MAC–porta** su quale porta l’ha visto arrivare. Se deve inviare a un destinatario che non conosce ancora, fa come l’hub e lo invia a tutti; appena il destinatario risponde, lo impara.'),
      FIG('animazione', 'Fa capire: la tabella dello switch non è scritta in anticipo, si riempie da sola osservando il traffico; per questo all’inizio lo switch si comporta come un hub. Scena iniziale: lo switch con le porte 1–4 e i computer A, B, C, D; a lato la tabella MAC–porta vuota.', [
        'A invia un pacchetto a C: lo switch non sa dove sia C e lo manda a tutti, ma intanto scrive «MAC di A → porta 1».',
        'C risponde ad A: lo switch sa già dove si trova A e lo manda solo alla porta 1; intanto scrive «MAC di C → porta 3».',
        'A invia di nuovo a C: ora il pacchetto va diretto alla porta 3, senza disturbare B e D.',
      ]),
      ERR("«Per collegare la rete di casa a Internet basta uno switch.»", "Lo switch collega dispositivi **nella stessa rete locale**; per collegare **reti diverse** serve il **router**."),
      D('Perché secondo voi l’hub è scomparso dal mercato?', 'verifica', 'Lo switch fa lo stesso lavoro molto meglio (niente collisioni, più banda, più sicurezza) e oggi costa praticamente uguale.'),
    ],
  },
  {
    titolo: 'Il router',
    blocchi: [
      P('Il **router** (instradatore) **collega reti diverse tra loro e decide quale strada devono seguire i dati** per arrivare a destinazione. Mentre lo switch lavora con gli indirizzi MAC dentro una LAN, **il router lavora con gli indirizzi IP** e sceglie il percorso tra le reti.'),
      P('In Internet ci sono milioni di router, collegati come gli incroci di una rete stradale. Ogni router guarda l’indirizzo IP di destinazione del pacchetto e **lo inoltra al router successivo più adatto, usando una tabella di instradamento** (capitolo 6). Un pacchetto che va dall’Italia agli Stati Uniti attraversa in genere dai 10 ai 20 router.'),
      P('L’analogia è quella di un **centro di smistamento postale**: non consegna la lettera a casa, ma guarda la città di destinazione e la manda al centro successivo nella direzione giusta.'),
      FIG('animazione', 'Fa capire: nessun router conosce tutto il percorso; ognuno decide solo il passo successivo, e se una strada è interrotta il pacchetto ne prende un’altra. Scena iniziale: tre reti locali (casa, scuola, ufficio) collegate da quattro router R1–R4 disposti a rombo; un pacchetto con l’etichetta “→ scuola” esce dalla rete di casa.', [
        'Il pacchetto arriva a R1; accanto compare la tabella di R1 con la riga «scuola → via R3».',
        'R1 lo inoltra a R3; R3 consulta la sua tabella e lo passa a R4.',
        'R4 lo consegna alla rete della scuola, che si illumina.',
        'Il collegamento R1–R3 si interrompe (una X rossa): la tabella di R1 si aggiorna in «scuola → via R2» e il pacchetto successivo arriva lo stesso passando da R2.',
      ]),
      FIG('foto', 'Un router professionale Cisco, come quelli usati dagli operatori e nelle aziende.', null, foto('Cisco_2800_series_router_(1).jpg')),
      S('Uno dei primi router commerciali fu il **Cisco AGS** del 1986. Cisco era stata fondata due anni prima da **Leonard Bosack e Sandy Lerner**, due dipendenti della Stanford University che volevano far comunicare le reti di dipartimenti diversi dell’università.'),
      FIG('foto', 'Il router Cisco AGS del 1986, oggi conservato al Computer History Museum.', null, foto('Cisco_Advanced_Gateway_Server_(AGS)_router_(1986)_-_Computer_History_Museum.jpg')),
      ERR("«Il router di casa conosce tutta la strada fino al sito che apro.»", "Ogni router decide **solo il passo successivo**: il percorso nasce da tante decisioni locali."),
    ],
  },
  {
    titolo: 'Il modem',
    blocchi: [
      P('Il **modem** (da **mo**dulatore-**dem**odulatore) **trasforma i dati digitali del computer in un segnale adatto alla linea dell’operatore**, cioè il rame telefonico, il cavo, la fibra o la rete cellulare, **e viceversa**:'),
      L([
        '**modulazione**: da bit a segnale adatto al canale, in trasmissione;',
        '**demodulazione**: da segnale a bit, in ricezione.',
      ]),
      FIG('animazione', 'Fa capire: che cosa vuol dire “modulare”: i bit non possono viaggiare così come sono su una linea pensata per altro, quindi diventano variazioni di un’onda e poi tornano bit. Scena iniziale: due computer lontani, ciascuno collegato al suo modem; tra i due modem una lunga linea etichettata “linea dell’operatore” su cui scorre un’onda regolare (la portante) che non trasporta ancora nulla.', [
        'Dal computer di sinistra escono i bit 1 0 1 1 0.',
        'Il modem modula l’onda: dove c’è un 1 l’onda diventa alta, dove c’è uno 0 diventa bassa (modulazione di ampiezza, semplificata).',
        'L’onda modulata viaggia lungo la linea fino al modem di destra.',
        'Il modem di destra misura l’altezza dell’onda e ricostruisce 1 0 1 1 0: è la demodulazione.',
      ]),
      P('A seconda della tecnologia si parla di **modem ADSL e VDSL** (sul rame telefonico), di **ONT** per la fibra FTTH (**l’apparecchio a cui arriva la fibra in casa**) e di **modem 4G/5G**, come quello integrato nei telefoni o nelle “saponette” portatili.'),
      FIG('foto', 'Un modem esterno Hayes del 1982, uno dei più diffusi dei primi anni: si collegava al computer da una parte e alla presa del telefono dall’altra.', null, foto('Hayes_Smartmodem_1982_(2).jpg')),
      FIG('foto', 'Il retro di un modem esterno per linea telefonica: la presa per il telefono e la porta seriale verso il computer.', null, foto('External_dialup_modem_back_panel.jpg')),
      FIG('foto', 'Un ONT (terminale ottico) per la fibra FTTH: è il punto in cui la fibra dell’operatore entra in casa.', null, foto('FTTH_ONU2.JPG')),
      S('I primi modem, dagli anni ’60 agli anni ’90, trasformavano i bit in **suoni** udibili sulla linea telefonica: chi usava Internet negli anni ’90 ricorda il “canto” di fischi e gracchi durante la connessione. Mentre si navigava il telefono di casa era occupato, e si pagava a tempo, come una telefonata. Il massimo raggiunto da quei modem fu **56 kbps**.'),
      ERR("«La scatola con le luci è il modem, quindi fa tutto lui.»", "Il modem **traduce il segnale** per la linea dell’operatore; il resto lo fanno router, switch e access point, spesso nella stessa scatola."),
    ],
  },
  {
    titolo: 'L’access point',
    blocchi: [
      P('L’**access point** (punto di accesso) **crea una rete Wi-Fi e collega i dispositivi senza fili alla rete cablata**. In casa è quasi sempre integrato nel router; **nelle scuole, negli uffici e negli hotel ci sono molti access point distribuiti negli ambienti**, spesso sul soffitto, collegati via cavo a uno switch.'),
      FIG('foto', 'Access point sul soffitto: il dispositivo che crea il Wi-Fi in scuole e uffici.', null, foto('unsplash:photo-1785682117495-d87ff069cdb5')),
      P('Un singolo access point copre una zona limitata: muri, pavimenti e distanza indeboliscono il segnale. Per coprire spazi più grandi si usano:'),
      L([
        'i **ripetitori** (o estensori) Wi-Fi, che **ricevono il segnale e lo ritrasmettono** verso le zone lontane; sono economici, ma spesso **dimezzano la banda**, perché usano lo stesso canale radio sia per ricevere dal router sia per ritrasmettere ai dispositivi, e quindi devono alternarsi;',
        'i sistemi **mesh**, formati da **più unità che collaborano per creare un’unica rete Wi-Fi** in tutta la casa; il telefono passa da un’unità all’altra senza accorgersene.',
      ]),
      FIG('foto', 'Un’unità di un sistema mesh: più unità come questa, sparse per la casa, creano un’unica rete Wi-Fi.', null, foto('pexels:1024697')),
      FIG('schema', 'Pianta di una casa di sei stanze in tre versioni affiancate: solo router con access point (metà casa colorata, metà no); router più ripetitore (copertura estesa, con l’indicazione “banda ridotta”); sistema mesh con tre unità (tutta la casa colorata, un’unica rete).'),
      D('Guardate il soffitto dei corridoi o delle aule: riuscite a trovare gli access point della scuola? Quanti ce ne sono sul nostro piano?', 'preconoscenze', 'Sono dischi o scatolette bianche con una luce; in una scuola ce n’è uno ogni poche aule, per coprire tutto il piano.'),
    ],
  },
  {
    titolo: 'Il firewall',
    blocchi: [
      P('Il **firewall** (letteralmente “muro tagliafuoco”) **controlla il traffico tra una rete e l’esterno e blocca le comunicazioni non autorizzate**, secondo regole stabilite dall’amministratore, ad esempio “blocca i collegamenti in entrata non richiesti” o “blocca i siti di gioco d’azzardo”.'),
      P('Può essere **un apparato dedicato, una funzione del router o un programma sul computer**: Windows, ad esempio, ne ha uno integrato. Le reti aziendali e scolastiche usano apparati dedicati, quelle di casa la funzione integrata nel router.'),
      P('Il firewall è come il **portiere di un palazzo**: controlla chi entra e chi esce secondo le istruzioni ricevute. **Non è però un antivirus**: se l’utente scarica volontariamente un file pericoloso, il firewall lo lascia passare, perché la richiesta è partita dall’interno (capitolo 10).'),
      FIG('schema', 'Il firewall come un muro con una porta tra “Internet” e “rete di casa”: accanto, il cartello delle regole; una freccia verde (risposta a una richiesta fatta da dentro) passa, una freccia rossa (collegamento non richiesto da fuori) si ferma contro il muro, una freccia arancione (file infetto scaricato dall’utente) passa con un punto esclamativo.'),
      E('La rete della scuola ha un firewall che applica un **filtro dei contenuti**: per questo alcuni siti non si aprono dal Wi-Fi della scuola ma si aprono da casa.'),
      ERR("«Ho il firewall attivo, quindi il computer è protetto da tutto.»", "Il firewall **filtra le connessioni**, non controlla i file: servono anche **antivirus, aggiornamenti e prudenza**."),
    ],
  },
  {
    titolo: 'La rete di casa smontata pezzo per pezzo',
    blocchi: [
      P('Il “router” che l’operatore installa in casa è in realtà **un dispositivo tutto-in-uno, che contiene cinque apparati diversi**:'),
      N([
        'un **modem** (oppure il collegamento a un ONT, per la fibra), che parla con la rete dell’operatore;',
        'un **router**, che collega la rete di casa a Internet e distribuisce gli indirizzi ai dispositivi (DHCP, capitolo 5);',
        'uno **switch**, con 2–4 prese Ethernet per collegare computer, console e smart TV via cavo;',
        'un **access point**, che crea la rete Wi-Fi;',
        'un **firewall**, che protegge la rete di casa dall’esterno.',
      ]),
      FIG('foto', 'Un modem-router ADSL aperto, con le parti interne etichettate: si riconoscono i componenti delle varie funzioni dentro un’unica scheda.', null, foto('ADSL_modem_router_internals_labeled.jpg')),
      FIG('foto', 'Il retro di un modem-router: la presa per la linea dell’operatore e le prese LAN dello switch. Da mostrare indicando a quale funzione corrisponde ogni presa.', null, foto('Adsl_connections.jpg')),
      FIG('foto', 'Il modem-router di casa: da fuori è una scatola sola.', null, foto('pexels:32698507')),
      T([
        ['Dispositivo', 'Che cosa collega', 'Usa', 'Analogia'],
        ['Scheda di rete', 'il dispositivo alla rete', 'indirizzo MAC', 'la porta di casa'],
        ['Hub', 'computer della stessa LAN, ripetendo a tutti', '—', 'chi legge le lettere ad alta voce nel cortile'],
        ['Switch', 'computer della stessa LAN, in modo mirato', 'indirizzi MAC', 'il postino del condominio'],
        ['Router', 'reti diverse tra loro', 'indirizzi IP', 'il centro di smistamento postale'],
        ['Modem', 'la casa alla linea dell’operatore', 'segnali', 'il traduttore'],
        ['Access point', 'i dispositivi wireless alla rete cablata', 'onde radio', 'la porta del Wi-Fi'],
        ['Firewall', 'filtra il traffico tra dentro e fuori', 'regole', 'il portiere'],
      ], [1800, 3000, 1600, 2600]),
      D('Guardate il router di casa vostra: quante prese ha? Quali luci ci sono e che cosa pensate che indichino?', 'verifica', 'Di solito una presa per la linea e 2–4 prese LAN (lo switch); le luci indicano alimentazione, linea, Internet, Wi-Fi e prese LAN in uso.'),
    ],
  },
  ],
  ricorda: [
    'La **scheda di rete** collega un dispositivo alla rete e ha un **indirizzo MAC** unico, che dice **chi è** il dispositivo; l’**indirizzo IP** dice invece **dove si trova** e cambia da rete a rete.',
    'L’**hub** ripete i dati su **tutte le porte** e causa **collisioni**; lo **switch** li invia **solo alla porta del destinatario** e permette più conversazioni insieme.',
    'Lo switch **impara da solo** la tabella MAC–porta leggendo il mittente di ogni pacchetto.',
    'Lo switch lavora **dentro una LAN**; il **router** collega **reti diverse** e, guardando l’**indirizzo IP**, sceglie solo il **passo successivo** del percorso.',
    'Il **modem** trasforma i bit in un segnale adatto alla linea dell’operatore (**modulazione**) e viceversa (**demodulazione**); per la fibra in casa c’è l’**ONT**.',
    'L’**access point** crea la rete **Wi-Fi**; **ripetitori** e sistemi **mesh** ne estendono la copertura.',
    'Il **firewall** blocca le **comunicazioni non autorizzate** secondo delle regole, ma **non è un antivirus**.',
    'Il “router” di casa è un **tutto-in-uno**: modem, router, switch, access point e firewall nella stessa scatola.',
  ],
});
