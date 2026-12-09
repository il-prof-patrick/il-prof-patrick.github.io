# Genera capitolo-02.html del modulo Reti e Internet (I mezzi trasmissivi).
# Uso: python3 genera_capitolo_02.py <cartella del sito>
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'scripts'))
from sitolib import *
configura(modulo='Reti e Internet')
OUT = sys.argv[1] if len(sys.argv) > 1 else '.'

# ---------- schemi statici ----------
def mappa_mezzi():
    o = ['      <svg viewBox="0 0 720 280" role="img" aria-label="Mappa dei mezzi trasmissivi: guidati (doppino, coassiale, fibra ottica) e non guidati (Wi-Fi, Bluetooth, rete cellulare, satellite), con l\'uso tipico di ciascuno">',
         '        <rect x="260" y="10" width="200" height="44" rx="2" class="nodo attivo"/><text x="360" y="38" text-anchor="middle" class="t-on">mezzi trasmissivi</text>',
         '        <path d="M360 54 L360 70 L180 70 L180 86 M360 70 L540 70 L540 86" class="lin"/>',
         '        <rect x="70" y="86" width="220" height="40" rx="2" class="nodo evid"/><text x="180" y="105" text-anchor="middle" class="t-b">guidati</text><text x="180" y="120" text-anchor="middle" class="t-s">il segnale corre in un cavo</text>',
         '        <rect x="430" y="86" width="220" height="40" rx="2" class="nodo evid"/><text x="540" y="105" text-anchor="middle" class="t-b">non guidati</text><text x="540" y="120" text-anchor="middle" class="t-s">onde nell’aria o nello spazio</text>']
    sx = [(20, 'doppino', 'rete, telefono'), (130, 'coassiale', 'antenna TV'), (240, 'fibra ottica', 'casa, oceani')]
    dx = [(380, 'Wi-Fi', 'casa, scuola'), (465, 'Bluetooth', 'cuffie'), (550, 'cellulare', '4G, 5G'), (635, 'satellite', 'zone isolate')]
    for x, n, u in sx:
        o.append(f'        <path d="M180 126 L180 150 L{x+50} 150 L{x+50} 166" class="lin"/>')
        o.append(f'        <rect x="{x}" y="166" width="100" height="40" rx="2" class="nodo"/><text x="{x+50}" y="191" text-anchor="middle" class="t">{n}</text>')
        o.append(f'        <text x="{x+50}" y="226" text-anchor="middle" class="t-s">{u}</text>')
    for x, n, u in dx:
        o.append(f'        <path d="M540 126 L540 150 L{x+40} 150 L{x+40} 166" class="lin"/>')
        o.append(f'        <rect x="{x}" y="166" width="80" height="40" rx="2" class="nodo"/><text x="{x+40}" y="191" text-anchor="middle" class="t" style="font-size:13px">{n}</text>')
        o.append(f'        <text x="{x+40}" y="226" text-anchor="middle" class="t-s" style="font-size:10px">{u}</text>')
    o.append('        <text x="180" y="262" text-anchor="middle" class="t-b">+ veloci, stabili, sicuri</text>')
    o.append('        <text x="540" y="262" text-anchor="middle" class="t-a">+ comodi, mobilità · − disturbi, ostacoli</text>')
    o.append('      </svg>')
    return '\n'.join(o)

