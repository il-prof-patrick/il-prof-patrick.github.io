const U = require('./foto.js');
const foto = (file) => {
  if (file.startsWith('pexels:')) { const i = file.split(':')[1]; return { file: 'Pexels ' + i, url: `https://images.pexels.com/photos/${i}/pexels-photo-${i}.jpeg?auto=compress&cs=tinysrgb&w=1200`, pagina: `https://www.pexels.com/photo/${i}/` }; }
  if (file.startsWith('unsplash:')) { const i = file.split(':')[1]; return { file: 'Unsplash ' + i, url: `https://images.unsplash.com/${i}?w=1200&q=80&fm=jpg`, pagina: 'https://unsplash.com/' }; }
  return { file, url: U[file] };
};

module.exports = ({ P, H, L, N, F, T, S, E, LAB, ERR, D, FIG }) => ({
  titolo: 'Comunicare e trasmettere',
  intro: 'Prima delle reti di computer c’è la comunicazione: chi parla, chi ascolta, attraverso che cosa. Qui si fissano i concetti di base e le unità di misura che serviranno in tutto il modulo.',
  sezioni: [
  {
    titolo: 'Comunicare a distanza',
    blocchi: [
      D('Elencate tutti i modi in cui avete comunicato con qualcuno che non era nella stessa stanza nelle ultime 24 ore.', 'preconoscenze', 'Messaggi, vocali, chiamate, videochiamate, social, mail: in tutti ci sono mittente, destinatario, messaggio, codice, canale e rumore.'),
      P('Comunicare significa **trasferire un’informazione da chi la possiede a chi non la possiede**. Ogni comunicazione, dalla più antica alla più moderna, ha **sempre gli stessi sei elementi**:'),
      T([
        ['Elemento', 'Che cos’è', 'Esempio: un messaggio WhatsApp'],
        ['Mittente (sorgente)', 'chi invia l’informazione', 'tu che scrivi'],
        ['Destinatario', 'chi la riceve', 'il tuo amico'],
        ['Messaggio', 'il contenuto da trasmettere', '“Ci vediamo alle 5?”'],
        ['Codice', 'le regole con cui il messaggio è rappresentato', 'la lingua italiana, poi i bit'],
        ['Canale', 'il mezzo fisico attraverso cui viaggia il messaggio', 'onde radio, cavi, fibra…'],
        ['Rumore', 'tutto ciò che disturba o altera il messaggio', 'segnale debole, interferenze'],
      ], [2300, 3700, 3000]),
      FIG('schema', 'Lo schema classico della comunicazione: mittente → codifica → canale (con una nuvoletta di “rumore” che lo disturba) → decodifica → destinatario. Sotto, lo stesso schema applicato al messaggio WhatsApp, con le icone di telefono, antenna e cavo.'),
      P('Perché la comunicazione funzioni, **mittente e destinatario devono usare lo stesso codice**: se scrivo in giapponese a chi non lo conosce, il messaggio arriva ma non viene capito. Nelle reti di computer questo accordo sul codice e sulle regole della conversazione si chiama **protocollo** (capitolo 5).'),
      P('Il **rumore** è sempre presente: una voce in un’aula chiassosa, un segnale Wi-Fi attraverso un muro spesso, un cavo vicino a un motore elettrico. Una buona comunicazione **non elimina il rumore, ma lo tollera**: vedremo che il digitale è nato proprio per questo.'),
      S('Lo schema mittente–canale–destinatario con il rumore fu formalizzato nel 1948 dall’ingegnere americano **Claude Shannon** nell’articolo *A Mathematical Theory of Communication*, considerato l’atto di nascita della teoria dell’informazione. Nello stesso articolo compare per la prima volta in stampa la parola **bit** (da *binary digit*, cifra binaria), suggerita dal collega John Tukey.'),
      FIG('foto', 'Ritratto di Claude Shannon, da affiancare al riquadro storico.', null, foto('ClaudeShannon_MFO3807.jpg')),
      ERR("«WhatsApp è il canale attraverso cui arriva il mio messaggio.»", "WhatsApp è il **servizio**; il canale sono le **onde radio, i cavi e le fibre** su cui viaggiano i dati."),
    ],
  },
  {
    titolo: 'Dall’informazione ai bit',
    blocchi: [
      P('I computer rappresentano ogni informazione (testi, immagini, suoni, video) con **due soli simboli, 0 e 1**. Ogni singola cifra binaria è un **bit**, la più piccola unità di informazione. **Otto bit formano un byte**, che basta per rappresentare, ad esempio, un carattere di testo: la lettera A è `01000001`.'),
      P('Per trasmettere i bit in rete bisogna **trasformarli in un segnale fisico** che possa viaggiare sul canale. A seconda del mezzo, il bit diventa:'),
      L([
        'un **livello di tensione elettrica** su un cavo di rame (ad esempio tensione alta = 1, bassa = 0);',
        'un **impulso di luce** in una fibra ottica (luce accesa = 1, spenta = 0, in modo semplificato);',
        'una **variazione di un’onda radio** nell’aria (Wi-Fi, rete cellulare, Bluetooth).',
      ]),
      FIG('animazione', 'Fa capire: lo stesso bit diventa cose fisiche diverse a seconda del mezzo, ma resta la stessa informazione. Scena iniziale: la lettera A scritta su un telefono a sinistra; a destra tre “tubi” sovrapposti etichettati rame, fibra, aria, ancora vuoti.', [
        'La lettera A si trasforma nella sequenza `01000001`.',
        'Nel tubo del rame gli otto bit diventano gradini di tensione alta e bassa.',
        'Nel tubo della fibra diventano lampi di luce accesi e spenti.',
        'Nel tubo dell’aria diventano un’onda che cambia forma.',
        'All’uscita dei tre tubi si ricompone sempre `01000001`, cioè la lettera A.',
      ]),
      H('Analogico e digitale'),
      P('Un segnale **analogico varia in modo continuo**, come la voce umana o la lancetta di un orologio. Un segnale **digitale assume solo alcuni valori distinti**, come le cifre di un orologio digitale.'),
      P('Il digitale ha un grande vantaggio: **è molto più resistente al rumore**, perché chi riceve deve solo distinguere “alto” da “basso”, non misurare il valore esatto. Inoltre **gli errori si possono riconoscere e correggere** aggiungendo bit di controllo. Per questo oggi quasi tutte le comunicazioni, anche la voce al telefono, sono digitali.'),
      FIG('animazione', 'Fa capire: perché il digitale resiste al rumore e l’analogico no. Scena iniziale: due grafici uno sopra l’altro, un’onda continua (analogico) e un’onda a gradini con sotto i bit 1 0 1 1 0 (digitale); tra i due, una manopola “rumore” a zero.', [
        'La manopola sale un po’: entrambi i segnali si sporcano con piccole oscillazioni.',
        'Il ricevitore analogico ricostruisce l’onda: la forma è già diversa dall’originale.',
        'Il ricevitore digitale guarda solo se il segnale è sopra o sotto una soglia (linea tratteggiata): legge ancora 1 0 1 1 0.',
        'Il rumore aumenta ancora: l’analogico è irriconoscibile, il digitale si legge ancora; solo con un rumore enorme un bit si sbaglia e viene segnato in rosso.',
      ]),
      FIG('foto', 'Un oscilloscopio che mostra un’onda continua e un’onda quadra: i due tipi di segnale visti su uno strumento vero.', null, foto('Oscilloscope_sine_square.jpg')),
      E('Il **codice Morse** è un antenato della trasmissione digitale: usa **due simboli (punto e linea) più le pause** per rappresentare le lettere. La richiesta di soccorso **SOS** è · · · — — — · · ·, scelta perché facilissima da riconoscere anche con un segnale disturbato.'),
      FIG('foto', 'Tasto telegrafico e “sounder” dell’Ottocento: con il tasto si inviavano punti e linee del codice Morse.', null, foto('Old_telegraph_instruments_morse_key_and_morse_sounder.JPG')),
      ERR("«Digitale vuol dire moderno, qualcosa che passa da Internet.»", "Digitale vuol dire **rappresentato con valori distinti**: il Morse dell’Ottocento è digitale, un disco in vinile è analogico."),
      D('Un file da 8 megabyte contiene più o meno bit di un file da 8 megabit?', 'verifica', 'Il file da 8 megabyte: 8 MB = 64 megabit, perché ogni byte è fatto di 8 bit.'),
    ],
  },
  {
    titolo: 'Le modalità di trasmissione',
    blocchi: [
      P('Un canale di comunicazione può essere usato in tre modi diversi, a seconda di **in quale direzione viaggiano i dati e se possono farlo contemporaneamente**:'),
      T([
        ['Modalità', 'Come funziona', 'Esempi'],
        ['Simplex', 'i dati viaggiano **in una sola direzione**, sempre la stessa', 'radio FM, televisione, un sensore che invia la temperatura'],
        ['Half-duplex', 'i dati viaggiano **in entrambe le direzioni, ma a turno**', 'walkie-talkie (“passo”), vecchie reti con hub'],
        ['Full-duplex', 'i dati viaggiano **in entrambe le direzioni contemporaneamente**', 'telefonata, videochiamata, reti moderne con switch'],
      ], [1800, 4200, 3000]),
      FIG('animazione', 'Fa capire: la differenza tra le tre modalità è un comportamento nel tempo (chi può trasmettere e quando), non una proprietà del cavo. Scena iniziale: tre strade una sopra l’altra tra due città A e B: senso unico, strada stretta con semaforo, strada a doppia corsia.', [
        'Simplex: le auto-pacchetto partono solo da A verso B; nessuna può tornare.',
        'Half-duplex: passano le auto da A a B, poi il semaforo cambia e passano quelle da B ad A; mai insieme.',
        'Half-duplex: due auto partono insieme dai due lati e si scontrano al centro (collisione).',
        'Full-duplex: le auto viaggiano nei due sensi contemporaneamente, ognuna nella sua corsia.',
      ]),
      D('Una lezione in cui solo il professore parla è simplex, half-duplex o full-duplex? E una discussione in classe con alzata di mano?', 'verifica', 'La lezione frontale è (quasi) simplex; la discussione con alzata di mano è half-duplex, perché si parla a turno.'),
    ],
  },
  {
    titolo: 'Larghezza di banda',
    blocchi: [
      P('La **larghezza di banda** (in inglese *bandwidth*) è **la quantità massima di dati che un canale può trasportare in un secondo**. Si misura in **bit al secondo** (bps) e nei suoi multipli:'),
      T([
        ['Unità', 'Simbolo', 'Valore'],
        ['kilobit al secondo', 'kbps (o kbit/s)', '1.000 bit al secondo'],
        ['megabit al secondo', 'Mbps', '1.000.000 bit al secondo'],
        ['gigabit al secondo', 'Gbps', '1.000.000.000 bit al secondo'],
        ['terabit al secondo', 'Tbps', '1.000.000.000.000 bit al secondo'],
      ], [3000, 2500, 3500]),
      P('Nel linguaggio comune si dice “velocità della connessione”, ma è più corretto parlare di **banda** o **capacità**. Il segnale, infatti, **viaggia sempre alla stessa velocità, fissata dalla fisica del mezzo**: nel rame e nella fibra circa 200.000 km al secondo, due terzi della velocità della luce. Una connessione “più veloce” non spinge i bit più in fretta: **ne mette di più sul canale ogni secondo**, perché i dispositivi alle due estremità sanno trasmettere e distinguere segnali più fitti.'), P('L’analogia è il **tubo dell’acqua**: l’acqua scorre sempre alla stessa velocità, ma in un tubo più largo ne passa di più ogni secondo. La banda è la larghezza del tubo, non la velocità dell’acqua.'),
      H('Bit e byte: l’errore più comune'),
      P('**Le connessioni si misurano in bit al secondo (Mbps, b minuscola), le dimensioni dei file in byte (MB, B maiuscola)**. Poiché 1 byte = 8 bit, con una connessione da 100 Mbps si scaricano al massimo 100 ÷ 8 = 12,5 MB al secondo.'),
      F('MB al secondo = Mbps ÷ 8'),
      E([
        'Quanto tempo serve per scaricare un videogioco da 50 GB con una connessione da 100 Mbps?',
        '50 GB = 50 × 8 = 400 gigabit = 400.000 megabit. Tempo = 400.000 ÷ 100 = 4.000 secondi, cioè circa 1 ora e 7 minuti (nel caso ideale; nella realtà un po’ di più).',
      ]),
      H('Valori tipici'),
      P('I valori seguenti sono **indicativi** (dipendono dall’operatore, dalla distanza, dal traffico) e vanno aggiornati periodicamente:'),
      T([
        ['Tecnologia', 'Banda tipica in download'],
        ['Vecchio modem su linea telefonica (anni ’90)', '56 kbps'],
        ['ADSL (rame fino a casa)', 'fino a 20 Mbps'],
        ['FTTC / VDSL (fibra fino all’armadio in strada, poi rame)', '30–200 Mbps'],
        ['FTTH (fibra fino a casa)', '1 Gbps e oltre (fino a 10 Gbps)'],
        ['Rete mobile 4G', 'decine di Mbps (in condizioni ottimali alcune centinaia)'],
        ['Rete mobile 5G', 'centinaia di Mbps, fino a oltre 1 Gbps'],
        ['Satellite in orbita bassa (es. Starlink)', '100–250 Mbps circa'],
        ['Wi-Fi domestico moderno (Wi-Fi 6)', 'centinaia di Mbps in pratica'],
        ['Cavo Ethernet in una LAN', '1 Gbps (anche 10 Gbps)'],
        ['Singola fibra di una dorsale o di un cavo sottomarino', 'decine di Tbps'],
      ], [5500, 3500]),
      FIG('animazione', 'Fa capire: quanto conta davvero la banda, rendendo visibili le differenze enormi tra le tecnologie della tabella. Scena iniziale: cinque corsie orizzontali etichettate “modem 56k”, “ADSL 20 Mbps”, “4G 50 Mbps”, “FTTH 1 Gbps”, ciascuna con una barra di download vuota e un cronometro a zero; in alto “film da 4 GB”.', [
        'Parte il download su tutte le corsie insieme: la FTTH si riempie in circa 32 secondi e il suo cronometro si ferma.',
        'Il cronometro accelera: il 4G finisce in circa 11 minuti, l’ADSL in circa 27 minuti.',
        'Il modem 56k ha riempito solo una sottilissima striscia: un cartello indica che gli servirebbero quasi 7 giorni.',
      ]),
      P('Si distinguono la banda in **download** (dati ricevuti: guardare un video, scaricare un file) e in **upload** (dati inviati: caricare un video, fare una videochiamata). **Nelle connessioni domestiche l’upload è spesso più basso del download**. Il motivo è tecnico: la capacità della linea è limitata e l’operatore la divide tra le due direzioni; poiché quasi tutti ricevono molti più dati di quanti ne inviino, **conviene dedicarne di più al download**. È la «A» di ADSL: *Asymmetric*, asimmetrica. Nella fibra FTTH la capacità è così grande che spesso le due bande sono uguali: la connessione è **simmetrica**.'),
      ERR("«Con una connessione da 1000 Mega scarico un file da 1000 MB in un secondo.»", "1000 **megabit** al secondo sono al massimo **125 megabyte** al secondo: servono almeno 8 secondi."),
      D('Con una connessione da 80 Mbps, quanti secondi servono, al minimo, per scaricare una foto da 10 MB?', 'verifica', 'Un secondo: 10 MB = 80 megabit, e 80 ÷ 80 = 1.'),
    ],
  },
  {
    titolo: 'Latenza e qualità della connessione',
    blocchi: [
      P('La banda non basta a descrivere una connessione. Conta molto anche la **latenza**: **il tempo che passa da quando un dato parte a quando arriva a destinazione** (spesso si misura andata e ritorno). Si misura in **millisecondi (ms)** e si chiama comunemente **ping**, dal nome del comando che la misura.'), P('La latenza **non dipende dalla banda**, ma soprattutto da tre cose:'), L(['**la distanza**: anche alla velocità del segnale servono circa 33 ms solo per andare da Milano a New York (6.500 km in fibra), e oltre 240 ms per salire e scendere da un satellite geostazionario a 36.000 km di quota;', '**i router attraversati**: ognuno deve ricevere il pacchetto, leggerlo e decidere dove mandarlo, e questo richiede tempo;', '**le code**: se un router è congestionato, il pacchetto aspetta il suo turno.']),
      P('Riprendendo l’analogia del tubo: **la banda è quanto il tubo è largo, la latenza è quanto è lungo**. Un tubo larghissimo ma lunghissimo porta tanta acqua al secondo, ma la prima goccia arriva tardi.'),
      FIG('animazione', 'Fa capire: banda e latenza sono due grandezze diverse, e un collegamento può essere ottimo per una e scarso per l’altra. Scena iniziale: due tubi tra un rubinetto e un bicchiere; il tubo A è largo ma lunghissimo (fa un giro enorme), il tubo B è stretto ma cortissimo; sotto ciascuno un cronometro.', [
        'Si apre il rubinetto: nel tubo B la prima goccia arriva quasi subito; nel tubo A l’acqua sta ancora percorrendo il giro.',
        'La prima goccia arriva anche nel tubo A: il cronometro segna molto più tempo (latenza alta).',
        'Ora l’acqua scorre in entrambi: il bicchiere del tubo A si riempie molto più in fretta (banda alta), quello del tubo B goccia dopo goccia.',
        'Etichette finali: tubo A = satellite geostazionario (tanta banda, latenza alta); tubo B = una connessione lenta ma vicina.',
      ]),
      T([
        ['Tipo di connessione', 'Latenza tipica'],
        ['Fibra ottica', '5–20 ms'],
        ['Rete mobile 4G', '30–50 ms'],
        ['Rete mobile 5G', '10–20 ms (in prospettiva meno)'],
        ['Satellite in orbita bassa', '25–60 ms'],
        ['Satellite geostazionario (36.000 km)', '600 ms e oltre'],
      ], [5500, 3500]),
      P('**La latenza conta soprattutto nelle attività interattive**: videogiochi online, videochiamate, controllo a distanza. Per guardare un film in streaming conta di più la banda; per giocare online conta di più la latenza.'),
      P('Un terzo parametro è il **jitter**: **quanto la latenza varia da un pacchetto all’altro**. Succede perché i pacchetti non fanno tutti lo stesso viaggio: alcuni trovano i router liberi, altri restano in coda, altri ancora prendono strade diverse. Così **arrivano a intervalli irregolari**, e in una videochiamata l’immagine si blocca e riparte “a scatti”, anche con banda e latenza media buone.'),
      FIG('animazione', 'Fa capire: il jitter non è la latenza alta, ma la latenza irregolare. Scena iniziale: a sinistra una persona in videochiamata che invia pacchetti-fotogramma numerati 1–8; a destra lo schermo di chi riceve; in basso una linea del tempo.', [
        'Rete stabile: i pacchetti partono e arrivano tutti a distanza regolare; il video scorre fluido.',
        'Rete con jitter: i pacchetti partono regolari ma arrivano ammucchiati e con buchi (3 e 4 insieme, poi un vuoto, poi 5); l’immagine si blocca e poi salta avanti.',
        'Il ricevitore usa un piccolo “buffer” di attesa: rimette i pacchetti in fila regolare, al prezzo di un leggero ritardo.',
      ]),
      FIG('foto', 'Uno speed test sul telefono: download, upload e ping, i tre valori da annotare in laboratorio.', null, foto('pexels:14690386')),
      LAB('Fare uno **speed test** dal browser collegati prima al Wi-Fi della scuola e poi (a casa) alla propria rete o al telefono. Annotare download, upload e latenza in un **Foglio Google condiviso** dalla classe e confrontare i risultati: prima attività con gli strumenti in cloud del capitolo 9.'),
      ERR("«Il gioco online va a scatti: mi serve una connessione con più Mega.»", "Spesso il problema è la **latenza** o il **jitter**, non la banda: più Mega non lo risolvono."),
      D('Perché un videogioco online può andare “a scatti” anche con una connessione da 1 Gbps?', 'anticipa', 'Perché il problema non è la banda ma la latenza o il jitter: server lontano, router congestionati, Wi-Fi disturbato.'),
    ],
  },
  ],
  ricorda: [
    'Ogni comunicazione ha **mittente, destinatario, messaggio, codice, canale e rumore**; mittente e destinatario devono usare **lo stesso codice**, che nelle reti si chiama **protocollo**.',
    'Il **bit** (0 o 1) è la più piccola unità di informazione; **8 bit formano un byte**. Per viaggiare, i bit diventano un **segnale fisico**: tensione nel rame, luce nella fibra, onde radio nell’aria.',
    'Il segnale **analogico** varia in modo continuo, quello **digitale** assume solo valori distinti: il digitale **resiste meglio al rumore** e permette di correggere gli errori.',
    '**Simplex**: una sola direzione. **Half-duplex**: due direzioni, ma a turno. **Full-duplex**: due direzioni contemporaneamente.',
    'La **banda** è la quantità massima di dati trasportabili in un secondo e si misura in **bit al secondo** (kbps, Mbps, Gbps); i file si misurano in **byte**: **MB/s = Mbps ÷ 8**.',
    'La **latenza** (ping) è il tempo che un dato impiega ad arrivare, in millisecondi; il **jitter** è quanto la latenza varia. Per lo streaming conta la banda, per giochi e videochiamate la latenza.',
  ],
});
