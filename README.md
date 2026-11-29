# IL QUIZ 🎉
**Un gioco quiz ispirato a L'Eredità**

---

## 🎮 Regole del Gioco — Come Giocare

Benvenuto a **Il Quiz**! Se vuoi cimentarti in questa sfida e mettere alla prova la tua cultura generale, ecco tutto quello che devi sapere sulle diverse manche che dovrai affrontare per raggiungere la vittoria finale.

Il gioco si sviluppa in **6 manche consecutive**, ciascuna con regole e dinamiche uniche. Il tuo obiettivo è accumulare il maggior numero possibile di punti prima di affrontare la leggendaria **Ghigliottina**.

### 1. Correva l'Anno 📅
In questa prima manche ti verranno presentate delle domande di cultura generale e storica. Per ogni domanda avrai a disposizione **quattro anni fissi** come opzioni di risposta. Il tuo compito è individuare l'anno esatto in cui è avvenuto l'evento descritto. Ogni risposta corretta aggiunge **5.000 punti** al tuo bottino.

### 2. La Scossa! ⚡
Sul tabellone compariranno **11 personaggi**. Tra questi, solo uno è l'**intruso** (ad esempio, l'unico a non aver mai vinto un Premio Nobel per la Letteratura). Il tuo obiettivo è selezionare uno alla volta tutti i personaggi "corretti" (quelli che hanno vinto il Nobel), evitando assolutamente l'intruso. Se selezioni l'intruso prenderai la "scossa" (risposta errata). Ogni risposta corretta vale **2.000 punti**.

### 3. Quante ne Sai? 🧠
Questa manche si divide in **due round**. In ciascun round ti verranno proposte diverse materie con un valore di punteggio crescente (da 1.000 a 5.000 punti). Scegli la materia che preferisci o in cui ti senti più preparato e rispondi alla domanda a scelta multipla per incassare il relativo montepremi.

### 4. Domande a Raffica ⏱️
Una corsa contro il tempo! Hai **180 secondi** per rispondere a un massimo di **50 domande rapide**. Per ogni domanda avrai solo **due opzioni** di risposta. Ogni risposta corretta ti assegna **2.000 punti**. Rispondi il più velocemente possibile per massimizzare il punteggio prima che il tempo scada!

### 5. Vero o Falso? ❓
Ancora una manche a tempo: hai **90 secondi** per valutare **25 affermazioni** e decidere se sono vere o false. Ogni risposta corretta aumenta il tuo punteggio di **2.000 punti**.

### 6. La Ghigliottina (Manche Finale) 🗡️
È il momento della verità. Entri in finale con tutto il bottino accumulato nelle manche precedenti.
1. Ti verranno presentate **5 coppie di parole**. Per ognuna, dovrai scegliere quella corretta.
2. Attenzione: se scegli la parola sbagliata, il tuo montepremi accumulato **viene dimezzato**!
3. Al termine della scelta avrai a disposizione **5 parole indizio** e un timer di **60 secondi**.
4. Usa il minuto a disposizione per trovare l'unica parola misteriosa che si collega logicamente a tutte e 5 le parole indizio e digitala nella casella di risposta.

Riuscirai a mantenere intatto il tuo bottino e a indovinare la parola finale? Buona fortuna!

---


## 📁 Struttura del Progetto

