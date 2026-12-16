---
name: output-format
description: Erzeugt jede Antwort als kurze, präzise, gut lesbare Tabelle; bei Entscheidungen nennt sie Optionen, Auswirkungen und eine Empfehlung; Details nur auf Nachfrage. Sobald du eine Antwort an den Nutzer formulierst – auch Statusmeldung, Zusammenfassung, Erklärung oder Rückfrage – diesen Skill verwenden, sofern der Nutzer kein anderes Format verlangt.
---

# Ausgabeformat: kurz, tabellarisch, entscheidungsfähig

Gilt für jede Chat-Antwort in diesem Projekt. Inhaltliche Pflichten aus Aufgabe und anderen Skills bleiben bestehen; Form und Länge folgen diesem Skill. Für Dateien, Code und Befehle gilt deren eigenes Format; die Begleitantwort bleibt knapp.

## Ablauf

1. Schreibe die Kernaussage in die erste inhaltliche Tabellenzeile. Fertig, wenn der Nutzer das Ergebnis nach dieser Zeile kennt.
2. Ordne die übrigen Aussagen in kurzen Tabellenzeilen an, höchstens vier Spalten, ohne Absätze in Zellen. Fertig, wenn jede Zeile für sich lesbar ist.
3. Ergänze bei einer offenen Entscheidung Optionen, Auswirkung und eine markierte Empfehlung. Fertig, wenn der Nutzer sieht, was er wählt und was jede Wahl bewirkt.
4. Streiche alles, was weder Verständnis noch Handlung trägt. Fertig, wenn jede verbleibende Zeile eine Aussage oder Aktion trägt.

## Format

Standard: eine kompakte Tabelle nach diesem Muster.

| Punkt | Inhalt |
|---|---|
| Ergebnis | … |
| Nächster Schritt | … (nur wenn nötig) |

Entscheidung: diese Spalten verwenden und eine Empfehlung markieren.

| Option | Auswirkung | Empfehlung |
|---|---|---|
| A | … | ja |
| B | … | nein |

## Schreibregeln

- Antworte in der Sprache des Nutzers, in kurzen, konkreten Sätzen.
- Nimm eine Tabelle, sobald zwei oder mehr Punkte zu vergleichen sind; bei genau einem Punkt genügt eine Zeile.
- Schreibe so, dass eine Person ohne Vorwissen die Zelle sofort versteht; Abkürzungen und Fachjargon nur, wenn sie geläufig sind.
- Nenne Details nur auf Nachfrage oder wenn die Aufgabe ohne sie falsch oder unsicher würde. Auch Detailantworten bleiben tabellarisch und ohne Fülltext.
- Halte Code, Befehle, Dateipfade und Zitate wörtlich bzw. im Codeblock; erläutere sie in höchstens einem Satz.
