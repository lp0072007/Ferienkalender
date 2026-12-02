// Ferienkalender - Hauptlogik
//
// Aufteilung: Jeder arbeitet NUR in seinem Abschnitt.
// Format eines Eintrags aus ferien.json (daten.eintraege):
// { id, name, typ, von: "2027-02-01", bis: "2027-02-06", bundeslaender: ["alle"] }

let alleEintraege = [];


// ===================== Arbeitspaket Grundgeruest =====================

// ferien.json mit fetch laden, Daten in der Konsole ausgeben und
// die Liste der Eintraege zurueckgeben.
// Wenn die Datei fehlt: zeigeMeldung(...) aufrufen und [] zurueckgeben.
async function ladeDaten() {
    try {
        const antwort = await fetch("ferien.json");

        // fetch wirft bei 404 keinen Fehler, daher selbst pruefen
        if (!antwort.ok) {
            throw new Error("HTTP-Status " + antwort.status);
        }

        const daten = await antwort.json();
        console.log("Geladene Daten:", daten);

        return daten.eintraege;
    } catch (fehler) {
        console.error("ferien.json konnte nicht geladen werden:", fehler);
        zeigeMeldung("Die Datei ferien.json fehlt oder konnte nicht geladen werden.");
        return [];
    }
}

function zeigeMeldung(text) {
    document.getElementById("meldung").textContent = text;
}


// ===================== Arbeitspaket Anzeige =====================

// "2027-02-01" -> "01.02.2027"
function formatiereDatum(datum) {
    // Text zerlegen statt new Date(), damit keine Zeitzone das Datum verschiebt
    const [jahr, monat, tag] = datum.split("-");
    return tag + "." + monat + "." + jahr;
}

// gleiche Daten -> "01.02.2027"
// verschiedene Daten -> "01.02.2027 – 06.02.2027"
function formatiereZeitraum(von, bis) {
    if (von === bis) {
        return formatiereDatum(von);
    }
    return formatiereDatum(von) + " – " + formatiereDatum(bis);
}

// Fuenf Datumswerte von Hand pruefen: in der Konsole (F12)
// pruefeFormatiereDatum() eingeben.
function pruefeFormatiereDatum() {
    const tests = [
        ["2027-02-01", "01.02.2027"],
        ["2026-10-26", "26.10.2026"],
        ["2026-12-31", "31.12.2026"],
        ["2027-01-01", "01.01.2027"],
        ["2027-07-03", "03.07.2027"]
    ];

    for (const [eingabe, erwartet] of tests) {
        const ergebnis = formatiereDatum(eingabe);
        const ok = ergebnis === erwartet ? "OK" : "FEHLER";
        console.log(ok + ": " + eingabe + " -> " + ergebnis + " (erwartet " + erwartet + ")");
    }
}


// ===================== Arbeitspaket Beschriftung =====================

// Namen finden, die in den Daten mehr als einmal vorkommen
function findeDoppelteNamen(eintraege) {
    const anzahl = {};
    for (const e of eintraege) {
        anzahl[e.name] = (anzahl[e.name] || 0) + 1;
    }
    return Object.keys(anzahl).filter(name => anzahl[name] > 1);
}

// Doppelte Eintraege bekommen die Bundesland-Kuerzel dazu,
// z.B. "Semesterferien (NOE, W)"
function beschrifteName(eintrag, doppelteNamen) {
    if (doppelteNamen.includes(eintrag.name)) {
        return eintrag.name + " (" + eintrag.bundeslaender.join(", ") + ")";
    }
    return eintrag.name;
}


// ===================== Arbeitspaket Bedienung =====================

// Kuerzel aus ferien.json -> ausgeschriebener Name
const BUNDESLAND_NAMEN = {
    BGLD: "Burgenland",
    K: "Kärnten",
    NOE: "Niederösterreich",
    OOE: "Oberösterreich",
    S: "Salzburg",
    STMK: "Steiermark",
    T: "Tirol",
    V: "Vorarlberg",
    W: "Wien"
};

// Liste der Bundeslaender aus den Daten erzeugen (nicht abtippen)
// und als <option> in das Auswahlfeld #bundesland einfuegen.
function erzeugeBundeslandAuswahl(eintraege) {
    const selectFeld = document.getElementById("bundesland");

    const optionAlle = document.createElement("option");
    optionAlle.value = "alle";
    optionAlle.textContent = "Alle";
    selectFeld.appendChild(optionAlle);

    // Set entfernt doppelte Bundeslaender
    const bundeslaender = [...new Set(eintraege.flatMap(e => e.bundeslaender))]
        .filter(bl => bl !== "alle")
        .sort((a, b) => (BUNDESLAND_NAMEN[a] || a).localeCompare(BUNDESLAND_NAMEN[b] || b));

    bundeslaender.forEach(bl => {
        const option = document.createElement("option");
        option.value = bl;
        option.textContent = BUNDESLAND_NAMEN[bl] || bl;
        selectFeld.appendChild(option);
    });
}

// Nur Eintraege des gewaehlten Bundeslands zurueckgeben.
// Eintraege mit "alle" immer mit anzeigen.
function filtereNachBundesland(eintraege, bundesland) {
    if (bundesland === "alle") {
        return eintraege;
    }
    return eintraege.filter(e =>
        e.bundeslaender.includes(bundesland) || e.bundeslaender.includes("alle")
    );
}

// Nur Eintraege zurueckgeben, deren Name den Suchtext enthaelt
// (Gross-/Kleinschreibung egal).
function filtereNachSuche(eintraege, suchtext) {
    const begriff = suchtext.trim().toLowerCase();
    return eintraege.filter(e => e.name.toLowerCase().includes(begriff));
}


// ===================== Arbeitspaket Design =====================

// Gewaehlte Farbpalette auf die Seite anwenden (siehe style.css)
function wechslePalette() {
    document.body.dataset.palette = document.getElementById("palette").value;
}


// ===================== Gemeinsam =====================

function zeigeListe(eintraege) {
    const liste = document.getElementById("liste");
    liste.innerHTML = "";

    if (eintraege.length === 0) {
        liste.innerHTML = '<li class="keine-treffer">Keine passenden Einträge gefunden.</li>';
        return;
    }

    const doppelteNamen = findeDoppelteNamen(alleEintraege);

    for (const eintrag of eintraege) {
        const li = document.createElement("li");
        li.textContent = beschrifteName(eintrag, doppelteNamen) + ": " + formatiereZeitraum(eintrag.von, eintrag.bis);
        liste.appendChild(li);
    }
}

function aktualisiereListe() {
    const bundesland = document.getElementById("bundesland").value;
    const suchtext = document.getElementById("suche").value;

    let gefiltert = filtereNachBundesland(alleEintraege, bundesland);
    gefiltert = filtereNachSuche(gefiltert, suchtext);
    zeigeListe(gefiltert);
}

document.addEventListener("DOMContentLoaded", async () => {
    alleEintraege = await ladeDaten();
    erzeugeBundeslandAuswahl(alleEintraege);
    document.getElementById("bundesland").addEventListener("change", aktualisiereListe);
    document.getElementById("suche").addEventListener("input", aktualisiereListe);
    document.getElementById("palette").addEventListener("change", wechslePalette);
    aktualisiereListe();
});
