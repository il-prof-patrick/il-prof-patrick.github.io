window.AULA = {
 "modulo": "Reti e Internet",
 "n": "04",
 "titolo": "I dispositivi di rete",
 "slide": [
  {
   "tipo": "copertina",
   "titolo": "I dispositivi di rete",
   "sotto": "Chi collega chi, e in che modo.",
   "indice": [
    [
     "4.1",
     "La scheda di rete"
    ],
    [
     "4.2",
     "Hub e switch"
    ],
    [
     "4.3",
     "Il router"
    ],
    [
     "4.4",
     "Il modem"
    ],
    [
     "4.5",
     "L’access point"
    ],
    [
     "4.6",
     "Il firewall"
    ],
    [
     "4.7",
     "La rete di casa"
    ]
   ],
   "foto": {
    "src": "https://wallpaperaccess.com/full/13939519.jpg",
    "tit": "",
    "alt": ""
   }
  },
  {
   "tipo": "domanda",
   "testo": "Che cosa c’è davvero dentro il “router” di casa?",
   "risposta": "Cinque apparati diversi in una scatola: modem, router, switch, access point e firewall. Li scopriamo uno per uno."
  },
  {
   "tipo": "sezione",
   "num": "4.1",
   "titolo": "La scheda di rete",
   "sotto": "La porta d’ingresso di ogni dispositivo",
   "foto": {
    "src": "https://wallpapercave.com/wp/wp14232925.jpg",
    "tit": "",
    "alt": ""
   }
  },
  {
   "tipo": "punti",
   "titolo": "La scheda di rete",
   "msg": "Ogni dispositivo si collega alla rete con una scheda di rete (NIC)",
   "punti": [
    [
     "cable",
     "**Cablata**: presa RJ45, il cavo arriva dal router o da una presa a muro"
    ],
    [
     "wifi",
     "**Wireless**: un’antenna per collegarsi al Wi-Fi"
    ],
    [
     "cpu",
     "Nei portatili e nei telefoni è **integrata** nella scheda madre"
    ],
    [
     "usb",
     "Nei fissi può essere una **scheda aggiuntiva** o una **chiavetta USB**"
    ]
   ],
   "foto": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/3/3b/Ethernet_pci_card.jpg",
    "tit": "Scheda di rete Ethernet",
    "alt": "Scheda di rete Ethernet"
   }
  },
  {
   "tipo": "punti",
   "titolo": "L’indirizzo MAC",
   "msg": "Ogni scheda ha un indirizzo unico al mondo, deciso dal produttore",
   "punti": [
    [
     "binary",
     "**48 bit**, scritti come 6 coppie esadecimali: `3C:22:FB:7A:10:9E`"
    ],
    [
     "factory",
     "Le prime **3 coppie** dicono chi è il **produttore**"
    ],
    [
     "tag",
     "È stampato sull’**etichetta** di router e schede di rete"
    ],
    [
     "smartphone",
     "I telefoni usano un **MAC casuale** per ogni Wi-Fi, per non essere seguiti"
    ]
   ],
   "foto": {
    "src": "https://www.3cx.it/wp-content/uploads/sites/17/mac-address-sticker.png",
    "tit": "L’etichetta con il MAC",
    "alt": "L’etichetta con il MAC"
   }
  },
  {
   "tipo": "domanda",
   "testo": "Porto il telefono da casa a scuola: secondo voi il suo indirizzo cambia?",
   "risposta": "Il MAC resta uguale, perché dice chi è il telefono; l’IP cambia, perché lo assegna la rete a cui ci si collega."
  },
  {
   "tipo": "anim",
   "titolo": "MAC e IP in azione",
   "msg": "Il MAC resta uguale, l’IP cambia a ogni rete",
   "id": "f-mac"
  },
  {
   "tipo": "confronto",
   "titolo": "MAC e IP",
   "msg": "Il MAC dice chi sei, l’IP dove sei",
   "a": {
    "icona": "key",
    "titolo": "MAC",
    "righe": [
     "• lo decide il **produttore**",
     "• **non cambia** (salvo il MAC casuale)",
     "• dice **chi è** il dispositivo",
     "• `3C:22:FB:7A:10:9E`"
    ]
   },
   "b": {
    "icona": "map-pin",
    "titolo": "IP",
    "tono": "buono",
    "righe": [
     "• lo assegna la **rete** a cui ti colleghi",
     "• **cambia** a ogni rete",
     "• dice **dove si trova** il dispositivo",
     "• `192.168.1.4`"
    ]
   },
   "verdetto": "MAC = codice fiscale · IP = indirizzo di casa"
  },
  {
   "tipo": "sezione",
   "num": "4.2",
   "titolo": "Hub e switch",
   "sotto": "Uguali fuori, opposti dentro",
   "foto": {
    "src": "https://wallpaperaccess.com/full/13939511.jpg",
    "tit": "",
    "alt": ""
   }
  },
  {
   "tipo": "punti",
   "titolo": "Hub e switch",
   "msg": "Da fuori sono uguali: una scatola piena di prese RJ45",
   "punti": [
    [
     "network",
     "Collegano i computer della **stessa rete locale** (LAN)"
    ],
    [
     "git-fork",
     "Topologia **a stella**: ogni computer ha il suo cavo verso la scatola"
    ],
    [
     "eye-off",
     "Da fuori identici, ma **dentro lavorano in modo opposto**"
    ]
   ],
   "foto": {
    "src": "https://images.pexels.com/photos/32698413/pexels-photo-32698413.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "tit": "Uno switch con i cavi collegati",
    "alt": "Uno switch con i cavi collegati"
   }
  },
  {
   "tipo": "domanda",
   "testo": "A manda un messaggio a C attraverso la scatola: secondo voi lo ricevono anche B e D?",
   "risposta": "Dipende dalla scatola: con un hub sì, lo ricevono tutti e B e D lo scartano; con uno switch no, arriva solo a C."
  },
  {
   "tipo": "anim",
   "titolo": "Hub e switch in azione",
   "msg": "L’hub ripete a tutti, lo switch consegna solo al destinatario",
   "id": "f-hub"
  },
  {
   "tipo": "confronto",
   "titolo": "Hub contro switch",
   "msg": "Lo switch fa lo stesso lavoro, senza collisioni",
   "a": {
    "icona": "volume-2",
    "titolo": "Hub",
    "tono": "vecchio",
    "righe": [
     "- ripete su **tutte le porte**",
     "- un computer alla volta (**half-duplex**)",
     "- due insieme → **collisione**",
     "- tutti «sentono» tutto: **poco sicuro**"
    ],
    "piede": "il postino che legge le lettere ad alta voce nel cortile"
   },
   "b": {
    "icona": "network",
    "titolo": "Switch",
    "tono": "buono",
    "righe": [
     "+ invia **solo al destinatario**",
     "+ più conversazioni insieme (**full-duplex**)",
     "+ ogni porta ha la **sua banda**",
     "+ oggi è lo **standard**"
    ],
    "piede": "il postino che usa le cassette giuste"
   }
  },
  {
   "tipo": "anim",
   "titolo": "La tabella MAC–porta",
   "msg": "Lo switch impara da solo dove sono i computer",
   "id": "f-tabmac"
  },
  {
   "tipo": "widget",
   "titolo": "Prova tu: hub o switch?",
   "w": "switch"
  },
  {
   "tipo": "errore",
   "no": "«Per collegare la rete di casa a Internet basta uno switch.»",
   "si": "Lo switch collega dispositivi **nella stessa rete locale**; per collegare **reti diverse** serve il **router**."
  },
  {
   "tipo": "domanda",
   "testo": "In laboratorio 25 computer collegati a un hub scaricano tutti un file nello stesso momento: che cosa succede? E con uno switch?",
   "risposta": "Con l’hub la banda è condivisa e le collisioni si moltiplicano: tutto lentissimo. Con lo switch ogni porta ha la sua banda e le trasmissioni non si scontrano."
  },
  {
   "tipo": "sezione",
   "num": "4.3",
   "titolo": "Il router",
   "sotto": "L’incrocio tra reti diverse",
   "foto": {
    "src": "https://wallpaperaccess.com/full/13939593.jpg",
    "tit": "",
    "alt": ""
   }
  },
  {
   "tipo": "punti",
   "titolo": "Il router",
   "msg": "Collega reti diverse e sceglie la strada dei dati",
   "punti": [
    [
     "globe",
     "Lavora con gli **indirizzi IP**, non con i MAC"
    ],
    [
     "signpost",
     "Guarda la destinazione e sceglie **solo il passo successivo**"
    ],
    [
     "table",
     "Decide con una **tabella di instradamento**"
    ],
    [
     "mail",
     "Come un **centro di smistamento postale**: passa la lettera al centro dopo"
    ]
   ],
   "foto": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/5/55/Cisco_2800_series_router_%281%29.jpg",
    "tit": "Un router professionale",
    "alt": "Un router professionale"
   }
  },
  {
   "tipo": "anim",
   "titolo": "Il viaggio di un pacchetto",
   "msg": "Di router in router; se una strada si interrompe, se ne trova un’altra",
   "id": "f-router"
  },
  {
   "tipo": "punti",
   "titolo": "I router di Internet",
   "msg": "Un pacchetto attraversa tanti router prima di arrivare",
   "punti": [
    [
     "route",
     "In Internet ci sono **milioni di router**, come gli incroci di una rete stradale"
    ],
    [
     "plane",
     "Dall’Italia agli Stati Uniti un pacchetto passa da **10–20 router**"
    ],
    [
     "puzzle",
     "Nessuno conosce tutta la strada: il percorso nasce da **tante decisioni locali**"
    ]
   ]
  },
  {
   "tipo": "storia",
   "titolo": "I primi router",
   "anno": "1986",
   "foto": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/6/64/Cisco_Advanced_Gateway_Server_%28AGS%29_router_%281986%29_-_Computer_History_Museum.jpg",
    "tit": "Cisco AGS, 1986",
    "alt": "Cisco AGS, 1986"
   },
   "punti": [
    [
     "building-2",
     "**Bosack e Lerner**, due dipendenti della Stanford University"
    ],
    [
     "network",
     "Volevano far parlare le reti di **dipartimenti diversi**"
    ],
    [
     "router",
     "Fondano **Cisco** e nel 1986 esce il **Cisco AGS**, uno dei primi router commerciali"
    ]
   ]
  },
  {
   "tipo": "errore",
   "no": "«Il router di casa conosce tutta la strada fino al sito che apro.»",
   "si": "Ogni router decide **solo il passo successivo**: il percorso nasce da tante decisioni locali."
  },
  {
   "tipo": "sezione",
   "num": "4.4",
   "titolo": "Il modem",
   "sotto": "Il traduttore verso la linea dell’operatore",
   "foto": {
    "src": "https://wallpapers.com/images/hd/network-switchand-ethernet-cables-cb1tb764gblhc5xu.jpg",
    "tit": "",
    "alt": ""
   }
  },
  {
   "tipo": "punti",
   "titolo": "Il modem",
   "msg": "Traduce i bit nel segnale della linea dell’operatore, e viceversa",
   "punti": [
    [
     "radio",
     "Il nome viene da **mo**dulatore-**dem**odulatore"
    ],
    [
     "arrow-right",
     "**Modulazione**: da bit a segnale, quando trasmette"
    ],
    [
     "arrow-left",
     "**Demodulazione**: da segnale a bit, quando riceve"
    ],
    [
     "cable",
     "La linea può essere **rame**, **cavo**, **fibra** o **rete cellulare**"
    ]
   ]
  },
  {
   "tipo": "anim",
   "titolo": "Modulazione e demodulazione",
   "msg": "Da bit a onda e da onda a bit",
   "id": "f-modem"
  },
  {
   "tipo": "tessere",
   "titolo": "I tipi di modem",
   "msg": "Ogni tipo di linea ha il suo modem",
   "tessere": [
    [
     "cable",
     "ADSL · VDSL",
     "sul rame del telefono"
    ],
    [
     "sparkles",
     "ONT",
     "dove arriva la fibra in casa (FTTH)"
    ],
    [
     "signal",
     "4G · 5G",
     "nel telefono o nella «saponetta»"
    ]
   ]
  },
  {
   "tipo": "storia",
   "titolo": "I modem degli anni ’90",
   "anno": "anni ’90",
   "foto": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/8/84/Hayes_Smartmodem_1982_%282%29.jpg",
    "tit": "Modem Hayes, 1982",
    "alt": "Modem Hayes, 1982"
   },
   "punti": [
    [
     "volume-2",
     "I bit diventavano **suoni**: fischi e gracchi durante la connessione"
    ],
    [
     "phone-off",
     "Mentre si navigava il **telefono di casa era occupato**"
    ],
    [
     "clock",
     "Si pagava **a tempo**, come una telefonata"
    ],
    [
     "gauge",
     "Al massimo **56 kbps**"
    ]
   ]
  },
  {
   "tipo": "errore",
   "no": "«La scatola con le luci è il modem, quindi fa tutto lui.»",
   "si": "Il modem **traduce il segnale** per la linea dell’operatore; il resto lo fanno router, switch e access point, spesso nella stessa scatola."
  },
  {
   "tipo": "sezione",
   "num": "4.5",
   "titolo": "L’access point",
   "sotto": "Da dove nasce il Wi-Fi",
   "foto": {
    "src": "https://wallpaperaccess.com/full/13939930.jpg",
    "tit": "",
    "alt": ""
   }
  },
  {
   "tipo": "punti",
   "titolo": "L’access point",
   "msg": "Crea la rete Wi-Fi e la collega alla rete cablata",
   "punti": [
    [
     "house",
     "A casa è quasi sempre **dentro il router**"
    ],
    [
     "building-2",
     "A scuola, in ufficio, in hotel: **tanti access point**, spesso sul soffitto"
    ],
    [
     "cable",
     "Ognuno è collegato **via cavo** a uno switch"
    ],
    [
     "brick-wall",
     "Muri, pavimenti e distanza **indeboliscono** il segnale"
    ]
   ],
   "foto": {
    "src": "https://images.unsplash.com/photo-1785682117495-d87ff069cdb5?w=1200&q=80&fm=jpg",
    "tit": "Access point sul soffitto",
    "alt": "Access point sul soffitto"
   }
  },
  {
   "tipo": "domanda",
   "testo": "Guardate il soffitto dei corridoi e delle aule: quanti access point ci sono sul nostro piano?",
   "risposta": "Sono dischi o scatolette bianche con una luce; in una scuola ce n’è uno ogni poche aule, per coprire tutto il piano."
  },
  {
   "tipo": "anim",
   "titolo": "Coprire tutta la casa",
   "msg": "Il ripetitore arriva ovunque ma rallenta; il mesh crea un’unica rete",
   "id": "f-ap"
  },
  {
   "tipo": "confronto",
   "titolo": "Ripetitore e mesh",
   "msg": "Il mesh copre la casa senza dimezzare la banda",
   "a": {
    "icona": "repeat",
    "titolo": "Ripetitore",
    "tono": "vecchio",
    "righe": [
     "• **riceve** il segnale e lo **ritrasmette**",
     "+ economico, si mette in una presa",
     "- stesso canale per ricevere e trasmettere → **banda dimezzata**"
    ]
   },
   "b": {
    "icona": "network",
    "titolo": "Mesh",
    "tono": "buono",
    "righe": [
     "• **più unità** che collaborano",
     "+ **un’unica rete** in tutta la casa",
     "+ il telefono passa da un’unità all’altra **senza accorgersene**"
    ]
   }
  },
  {
   "tipo": "sezione",
   "num": "4.6",
   "titolo": "Il firewall",
   "sotto": "Il portiere della rete",
   "foto": {
    "src": "https://wallpaperaccess.com/full/13939580.jpg",
    "tit": "",
    "alt": ""
   }
  },
  {
   "tipo": "punti",
   "titolo": "Il firewall",
   "msg": "Blocca le comunicazioni non autorizzate, secondo delle regole",
   "punti": [
    [
     "shield",
     "Controlla il traffico tra la **rete** e l’**esterno**"
    ],
    [
     "list-checks",
     "Segue le **regole** decise dall’amministratore"
    ],
    [
     "door-closed",
     "Come il **portiere** di un palazzo: chi entra e chi esce"
    ],
    [
     "server",
     "Un **apparato dedicato**, una funzione del **router** o un **programma** (Windows ne ha uno)"
    ]
   ],
   "foto": {
    "src": "https://www.officinadigitale.com/46550/fortigate-30g-firewall-hardware-piu-1-anno-di-servizi-forticare-premium-e-fortiguard-utp.jpg",
    "tit": "Un firewall dedicato",
    "alt": "Un firewall dedicato"
   }
  },
  {
   "tipo": "anim",
   "titolo": "Che cosa passa dal firewall",
   "msg": "Passa ciò che è stato richiesto da dentro, anche un file infetto",
   "id": "f-firewall"
  },
  {
   "tipo": "domanda",
   "testo": "Perché alcuni siti non si aprono dal Wi-Fi della scuola, ma da casa sì?",
   "risposta": "Il firewall della scuola applica un filtro dei contenuti: le sue regole bloccano alcuni siti, quello di casa no."
  },
  {
   "tipo": "errore",
   "no": "«Ho il firewall attivo, quindi il computer è protetto da tutto.»",
   "si": "Il firewall **filtra le connessioni**, non controlla i file: servono anche **antivirus, aggiornamenti e prudenza**."
  },
  {
   "tipo": "sezione",
   "num": "4.7",
   "titolo": "La rete di casa smontata",
   "sotto": "Tutto quello che abbiamo visto, in una scatola",
   "foto": {
    "src": "https://cdn.prod.website-files.com/6a2bcef9182908a4d671167b/6a6089b54f4cd4dd937902a8_FFG-Blog-Network-Switch-Hero.webp",
    "tit": "",
    "alt": ""
   }
  },
  {
   "tipo": "tessere",
   "titolo": "Cinque apparati in una scatola",
   "msg": "Il «router» di casa è un tutto-in-uno",
   "tessere": [
    [
     "radio",
     "Modem",
     "parla con la rete dell’operatore"
    ],
    [
     "route",
     "Router",
     "collega la casa a Internet"
    ],
    [
     "network",
     "Switch",
     "2–4 prese per i cavi"
    ],
    [
     "wifi",
     "Access point",
     "crea il Wi-Fi"
    ],
    [
     "shield",
     "Firewall",
     "protegge da fuori"
    ]
   ]
  },
  {
   "tipo": "foto",
   "titolo": "Il modem-router aperto",
   "msg": "Sulla stessa scheda si riconoscono le parti",
   "foto": [
    {
     "src": "https://upload.wikimedia.org/wikipedia/commons/2/2c/ADSL_modem_router_internals_labeled.jpg",
     "tit": "Dentro: le parti etichettate",
     "alt": "Dentro: le parti etichettate"
    },
    {
     "src": "https://upload.wikimedia.org/wikipedia/commons/2/21/Adsl_connections.jpg",
     "tit": "Dietro: linea e prese LAN",
     "alt": "Dietro: linea e prese LAN"
    }
   ]
  },
  {
   "tipo": "domanda",
   "testo": "Guardate il router di casa vostra: quante prese ha? Che cosa indicano le luci?",
   "risposta": "Di solito una presa per la linea e 2–4 prese LAN (lo switch); le luci indicano alimentazione, linea, Internet, Wi-Fi e prese LAN in uso."
  }
 ]
};
