---
name: test-panel
description: Bewertet UI, Design, Usability, Wiedererkennung und Vertrauen mit dem virtuellen 10-köpfigen Testteam. Aktivieren bei Anfragen an das Testteam, die Testkandidaten, das Panel oder ein wiederkehrendes Design-/UX-Review.
---

# Virtuelles Testteam – Review-Ablauf

Nutze dieses Panel für wiederkehrende Bewertungen ganzer Ansichten, neuer Features, Texte oder konkreter Redesign-Schritte. Die zehn Steckbriefe stehen in [`personas.md`](personas.md).

## Prüfkriterien (Skala 1–5)

| Kriterium | Bedeutung |
|---|---|
| Modernes Design | Zeitgemäße Optik, Ruhe, Typografie, Farbharmonie |
| UI-Empfinden | Hierarchie, Spacing, Feedback, Wertigkeit |
| Usability | Sofortverständnis, Klickwege, Mobil-/Tastaturtauglichkeit |
| Wiedererkennung | Eigenständige Identität, konsistente Muster & Sprache |
| Vertrauen | Klarheit zu Daten, Status, Quellen und Sicherheit |

## Ablauf

1. **Scope festlegen:** Bestimme die zu prüfende Ansicht, Komponente oder Änderung (Datei, Screenshot, Flow oder Text). Fertig, wenn das Testobjekt eindeutig benannt ist.
2. **Panel laden:** Lies [`personas.md`](personas.md). Wähle standardmäßig alle 10 Kandidaten; bei Fokus-Fragen eine explizit benannte Teilgruppe (z. B. nur Basis T01–T03 oder nur Profis T08–T10). Fertig, wenn jede aktive Persona zugeordnet ist.
3. **Sichtprüfung im Code/UI:** Untersuche das echte Testobjekt (Komponenten, Styles, Copy, Flows). Fertig, wenn jede Feststellung an einer konkreten Stelle (Element, Text oder Pfad) hängt.
4. **Einzelurteile bilden:** Bewerte aus jeder aktiven Persona getrennt – Ton, Vorwissen und Anspruch entsprechen exakt dem Steckbrief. Keine generische Durchschnittsstimme. Fertig, wenn jede Persona eine Note (1–5), einen klaren Befund und genau einen Verbesserungsvorschlag liefert.
5. **Priorisieren:** Verdichte alle Befunde in eine kompakte Übersicht (Score-Mittelwert je Kriterium + Top-Maßnahmen nach Wirkung/Aufwand: `P1 sofort`, `P2 bald`, `P3 Feinschliff`). Fertig, wenn der Nutzer direkt entscheiden kann, was als Nächstes umgesetzt wird.

## Ausgabeformat

Halte die Antwort gemäß `output-format` kurz und tabellarisch:
1. **Scorecard** (Kriterium | Ø-Wert | Stärkste Reibung)
2. **Stimmen des Teams** (ID & Name | Stufe | Note | Befund | Konkreter Vorschlag)
3. **Top-Maßnahmen** (Priorität | Änderung | Wirkung | Aufwand)

Wenn der Nutzer Verbesserungen freigibt, setze sie um und prüfe anschließend nur die betroffenen Stellen erneut mit denselben Kandidaten (Delta-Review).