def wifi_bande():
    o = ['      <svg viewBox="0 0 720 260" role="img" aria-label="Copertura Wi-Fi della stessa casa: a 2,4 GHz il segnale arriva in tutte le stanze, a 5 GHz solo in quelle vicine al router ma più veloce">']
    for i, (tit, raggi, nota, cl, cop) in enumerate([
        ('2,4 GHz', [60, 120, 180], 'più lontano, più lento', 't-a', [1, 1, 1, 1, 1, 1]),
        ('5 GHz', [50, 95], 'più veloce, più vicino', 't-b', [1, 1, 0, 1, 0, 0])]):
        x0 = 20 + i * 360; y0 = 40
        o.append(f'        <text x="{x0+160}" y="24" text-anchor="middle" class="t-b">{tit}</text>')
        o.append(f'        <clipPath id="wf{i}"><rect x="{x0}" y="{y0}" width="320" height="170"/></clipPath>')
        for k in range(6):
            x = x0 + (k % 3) * 106.7; y = y0 + (k // 3) * 85
            f = 'var(--brand-100)' if cop[k] else 'var(--errore-bg)'
            o.append(f'        <rect x="{x:.1f}" y="{y}" width="106.7" height="85" fill="{f}" stroke="var(--border-strong)" stroke-width="2"/>')
        for r in raggi:
            o.append(f'        <circle cx="{x0+30}" cy="{y0+30}" r="{r}" fill="none" stroke="var(--brand-500)" stroke-width="2" stroke-dasharray="4 4" clip-path="url(#wf{i})"/>')
        o.append(f'        <circle cx="{x0+30}" cy="{y0+30}" r="13" class="nodo attivo"/><text x="{x0+30}" y="{y0+34}" text-anchor="middle" class="t-on" style="font-size:10px">AP</text>')
        o.append(f'        <text x="{x0+160}" y="236" text-anchor="middle" class="{cl}">{nota}</text>')
    o.append('      </svg>')
    return '\n'.join(o)

c = ''
# 2.1
c += h2('2.1', 'p1', 'Mezzi guidati e non guidati')
c += '  <p>Il <span class="termine">mezzo trasmissivo</span> è <b>il supporto fisico su cui viaggia il segnale</b> che trasporta i bit. I mezzi si dividono in due grandi famiglie:</p>\n'
c += '  <ul>\n    <li><b>mezzi guidati</b> (cablati): <b>il segnale viaggia dentro un cavo</b>, che lo guida da un capo all’altro; sono il <b>rame</b> (doppino e coassiale) e la <b>fibra ottica</b>;</li>\n    <li><b>mezzi non guidati</b> (<i>wireless</i>, “senza fili”): <b>il segnale viaggia nell’aria o nello spazio come onda elettromagnetica</b>; sono il Wi-Fi, il Bluetooth, la rete cellulare e i satelliti.</li>\n  </ul>\n'
c += '  <p><b>I mezzi guidati sono più veloci, stabili e sicuri</b>: il cavo protegge il segnale dai disturbi e, per intercettare i dati, bisogna arrivare fisicamente al cavo. <b>I mezzi non guidati sono più comodi e permettono di muoversi</b>, ma il segnale <b>si indebolisce con la distanza e con gli ostacoli</b> e subisce le interferenze degli altri apparecchi, perché l’aria è condivisa da tutti.</p>\n'
c += schema('I mezzi trasmissivi', mappa_mezzi(), 's-mezzi')
c += dom('In questo momento, nella nostra aula, quali mezzi trasmissivi stanno trasportando dati?')

# 2.2
c += h2('2.2', 'p2', 'Il rame: doppino e cavo coassiale')
c += mg('web:https://stl.tech/wp-content/uploads/2022/05/twistedCable.jpg|https://stl.tech/blog/network-connectivity-with-twisted-pair-cables/', 'Le quattro coppie di un cavo di rete', 'Cavo di rete sguainato con quattro coppie di fili colorati intrecciati')
c += '  <p>Il <span class="termine">doppino</span> (<i>twisted pair</i>) è formato da <b>coppie di fili di rame intrecciati</b>. Il cavo di rete <b>Ethernet</b> ne contiene quattro coppie e si collega al computer con il connettore <b>RJ45</b>; la vecchia linea telefonica usa lo stesso principio.</p>\n'
c += '  <p><b>L’intreccio serve a cancellare i disturbi.</b> I due fili di una coppia portano lo stesso segnale con versi opposti, e chi riceve <b>misura la differenza tra i due fili</b>. Un disturbo esterno (un motore, un altro cavo) colpisce allo stesso modo entrambi i fili, perché grazie all’intreccio si alternano continuamente nella stessa posizione: <b>nella differenza il disturbo si annulla</b>, mentre il segnale resta. Se i fili fossero paralleli, uno sarebbe sempre più vicino alla fonte del disturbo dell’altro e il disturbo non si cancellerebbe.</p>\n'
c += anim('f-intreccio', 'Perché i fili sono intrecciati', 'Due fili di una coppia, rosso e blu, portano lo stesso segnale con versi opposti; il ricevitore fa la differenza tra i due.', '0 0 720 290', 'Il disturbo colpisce allo stesso modo i due fili intrecciati e nella differenza si annulla; con fili paralleli invece ne resta una parte',
 ['Sui due fili viaggia il segnale: sul rosso un’onda, sul blu la stessa onda capovolta.',
  'Arriva un disturbo: su entrambi i fili compare lo stesso “gradino” in più.',
  'Il ricevitore fa la differenza tra i due fili: i due gradini uguali si annullano e resta il segnale pulito.',
  'Con due fili paralleli il disturbo colpisce soprattutto il filo più vicino: i gradini sono diversi e nella differenza ne resta un pezzo.'])
c += '  <p>I cavi Ethernet sono divisi in <b>categorie</b> (Cat 5e, Cat 6, Cat 6a…): <b>le categorie più alte hanno un intreccio più curato e una migliore schermatura, e quindi reggono velocità maggiori</b>, da 1 a 10 Gbps. Un singolo cavo Ethernet può essere lungo al massimo circa <b>100 metri</b>: oltre, il segnale si attenua troppo.</p>\n'
c += '  <p>Il <span class="termine">cavo coassiale</span> ha un <b>filo centrale di rame circondato da un isolante, da una calza metallica e da una guaina</b>. <b>La calza fa da scudo</b>: i disturbi esterni si fermano su di lei e non raggiungono il filo centrale. Si usa per l’<b>antenna della TV</b> e, in alcuni paesi, per Internet via cavo.</p>\n'
c += grande('web:https://www.amphenolrf.com/getattachment/2b8b4836-6fbc-4047-8925-530846e442d2/coaxial_cable.jpg|https://www.amphenolrf.com/en-us/engineering-center/engineering-resources/coaxial-cable-guide/', 'Il cavo coassiale spellato a gradini, con le etichette in inglese. Dall’interno: conduttore centrale (center conductor), isolante (dielectric), schermo (foil e braided shield: la calza), guaina (jacket)', 'Cavo coassiale in sezione con gli strati etichettati')
c += err('«Il cavo del telefono e il cavo di rete sono due cose completamente diverse.»', 'Sono <b>entrambi doppini di rame</b>: cambiano il numero di coppie, la qualità dell’intreccio e il connettore (<b>RJ11</b> per il telefono, <b>RJ45</b> per la rete).')
c += grande('web:https://www.linx-com.com/wp-content/uploads/2021/07/RJ11-RJ45.jpg|https://www.linx-com.com/rj45-connector-what-is-it-and-how-does-it-differ-from-rj11/', 'RJ45 (cavo di rete, a sinistra) e RJ11 (telefono, a destra): osserva la larghezza e il numero di contatti', 'Connettori RJ45 e RJ11 a confronto')

# 2.3
c += h2('2.3', 'p3', 'La fibra ottica')
c += mg('web:https://www.rochester.edu/newscenter/wp-content/uploads/2025/06/fea-how-fiber-optics-works-2025-06-16_fiber_optics_0325.jpg|https://www.rochester.edu/newscenter/what-is-fiber-optics-how-fiber-optics-works-658492/', 'Fibre ottiche illuminate', 'Fasci di fibre ottiche con la luce che esce dalle punte')
c += '  <p>La <span class="termine">fibra ottica</span> è <b>un filo di vetro sottile come un capello in cui i dati viaggiano come impulsi di luce</b>: luce accesa = 1, luce spenta = 0. Il vetro centrale (il <b>nucleo</b>) è avvolto da un altro strato di vetro (il <b>mantello</b>) che ha caratteristiche ottiche diverse.</p>\n'
c += '  <p><b>La luce resta dentro la fibra grazie alla riflessione totale</b>: quando la luce passa dal nucleo al mantello con un angolo abbastanza radente, <b>non esce ma viene riflessa del tutto all’interno</b>, come su uno specchio perfetto. Rimbalzando così, percorre decine di chilometri anche se la fibra è curva. Se però la fibra si <b>piega troppo</b>, l’angolo diventa troppo ripido, la luce esce e il segnale si perde: per questo <b>la fibra non si può piegare a gomito</b>.</p>\n'
c += anim('f-fibra', 'La luce intrappolata nella fibra', 'Una fibra leggermente curva vista di lato: il nucleo chiaro, il mantello intorno, a sinistra un laser.', '0 0 720 315', 'Un impulso di luce rimbalza sulle pareti del nucleo e arriva in fondo; in una fibra piegata a gomito esce e si perde',
 ['Il laser emette un impulso di luce che entra nel nucleo.',
  'L’impulso colpisce la parete con un angolo radente e rimbalza: è la <b>riflessione totale</b>.',
  'Rimbalzo dopo rimbalzo, l’impulso segue la curva e arriva in fondo alla fibra.',
  'Se la fibra è piegata a gomito, l’impulso colpisce la parete troppo di fronte, esce dal nucleo e si disperde: in fondo non arriva niente.'])
c += mg('pexels:4486718', 'Fibre in una centrale', 'Pannello di permutazione con cavi in fibra gialli e azzurri')
c += '  <p>Vantaggi della fibra, ciascuno con il suo perché:</p>\n'
c += '  <ul>\n    <li><b>banda enorme</b>: la luce può essere accesa e spenta miliardi di volte al secondo e nella stessa fibra possono viaggiare <b>più colori di luce insieme</b>, ognuno con i suoi dati; una fibra porta decine di terabit al secondo;</li>\n    <li><b>distanze lunghe</b>: il vetro purissimo assorbe pochissima luce, quindi il segnale arriva lontano senza essere amplificato;</li>\n    <li><b>nessun disturbo elettromagnetico</b>: nella fibra viaggia luce, non corrente elettrica, quindi motori, fulmini e altri cavi non la disturbano;</li>\n    <li><b>sicurezza</b>: la luce non “trapela” all’esterno, e per intercettarla bisogna intervenire sulla fibra, cosa che si nota.</li>\n  </ul>\n'
c += '  <p>Svantaggi: è più <b>delicata</b> (non si piega troppo) ed è più complessa da giuntare. <b>Il costo principale però non è la fibra, ma lo scavo</b> per portarla fino alle case.</p>\n'
c += '  <h3>FTTC e FTTH</h3>\n'
c += mg('web:https://www.tariffando.it/wp-content/uploads/2017/02/11122494_10205447308395468_418905393_n-optimized.jpg|https://www.tariffando.it/guida-alla-fibra-ottica-verificare-copertura/', 'Armadi di strada', 'Armadi dell’operatore sul marciapiede')
c += '  <p>Nelle offerte per la casa, “fibra” può voler dire due cose molto diverse:</p>\n'
c += '  <ul>\n    <li><span class="termine">FTTC</span> (<i>Fiber To The Cabinet</i>): <b>la fibra arriva fino all’armadio grigio in strada; l’ultimo tratto fino a casa è ancora in rame</b>;</li>\n    <li><span class="termine">FTTH</span> (<i>Fiber To The Home</i>): <b>la fibra arriva fino all’appartamento</b>.</li>\n  </ul>\n'
c += '  <p><b>La differenza la fa l’ultimo tratto in rame</b>: per andare veloce il segnale sul doppino usa frequenze alte, che <b>si attenuano rapidamente con la lunghezza del filo</b>. Per questo in FTTC la velocità arriva al massimo a circa <b>200 Mbps</b> e <b>cala quanto più la casa è lontana dall’armadio</b>; in FTTH non c’è rame e si arriva a <b>1–10 Gbps</b>, indipendentemente dalla distanza.</p>\n'
c += anim('f-ftth', 'FTTC e FTTH: dove finisce la fibra', 'La centrale dell’operatore, l’armadio in strada collegato in fibra e due case, una vicina e una lontana dall’armadio.', '0 0 720 305', 'In FTTC l\'ultimo tratto in rame rallenta la casa lontana più di quella vicina; in FTTH la fibra arriva in entrambe le case con la stessa velocità',
 ['FTTC: dall’armadio alle case il collegamento è in rame; i dati corrono in fibra e rallentano nel rame.',
  'La casa vicina arriva a circa 200 Mbps, quella lontana a circa 50 Mbps: più rame c’è, più il segnale si indebolisce.',
  'FTTH: la fibra prosegue fino dentro le case, il rame sparisce.',
  'Entrambe le case arrivano fino a 2,5 Gbps, qualunque sia la distanza.'])
c += widget('distanza')
c += storia(img=fl(("DanielColladon's_Lightfountain_or_Lightpipe,LaNature(magazine),1884.JPG", 'La fontana di luce di Colladon', 'Illustrazione del 1884 della fontana di luce di Colladon'), ('Charles_K._Kao_cropped_2.jpg', 'Charles Kao, Nobel 2009', 'Ritratto di Charles Kao')), b='L’idea di “guidare” la luce dentro un materiale trasparente fu mostrata nel <b>1841</b> da <b>Daniel Colladon</b> con un getto d’acqua illuminato: la luce seguiva la curva dell’acqua. Le fibre per le telecomunicazioni arrivarono solo dopo il <b>1966</b>, quando <b>Charles Kao</b> dimostrò che con un vetro abbastanza puro la luce poteva viaggiare per chilometri. Per questo ricevette il <b>Premio Nobel per la fisica nel 2009</b>.')
c += dom('Un’offerta pubblicizza “fibra fino a 200 Mega”, un’altra “fibra fino a 2,5 Giga”. Che cosa sospettate sulla prima?')

# 2.4
c += h2('2.4', 'p4', 'Le onde radio: Wi-Fi e Bluetooth')
c += '  <p>Le reti <b><i>wireless</i></b> trasmettono i dati con <b>onde radio</b>, cioè <b>onde elettromagnetiche della stessa natura della luce, ma invisibili e capaci di attraversare (in parte) i muri</b>. Ogni tecnologia usa una certa <span class="termine">frequenza</span>, cioè quante volte al secondo oscilla l’onda, misurata in hertz (GHz = miliardi di oscillazioni al secondo).</p>\n'
c += '  <h3>Il Wi-Fi</h3>\n'
c += '  <p>Il <span class="termine">Wi-Fi</span> <b>collega computer, telefoni e altri dispositivi a una rete locale senza cavi</b>, tramite un <b>access point</b> (capitolo 4), di solito integrato nel router di casa. Il nome tecnico è <b>IEEE 802.11</b>; le versioni recenti si chiamano Wi-Fi 5, 6, 6E, 7. La portata va da qualche decina di metri in casa a un centinaio all’aperto.</p>\n'
c += '  <p>Il Wi-Fi usa soprattutto due <b>bande di frequenza</b>, e la scelta è un compromesso:</p>\n'
c += '  <ul>\n    <li><b>2,4 GHz</b>: <b>arriva più lontano e attraversa meglio i muri</b>, perché le onde a frequenza più bassa vengono assorbite meno dai materiali; però è <b>più lenta e affollata</b> (pochi canali, usati anche da vicini, Bluetooth e microonde);</li>\n    <li><b>5 GHz</b> (e <b>6 GHz</b> nelle versioni recenti): <b>più veloce</b>, perché ha più spazio e canali più larghi in cui trasmettere dati, ma <b>la portata è minore</b> e i muri la fermano di più.</li>\n  </ul>\n'
c += schema('La stessa casa a 2,4 GHz e a 5 GHz', wifi_bande(), 's-wifi')
c += es('Se in camera il Wi-Fi a 5 GHz “prende male” ma quello a 2,4 GHz sì, non è un guasto: la camera è troppo lontana o dietro troppi muri per i 5 GHz. Molti router uniscono le due bande e fanno scegliere al telefono.')
c += '  <h3>Il Bluetooth</h3>\n'
c += mg('pexels:10104833', 'Auricolari Bluetooth', 'Auricolari wireless accanto a uno smartphone')
c += '  <p>Il <span class="termine">Bluetooth</span> <b>collega dispositivi vicinissimi</b> (pochi metri): cuffie, auricolari, smartwatch, tastiere, casse. <b>Trasmette con pochissima potenza</b>: per questo consuma poca batteria, ma arriva vicino e trasporta pochi dati. Le reti che crea sono le <b>PAN</b> (capitolo 3).</p>\n'
c += tab([['', 'Wi-Fi', 'Bluetooth'], ['<b>Scopo</b>', 'collegare dispositivi a una rete locale e a Internet', 'collegare accessori a un dispositivo'], ['<b>Portata tipica</b>', 'decine di metri', 'pochi metri (circa 10 m)'], ['<b>Banda</b>', 'alta (centinaia di Mbps e oltre)', 'bassa (pochi Mbps)'], ['<b>Consumo</b>', 'più alto', 'molto basso'], ['<b>Esempi</b>', 'computer, smartphone, smart TV', 'cuffie, smartwatch, tastiere']])
c += storia('Il Bluetooth prende il nome da <b>Harald “Dente Blu” Gormsson</b>, re vichingo del X secolo che unificò le tribù di Danimarca e Norvegia: come lui, la tecnologia doveva “unire” dispositivi diversi. Il logo unisce le due rune delle sue iniziali, H e B.')
c += err('«Ho il Wi-Fi, quindi ho Internet.»', 'Il Wi-Fi è solo il <b>collegamento senza fili tra il dispositivo e il router</b>: si può essere connessi al Wi-Fi senza Internet (se la linea del router è guasta) e usare Internet senza Wi-Fi (con il cavo o la rete cellulare).')
c += dom('Il telefono segna Wi-Fi al massimo, ma le pagine non si caricano. Come è possibile?')

# 2.5
c += h2('2.5', 'p5', 'La rete cellulare: dalla 1G al 5G')
c += mg('web:https://lxantenna.com/wp-content/uploads/2025/05/custom_antenna_solutions_bespoke_rf_design_manufacturing-%E6%81%A2%E5%A4%8D%E7%9A%84-%E6%81%A2%E5%A4%8D%E7%9A%84-1024x683.webp|https://lxantenna.com/cell-tower-antennas-the-backbone-of-modern-wireless-communication/', 'Una stazione radio base', 'Traliccio con antenne per la telefonia mobile')
c += '  <p>La <span class="termine">rete cellulare</span> <b>copre il territorio con tante celle, ciascuna servita da un’antenna</b> (stazione radio base). Il telefono parla sempre con l’antenna della cella in cui si trova; <b>quando ci si sposta, passa a quella della cella vicina senza interrompere la comunicazione</b>: questo passaggio si chiama <span class="termine"><i>handover</i></span>.</p>\n'
c += '  <p><b>Ogni antenna ha una capacità limitata, che si divide tra tutti i telefoni della sua cella.</b> Per questo <b>in città le celle sono piccole</b> (tante antenne, ognuna con pochi utenti da servire) e <b>in campagna sono grandi</b> (pochi utenti, servono meno antenne).</p>\n'
c += anim('f-handover', 'Celle e handover', 'Una strada attraversa prima la campagna, con celle grandi, poi la città, con celle piccole; ogni cella ha la sua antenna. Un’auto con un telefono è collegata alla prima antenna.', '0 0 720 285', 'L\'auto passa da una cella all\'altra e il telefono cambia antenna senza interrompere la chiamata; in città le celle sono piccole e ogni antenna serve pochi utenti',
 ['L’auto si avvicina al bordo della cella: il collegamento con l’antenna si indebolisce.',
  '<b>Handover</b>: il collegamento passa all’antenna della cella vicina e la chiamata continua.',
  'In città le celle sono piccole: gli <i>handover</i> sono molto più frequenti.',
  'In ogni cella ci sono pochi telefoni: ogni antenna divide la sua capacità tra pochi utenti.'])
c += '  <p>Le tecnologie mobili si sono evolute in <b>generazioni</b> (la “G” di 4G e 5G sta per <i>generation</i>), circa una ogni dieci anni, e <b>ogni generazione ha cambiato che cosa si poteva fare con il telefono</b>, non solo la velocità:</p>\n'
c += tab([['Generazione', 'In Italia, circa', 'Novità principale', 'Banda indicativa'], ['<b>1G</b> (TACS)', 'fine anni ’80 – ’90', 'telefonia mobile <b>analogica</b>, solo voce', '—'], ['<b>2G</b> (GSM)', 'anni ’90', 'telefonia <b>digitale</b>, <b>SMS</b>, primi dati', 'decine di kbps'], ['<b>3G</b> (UMTS)', 'anni 2000', '<b>Internet sul telefono</b>, videochiamate', 'alcuni Mbps'], ['<b>4G</b> (LTE)', 'dal 2012', 'Internet mobile veloce: <b>streaming, social, app</b>', 'decine–centinaia di Mbps'], ['<b>5G</b>', 'dal 2019', '<b>latenza bassissima</b>, moltissimi dispositivi connessi', 'centinaia di Mbps – oltre 1 Gbps']])
c += '  <h3>Che cosa cambia davvero con il 5G</h3>\n'
c += '  <p>Il 5G non è solo “un 4G più veloce”. Porta tre miglioramenti distinti:</p>\n'
c += '  <ul>\n    <li><b>banda molto più alta</b>: video in altissima definizione, realtà virtuale, Internet a casa senza fibra;</li>\n    <li><b>latenza bassissima</b>, pochi millisecondi: guida assistita, robot industriali, giochi in <i>cloud</i>;</li>\n    <li><b>moltissimi dispositivi per chilometro quadrato</b>: indispensabile per l’<b>Internet delle cose</b> (capitolo 9).</li>\n  </ul>\n'
c += '  <p>Per le prestazioni migliori il 5G usa anche <b>frequenze più alte, che portano più dati ma arrivano meno lontano</b> (come i 5 GHz del Wi-Fi): servono quindi <b>più antenne, più piccole e più vicine tra loro</b>.</p>\n'
c += storia(img=fl(('DynaTAC8000X.jpg', 'Motorola DynaTAC 8000X', 'Il telefono cellulare Motorola DynaTAC 8000X'), ('2007Computex_e21Forum-MartinCooper.jpg', 'Martin Cooper con il DynaTAC', 'Martin Cooper mostra il suo primo telefono cellulare')), b='La prima telefonata da un cellulare portatile fu fatta a New York il <b>3 aprile 1973</b> da <b>Martin Cooper</b>, ingegnere della Motorola, che chiamò per scherzo il rivale dei Bell Labs. Il telefono pesava circa un chilo e la batteria durava 30 minuti. Il primo <b>SMS</b> fu inviato nel <b>1992</b> nel Regno Unito: diceva “Merry Christmas”. Il primo cellulare in vendita, il DynaTAC 8000X, arrivò nel 1983.')
c += err('«Le generazioni del cellulare cambiano solo la velocità.»', 'Il passaggio 1G → 2G è stato <b>da analogico a digitale</b>; il 3G ha portato <b>Internet</b> sul telefono; il 5G punta soprattutto su <b>latenza</b> e <b>numero di dispositivi</b>.')
c += dom('Secondo voi che cosa porterà il 6G? A che cosa potrebbe servire una connessione ancora più veloce e con ancora meno ritardo?')

# 2.6
c += h2('2.6', 'p6', 'I satelliti')
c += mg('web:https://www.dishytech.com/wp-content/uploads/2026/03/DSC00011-scaled.jpg|https://www.dishytech.com/starlink-mounting-options-a-guide-to-official-and-3rd-party-mounts/', 'Un’antenna Starlink', 'Antenna Starlink su un tetto')
c += '  <p>I <b>satelliti per telecomunicazioni</b> <b>ricevono il segnale da Terra e lo ritrasmettono verso un altro punto</b>, superando montagne e oceani. Sono indispensabili dove i cavi non arrivano: navi, aerei, montagne, zone rurali, zone colpite da disastri.</p>\n'
c += '  <ul>\n    <li><b>satelliti geostazionari</b>: a circa <b>36.000 km</b> di altezza, girano alla stessa velocità della Terra e quindi <b>sembrano fermi nel cielo</b>: l’antenna di casa può restare puntata sempre nello stesso punto e ne bastano pochi per coprire il pianeta. Ma <b>il segnale deve percorrere quattro volte quella distanza</b> (casa → satellite → stazione a terra, e la risposta all’indietro), cioè circa 144.000 km: anche alla velocità della luce servono <b>oltre mezzo secondo</b> di <b>latenza</b>;</li>\n    <li><b>satelliti in orbita bassa</b> (LEO, <i>Low Earth Orbit</i>): a circa <b>550 km</b>, quindi <b>la latenza è bassa</b> (qualche decina di millisecondi). Però si muovono velocemente e ognuno resta visibile pochi minuti: <b>ne servono migliaia</b> che si passano il collegamento. È il caso delle costellazioni come <b>Starlink</b>.</li>\n  </ul>\n'
c += anim('f-satelliti', 'Geostazionari e orbita bassa', 'La Terra con una casa e una stazione a terra; lontanissimo un satellite geostazionario, vicino alla Terra i satelliti in orbita bassa. Il cronometro segna 0 ms.', '0 0 720 320', 'La richiesta via satellite geostazionario impiega circa 600 millisecondi, via orbita bassa circa 30; i satelliti in orbita bassa passano e se ne servono migliaia',
 ['Una richiesta parte dalla casa, sale al geostazionario, scende alla stazione a terra e la risposta rifà il viaggio al contrario: circa 600 ms.',
  'La stessa richiesta via orbita bassa: il percorso è brevissimo, circa 30 ms.',
  'I satelliti in orbita bassa si muovono: quello sopra la casa se ne va e il collegamento passa al successivo.',
  'Per avere sempre un satellite sopra ogni punto della Terra ne servono migliaia: è una costellazione.'])
c += grande('Starlink_Satellites_Imaged_from_CTIO.jpg', 'Le scie di un gruppo di satelliti Starlink in una foto astronomica a lunga esposizione: si vedono passare uno dietro l’altro', 'Scie di satelliti Starlink nel cielo notturno')
c += dom('Perché non usiamo solo i satelliti al posto dei cavi, visto che non serve scavare?')

# 2.7
c += h2('2.7', 'p7', 'I cavi sottomarini')
c += mg('web:https://www.circleid.com/images/uploads/13954a.jpg|https://circleid.com/posts/20230314-submarine-cable-resiliency-in-the-face-of-disruptions', 'Un cavo sottomarino in sezione', 'Schema e foto della sezione di un cavo sottomarino')
c += '  <p>Contrariamente a quanto molti pensano, <b>quasi tutto il traffico Internet tra i continenti (oltre il 95%) non passa dai satelliti, ma da cavi in fibra ottica posati sul fondo degli oceani</b>. Il motivo è la domanda precedente: <b>una coppia di fibre porta più dati di un intero satellite, con meno ritardo e a costi più bassi</b>. Nel mondo i cavi sono oltre 500, per più di un milione di chilometri.</p>\n'
c += '  <p>Un cavo sottomarino è grosso più o meno come un tubo da giardino, più spesso vicino alla costa dove è protetto da armature. Lungo il percorso ci sono <b>ripetitori</b> che amplificano la luce. <b>Ancore, reti da pesca, terremoti e anche sabotaggi possono danneggiarli</b>: per questo sono <b>infrastrutture strategiche</b>. Quando un cavo si rompe, <b>il traffico viene deviato su altri cavi</b>: la rete rallenta, ma non si ferma. Solo i paesi collegati da pochissimi cavi rischiano di restare isolati, come accadde a <b>Tonga nel 2022</b> dopo un’eruzione vulcanica.</p>\n'
c += anim('f-cavi', 'Da Roma a New York, sotto il mare', 'L’Atlantico con tre cavi sottomarini, A, B e C, tra Europa e America; a Roma un computer, a New York un server.', '0 0 720 300', 'Un pacchetto da Roma a New York attraversa l\'oceano nel cavo A; quando un\'ancora lo danneggia, il traffico passa dal cavo B',
 ['Un pacchetto parte da Roma e raggiunge la costa, dove entra nel cavo A.',
  'Attraversa l’oceano in fibra, circa 6.000 km, e arriva al server di New York.',
  'Un’ancora danneggia il cavo A.',
  'Il pacchetto successivo viene deviato sul cavo B e arriva lo stesso, solo un po’ più lentamente perché il cavo B ora porta più traffico.'])
c += grande('web:https://www2.telegeography.com/hubfs/2025/Blog%20Assets/Submarine_Cable_Map_2025_Global-656609b2ac4cce708aa8385ae0ff644b-1.jpg|https://resources.telegeography.com/2025-submarine-cable-map', 'La mappa mondiale dei cavi sottomarini: osserva quanti attraversano l’Atlantico e il Mediterraneo e quanto pochi raggiungono alcune isole del Pacifico', 'Mappa mondiale dei cavi sottomarini')
c += '  <p><b>L’Italia, al centro del Mediterraneo, è un punto di approdo importante</b> per i cavi tra Europa, Africa, Medio Oriente e Asia: ad esempio in Sicilia (Mazara del Vallo, Catania) e a Genova.</p>\n'
c += storia(img=fl('Great_Eastern_1866-crop.jpg', 'La Great Eastern, 1866', 'La nave Great Eastern nel 1866'), b='Il primo cavo telegrafico transatlantico fu posato nel <b>1858</b> tra Irlanda e Terranova: il messaggio di saluto della regina Vittoria al presidente americano impiegò oltre 16 ore per essere trasmesso e il cavo si guastò dopo tre settimane. Il primo collegamento duraturo arrivò nel <b>1866</b>, posato dalla gigantesca nave <b>Great Eastern</b>. Oggi molti cavi appartengono alle grandi aziende del web, come Google e Meta.')
c += err('«Internet passa dal cielo, tramite i satelliti e il <i>cloud</i>.»', 'Internet è fatta soprattutto di <b>cavi</b>, posati sotto terra e <b>sotto il mare</b>, e di edifici pieni di computer (capitolo 6). La parola <i>cloud</i> inganna.')
c += dom('Che cosa succederebbe se venissero tagliati i cavi tra Europa e America?')

c += ricorda([
 'I <b>mezzi guidati</b> (rame, fibra) portano il segnale dentro un cavo: più <b>veloci, stabili e sicuri</b>; i <b>non guidati</b> (Wi-Fi, Bluetooth, cellulare, satellite) usano onde elettromagnetiche: più <b>comodi</b>, ma sensibili a distanza, ostacoli e interferenze.',
 'Il <b>doppino</b> ha coppie di fili <b>intrecciati</b>: il ricevitore fa la <b>differenza</b> tra i due fili e il disturbo, uguale su entrambi, si annulla. Cavo Ethernet: connettore <b>RJ45</b>, categorie, massimo circa <b>100 m</b>.',
 'Il <b>coassiale</b> protegge il filo centrale con una <b>calza metallica</b> che fa da scudo.',
 'La <b>fibra ottica</b> porta <b>impulsi di luce</b> che restano dentro per <b>riflessione totale</b>: banda enorme, lunghe distanze, nessun disturbo elettromagnetico; non va piegata troppo.',
 'In <b>FTTC</b> l’ultimo tratto è in <b>rame</b> e la velocità (fino a circa 200 Mbps) <b>cala con la distanza</b>; in <b>FTTH</b> la fibra arriva in casa (1–10 Gbps).',
 'Il <b>Wi-Fi</b> a <b>2,4 GHz</b> arriva più lontano ma è più lento; a <b>5–6 GHz</b> è più veloce ma con meno portata. Il <b>Bluetooth</b> collega dispositivi vicinissimi con pochissimo consumo. <b>Wi-Fi ≠ Internet.</b>',
 'La <b>rete cellulare</b> è fatta di <b>celle</b> con un’antenna; spostandosi si passa da una all’altra con l’<b><i>handover</i></b>; in città le celle sono <b>piccole</b> perché ogni antenna serve pochi utenti.',
 'Ogni <b>generazione</b> (1G → 5G) ha cambiato gli usi: analogico → digitale e SMS → Internet → app e streaming → <b>latenza bassissima</b> e moltissimi dispositivi.',
 'I satelliti <b>geostazionari</b> (36.000 km) sembrano fermi ma hanno <b>oltre mezzo secondo</b> di latenza; quelli in <b>orbita bassa</b> (circa 550 km) hanno latenza bassa ma ne servono <b>migliaia</b>.',
 'Oltre il <b>95%</b> del traffico tra continenti passa dai <b>cavi sottomarini</b> in fibra; se uno si rompe, il traffico viene <b>deviato su altri cavi</b>.'])
scrivi(os.path.join(OUT, 'capitolo-02.html'), pagina(2, 'I mezzi trasmissivi', c, 'capitolo-02.js'))
print('ok')
