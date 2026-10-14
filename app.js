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
    // TODO
    return datum;
}

// gleiche Daten -> "01.02.2027"
// verschiedene Daten -> "01.02.2027 – 06.02.2027"
function formatiereZeitraum(von, bis) {
    // TODO
    return von + " – " + bis;
}


// ===================== Arbeitspaket Bedienung =====================

// Liste der Bundeslaender aus den Daten erzeugen (nicht abtippen)
// und als <option> in das Auswahlfeld #bundesland einfuegen.
function erzeugeBundeslandAuswahl(eintraege) {
    // TODO
}

// Nur Eintraege des gewaehlten Bundeslands zurueckgeben.
// Eintraege mit "alle" immer mit anzeigen.
function filtereNachBundesland(eintraege, bundesland) {
    // TODO
    return eintraege;
}


// ===================== Gemeinsam =====================

function zeigeListe(eintraege) {
    const liste = document.getElementById("liste");
    liste.innerHTML = "";

    for (const eintrag of eintraege) {
        const li = document.createElement("li");
        li.textContent = eintrag.name + ": " + formatiereZeitraum(eintrag.von, eintrag.bis);
        liste.appendChild(li);
    }
}

function aktualisiereListe() {
    const bundesland = document.getElementById("bundesland").value;
    zeigeListe(filtereNachBundesland(alleEintraege, bundesland));
}

document.addEventListener("DOMContentLoaded", async () => {
    alleEintraege = await ladeDaten();
    erzeugeBundeslandAuswahl(alleEintraege);
    document.getElementById("bundesland").addEventListener("change", aktualisiereListe);
    aktualisiereListe();
});
