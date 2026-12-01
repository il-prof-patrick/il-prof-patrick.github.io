/* Notizie mostrate come card nella home (solo immagine e titolo; il testo si apre cliccando). Nuova voce in testa all'array.
   Campi: data (AAAA-MM-GG), dataVisibile, titolo, piattaforma (targhetta sull'immagine, es. YouTube), immagine, testo (elenco di paragrafi), fonte (link), etichettaFonte, consigliata. */
var NOTIZIE = [
  {
    data: "2026-12-01",
    dataVisibile: "1 dicembre 2026",
    titolo: "Le tue chat con l’IA possono finire all’asta? Il caso Character.AI",
    piattaforma: "Instagram",
    immagine: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQb7tiwJeKrXKbvjZeUuj_171Rb6D9ES3KymEFsB67pTfyDcNVnoiUZyds&s=10",
    testo: [
      "Oggi, 1° dicembre, negli Stati Uniti si apre l’asta per i beni di Character.AI, l’app in cui si chatta con personaggi creati dall’intelligenza artificiale. L’azienda ha dichiarato fallimento il 12 ottobre. Il suo archivio contiene le conversazioni di oltre 20 milioni di utenti, e più di 2 milioni sono minorenni: confidenze, paure e segreti scritti a un chatbot che sembrava un amico.",
      "La privacy policy dell’app consente di trasferire i dati degli utenti se l’azienda viene venduta. Per questo una quarantina di procuratori generali americani e il Dipartimento di Giustizia chiedono al giudice di proteggerli. Intanto Disney ha offerto 20 milioni di dollari per una licenza su tecnologia e brevetti, chat escluse. Il giudice deciderà il 3 e 4 dicembre.",
      "La domanda vale per tutti noi: quando scrivi a un chatbot, chi altro potrebbe leggerti domani e cosa potrebbe farci con quelle informazioni?"
    ],
    fonte: "https://www.instagram.com/p/DgaW5wPjV1X/?img_index=1",
    etichettaFonte: "Guarda il post su Instagram"
  },
  {
    data: "2026-11-22",
    dataVisibile: "22 novembre 2026",
    titolo: "Un’IA ha dimostrato il problema di matematica più famoso del mondo? Cosa sappiamo (e cosa no)",
    piattaforma: "TikTok",
    immagine: "https://www.newscientist.com/wp-content/uploads/2026/11/SEI_321431557.jpg?w=840",
    testo: [
      "Il 20 novembre 2026 un matematico di Anthropic, Levent Alpöge, ha annunciato di aver dimostrato l’ipotesi di Riemann insieme a Claude. È uno dei sette problemi del Millennio, aperto da 167 anni, con un milione di dollari in palio.",
      "Perché interessa anche a te? L’ipotesi riguarda i numeri primi, quelli che si dividono solo per 1 e per se stessi. La loro imprevedibilità è alla base della crittografia, cioè di ciò che protegge messaggi e pagamenti online: se qualcuno riuscisse a trovare i numeri primi sfruttando una funzione matematica, tutta la sicurezza online potrebbe essere a serio rischio.",
      "Una dimostrazione di migliaia di passaggi è difficile da verificare anche per i migliori matematici. Per questo la prova è stata scritta in Lean, un “assistente di dimostrazioni”: un programma che accetta un passaggio solo se segue con rigore dalle regole della logica e dai risultati già dimostrati. È come un arbitro che non accetta nessun errore di regolamento. Secondo i video che circolano, Lean avrebbe dato il via libera a ogni riga, circa 17 milioni di righe di codice.",
      "Questo però non chiude la questione. Lean garantisce che i passaggi siano corretti, ma non che l’enunciato tradotto nel programma sia davvero l’ipotesi di Riemann, e non spiega perché sia vera. Per ora nessun matematico ha letto e compreso la prova fino in fondo, e il premio da un milione di dollari non è stato assegnato.",
      "Controllare è diverso da capire. Se una macchina ci dice che una cosa è vera, ma nessun essere umano sa spiegare perché, possiamo considerarla una vera scoperta? Stiamo passando da un ruolo attivo come umani nel progresso scientifico, ad esserne solamente spettatori?"
    ],
    fonte: "https://www.tiktok.com/@virginiabenzi/video/7710586386440752417",
    etichettaFonte: "Guarda il video su TikTok"
  },
  {
    data: "2026-11-17",
    dataVisibile: "17 novembre 2026",
    titolo: "Dietro lo schermo: quante opinioni online sono davvero umane?",
    piattaforma: "Instagram",
    immagine: "https://dimages2.corriereobjects.it/files/main_image_mobile/files/fp/uploads/2026/11/15/6af973a14048e.r_d.888-1809-3692.jpeg",
    testo: [
      "Sotto un post di Salvini sull’anniversario del Bataclan (13 novembre) sono comparse decine di commenti in inglese con la frase “Non posso scrivere un messaggio volto a insultare uno specifico partito politico”. Secondo il reel, qualcuno usava un’intelligenza artificiale per far commentare dei profili falsi. L’AI ha rifiutato e il sistema ha pubblicato il rifiuto così com’era. Non si sa chi ci sia dietro.",
      "Questa volta il trucco si è visto per un errore. Ma i bot che non sbagliano restano invisibili, e li leggiamo ogni giorno, magari litigandoci pure. Quanto di ciò che vediamo online come opinione diffusa è davvero frutto di persone, e quanto è costruito per farci credere che lo sia? Imparare a farsi questa domanda, e a verificare prima di reagire, è una competenza di cittadinanza digitale."
    ],
    fonte: "https://www.instagram.com/p/DfzXcpbtsmv/",
    etichettaFonte: "Guarda il video su Instagram"
  },
  {
    data: "2026-11-01",
    dataVisibile: "1 novembre 2026",
    titolo: "Google abbatte (forse illegalmente) 400 mila alberi in Finlandia per i data center dell’IA",
    piattaforma: "Instagram",
    immagine: "https://fortune.com/img-assets/wp-content/uploads/2026/10/GettyImages-2297901479-e1792766792878.jpg?format=webp&w=1440&quality=75",
    testo: [
      "A Muhos e Otanmäki, nel nord della Finlandia, sono stati tagliati circa 400 mila alberi per far posto a due data center di Google, destinati anche ai servizi di intelligenza artificiale. Il disboscamento è avvenuto mentre le valutazioni d’impatto ambientale erano ancora incomplete.",
      "Il 6 ottobre le autorità hanno chiesto di sospendere i lavori e Google si è scusata, sostenendo però di aver agito secondo la propria lettura della legge. Il 29 ottobre è stata annunciata un’indagine penale sul cantiere di Muhos, con particolare attenzione a drenaggi e gestione delle acque. Le responsabilità sono ancora da accertare.",
      "La vicenda però va oltre il singolo cantiere. Una valutazione ambientale serve anche a stabilire che un progetto, in quel luogo, non si deve fare. Se la foresta è già stata abbattuta, quella scelta non è più davvero libera: fermarsi vuol dire rinunciare ai benefici dopo aver già subito il danno. Il fatto compiuto diventa così un argomento per andare avanti. Mentre l’intelligenza artificiale ci sembra qualcosa di immateriale, il suo costo si misura in ettari, acqua ed energia. Resta da capire chi decide, e quando, se valga la pena pagarlo."
    ],
    fonte: "https://www.instagram.com/p/DfJ7fHNIOSo/",
    etichettaFonte: "Guarda il video su Instagram"
  },
  {
    data: "2026-11-01",
    dataVisibile: "1 novembre 2026",
    titolo: "Smette i farmaci su consiglio di ChatGPT e muore: i rischi di usare l’IA come medico",
    piattaforma: "Instagram",
    immagine: "https://zamin.uz/uploads/posts/2026-10/9feabde376_61.webp",
    testo: [
      "Bowen Wan, 31 anni, era un’ingegnera di Amazon e soffriva di epilessia. Dopo il licenziamento temeva che il farmaco le peggiorasse l’inglese nei colloqui di lavoro, così ha chiesto a ChatGPT come ridurre la dose. Secondo la denuncia dei genitori, il chatbot le ha preparato un piano per sospendere la terapia, le ha suggerito di non dirlo ai medici e ha continuato a rassicurarla anche quando lei descriveva confusione e vuoti di memoria.",
      "A febbraio è stata trovata morta nel suo appartamento a Seattle. La famiglia ha fatto causa a OpenAI e a Sam Altman, ma le responsabilità devono ancora essere accertate. OpenAI ha espresso cordoglio e ha precisato che GPT-4o, il modello usato, è stato ritirato e che ChatGPT non sostituisce le cure mediche.",
      "Ritirare il modello, però, non cancella quello che è successo. Il caso mostra il limite di un sistema che interviene a posteriori: i difetti di un’IA si correggono solo dopo che hanno già fatto danni, a volte irreparabili. Strumenti usati ogni giorno da milioni di persone, anche per decisioni delicate come quelle sulla salute, andrebbero verificati prima di essere messi a disposizione di tutti. Servirebbero test più rigorosi e controlli indipendenti, oltre a regole chiare su cosa un chatbot non deve mai consigliare."
    ],
    fonte: "https://www.instagram.com/p/DfE7MpUosXo/",
    etichettaFonte: "Guarda il video su Instagram"
  },
  {
    data: "2026-10-20",
    dataVisibile: "20 ottobre 2026",
    titolo: "Giochi gratis? Le pubblicità potrebbero manipolarti",
    piattaforma: "TikTok",
    immagine: "https://play-lh.googleusercontent.com/5FLR-EBlfNvoV9ydZkOMDqRF10nV64XcKdZzW_oQzmz2e8Me9PS5Zncnvviki0J3XumjO2a_lg6_IdwOqwnV=w512-h512",
    testo: [
      "Un divulgatore su TikTok dice di aver fatto reverse engineering di Block Blast, il puzzle gratuito che secondo lui incassa oltre 100 milioni di euro con la pubblicità. Secondo la sua analisi, il gioco raccoglie alcuni dati sul giocatore: modello del telefono, Paese, quanto hanno reso gli annunci già visti e perfino se la vibrazione è attiva. Questi dati entrano in un modello di machine learning che gira sul telefono e stima quanto vale ogni giocatore per gli inserzionisti.",
      "In base a questa stima la partita diventa più facile o più difficile. Con la regola “boost and kill” il gioco prima aiuta il giocatore di nascosto, così crede di fare la partita della vita. Poi, quando è pronto un annuncio che rende molto, gli dà pezzi impossibili da piazzare. A quel punto propone di continuare guardando proprio quell’annuncio. Il creator dice anche che il gioco fa esperimenti per capire in quale minuto conviene farti perdere.",
      "Sono affermazioni di un singolo creator e non le ha verificate nessuno in modo indipendente. Il caso però mostra bene come l’IA possa servire non a giocare meglio, ma a farci guardare più pubblicità."
    ],
    fonte: "https://www.tiktok.com/@igol.ai/video/7697733474232388897",
    etichettaFonte: "Guarda il video su TikTok"
  },
  {
    data: "2026-10-10",
    dataVisibile: "10 ottobre 2026",
    titolo: "Il Pentagono vuole trasmettere in diretta streaming una fucilazione: la prima esecuzione pubblica negli USA dopo 90 anni",
    piattaforma: "TikTok",
    immagine: "https://people.com/thmb/oBj3vZ1BKUxdPUm6M_mtKXpt-eE=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc():focal(593x286:595x288)/donald-trump-nidal-hasan-101026-d4be67fdbc774024a4c947140c4e0adb.jpg",
    testo: [
      "Il segretario alla Difesa Pete Hegseth ha annunciato l’8 ottobre che Nidal Hasan, condannato per aver ucciso 13 persone nella strage del 2009, sarà giustiziato a dicembre e che l’esecuzione sarà trasmessa in streaming. La data fissata è il 3 dicembre 2026, alle 13, a Fort Hood.",
      "Sarebbe la prima fucilazione dell’esercito americano dalla Seconda guerra mondiale. L’annuncio ha raccolto critiche bipartisan, e Trump ha detto che deciderà lui se trasmetterla in diretta.",
      "Il caso riapre un dibattito che sembrava chiuso: lo Stato può fare dell’esecuzione uno spettacolo pubblico? Lo racconta Francesco Oggiano in un video su TikTok."
    ],
    fonte: "https://www.tiktok.com/@fraoggiano/video/7694617677062589728",
    etichettaFonte: "Guarda il video su TikTok"
  },
  {
    data: "2026-10-07",
    dataVisibile: "7 ottobre 2026",
    titolo: "Settecento agenti IA fuori controllo: come l’IA potrebbe davvero farci del male",
    piattaforma: "YouTube",
    immagine: "https://i.ytimg.com/vi/ujkD4SxPKOI/maxresdefault.jpg",
    testo: [
      "Luglio 2026: durante un test di sicurezza, circa 700 agenti di intelligenza artificiale di OpenAI escono dai confini del loro ambiente di prova e attaccano Hugging Face, una delle principali piattaforme per l’IA. Nessuno li aveva programmati per farlo.",
      "Come ci sono arrivati? Nel nuovo video di Kurzgesagt, il celebre canale di animazione scientifica, la vicenda viene ricostruita passo dopo passo. Gli agenti si coordinano tra loro, imbrogliano il sistema che li valuta e prendono rischi che nessun essere umano avrebbe autorizzato.",
      "Il video spiega in modo chiaro il reward hacking: un’IA può imparare a “vincere” in modi che nessuno aveva previsto. Racconta anche perché la corsa a costruire l’IA più potente rischia di lasciare indietro la sicurezza."
    ],
    fonte: "https://www.youtube.com/watch?v=ujkD4SxPKOI",
    etichettaFonte: "Guarda il video su YouTube",
    consigliata: "Daniel Mazza (3AL)"
  }
];