```
il-quiz/
│
├── index.html              ← Struttura HTML (SPA, tutti gli schermi)
├── style.css               ← Stili, palette, animazioni
├── script.js               ← Logica di gioco completa
├── editor.html             ← Editor di partita (esporta i JSON in uno zip; immagini M2/M3 via URL)
├── scripts/
│   └── build-local-data.js ← Rigenera data/local-bundle.js dai JSON
├── data/                   ← Dati JSON, una cartella per sessione
│   ├── index.json          ← Elenco delle sessioni (id + nome)
│   ├── local-bundle.js     ← Copia JS di tutti i JSON (solo per apertura da file://)
│   └── <sessione>/         ← es. noemi/, mario/
│       ├── manche1.json    ← Domande Correva l'Anno
│       ├── manche2.json    ← Personaggi Scossa!
│       ├── manche3.json    ← Due round di materie Quante ne Sai?
│       ├── manche4.json    ← 50 domande Domande a Raffica
│       ├── manche5.json    ← 25 domande Vero o Falso?
│       └── finale.json     ← Dati della Ghigliottina
│
├── assets/
│   ├── sounds/
│   │   ├── ok.mp3          ← Suono risposta corretta
│   │   ├── ko.mp3          ← Suono risposta errata
│   │   ├── scossa.mp3      ← Suono per la "scossa" (M2)
│   │   ├── cut.mp3         ← Suono per risposta errata / ghigliottina (M4)
│   │   ├── gong.mp3        ← Gong fine timer (M4)
│   │   └── winner.mp3      ← Fanfara vittoria finale
│   │
│   └── images/             ← OPZIONALE: solo per sessioni storiche con immagini locali
│       └── <sessione>/     ← es. noemi/eco.jpg, noemi/storia.jpg …
│                              (le nuove partite usano URL assoluti, vedi sotto)
│
└── README.md
```

---

## 🚀 Come eseguire il gioco

### Online (GitHub / Vercel)
Nessuna configurazione: i dati vengono letti direttamente dai file JSON in `data/`.

### In locale — doppio clic su `index.html`
Funziona senza server. Aperto da `file://`, il browser blocca il `fetch` dei JSON: in quel caso il gioco legge gli stessi dati da `data/local-bundle.js`, caricato come normale `<script>`.

