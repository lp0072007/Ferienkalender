# Ferienkalender

Eine kleine Web-App, die österreichische Feiertage und Schulferien anzeigt – filterbar nach Bundesland und durchsuchbar nach Namen. Entstanden als Teamprojekt im Unterricht.

## Features

- Einträge aus `ferien.json` laden (mit Fehlermeldung, falls die Datei fehlt)
- **Filter nach Bundesland** und **Suche** nach Namen (z. B. „Ostern“)
- Datum lesbar formatiert, Zeiträume als „von – bis“
- Ferien, die in mehreren Bundesländern unterschiedlich liegen, werden mit Bundesland-Kürzeln beschriftet
- **Drei Farbpaletten** (Blau, Grün, Dunkel) zum Umschalten
- Responsives Layout, am Desktop mittig

## Technik

- Vanilla JavaScript (`fetch`, DOM), HTML, CSS mit CSS-Variablen
- Daten im JSON-Format (`ferien.json`) – Testdaten für den Unterricht, keine amtliche Quelle

## Teamarbeit

Die Arbeit war in Arbeitspakete aufgeteilt (Grundgerüst, Anzeige, Bedienung, Ansicht, Design, Beschriftung). Jedes Paket wurde in einem eigenen Feature-Branch entwickelt und per Pull Request in `main` gemergt.

## Lokal starten

Wegen `fetch` muss die Seite über einen Webserver laufen:

```bash
npx serve .
```

Dann `http://localhost:3000` öffnen.

---

*Diese README wurde mit Unterstützung von [Claude](https://claude.ai) geschrieben.*
