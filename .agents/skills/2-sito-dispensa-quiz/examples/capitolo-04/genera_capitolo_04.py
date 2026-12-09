# Esempio completo: genera capitolo-04.html del modulo Reti e Internet.
# Uso: python3 genera_capitolo_04.py <cartella del sito>
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'scripts'))
from sitolib import *
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from foto_04 import *
configura(modulo='Reti e Internet')
OUT = sys.argv[1] if len(sys.argv) > 1 else '.'

def piante():
    out=['      <svg viewBox="0 0 720 230" role="img" aria-label="Tre piante della stessa casa: con il solo router metà casa è coperta, con un ripetitore la copertura si estende, con un sistema mesh tutta la casa è coperta">']
    conf=[('Solo router + access point',[1,1,0,1,0,0],[(0,'AP')],'metà casa senza segnale','t-e'),
          ('Router + ripetitore',[1,1,2,1,2,2],[(0,'AP'),(1,'rip')],'copertura estesa, banda ridotta','t-a'),
          ('Sistema mesh',[1,1,1,1,1,1],[(0,'1'),(2,'2'),(4,'3')],'un’unica rete in tutta la casa','t-b')]
    fill={0:'var(--errore-bg)',1:'var(--brand-100)',2:'var(--accent-100)'}
    for i,(tit,cop,app,nota,cl) in enumerate(conf):
        x0=15+i*240; y0=40
        out.append(f'        <text x="{x0+105}" y="22" text-anchor="middle" class="t-b">{tit}</text>')
        for k in range(6):
            x=x0+(k%3)*70; y=y0+(k//3)*65
            out.append(f'        <rect x="{x}" y="{y}" width="70" height="65" fill="{fill[cop[k]]}" stroke="var(--border-strong)" stroke-width="2"/>')
        for k,n in app:
            x=x0+(k%3)*70+35; y=y0+(k//3)*65+32
            out.append(f'        <circle cx="{x}" cy="{y}" r="15" class="nodo attivo"/><text x="{x}" y="{y+4}" text-anchor="middle" class="t-on" style="font-size:11px">{n}</text>')
        out.append(f'        <text x="{x0+105}" y="200" text-anchor="middle" class="{cl}">{nota}</text>')
    out.append('      </svg>'); return '\n'.join(out)

svgfw='''      <svg viewBox="0 0 720 250" role="img" aria-label="Il firewall come un muro tra Internet e la rete di casa: la risposta a una richiesta fatta da dentro passa, un collegamento non richiesto da fuori viene bloccato, un file infetto scaricato dall'utente passa">
        <rect x="10" y="95" width="120" height="60" rx="2" class="nodo attivo"/><text x="70" y="130" text-anchor="middle" class="t-on">Internet</text>
        <rect x="590" y="95" width="120" height="60" rx="2" class="nodo"/><text x="650" y="130" text-anchor="middle" class="t">rete di casa</text>
        <rect x="340" y="40" width="40" height="170" rx="2" class="nodo"/><g class="lin"><path d="M340 60 L380 60 M340 80 L380 80 M340 100 L380 100 M340 120 L380 120 M340 140 L380 140 M340 160 L380 160 M340 180 L380 180 M340 200 L380 200"/></g>
        <text x="360" y="232" text-anchor="middle" class="t">firewall</text>
        <rect x="110" y="2" width="500" height="30" rx="2" class="nodo evid"/><text x="360" y="22" text-anchor="middle" class="t-b" style="font-size:13px">Regole: passa ciò che è richiesto da dentro, blocca il resto</text>
        <path d="M135 75 L580 75" class="lin ok" marker-end="url(#fw-fr)"/><text x="230" y="68" text-anchor="middle" class="t-b">risposta richiesta</text><text x="480" y="68" text-anchor="middle" class="t-b">✓ passa</text>
        <path d="M135 125 L330 125" class="lin err"/><path d="M322 115 L338 135 M338 115 L322 135" class="lin err" style="stroke-dasharray:none;stroke-width:4"/><text x="230" y="118" text-anchor="middle" class="t-e">collegamento da fuori</text><text x="480" y="130" text-anchor="middle" class="t-e">✗ bloccato</text>
        <path d="M135 180 L580 180" class="lin att" marker-end="url(#fw-fr)"/><text x="230" y="173" text-anchor="middle" class="t-a">file infetto scaricato</text><text x="480" y="173" text-anchor="middle" class="t-a">! passa comunque</text>
        <defs><marker id="fw-fr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="var(--ink-muted)"/></marker></defs>
      </svg>'''

c=''
c+=h2('4.1','p1','La scheda di rete')
c+=mg('Ethernet_pci_card.jpg','Scheda di rete Ethernet','Scheda di rete Ethernet con presa RJ45')
c+='  <p>La <span class="termine">scheda di rete</span> (NIC, <i>Network Interface Card</i>) è <b>il componente che permette a un dispositivo di collegarsi a una rete</b>. Può essere <b>cablata</b>, con la presa RJ45 per il cavo Ethernet, oppure <b>wireless</b>, per il Wi-Fi. Nei portatili e nei telefoni è integrata nella scheda madre; nei computer fissi può essere una scheda aggiuntiva o una chiavetta USB.</p>\n'
c+=mg(MAC_ETICHETTA,'L’etichetta con il MAC','Etichetta sotto un apparato di rete con l’indirizzo MAC')
c+='  <p>Ogni scheda di rete ha un <b>identificativo unico al mondo, assegnato dal produttore: l’indirizzo MAC</b> (<i>Media Access Control</i>). È formato da 48 bit, scritti come 6 coppie di cifre esadecimali, ad esempio <code>3C:22:FB:7A:10:9E</code>; le prime tre coppie identificano il produttore.</p>\n'
c+='  <p>L’indirizzo MAC funziona come il codice fiscale della scheda: <b>dice chi è il dispositivo, ma non dove si trova</b>. Per sapere dove mandare i dati in Internet serve un altro indirizzo, l’<b>indirizzo IP</b>, che <b>cambia a seconda della rete</b> a cui ci si collega (capitolo 5).</p>\n'
c+=anim('f-mac','Stesso telefono, due reti','Un telefono con il suo indirizzo MAC, scritto dal produttore nella scheda di rete.','0 0 720 290','Il telefono si collega prima alla rete di casa e poi a quella della scuola: il MAC resta uguale, l’IP cambia',
 ['Il telefono entra nella rete di casa: la rete gli assegna l’IP <code>192.168.1.4</code>.','Il telefono va a scuola e si collega al Wi-Fi della scuola: riceve un altro IP, <code>10.0.5.27</code>. Il MAC è sempre lo stesso.','Il MAC dice <b>chi è</b> il dispositivo, come il codice fiscale; l’IP dice <b>dove si trova</b>, come l’indirizzo di casa.'])
c+=tab([['','Indirizzo MAC','Indirizzo IP'],['<b>Che cosa indica</b>','chi è il dispositivo','dove si trova nella rete'],['<b>Chi lo assegna</b>','il produttore della scheda','la rete a cui ci si collega'],['<b>Cambia?</b>','no (salvo il MAC casuale dei telefoni)','sì, a ogni rete diversa'],['<b>Esempio</b>','<code>3C:22:FB:7A:10:9E</code>','<code>192.168.1.4</code>'],['<b>Analogia</b>','codice fiscale','indirizzo di casa']])
c+=es('Per trovare il tuo indirizzo MAC: sul telefono, nelle impostazioni Wi-Fi o nelle informazioni sul dispositivo; su Windows, nelle proprietà della connessione di rete. Molti telefoni moderni usano un <b>MAC casuale</b> diverso per ogni rete Wi-Fi, per non essere “seguiti” da una rete all’altra.')
c+=dom('Se porto il telefono da casa a scuola, che cosa cambia tra MAC e IP?')

c+=h2('4.2','p2','Hub e switch')
c+=mg('HP_EtherTwist_Hub8.jpg','Un vecchio hub a 8 porte','Hub Ethernet a 8 porte degli anni Novanta')
c+='  <p>Hub e switch <b>collegano tra loro più computer della stessa rete locale (LAN)</b> con topologia a stella. Da fuori sembrano identici, una scatola con molte prese RJ45, ma <b>il comportamento è molto diverso</b>.</p>\n'
c+='  <ul>\n    <li>L’<span class="termine">hub</span> è un dispositivo “stupido”: quando riceve dati da una porta <b>li ripete su tutte le altre porte</b>. Ogni computer riceve tutto e scarta ciò che non è per lui. Può trasmettere un solo computer alla volta (half-duplex), perché tutte le porte dell’hub condividono lo stesso “filo”: <b>se due trasmettono insieme, i segnali si sovrappongono e diventano illeggibili</b>. È una <b>collisione</b>, e i dati vanno ritrasmessi.</li>\n    <li>Lo <span class="termine">switch</span> è “intelligente”: <b>impara quale computer è collegato a quale porta e invia i dati solo alla porta del destinatario</b>. Più coppie di computer possono comunicare contemporaneamente, in full-duplex.</li>\n  </ul>\n'
c+='  <p>L’analogia: <b>l’hub è un postino che legge ad alta voce ogni lettera nel cortile</b> del condominio, e ognuno ascolta per capire se è per lui; <b>lo switch è un postino che mette ogni lettera nella cassetta giusta</b>.</p>\n'
c+=dom('A manda un messaggio a C attraverso la scatola a cui sono collegati tutti: secondo voi lo ricevono anche B e D?')
c+=anim('f-hub','Hub e switch: dove va un pacchetto','Quattro computer, A, B, C e D, collegati a un hub: da fuori sembra uguale a uno switch.','0 0 720 295','Con l\'hub il pacchetto di A per C arriva a tutti e due trasmissioni insieme si scontrano; con lo switch va solo a C',
 ['A invia un pacchetto per C: il pacchetto arriva all’hub.','L’hub lo copia su tutte le porte: C lo tiene, B e D lo ricevono e lo scartano.','A e B trasmettono nello stesso momento: i due pacchetti si scontrano nell’hub e vanno persi. È una <b>collisione</b>.','La scatola diventa uno switch: A invia a C e il pacchetto va solo a C; B e D non ricevono niente.','Contemporaneamente B invia a D: due conversazioni insieme, senza disturbarsi.'])
c+=tab([['','Hub','Switch'],['<b>Come inoltra i dati</b>','a tutte le porte','solo alla porta del destinatario'],['<b>Usa l’indirizzo MAC?</b>','no','sì, tiene una tabella MAC–porta'],['<b>Collisioni</b>','frequenti','praticamente assenti'],['<b>Prestazioni</b>','basse: la banda è condivisa tra tutti','alte: ogni porta ha la sua banda'],['<b>Sicurezza</b>','bassa: tutti “sentono” tutto','migliore'],['<b>Oggi</b>','praticamente scomparso','standard in ogni rete']])
c+='  <h3>Come impara lo switch</h3>\n'
c+=mg('pexels:32698413','Uno switch con i cavi collegati','Switch di rete con cavi Ethernet colorati')
c+='  <p>Lo switch non viene programmato a mano: <b>impara da solo leggendo l’indirizzo MAC del mittente</b> di ogni pacchetto che riceve e <b>annotando in una tabella MAC–porta</b> su quale porta l’ha visto arrivare. Se deve inviare a un destinatario che non conosce ancora, fa come l’hub e lo invia a tutti; appena il destinatario risponde, lo impara.</p>\n'
c+=anim('f-tabmac','Lo switch impara la tabella MAC–porta','Lo switch appena acceso non sa chi è collegato alle sue porte: la tabella è vuota.','0 0 720 280','Lo switch annota nella tabella su quale porta si trova ogni computer che trasmette',
 ['A invia un pacchetto a C: lo switch non sa dove sia C e lo manda a tutti, ma intanto scrive «MAC di A → porta 1».','C risponde ad A: lo switch sa già dove si trova A e lo manda solo alla porta 1; intanto scrive «MAC di C → porta 3».','A invia di nuovo a C: ora il pacchetto va diretto alla porta 3, senza disturbare B e D.'])
c+=widget('switch')
c+=err("«Per collegare la rete di casa a Internet basta uno switch.»","Lo switch collega dispositivi <b>nella stessa rete locale</b>; per collegare <b>reti diverse</b> serve il <b>router</b>.")
c+=dom('In laboratorio 25 computer collegati a un hub scaricano tutti un file nello stesso momento: che cosa succede? E con uno switch?')

c+=h2('4.3','p3','Il router')
c+=mg('Cisco_2800_series_router_(1).jpg','Un router professionale','Router professionale Cisco')
c+='  <p>Il <span class="termine">router</span> (instradatore) <b>collega reti diverse tra loro e decide quale strada devono seguire i dati</b> per arrivare a destinazione. Mentre lo switch lavora con gli indirizzi MAC dentro una LAN, <b>il router lavora con gli indirizzi IP</b> e sceglie il percorso tra le reti.</p>\n'
c+='  <p>In Internet ci sono milioni di router, collegati come gli incroci di una rete stradale. Ogni router guarda l’indirizzo IP di destinazione del pacchetto e <b>lo inoltra al router successivo più adatto, usando una tabella di instradamento</b> (capitolo 6). Un pacchetto che va dall’Italia agli Stati Uniti attraversa in genere dai 10 ai 20 router.</p>\n'
c+='  <p>L’analogia è quella di un centro di smistamento postale: non consegna la lettera a casa, ma guarda la città di destinazione e la manda al centro successivo nella direzione giusta.</p>\n'
c+=anim('f-router','Il router come centro di smistamento','Tre reti locali collegate da quattro router, come città collegate da incroci.','0 0 720 270','Un pacchetto diretto alla rete della scuola passa di router in router; quando un collegamento si interrompe prende un\'altra strada',
 ['Un pacchetto diretto alla rete della scuola arriva a R1, che consulta la sua tabella: «scuola → via R3».','R1 lo inoltra a R3; R3 consulta la sua tabella e lo passa a R4.','R4 lo consegna alla rete della scuola.','Il collegamento tra R1 e R3 si interrompe: la tabella di R1 diventa «scuola → via R2» e il pacchetto successivo arriva lo stesso, passando da R2.'])
c+=storia(img=fl('Cisco_Advanced_Gateway_Server_(AGS)_router_(1986)_-_Computer_History_Museum.jpg','Cisco AGS, 1986','Il router Cisco AGS del 1986'),b='Uno dei primi router commerciali fu il <b>Cisco AGS</b> del 1986. Cisco era stata fondata due anni prima da <b>Leonard Bosack e Sandy Lerner</b>, due dipendenti della Stanford University che volevano far comunicare le reti di dipartimenti diversi dell’università.')
c+=err("«Il router di casa conosce tutta la strada fino al sito che apro.»","Ogni router decide <b>solo il passo successivo</b>: il percorso nasce da tante decisioni locali.")

c+=h2('4.4','p4','Il modem')
c+='  <p>Il <span class="termine">modem</span> (da <b>mo</b>dulatore-<b>dem</b>odulatore) <b>trasforma i dati digitali del computer in un segnale adatto alla linea dell’operatore</b>, cioè il rame telefonico, il cavo, la fibra o la rete cellulare, <b>e viceversa</b>:</p>\n'
c+='  <ul>\n    <li><b>modulazione</b>: da bit a segnale adatto al canale, in trasmissione;</li>\n    <li><b>demodulazione</b>: da segnale a bit, in ricezione.</li>\n  </ul>\n'
c+=anim('f-modem','Modulazione e demodulazione','Due computer lontani, ciascuno collegato al suo modem, uniti dalla linea dell’operatore.','0 0 720 220','I bit diventano un\'onda nel primo modem, viaggiano sulla linea e tornano bit nel secondo modem',
 ['Dal computer di sinistra escono i bit 1 0 1 1 0.','Il modem li trasforma in un’onda: dove c’è un 1 l’onda è alta, dove c’è uno 0 è bassa. È la <b>modulazione</b>.','L’onda viaggia lungo la linea fino al modem di destra.','Il modem di destra misura l’altezza dell’onda e ricostruisce 1 0 1 1 0. È la <b>demodulazione</b>.'])
c+=mg('FTTH_ONU2.JPG','ONT per la fibra','Terminale ONT a cui arriva la fibra in casa')
c+='  <p>A seconda della tecnologia si parla di <b>modem ADSL e VDSL</b> (sul rame telefonico), di <b>ONT</b> per la fibra FTTH (<b>l’apparecchio a cui arriva la fibra in casa</b>) e di <b>modem 4G/5G</b>, come quello integrato nei telefoni o nelle “saponette” portatili.</p>\n'
c+=storia(img=fl('Hayes_Smartmodem_1982_(2).jpg','Modem Hayes, 1982','Modem esterno Hayes del 1982'),b='I primi modem, dagli anni ’60 agli anni ’90, trasformavano i bit in <b>suoni</b> udibili sulla linea telefonica: chi usava Internet negli anni ’90 ricorda il “canto” di fischi e gracchi durante la connessione. Mentre si navigava il telefono di casa era occupato, e si pagava a tempo, come una telefonata. Il massimo raggiunto da quei modem fu <b>56 kbps</b>.')
c+=err("«La scatola con le luci è il modem, quindi fa tutto lui.»","Il modem <b>traduce il segnale</b> per la linea dell’operatore; il resto lo fanno router, switch e access point, spesso nella stessa scatola.")

c+=h2('4.5','p5','L’access point')
c+=mg('unsplash:photo-1785682117495-d87ff069cdb5','Access point sul soffitto','Access point Wi-Fi montato sul soffitto')
c+='  <p>L’<span class="termine">access point</span> (punto di accesso) <b>crea una rete Wi-Fi e collega i dispositivi senza fili alla rete cablata</b>. In casa è quasi sempre integrato nel router; <b>nelle scuole, negli uffici e negli hotel ci sono molti access point distribuiti negli ambienti</b>, spesso sul soffitto, collegati via cavo a uno switch.</p>\n'
c+=mg('pexels:1024697','Un’unità di un sistema mesh','Unità di un sistema Wi-Fi mesh')
c+='  <p>Un singolo access point copre una zona limitata: muri, pavimenti e distanza indeboliscono il segnale. Per coprire spazi più grandi si usano:</p>\n'
c+='  <ul>\n    <li>i <b>ripetitori</b> (o estensori) Wi-Fi, che <b>ricevono il segnale e lo ritrasmettono</b> verso le zone lontane; sono economici, ma spesso <b>dimezzano la banda</b>, perché usano lo stesso canale radio sia per ricevere dal router sia per ritrasmettere ai dispositivi, e quindi devono alternarsi;</li>\n    <li>i sistemi <b>mesh</b>, formati da <b>più unità che collaborano per creare un’unica rete Wi-Fi</b> in tutta la casa; il telefono passa da un’unità all’altra senza accorgersene.</li>\n  </ul>\n'
c+=anim('f-ap','Coprire tutta la casa con il Wi-Fi','La pianta di una casa con sei stanze: il router con l’access point è nell’ingresso.','0 0 720 250','Un solo access point copre metà casa; il ripetitore arriva ovunque ma più lento; il mesh crea un’unica rete in tutta la casa',
 ['Il segnale dell’access point arriva bene solo nelle stanze vicine: camera, bagno e studio restano scoperti.','Con un <b>ripetitore</b> in soggiorno il segnale arriva anche nelle altre stanze, ma lì è più lento: il ripetitore riceve e ritrasmette sullo stesso canale.','Con un sistema <b>mesh</b> tre unità collaborano: un’unica rete Wi-Fi, veloce in tutta la casa.'])
c+=dom('Guardate il soffitto dei corridoi o delle aule: riuscite a trovare gli access point della scuola? Quanti ce ne sono sul nostro piano?')

c+=h2('4.6','p6','Il firewall')
c+='  <p>Il <span class="termine">firewall</span> (letteralmente “muro tagliafuoco”) <b>controlla il traffico tra una rete e l’esterno e blocca le comunicazioni non autorizzate</b>, secondo regole stabilite dall’amministratore, ad esempio “blocca i collegamenti in entrata non richiesti” o “blocca i siti di gioco d’azzardo”.</p>\n'
c+=mg(FIREWALL,'Un firewall dedicato','Firewall hardware da scrivania con le prese di rete')
c+='  <p>Può essere <b>un apparato dedicato, una funzione del router o un programma sul computer</b>: Windows, ad esempio, ne ha uno integrato. Le reti aziendali e scolastiche usano apparati dedicati, quelle di casa la funzione integrata nel router.</p>\n'
c+='  <p>Il firewall è come il portiere di un palazzo: controlla chi entra e chi esce secondo le istruzioni ricevute. <b>Non è però un antivirus</b>: se l’utente scarica volontariamente un file pericoloso, il firewall lo lascia passare, perché la richiesta è partita dall’interno (capitolo 10).</p>\n'
c+=anim('f-firewall','Che cosa passa dal firewall','Il firewall sta tra Internet e la rete di casa, come un muro con un portiere.','0 0 720 265','La risposta a una richiesta fatta da dentro passa, un collegamento non richiesto da fuori viene bloccato, un file infetto scaricato dall’utente passa',
 ['Da Internet arrivano tre cose: la risposta a una pagina chiesta da un computer di casa, un collegamento che nessuno ha chiesto e un file <code>.exe</code> scaricato dall’utente.','Il firewall le confronta con le sue <b>regole</b>.','La risposta passa: era stata richiesta da dentro.','Il collegamento non richiesto viene <b>bloccato</b>.','Il file infetto passa, perché l’ha chiesto l’utente: <b>il firewall non è un antivirus</b>.'])
c+=es('La rete della scuola ha un firewall che applica un <b>filtro dei contenuti</b>: per questo alcuni siti non si aprono dal Wi-Fi della scuola ma si aprono da casa.')
c+=err("«Ho il firewall attivo, quindi il computer è protetto da tutto.»","Il firewall <b>filtra le connessioni</b>, non controlla i file: servono anche <b>antivirus, aggiornamenti e prudenza</b>.")

c+=h2('4.7','p7','La rete di casa smontata pezzo per pezzo')
c+=mg('pexels:32698507','Il modem-router di casa','Modem-router Wi-Fi domestico')
c+='  <p>Il “router” che l’operatore installa in casa è in realtà <b>un dispositivo tutto-in-uno, che contiene cinque apparati diversi</b>:</p>\n'
c+='  <ol>\n    <li>un <b>modem</b> (oppure il collegamento a un ONT, per la fibra), che parla con la rete dell’operatore;</li>\n    <li>un <b>router</b>, che collega la rete di casa a Internet e distribuisce gli indirizzi ai dispositivi (DHCP, capitolo 5);</li>\n    <li>uno <b>switch</b>, con 2–4 prese Ethernet per collegare computer, console e smart TV via cavo;</li>\n    <li>un <b>access point</b>, che crea la rete Wi-Fi;</li>\n    <li>un <b>firewall</b>, che protegge la rete di casa dall’esterno.</li>\n  </ol>\n'
c+=grande('ADSL_modem_router_internals_labeled.jpg','Un modem-router aperto: sulla stessa scheda si riconoscono le parti che fanno da modem, router, switch e access point','Modem-router aperto con le parti interne etichettate')
c+=grande('Adsl_connections.jpg','Il retro: la presa per la linea dell’operatore (modem) e le prese LAN (switch)','Retro di un modem-router con presa di linea e prese Ethernet')
c+=tab([['Dispositivo','Che cosa collega','Usa','Analogia'],['<b>Scheda di rete</b>','il dispositivo alla rete','indirizzo MAC','la porta di casa'],['<b>Hub</b>','computer della stessa LAN, ripetendo a tutti','—','chi legge le lettere ad alta voce nel cortile'],['<b>Switch</b>','computer della stessa LAN, in modo mirato','indirizzi MAC','il postino del condominio'],['<b>Router</b>','reti diverse tra loro','indirizzi IP','il centro di smistamento postale'],['<b>Modem</b>','la casa alla linea dell’operatore','segnali','il traduttore'],['<b>Access point</b>','i dispositivi wireless alla rete cablata','onde radio','la porta del Wi-Fi'],['<b>Firewall</b>','filtra il traffico tra dentro e fuori','regole','il portiere']])
c+=dom('Guardate il router di casa vostra: quante prese ha? Quali luci ci sono e che cosa pensate che indichino?')
c+=ricorda([
 'La <b>scheda di rete</b> collega un dispositivo alla rete e ha un <b>indirizzo MAC</b> unico, che dice <b>chi è</b> il dispositivo; l’<b>indirizzo IP</b> dice invece <b>dove si trova</b> e cambia da rete a rete.',
 'L’<b>hub</b> ripete i dati su <b>tutte le porte</b> e causa <b>collisioni</b>; lo <b>switch</b> li invia <b>solo alla porta del destinatario</b> e permette più conversazioni insieme.',
 'Lo switch <b>impara da solo</b> la tabella MAC–porta leggendo il mittente di ogni pacchetto.',
 'Lo switch lavora <b>dentro una LAN</b>; il <b>router</b> collega <b>reti diverse</b> e, guardando l’<b>indirizzo IP</b>, sceglie solo il <b>passo successivo</b> del percorso.',
 'Il <b>modem</b> trasforma i bit in un segnale adatto alla linea dell’operatore (<b>modulazione</b>) e viceversa (<b>demodulazione</b>); per la fibra in casa c’è l’<b>ONT</b>.',
 'L’<b>access point</b> crea la rete <b>Wi-Fi</b>; <b>ripetitori</b> e sistemi <b>mesh</b> ne estendono la copertura.',
 'Il <b>firewall</b> blocca le <b>comunicazioni non autorizzate</b> secondo delle regole, ma <b>non è un antivirus</b>.',
 'Il “router” di casa è un <b>tutto-in-uno</b>: modem, router, switch, access point e firewall nella stessa scatola.'])
scrivi(os.path.join(OUT, 'capitolo-04.html'), pagina(4, 'I dispositivi di rete', c, 'capitolo-04.js'))
print('ok')