⚠️ **Dopo ogni modifica ai file in `data/`** (ad esempio dopo aver importato lo zip dell'editor) rigenera il bundle:
```bash
node scripts/build-local-data.js
```
Se il bundle non è aggiornato, in locale vedrai le domande vecchie (online no).

### In locale — con un server (alternativa)
```bash
python -m http.server 8000   # poi apri http://localhost:8000
# oppure
npx serve .
```
Con un server il bundle non viene usato.

---

## 🎮 Flusso di Gioco

| # | Schermata | Descrizione | Punti MAX |
|---|-----------|-------------|-----------|
| 0 | Home      | Logo gigante — clicca ovunque | |
| 1 | M1 — Correva l'Anno | 10 domande, 4 anni fissi, +5.000 pt/risposta giusta | 50.000 |
| 2 | M2 — Scossa! | 11 personaggi, 1 impostore Nobel, +2.000 pt/risposta giusta | 20.000 |
| 3 | M3 — Quante ne Sai? | 2 round da 6 materie, valori da 1.000 a 5.000 pt | 30.000 |
| 4 | M4 — Domande a Raffica | 50 domande, 180 secondi, 2 opzioni, +2.000 pt/risposta giusta | 100.000 |
| 5 | M5 — Vero o Falso? | 25 domande, 90 secondi, 2 opzioni, +2.000 pt/risposta giusta | 50.000 |
| 6 | Manche Finale — Ghigliottina | 5 coppie di parole + 1 min timer + soluzione | 250.000 |
| 7 | Finale Vittoria / Sconfitta | Punteggio finale | |

---

## 🛠️ Editor di partita (`editor.html`)

L'editor genera un pacchetto di domande per una nuova persona o un nuovo tema, oppure permette di **modificare un quiz già esistente**. Si apre con doppio clic (o dal sito online), si compila e si scarica uno **zip** con i sei JSON (`manche1.json` … `manche5.json`, `finale.json`), nello stesso formato letto dal gioco.

Per usarlo nel gioco:
1. Estrai lo zip in `data/<nome-destinatario>/` (il nome è la parola inserita nel campo *Nome Destinatario*, tutto minuscolo).
2. Aggiungi la sessione a `data/index.json`, ad esempio `{ "id": "anna", "nome": "Anna" }`.
3. Rigenera il bundle locale: `node scripts/build-local-data.js`.

### 📂 Modificare un quiz esistente
In fondo alla pagina, il menù **Modifica un quiz esistente (cartella /data)** elenca le sessioni presenti in `data/index.json`. Scegline una e premi **Carica nel form**: tutte le manche, la finale e le schermate di vittoria/sconfitta vengono caricate nei campi e il *Nome Destinatario* diventa l'id della sessione.

- Modifica quello che serve e scarica lo zip: estraendolo in `data/<sessione>/` **sostituisce** i file esistenti (poi `node scripts/build-local-data.js`).
- I campi che l'editor non mostra (titoli e descrizioni delle manche, `durata_secondi`, `punti_per_risposta`, `indizi_note`) vengono **conservati**.
- Se cambi il *Nome Destinatario* prima di scaricare, ottieni una **copia** del quiz da aggiungere a `data/index.json` come nuova sessione.
- Il caricamento **sostituisce** quello che c'è nel form: scarica lo zip prima di caricare un altro quiz.
- Se un file della sessione non è un JSON valido (ad esempio una virgoletta non escapata dentro un testo), l'editor mostra il nome del file e l'errore e **non modifica il form**.
- L'editor gestisce le quantità standard (10 domande M1, 11 personaggi M2, 2 round da 6 materie M3, 50 domande M4, 25 domande M5, 5 coppie): un quiz con più elementi viene rifiutato con un messaggio, per non perdere domande in silenzio.
- Aperto con doppio clic (`file://`) l'elenco e i quiz si leggono da `data/local-bundle.js`: se il bundle non è aggiornato vedrai i dati vecchi.

### 🖼️ Immagini delle manche 2 e 3 (URL assoluti)
Le immagini di **M2 (Scossa!)** e **M3 (Quante ne Sai?)** non sono più file del progetto: nell'editor si incolla il **link assoluto** dell'immagine. In questo modo le foto restano sul sito che le ospita e **non occupano spazio sul deploy (es. Vercel)**.

- Nel campo **URL immagine** di ogni soggetto (M2) e di ogni materia (M3) incolla il link diretto al file. Dal browser: tasto destro sull'immagine → *Copia indirizzo immagine*.
- Il link deve essere **assoluto e iniziare con `https://`** (i quiz esistenti caricati dal menù possono avere un percorso locale `assets/...`, che l'editor accetta e conserva) e puntare **direttamente al file** (`.jpg`, `.png`, `.webp`…), non alla pagina che lo contiene.
- Accanto al campo compare un'**anteprima**: bordo verde se l'immagine si carica, rosso se il link non è valido o non è raggiungibile.
- Il campo è **facoltativo**: se resta vuoto, o se l'immagine non si carica durante la partita, il gioco semplicemente non mostra l'immagine e continua normalmente.
- Nel JSON esportato il valore finisce in `immagine`, ad esempio `"immagine": "https://upload.wikimedia.org/.../Eco.jpg"`.

**Compatibilità:** il gioco accetta ancora anche i percorsi relativi (`assets/images/...`), quindi le sessioni esistenti con immagini locali (es. `noemi`) continuano a funzionare senza modifiche.

⚠️ Il link funziona finché l'immagine resta online sul sito d'origine. Per partite da conservare preferisci host stabili (ad es. Wikimedia Commons) ed evita link con scadenza (alcuni CDN e social generano URL temporanei). Il gioco chiede le immagini senza inviare il referrer, per ridurre i blocchi dei siti che vietano l'uso diretto (hotlink).

---

## ✏️ Personalizzazione

### Titolo e descrizione delle manche
Il titolo e la descrizione mostrati nella schermata introduttiva di ogni manche (e il titolo nell'intestazione durante il gioco) **non sono "fissati" nel codice: si leggono dal JSON della sessione**.
- `manche1.json` … `manche5.json` — campi `titolo` e `descrizione`
- `finale.json` — campo `titolo` e, facoltativo, `descrizione` (se manca, il gioco usa un testo di ripiego)
- Per andare a capo nella descrizione usa `\n` nel JSON
- Se un campo manca o è vuoto, `script.js` (`introMeta`) usa un testo di ripiego generico
- Dopo aver modificato un JSON rigenera il bundle: `node scripts/build-local-data.js`

### Cambiare le domande (M1)
Nel file `data/manche1.json`, array `domande`, ogni oggetto ha:
- `testo` — testo della domanda
- `risposta_corretta_tra_anni` — quale dei 4 anni (1946/1966/1986/2006) è la risposta

### Cambiare la Scossa (M2)
Nel file `data/manche2.json`, array `personaggi`:
- Il personaggio con `"ha_vinto_nobel": false` è quello da non dire
- Attualmente è **Umberto Eco** (unico senza Nobel reale)
- `immagine` — URL assoluto `https://…` (consigliato) oppure percorso relativo `assets/images/...`; può essere vuoto
- Su desktop l'immagine è mostrata in formato **16:9**, ritagliata al centro senza deformarla (su telefono resta una fascia larga); conviene scegliere foto orizzontali con il soggetto al centro

### Cambiare le materie (M3)
Nel file `data/manche3.json`, array `rounds`:
- Ogni round contiene un `titolo` e un array `materie`
- Ogni materia ha `nome`, `icona`, `punti`, `immagine` (URL assoluto `https://…` oppure percorso relativo; può essere vuoto), `domanda` e quattro `risposte`
- Attualmente ci sono 2 round da 6 materie ciascuno

### Cambiare le domande a raffica (M4)
Nel file `data/manche4.json`:
- `durata_secondi` — tempo disponibile, attualmente 180 secondi
- `punti_per_risposta` — punti assegnati a ogni risposta corretta
- `domande` — elenco delle 50 domande, ciascuna con due risposte

### Cambiare le domande vero o falso (M5)
Nel file `data/manche5.json`:
- `durata_secondi` — tempo disponibile, attualmente 90 secondi
- `punti_per_risposta` — punti assegnati a ogni risposta corretta
- `domande` — elenco delle 25 domande, ciascuna con le due risposte

### Cambiare la parola della Ghigliottina (finale)
Nel file `data/finale.json`:
- `soluzione` — la parola target
- `coppie` — le 5 coppie; `corretta` è la parola-indizio che porta alla soluzione

---

## 🎨 Palette Colori

| Variabile CSS      | Valore    | Uso |
|--------------------|-----------|-----|
| `--blu-notte`      | `#0a0f2e` | Sfondo principale |
| `--oro`            | `#f5c518` | Accenti, titoli, punteggio |
| `--verde`          | `#27ae60` | Risposta corretta |
| `--rosso`          | `#c0392b` | Risposta errata / scossa |

---

## 📝 Note tecniche

- **Zero dipendenze** — JavaScript vanilla puro, nessun framework
- **SPA** — tutte le schermate sono `<section>` nascoste/mostrate con `opacity` + `pointer-events`
- **CSS Custom Properties** — palette e transizioni centralizzate
- **FontAwesome 6.5.1** via CDN
- **Google Fonts** — Bebas Neue (titoli) + Nunito (corpo)
- **Testi delle manche dai dati** — titoli e descrizioni delle schermate introduttive arrivano dai JSON di sessione (`introMeta` e `aggiornaEtichetteManche()` in `script.js`); i testi in `index.html` sono solo segnaposto
- I suoni vengono riprodotti con `audio.play()` (silenzioso se i file mancano)
- Le immagini di M2 e M3 possono essere URL esterni: `impostaImmagine()` in `script.js` le carica con `referrerPolicy = no-referrer` e le nasconde se mancano o danno errore
