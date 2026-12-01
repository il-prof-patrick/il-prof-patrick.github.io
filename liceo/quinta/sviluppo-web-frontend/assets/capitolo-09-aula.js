window.AULA = {
 "modulo": "Sviluppo Web - Front end",
 "n": "09",
 "titolo": "Git, GitHub e pubblicazione",
 "slide": [
  {
   "tipo": "copertina",
   "titolo": "Git, GitHub e pubblicazione",
   "sotto": "Dalla cartella del sito al Web, lavorando in gruppo",
   "foto": {
    "src": "assets/copertine/cap-09.jpg",
    "tit": "",
    "alt": "Ragazzi al lavoro con i portatili"
   }
  },
  {
   "tipo": "sezione",
   "num": "9.1",
   "titolo": "Tenere traccia delle versioni",
   "sotto": "Come si lavora in tanti agli stessi file senza perdere niente?"
  },
  {
   "tipo": "domanda",
   "testo": "Lavorate in tre allo stesso sito e vi passate la cartella con una chiavetta, o la tenete su Google Drive. Che cosa può andare storto?",
   "risposta": "Due persone modificano la stessa copia in momenti diversi e chi salva per ultimo cancella il lavoro dell’altro senza accorgersene. E se una modifica rompe il sito, non c’è modo di tornare alla versione che funzionava."
  },
  {
   "tipo": "definizione",
   "titolo": "Controllo di versione, repository, commit",
   "frase": "Un **sistema di controllo di versione** è un programma che **registra nel tempo le modifiche a un insieme di file**: chi ha cambiato che cosa e quando, e si può tornare a qualunque versione.\n\nUn **repository** è **la cartella di un progetto messa sotto controllo di versione**, con i file e tutta la loro storia.\n\nUn **commit** è **un’istantanea del repository**, con un **messaggio**, l’autore e la data; la sequenza dei commit è la **cronologia**."
  },
  {
   "tipo": "linea",
   "titolo": "La cronologia di un sito",
   "occhiello": "Esempio",
   "punti": [
    [
     "3 marzo",
     "Giulia · «Prima versione della home»"
    ],
    [
     "4 marzo",
     "Marco · «Aggiunta la pagina dei contatti»"
    ],
    [
     "6 marzo",
     "Giulia · «Colori del menu più leggibili»: il menu non va, si torna al 4"
    ]
   ]
  },
  {
   "tipo": "gettoni",
   "titolo": "Git e Linus Torvalds",
   "gettoni": [],
   "perche": [
    [
     "2005",
     "Non può più usare gratis il programma con cui si gestiva Linux: in poche settimane scrive **Git**. Il nome? In inglese britannico *git* è una «persona sgradevole»: Torvalds dà ai suoi progetti il proprio nome",
     ""
    ]
   ],
   "foto": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/0/01/LinuxCon_Europe_Linus_Torvalds_03_%28cropped%29.jpg",
    "tit": "Linus Torvalds",
    "alt": "Linus Torvalds"
   },
   "occhiello": "Nella storia"
  },
  {
   "tipo": "sezione",
   "num": "9.2",
   "titolo": "Git e GitHub",
   "sotto": "Il programma e il sito: che differenza c’è?"
  },
  {
   "tipo": "definizione",
   "titolo": "Git e GitHub",
   "frase": "**Git** è **un sistema di controllo di versione distribuito**: ognuno ha sul proprio computer **una copia completa del repository**, con tutta la cronologia.\n\n**GitHub** è **un servizio web che ospita repository Git** e aggiunge gli strumenti per lavorare insieme: account, permessi, pubblicazione dei siti."
  },
  {
   "tipo": "casi",
   "titolo": "Locale e remoto",
   "casi": [
    {
     "testo": "sul **tuo computer**: qui si lavora",
     "icona": "laptop",
     "tono": "",
     "etichetta": "Repository locale"
    },
    {
     "testo": "su **GitHub**: la **versione comune**, quella che vedono tutti",
     "icona": "server",
     "tono": "si",
     "etichetta": "Repository remoto · origin"
    }
   ],
   "aClic": true
  },
  {
   "tipo": "tabella",
   "titolo": "Git e GitHub a confronto",
   "righe": [
    [
     "",
     "Git",
     "GitHub"
    ],
    [
     "Che cos’è",
     "un programma",
     "un servizio web (un sito)"
    ],
    [
     "Dove sta",
     "sul tuo computer",
     "sui server di GitHub"
    ],
    [
     "Da dove viene",
     "Linus Torvalds, 2005, *open source*",
     "azienda fondata nel 2008, di Microsoft dal 2018"
    ],
    [
     "A che cosa serve",
     "tenere la storia dei file, anche senza Internet",
     "condividere i repository, collaborare, pubblicare"
    ]
   ]
  },
  {
   "tipo": "errore",
   "no": "«Git e GitHub sono la stessa cosa.»",
   "si": "**Git è un programma che si installa sul proprio computer**: registra i commit nella cartella nascosta .git del repository e funziona anche **senza Internet e senza un account**. **GitHub è un sito dove si carica una copia del repository per condividerla**, con account, permessi e pubblicazione dei siti. Come le foto e Google Foto: si scattano con il telefono anche senza rete, il servizio online serve a conservarle e a condividerle. Anche GitLab e Bitbucket ospitano repository Git, come GitHub."
  },
  {
   "tipo": "definizione",
   "titolo": "Clone, push e pull",
   "frase": "**Clonare** un repository significa **creare sul proprio computer una copia completa del repository remoto, che resta collegata a esso**.\n\nIl **push** **invia al repository remoto i commit locali** che il remoto non ha.\n\nIl **pull** **scarica dal remoto i commit che il locale non ha e li unisce ai file**; il **fetch** controlla soltanto se ci sono novità."
  },
  {
   "tipo": "anim",
   "titolo": "Il giro di un commit",
   "id": "f-giro"
  },
  {
   "tipo": "errore",
   "no": "«Ho fatto commit: adesso il mio lavoro è su GitHub.»",
   "si": "Il commit salva **solo nel repository locale**. Finché non si fa **push**, su GitHub e sui computer dei compagni non arriva niente; e se il computer si rompe, quel lavoro è perso."
  },
  {
   "tipo": "sezione",
   "num": "9.3",
   "titolo": "Unire il lavoro: merge e conflitti",
   "sotto": "Che cosa succede quando in due cambiano gli stessi file?"
  },
  {
   "tipo": "casi",
   "titolo": "Al pull",
   "casi": [
    {
     "testo": "commit diversi partiti dalla **stessa versione**: al pull Git deve **unirle**",
     "icona": "git-merge",
     "tono": "",
     "etichetta": "Due storie"
    },
    {
     "testo": "file diversi, o righe diverse dello stesso file: Git le unisce **da solo**",
     "icona": "circle-check",
     "tono": "si",
     "etichetta": "Da solo"
    }
   ],
   "aClic": true
  },
  {
   "tipo": "domanda",
   "testo": "Giulia cambia il colore dei titoli alla riga 3 di `style.css`; Marco, nello stesso file, cambia il carattere del testo alla riga 20. Quando Marco fa pull, che cosa succede?",
   "risposta": "Niente di grave: le righe sono diverse e Git le unisce da solo. Il conflitto nasce solo quando due persone cambiano le stesse righe."
  },
  {
   "tipo": "definizione",
   "titolo": "Merge e merge conflict",
   "frase": "Un **merge** è **l’unione in un’unica versione di due serie di commit nate dalla stessa versione**.\n\nUn **merge conflict** è **la situazione in cui Git non riesce a fare il merge da solo**, perché due commit hanno cambiato in modo diverso **le stesse righe dello stesso file**: la scelta spetta a una persona."
  },
  {
   "tipo": "anim",
   "titolo": "Come nasce un conflitto",
   "id": "f-conflitto"
  },
  {
   "tipo": "widget",
   "titolo": "Prova tu · conflitto o no?",
   "w": "conflitto"
  },
  {
   "tipo": "sezione",
   "num": "9.4",
   "titolo": "In pratica: GitHub Desktop",
   "sotto": "Come si fa tutto questo con i pulsanti?"
  },
  {
   "tipo": "foto",
   "titolo": "Un repository su GitHub",
   "foto": [
    {
     "src": "assets/immagini/cap-09-repository.png",
     "tit": "proprietario/repository, Public, i file, i commit, il README",
     "alt": "Un repository su GitHub"
    }
   ]
  },
  {
   "tipo": "casi",
   "titolo": "Pubblico o privato",
   "casi": [
    {
     "testo": "**chiunque lo vede**, solo i collaboratori lo modificano",
     "icona": "eye",
     "tono": "",
     "etichetta": "Pubblico"
    },
    {
     "testo": "lo vedono **solo le persone invitate**",
     "icona": "lock",
     "tono": "",
     "etichetta": "Privato"
    },
    {
     "testo": "la **presentazione** del progetto, sotto l’elenco dei file",
     "icona": "book-open",
     "tono": "",
     "etichetta": "README.md"
    }
   ],
   "aClic": true
  },
  {
   "tipo": "flusso",
   "titolo": "Creare il repository",
   "blocchi": [
    {
     "titolo": "New repository",
     "testo": "su github.com, dal **+** in alto a destra",
     "icona": "folder-plus"
    },
    {
     "titolo": "Repository name",
     "testo": "un nome breve senza spazi; **Public** (Pages è gratis solo così) e *Add README*",
     "icona": "pencil"
    },
    {
     "titolo": "Create repository",
     "testo": "il repository remoto esiste",
     "icona": "circle-check",
     "tono": "fine"
    }
   ]
  },
  {
   "tipo": "foto",
   "titolo": "Clonare con GitHub Desktop",
   "foto": [
    {
     "src": "https://docs.github.com/assets/images/help/desktop/windows-clone-repository-list.png",
     "tit": "Clone a repository: il repository dall’elenco e, in basso, Local path",
     "alt": "Clonare con GitHub Desktop"
    }
   ]
  },
  {
   "tipo": "casi",
   "titolo": "Due strade",
   "casi": [
    {
     "testo": "*File* → *Clone repository* → *Local path* con *Choose…* → *Clone*; poi si copiano i file del sito",
     "icona": "download",
     "tono": "",
     "etichetta": "Repository nuovo"
    },
    {
     "testo": "*File* → *Add local repository*, si crea il repository nella cartella, poi *Publish repository*",
     "icona": "folder-open",
     "tono": "",
     "etichetta": "Sito che esiste già"
    }
   ],
   "aClic": true
  },
  {
   "tipo": "flusso",
   "titolo": "Ogni volta",
   "blocchi": [
    {
     "titolo": "Changes",
     "testo": "i file modificati: righe tolte in rosso, aggiunte in verde",
     "icona": "file-diff"
    },
    {
     "titolo": "Commit to main",
     "testo": "con il messaggio in *Summary*",
     "icona": "git-commit-horizontal"
    },
    {
     "titolo": "Push origin",
     "testo": "i commit vanno su GitHub",
     "icona": "upload",
     "tono": "fine"
    }
   ],
   "sotto": [
    "*Fetch origin* controlla le novità; se ce ne sono diventa *Pull origin*"
   ]
  },
  {
   "tipo": "foto",
   "titolo": "Il commit in GitHub Desktop",
   "foto": [
    {
     "src": "https://docs.github.com/assets/images/help/desktop/create-commit-details.png",
     "tit": "Summary e Commit to main",
     "alt": "Il commit in GitHub Desktop"
    }
   ]
  },
  {
   "tipo": "sezione",
   "num": "9.5",
   "titolo": "Pubblicare il sito con GitHub Pages",
   "sotto": "Come diventa un sito, un repository?"
  },
  {
   "tipo": "definizione",
   "titolo": "GitHub Pages",
   "frase": "**GitHub Pages** è **il servizio di hosting di GitHub che pubblica come sito statico i file di un repository**, a un indirizzo come nomeutente.github.io/nome-repository.\n\nInvia i file **così come sono**: niente programmi né database, quindi solo **siti statici** (1.5)."
  },
  {
   "tipo": "flusso",
   "titolo": "Pubblicare",
   "blocchi": [
    {
     "titolo": "Pages",
     "testo": "nella scheda *Settings*, colonna a sinistra",
     "icona": "settings"
    },
    {
     "titolo": "Source",
     "testo": "*Deploy from a branch*",
     "icona": "git-branch"
    },
    {
     "titolo": "Branch",
     "testo": "main e / (root), poi *Save*",
     "icona": "save"
    },
    {
     "titolo": "Visit site",
     "testo": "dopo qualche minuto, l’indirizzo del sito",
     "icona": "globe",
     "tono": "fine"
    }
   ]
  },
  {
   "tipo": "foto",
   "titolo": "Le impostazioni di GitHub Pages",
   "foto": [
    {
     "src": "https://docs.github.com/assets/images/help/pages/publishing-source-folder-drop-down.png",
     "tit": "il branch main e la cartella / (root), poi Save",
     "alt": "Le impostazioni di GitHub Pages"
    }
   ]
  },
  {
   "tipo": "casi",
   "titolo": "Da quel momento",
   "casi": [
    {
     "testo": "nella **cartella principale**: è la pagina che il server manda (1.2)",
     "icona": "file-code",
     "tono": "",
     "etichetta": "index.html"
    },
    {
     "testo": "commit e push in locale, e dopo qualche minuto il sito online è cambiato",
     "icona": "refresh-cw",
     "tono": "si",
     "etichetta": "Ogni push aggiorna il sito"
    },
    {
     "testo": "un repository con questo nome diventa il **sito principale** dell’account",
     "icona": "globe",
     "tono": "",
     "etichetta": "nomeutente.github.io"
    }
   ],
   "aClic": true
  },
  {
   "tipo": "casi",
   "titolo": "Online valgono le regole già viste",
   "casi": [
    {
     "testo": "il server le distingue: **Foto.JPG** non è foto.jpg (2.2)",
     "icona": "case-sensitive",
     "tono": "no",
     "etichetta": "Maiuscole e minuscole"
    },
    {
     "testo": "C:\\Users\\… esiste **solo sul computer** di chi l’ha scritto (3.3)",
     "icona": "folder-tree",
     "tono": "no",
     "etichetta": "Percorsi relativi"
    }
   ],
   "aClic": true
  },
  {
   "tipo": "errore",
   "no": "«Ho fatto push ma il sito non è cambiato: GitHub Pages non funziona.»",
   "si": "La pubblicazione richiede **qualche minuto, fino a una decina**: l’avanzamento si vede nella scheda *Actions* del repository. Poi il browser può star mostrando la **copia nella cache** (1.2): si ricarica con Ctrl+F5. E il push deve esserci stato davvero: un commit senza push non arriva."
  },
  {
   "tipo": "casi",
   "titolo": "Le CDN",
   "casi": [
    {
     "testo": "un solo posto: chi è **lontano** aspetta di più",
     "icona": "server",
     "tono": "",
     "etichetta": "Server originale"
    },
    {
     "testo": "i file arrivano **dal server più vicino**: da Tokyo invece che dall’Europa",
     "icona": "globe",
     "tono": "si",
     "etichetta": "Copie sparse nel mondo"
    },
    {
     "testo": "**GitHub Pages**, Netlify, Cloudflare; e le librerie come **Bootstrap** (7.6)",
     "icona": "network",
     "tono": "",
     "etichetta": "Chi la usa"
    }
   ],
   "aClic": true
  },
  {
   "tipo": "sezione",
   "num": "9.6",
   "titolo": "Lavorare in gruppo senza conflitti",
   "sotto": "Come si lavora in tanti sullo stesso repository?"
  },
  {
   "tipo": "casi",
   "titolo": "Una versione comune",
   "casi": [
    {
     "testo": "ogni compagno ha il **proprio repository locale**",
     "icona": "laptop",
     "tono": "",
     "etichetta": "Ognuno il suo locale"
    },
    {
     "testo": "il proprietario invita da *Settings* → *Collaborators*: poi possono fare push tutti",
     "icona": "server",
     "tono": "si",
     "etichetta": "GitHub, la versione comune"
    }
   ],
   "aClic": true
  },
  {
   "tipo": "codice",
   "titolo": "Com’è fatto un conflitto",
   "html": "&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD\nh1 { color: green; }\n=======\nh1 { color: red; }\n&gt;&gt;&gt;&gt;&gt;&gt;&gt; a1b2c3d",
   "note": [
    [
     "laptop",
     "tra `&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD` e `=======` la **tua** versione"
    ],
    [
     "download",
     "tra `=======` e `&gt;&gt;&gt;&gt;&gt;&gt;&gt;` quella **arrivata** da GitHub"
    ],
    [
     "eraser",
     "si lascia la versione giusta e **si cancellano i tre segni**"
    ],
    [
     "code",
     "VS Code: *Accept Current*, *Accept Incoming*, *Accept Both Changes*"
    ]
   ]
  },
  {
   "tipo": "flusso",
   "titolo": "Ogni sessione di lavoro",
   "blocchi": [
    {
     "titolo": "Fetch e pull",
     "testo": "l’**ultima versione comune**",
     "icona": "download"
    },
    {
     "titolo": "Si lavora",
     "testo": "sui **propri** file",
     "icona": "pencil"
    },
    {
     "titolo": "Commit",
     "testo": "un **messaggio chiaro**",
     "icona": "git-commit-horizontal"
    },
    {
     "titolo": "Push subito",
     "testo": "il lavoro **è di tutti**",
     "icona": "upload",
     "tono": "fine"
    }
   ]
  },
  {
   "tipo": "casi",
   "titolo": "Le regole del gruppo · 1",
   "casi": [
    {
     "testo": "si parte sempre dall’**ultima versione comune**",
     "icona": "download",
     "tono": "si",
     "etichetta": "Pull prima di cominciare"
    },
    {
     "testo": "una pagina a testa; style.css e il menu **una persona alla volta**, avvisando",
     "icona": "users",
     "tono": "si",
     "etichetta": "Ognuno i suoi file"
    },
    {
     "testo": "più una modifica resta solo sul tuo computer, **più è facile un conflitto**",
     "icona": "upload",
     "tono": "si",
     "etichetta": "Commit piccoli, push subito"
    }
   ],
   "aClic": true
  },
  {
   "tipo": "casi",
   "titolo": "Le regole del gruppo · 2",
   "casi": [
    {
     "testo": "le proprie modifiche si salvano **prima** di scaricare quelle degli altri",
     "icona": "git-commit-horizontal",
     "tono": "si",
     "etichetta": "Commit prima del pull"
    },
    {
     "testo": "OneDrive, Drive, Dropbox, chiavette: **a sincronizzare pensano push e pull**",
     "icona": "cloud-off",
     "tono": "no",
     "etichetta": "Mai cartelle sincronizzate"
    },
    {
     "testo": "si chiede al compagno quale versione tenere, **non si cancella il suo lavoro**",
     "icona": "message-circle",
     "tono": "si",
     "etichetta": "Un conflitto si risolve parlando"
    }
   ],
   "aClic": true
  },
  {
   "tipo": "errore",
   "no": "«Il merge conflict è un errore di GitHub: il programma ha sbagliato.»",
   "si": "Non è un errore: **Git si rifiuta di scegliere al posto delle persone** tra due modifiche diverse delle stesse righe. Il conflitto si previene coordinandosi e si risolve scegliendo insieme la versione giusta."
  },
  {
   "tipo": "errore",
   "no": "«GitHub Desktop non mi fa fare push: uso Force push origin e risolvo.»",
   "si": "Il *force push* **sostituisce la cronologia di GitHub con la propria** e cancella i commit dei compagni che non si hanno. Si fa pull, si risolvono gli eventuali conflitti e poi si fa push normalmente."
  },
  {
   "tipo": "casi",
   "titolo": "Come fanno i gruppi grandi",
   "casi": [
    {
     "testo": "un **ramo**: una linea di commit separata da main, una per persona o per lavoro",
     "icona": "git-branch",
     "tono": "",
     "etichetta": "Branch"
    },
    {
     "testo": "la **richiesta di unire** un ramo a main, che i compagni leggono prima del merge",
     "icona": "git-pull-request",
     "tono": "",
     "etichetta": "Pull request"
    },
    {
     "testo": "basta **main** con le regole del gruppo; ed è main che GitHub Pages pubblica",
     "icona": "users",
     "tono": "si",
     "etichetta": "In classe"
    }
   ],
   "aClic": true
  }
 ],
 "stile": "tema",
 "supporto": "browser",
 "carattere": "JetBrains Mono",
 "url": "il-prof-patrick.github.io/liceo/quinta/sviluppo-web-frontend/capitolo-09.html"
};
