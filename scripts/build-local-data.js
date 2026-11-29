#!/usr/bin/env node
/* ====================================================
   IL QUIZ — build-local-data.js
   Genera data/local-bundle.js a partire dai file JSON in data/.

   Serve per far funzionare il gioco aprendo index.html con doppio clic
   (file://), dove il browser blocca fetch() sui JSON.
   Online (GitHub / Vercel) il gioco continua a leggere i JSON direttamente.

   Uso (dalla cartella del progetto):
     node scripts/build-local-data.js

   Eseguilo ogni volta che modifichi un file in data/.
   ==================================================== */

const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const DATA_DIR = path.join(ROOT, "data");
const OUTPUT = path.join(DATA_DIR, "local-bundle.js");
const FILE_MANCHE = ["manche1", "manche2", "manche3", "manche4", "manche5", "finale"];

function leggiJson(percorso) {
  return JSON.parse(fs.readFileSync(percorso, "utf8"));
}

function main() {
  const index = leggiJson(path.join(DATA_DIR, "index.json"));
  const sessions = {};

  for (const { id } of index) {
    sessions[id] = {};
    for (const nome of FILE_MANCHE) {
      sessions[id][nome] = leggiJson(path.join(DATA_DIR, id, nome + ".json"));
    }
  }

  const contenuto =
    "/* Generato da scripts/build-local-data.js — non modificare a mano. */\n" +
    "window.ILQUIZ_LOCAL_DATA = " + JSON.stringify({ index, sessions }, null, 2) + ";\n";

  fs.writeFileSync(OUTPUT, contenuto, "utf8");
  console.log("Creato " + path.relative(ROOT, OUTPUT) + " con " + index.length + " sessioni.");
}

try {
  main();
} catch (err) {
  console.error("Errore durante la generazione di local-bundle.js:", err.message);
  process.exit(1);
}
