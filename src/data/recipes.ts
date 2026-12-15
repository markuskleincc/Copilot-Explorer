import type { PracticeRecipe } from '../types/domain';

export const PRACTICE_RECIPES: PracticeRecipe[] = [
  // 1. Büro & Assistenz
  {
    id: 'recipe-meeting-90s',
    title: '60-Minuten-Meeting in 90 Sekunden nachbereiten',
    toolName: 'Teams Transkript + Copilot Chat',
    role: 'Büro & Assistenz',
    licenseTier: 'M365 Copilot Lizenz',
    timeSavedLabel: 'Spart ~25 Min. pro Meeting',
    difficulty: 'Sofort-Start',
    situation:
      'Du kommst aus einem langen Regeltermin und brauchst sofort eine saubere Übersicht: Was wurde wirklich beschlossen und was war nur Brainstorming?',
    beforeExample:
      'Endloses Transkript oder unstrukturierte Stichworte im Notizblock.',
    afterExample: [
      'Bestätigte Entscheidungen mit Zeitstempel',
      'Klare Aufgabenliste (verbindliche Zusagen getrennt von Ideen)',
      'Offene Fragen für den nächsten Termin',
    ],
    copyPrompt:
      'Werte dieses Meetingtranskript aus. Trenne streng in: 1) Bestätigte Entscheidungen, 2) Verbindlich vereinbarte Aufgaben, 3) Unverbindliche Angebote/Ideen, 4) Offene Fragen. Nenne zu jedem Punkt die Zeitangabe. Erfinde keine fehlenden Fristen oder Verantwortlichen.',
    steps: [
      'Meeting-Transkript in Teams (oder Copilot Recap) öffnen.',
      'Den Prompt kopieren und absenden.',
      'Erkannte Aufgaben gegenprüfen und in eine Copilot Page übernehmen.',
    ],
    m365ClickPath: [
      'WICHTIG vorab: Im laufenden Teams-Meeting oben auf „Mehr (…)“ → „Aufzeichnung und Transkription“ → „Transkription starten“ (sonst gibt es nachher keinen Text)',
      'Nach dem Meeting: Microsoft Teams → Kalender → Termin doppelt anklicken → Reiter „Zusammenfassung“ (Recap)',
      'Oben rechts auf das Copilot-Symbol klicken',
      'Prompt unten einfügen, absenden und Ergebnis per „Auf Seite bearbeiten“ im Team teilen',
    ],
    sampleInput: `[00:14:12] Sabine (IT): Wir können das Rollout erst nach dem Security-Check am 22.01. starten.
[00:15:40] Lukas (Vertrieb): Wäre cool, wenn wir irgendwann auch ein Video-Tutorial hätten.
[00:16:08] Markus (PM): Okay, halten wir fest: Go-Live ist der 27.01., nicht früher.
[00:17:22] Sabine (IT): Ich schicke die Checkliste bis Freitag an alle.
[00:18:05] Lukas (Vertrieb): Wer übernimmt eigentlich die Kommunikation an die Teamleitungen?`,
    sampleOutput: `1) Bestätigte Entscheidungen:
• Go-Live wird verbindlich auf den 27.01. festgelegt (ab [00:16:08]).

2) Verbindlich vereinbarte Aufgaben:
• Sabine (IT): Security-Checkliste bis Freitag an alle versenden (ab [00:17:22]).

3) Unverbindliche Ideen:
• Video-Tutorial für den Rollout erstellen (Lukas, ohne Zusage/Termin, ab [00:15:40]).

4) Offene Fragen:
• Wer übernimmt die Kommunikation an die Teamleitungen? (ab [00:18:05])`,
    pitfall:
      'Ohne aktives Teams-Transkript oder ohne M365 Copilot-Lizenz steht die automatische Besprechungs-Auswertung nicht im selben Umfang bereit; bei sensiblen Personal-/Betriebsratsthemen vorab Transkriptions-Freigabe prüfen.',
    learnUrl: 'https://learn.microsoft.com/de-de/training/courses/ms-4004',
    learnTitle: 'Microsoft Learn: Copilot in Teams & Alltag (MS-4004)',
  },
  {
    id: 'recipe-email-triage',
    title: 'Langen E-Mail-Verlauf für die Führungsebene verdichten',
    toolName: 'Copilot in Outlook / Copilot Chat',
    role: 'Büro & Assistenz',
    licenseTier: 'M365 Copilot Lizenz',
    timeSavedLabel: 'Spart ~15 Min. pro Vorgang',
    difficulty: 'Sofort-Start',
    situation:
      'Eine Mail-Kette mit 18 Antworten landet bei dir – du musst in 2 Minuten verstehen, wo das Problem liegt und welche Entscheidung jetzt nötig ist.',
    beforeExample:
      '18 verschachtelte Antworten mit Widersprüchen und Nebenschauplätzen.',
    afterExample: [
      'Kernaussage in 2 Sätzen',
      'Was bereits geklärt ist vs. was blockiert',
      'Konkreter Entscheidungsvorschlag in 3 Bulletpoints',
    ],
    copyPrompt:
      'Fasse diesen E-Mail-Verlauf für die Führungsebene kompakt zusammen: 1) Worum geht es (max. 2 Sätze)? 2) Was ist bereits entschieden? 3) Welche Entscheidung oder Freigabe wird jetzt benötigt? Kennzeichne offene Widersprüche.',
    steps: [
      'E-Mail-Thread in Outlook öffnen (oder in Copilot Chat mit Work-IQ-Zugriff referenzieren).',
      'Prompt absenden und Entscheidungspunkt prüfen.',
      'Antwortentwurf direkt im selben Chat als 4-Zeiler formulieren lassen.',
    ],
    m365ClickPath: [
      'Neues Outlook (oder Outlook im Web) öffnen und die lange Mail-Kette anklicken',
      'Oben in der Nachrichtenleiste auf „Zusammenfassen mit Copilot“ oder rechts auf das Copilot-Symbol klicken',
      'Prompt unten in das Chat-Feld einfügen und absenden',
    ],
    sampleInput: `RE: Freigabe Q2-Workshop-Budget (18 Mails)
- 10.12. Anna (Einkauf): Angebot B liegt bei 14.500 €, Zahlungsziel 30 Tage.
- 11.12. Tom (Fachbereich): Wir brauchen zwingend Modul 3, egal welcher Anbieter.
- 12.12. Anna (Einkauf): Anbieter A hat Modul 3 nicht im Standard (+3.200 € Aufpreis).
- 13.12. GF: Bitte bis Montag klären, ob 14.500 € noch ins Q2-Budget passen.`,
    sampleOutput: `1) Worum es geht:
Es geht um die Anbieterauswahl (A vs. B) für den Q2-Workshop inkl. zwingend benötigtem Modul 3.

2) Bereits geklärt:
• Fachbereich besteht auf Modul 3; Anbieter B deckt das für 14.500 € im Standard ab.

3) Benötigte Entscheidung / Freigabe:
• Budget-Freigabe der Geschäftsführung für 14.500 € (Anbieter B) bis Montag – sonst verzögert sich der Start.`,
    pitfall:
      'Mit der kostenlosen Copilot-Chat-Basisversion hat Copilot keinen automatischen Zugriff auf dein Outlook-Postfach – dort müsstest du den bereinigten Text manuell einfügen.',
    learnUrl: 'https://learn.microsoft.com/de-de/training/courses/ms-4004',
    learnTitle: 'Microsoft Learn: Copilot in Outlook & Kommunikation (MS-4004)',
  },
  {
    id: 'recipe-outlook-commitments',
    title: 'Eigene Zusagen & offene Fristen der Woche aus Outlook ziehen',
    toolName: 'Copilot Chat (Work IQ) / Outlook',
    role: 'Büro & Assistenz',
    licenseTier: 'M365 Copilot Lizenz',
    timeSavedLabel: 'Spart ~20 Min. Wochenplanung',
    difficulty: 'Sofort-Start',
    situation:
      'Freitagnachmittag oder Montagmorgen: Du willst sicherstellen, dass keine Zusage aus E-Mails oder Teams-Chats der letzten Woche untergeht.',
    beforeExample:
      'Dutzende markierte E-Mails im Posteingang und unklare Notizen.',
    afterExample: [
      'Tabellarische Liste aller eigenen Zusagen mit Datum und Empfänger',
      'Sortierung nach Dringlichkeit',
      'Direkte Grundlage für die Wochenplanung',
    ],
    copyPrompt:
      'Welche Zusagen oder To-dos habe ich in den letzten 7 Tagen in meinen E-Mails und Teams-Chats gemacht? Liste sie tabellarisch mit Empfänger, Thema, zugesagtem Termin (falls genannt) und Link/Fundstelle auf. Erfinde keine fehlenden Fristen.',
    steps: [
      'Copilot Chat im Arbeitsmodus (Work) öffnen.',
      'Prompt absenden und die genannten E-Mail-/Chat-Links stichprobenartig öffnen.',
      'Offene Punkte direkt in Microsoft Planner oder To Do übernehmen.',
    ],
    m365ClickPath: [
      'Microsoft 365 Copilot Chat öffnen (m365.cloud.microsoft) und oben sicherstellen, dass der Schalter auf „Arbeit“ (Work) steht',
      'Prompt unten einfügen und absenden',
      'Quell-Links zu den genannten E-Mails/Chats anklicken und Aufgaben in To Do/Planner übernehmen',
    ],
    sampleInput: `Ausgangslage (Montagmorgen):
- Mail an Kunde Müller (Do): „Ich schicke Ihnen das aktualisierte Angebot bis Dienstag.“
- Teams-Chat mit Lisa (Fr): „Kannst du die Freigabe für das Testsystem noch anstoßen?“`,
    sampleOutput: `| Thema | Empfänger | Zugesagter Termin | Fundstelle |
|---|---|---|---|
| Aktualisiertes Angebot senden | Kunde Müller | Dienstag | E-Mail vom Do |
| Testsystem-Freigabe anstoßen | Lisa | Offen (keine Frist genannt) | Teams-Chat vom Fr |`,
    pitfall:
      'Setzt Work-IQ-Zugriff über eine M365 Copilot-Lizenz voraus. Copilot findet nur Inhalte, auf die dein Konto berechtigt ist.',
    learnUrl: 'https://learn.microsoft.com/de-de/training/courses/ms-4004',
    learnTitle: 'Microsoft Learn: Copilot-Prompts für Outlook & Alltag (MS-4004)',
  },
  {
    id: 'recipe-excel-cleanup',
    title: 'Unübersichtliche Export-Tabelle in Excel strukturieren & auswerten',
    toolName: 'Copilot in Excel / Analyst Agent',
    role: 'Büro & Assistenz',
    licenseTier: 'M365 Copilot Lizenz',
    timeSavedLabel: 'Spart ~20 Min. Tabellenarbeit',
    difficulty: 'Routine',
    situation:
      'Du bekommst eine rohe CSV-/Export-Tabelle (z. B. Reisekosten, Zeiterfassung, Lizenzliste) und brauchst schnell Struktur und Ausreißer ohne komplexe Formeln.',
    beforeExample: 'Rohe Zahlenwüste ohne Übersicht oder Hervorhebungen.',
    afterExample: [
      'Klare Spaltenstruktur und einheitliches Format',
      'Top-3-Auffälligkeiten und Ausreißer mit Zeilenbezug',
      'Keine Veränderung der ursprünglichen Rohwerte',
    ],
    copyPrompt:
      'Analysiere diese Tabelle. 1) Schlage eine klare Formatierung für Überschriften, Zahlen und Währungen vor, ohne Rohwerte zu verändern. 2) Nenne die drei wichtigsten Auffälligkeiten oder Ausreißer mit konkreten Zeilenbezügen.',
    steps: [
      'Datei in OneDrive/SharePoint speichern und in Excel als formatierte Tabelle („Als Tabelle formatieren“) öffnen.',
      'Prompt absenden und vorgeschlagene Formelspalten prüfen.',
      'Errechnete Kennzahlen stichprobenartig gegenrechnen.',
    ],
    m365ClickPath: [
      'Excel-Datei auf OneDrive/SharePoint speichern (AutoSave oben links muss AN sein)',
      'In der Tabelle Strg+T drücken („Als Tabelle formatieren“), damit Copilot die Spalten erkennt',
      'Menüband „Start“ → rechts auf „Copilot“ klicken (oder Datei in Copilot Chat an „Analyst Agent“ anhängen)',
      'Prompt einfügen und vorgeschlagene Auswertung prüfen',
    ],
    sampleInput: `Ticket | Datum      | Team    | Stunden | Status
#401   | 02.12.2026 | Support | 2,5     | Gelöst
#402   | 2026-12-03 | Infra   | 18,0    | Offen
#403   | 04.12.2026 | Support | 1,5     | Gelöst
#404   | 05.12.2026 | Infra   |         | Offen`,
    sampleOutput: `1) Formatierungs-Vorschlag (ohne Rohwerte zu ändern):
• Datum einheitlich als TT.MM.JJJJ formatieren; „Stunden“ als Dezimalzahl (1 Nachkommastelle).

2) Top-3-Auffälligkeiten:
• Zeile 3 (#402, Infra): 18,0 Std. – deutlicher Ausreißer gegenüber Support-Schnitt (2,0 Std.).
• Zeile 5 (#404, Infra): Fehlender Stundenwert bei Status „Offen“.
• Zeile 3 (#402): Abweichendes Datumsformat (JJJJ-MM-TT).`,
    pitfall:
      'Copilot in Excel arbeitet in klassischen Arbeitsmappen am zuverlässigsten, wenn die Daten als echte Excel-Tabelle formatiert sind und AutoSave aktiv ist. Summen und Formeln immer gegenprüfen.',
    learnUrl: 'https://learn.microsoft.com/de-de/training/courses/ms-4004',
    learnTitle: 'Microsoft Learn: Copilot in Excel anwenden (MS-4004)',
  },

  // 2. Projektmanagement
  {
    id: 'recipe-planner-bootstrap',
    title: 'Projektstruktur & Meilensteine in Microsoft Planner aufsetzen',
    toolName: 'Microsoft Planner + Project Manager Agent',
    role: 'Projektmanagement',
    licenseTier: 'M365 Copilot Lizenz',
    timeSavedLabel: 'Spart ~45 Min. Setup-Zeit',
    difficulty: 'Routine',
    situation:
      'Ein neues Kunden- oder IT-Projekt startet. Statt ein leeres Planner-Board mühsam manuell mit Buckets und Aufgaben zu füllen, soll ein strukturierter Startplan entstehen.',
    beforeExample:
      'Leeres Planner-Board und unstrukturierte Kickoff-Stichpunkte in Word.',
    afterExample: [
      'Logische Projektphasen (Buckets) von Kickoff bis Abnahme',
      'Konkrete Arbeitspakete mit Abhängigkeiten',
      'Direkt im Team zuweisbare Aufgabenstruktur',
    ],
    copyPrompt:
      'Erstelle auf Basis des angehängten Kickoff-Dokuments /[Kickoff_Notizen.docx] eine strukturierte Projektplanung für ein IT-Einführungsprojekt über 8 Wochen. Gliedere in 4 Phasen (Initialisierung, Umsetzung, Test & Schulung, Go-Live) mit je 4–5 konkreten Aufgaben und benötigten Rollen.',
    steps: [
      'Projektplan in Microsoft Planner (Premium/Project Manager Agent) oder Copilot Pages vorbereiten.',
      'Kickoff-Dokument per `/` referenzieren und Prompt absenden.',
      'Aufwandsschätzungen und Verantwortliche gemeinsam mit dem Team kalibrieren.',
    ],
    pitfall:
      'Der vollständige Project Manager Agent in Planner erfordert die entsprechende M365 Copilot-Lizenz; Schätzungen von KI sind immer nur ein erster Entwurf ohne Kenntnis eurer Team-Kapazitäten.',
    learnUrl:
      'https://learn.microsoft.com/de-de/training/browse/?products=ms-copilot',
    learnTitle: 'Microsoft Learn: Copilot für Projektmanagement',
  },
  {
    id: 'recipe-policy-check',
    title: 'Zwei Dokumente oder Angebote auf Widersprüche prüfen',
    toolName: 'Copilot-Notizbuch / Copilot Pages',
    role: 'Projektmanagement',
    licenseTier: 'Copilot Chat (Basis / Kostenlos)',
    timeSavedLabel: 'Spart ~30 Min. Lesezeit',
    difficulty: 'Routine',
    situation:
      'Du hast zwei PDFs oder Konzeptversionen (z. B. Pflichtenheft v1 vs. v2) und willst sofort wissen, wo sie sich widersprechen – ohne alles Zeile für Zeile zu vergleichen.',
    beforeExample:
      'Zwei 20-seitige Dokumente nebeneinander auf dem Bildschirm.',
    afterExample: [
      'Kompakte Vergleichstabelle: Thema · Dokument A · Dokument B',
      'Klare Markierung echter Widersprüche',
      'Liste von Punkten, die nur in einem Dokument stehen',
    ],
    copyPrompt:
      'Vergleiche ausschließlich die beiden bereitgestellten Dokumente. Erstelle eine Tabelle mit den Spalten: Thema, Aussage Dokument A, Aussage Dokument B, Bewertung (Übereinstimmung / Abweichung / Widerspruch). Nenne zu jedem Punkt die Fundstelle.',
    steps: [
      'Beide Dateien im Copilot-Notizbuch, Workspace oder Chat manuell anhängen.',
      'Vergleichs-Prompt absenden.',
      'Abweichungen gezielt in den Originaldokumenten verifizieren.',
    ],
    m365ClickPath: [
      'Copilot Chat oder ein Copilot-Notizbuch öffnen',
      'Über „+“ beide Dokumente (z. B. Pflichtenheft_v1.pdf und Pflichtenheft_v2.pdf) anhängen',
      'Vergleichs-Prompt einfügen und absenden',
    ],
    sampleInput: `Dokument A (v1): „Support-Reaktionszeit max. 4 Stunden; Schulung inklusive.“
Dokument B (v2): „Support-Reaktionszeit max. 8 Stunden; Schulung optional gegen Aufpreis.“`,
    sampleOutput: `| Thema | Dokument A | Dokument B | Bewertung |
|---|---|---|---|
| Reaktionszeit | Max. 4 Stunden (S. 3) | Max. 8 Stunden (S. 4) | Widerspruch |
| Schulung | Inklusive (S. 7) | Optional gegen Aufpreis (S. 8) | Widerspruch |`,
    pitfall:
      'Bei sehr langen Dokumenten (>50 Seiten) kann die Detailtiefe sinken – dann abschnittsweise vergleichen und jede Fundstelle im Original gegenlesen.',
    learnUrl: 'https://learn.microsoft.com/de-de/training/courses/ms-4018',
    learnTitle: 'Microsoft Learn: Dokumente analysieren & entwerfen (MS-4018)',
  },
  {
    id: 'recipe-steering-status',
    title: 'Wöchentlichen Lenkungsausschuss-Statusbericht generieren',
    toolName: 'Copilot Chat (Work IQ) + Word',
    role: 'Projektmanagement',
    licenseTier: 'M365 Copilot Lizenz',
    timeSavedLabel: 'Spart ~35 Min. pro Woche',
    difficulty: 'Routine',
    situation:
      'Vor dem wöchentlichen Steering-Meeting musst du Fortschritt, Risiken und Entscheidungen aus Teams-Kanälen, E-Mails und Meeting-Recaps zusammenziehen.',
    beforeExample:
      'Hektisches Zusammensuchen aus 4 Teams-Chats und 12 Mails kurz vor dem Termin.',
    afterExample: [
      'Management-gerechter Statusblock: Erreicht / Plan / Blocker',
      'Risikoliste mit konkreten Gegenmaßnahmen',
      'Klare Entscheidungsbedarfe für den Lenkungsausschuss',
    ],
    copyPrompt:
      'Erstelle einen kompakten Projektstatusbericht für den Lenkungsausschuss auf Basis unserer Kommunikation der letzten 7 Tage zum Projekt [PROJEKTNAME]. Struktur: 1) Gesamtstatus-Vorschlag (Grün/Gelb/Rot mit Begründung), 2) Wichtige Meilensteine erreicht, 3) Offene Risiken & Blocker, 4) Benötigte Entscheidungen. Maximal 1 Seite.',
    steps: [
      'In Copilot Chat (Work) oder Word mit Verweis auf das Projekt-Notizbuch ausführen.',
      'Ampel-Bewertung und Fakten kritisch prüfen (KI neigt bei fehlenden Infos zu Optimismus).',
      'In eure Standard-Statusvorlage übernehmen.',
    ],
    pitfall:
      'Copilot sieht nur Kanäle/Mails, auf die du Zugriff hast. Private Abstimmungen außerhalb von M365 fehlen und müssen manuell ergänzt werden.',
    learnUrl: 'https://learn.microsoft.com/de-de/training/courses/ms-4004',
    learnTitle: 'Microsoft Learn: Projektkommunikation mit Copilot (MS-4004)',
  },

  // 3. Vertrieb & Beratung
  {
    id: 'recipe-sales-account-prep',
    title: 'Kunden-Briefing vor dem Termin aus Historie + Web erstellen',
    toolName: 'Copilot Researcher / Copilot Chat',
    role: 'Vertrieb & Beratung',
    licenseTier: 'M365 Copilot Lizenz',
    timeSavedLabel: 'Spart ~40 Min. Vorbereitung',
    difficulty: 'Routine',
    situation:
      'Du gehst als Consultant oder Account Manager in ein Kundengespräch und willst aktuelle Unternehmensnews mit eurer internen Mail-/Meeting-Historie verknüpfen.',
    beforeExample:
      '10 offene Browser-Tabs + manuelle Suche in alten Angebots-Ordnern.',
    afterExample: [
      '1-Seiten-Briefing: Aktuelle Kundenthemen + interne Historie',
      'Offene Punkte aus dem letzten Termin',
      '3 passende Gesprächsaufhänger für den Einstieg',
    ],
    copyPrompt:
      'Bereite ein 1-seitiges Gesprächs-Briefing für meinen Termin mit [KUNDENNAME] vor. Kombiniere: 1) Aktuelle öffentliche Entwicklungen des Unternehmens (mit Quellenlinks), 2) Offene Themen und letzte Vereinbarungen aus unseren internen Mails und Meeting-Notizen, 3) Drei konkrete Fragen für das Gespräch.',
    steps: [
      'Im Researcher Agent oder Copilot Chat (mit Websuche + Work IQ) ausführen.',
      'Genannte Web-Quellenlinks kurz anklicken und auf Aktualität prüfen.',
      'Interne Fakten vor dem Call kurz verifizieren.',
    ],
    pitfall:
      'Öffentliche Websuche muss im Tenant vom IT-Admin aktiviert sein; Kunden-Vertraulichkeitsstufen beachten, damit keine geheimen Details in falsche Kontexte geraten.',
    learnUrl: 'https://learn.microsoft.com/de-de/training/courses/ms-4018',
    learnTitle: 'Microsoft Learn: Kunden- & Themenrecherche (MS-4018)',
  },
  {
    id: 'recipe-rfp-gap-check',
    title: 'Ausschreibung (RFP) gegen eigene Leistungsbeschreibung abgleichen',
    toolName: 'Copilot in Word (mit /Datei-Referenz)',
    role: 'Vertrieb & Beratung',
    licenseTier: 'M365 Copilot Lizenz',
    timeSavedLabel: 'Spart ~60 Min. Erstanalyse',
    difficulty: 'Profi-Tipp',
    situation:
      'Ein 40-seitiges Kunden-RFP trifft ein. Du musst schnell erkennen, welche Anforderungen euer Standard-Portfolio abdeckt und wo echte Lücken oder Risiken liegen.',
    beforeExample:
      'Stundenlanges Markieren von Muss-/Kann-Kriterien in PDFs.',
    afterExample: [
      'Strukturierte Anforderungsmatrix (Muss vs. Kann)',
      'Abgleich gegen eure Standard-Leistungsbeschreibung',
      'Frühwarnsystem für fehlende Nachweise oder SLA-Risiken',
    ],
    copyPrompt:
      'Analysiere die Anforderungen aus /[Kunden_RFP.docx] und gleiche sie mit unserer Leistungsbeschreibung /[Standard_Portfolio.docx] ab. Erstelle eine Tabelle: Anforderung | Priorität (Muss/Kann) | Abdeckung (Voll/Teilweise/Lücke) | Benötigte Klärung. Kennzeichne alle Lücken deutlich.',
    steps: [
      'Beide Dokumente in demselben SharePoint-/OneDrive-Ordner ablegen.',
      'In Word über `/` beide Dateien referenzieren und Prompt ausführen.',
      'Erkannte „Voll“-Abdeckungen stichprobenartig gegenprüfen, bevor ihr ein Angebot kalkuliert.',
    ],
    pitfall:
      'Bei großen Word-Dokumenten (>80.000 Wörter) stößt der Kontext an Grenzen – dann kapitelweise (z. B. erst Technik, dann SLA/Vertrag) prüfen lassen.',
    learnUrl: 'https://learn.microsoft.com/de-de/training/courses/ms-4018',
    learnTitle: 'Microsoft Learn: Angebots- & Dokumentenanalyse (MS-4018)',
  },
  {
    id: 'recipe-ppt-from-doc',
    title: 'Management-Präsentation aus bestehendem Word-Konzept erstellen',
    toolName: 'Copilot in PowerPoint',
    role: 'Vertrieb & Beratung',
    licenseTier: 'M365 Copilot Lizenz',
    timeSavedLabel: 'Spart ~45 Min. Folienbau',
    difficulty: 'Sofort-Start',
    situation:
      'Das Fachkonzept steht in Word, aber für die Geschäftsführung oder den Kunden brauchst du bis heute Nachmittag 8 klare Entscheidungsfolien.',
    beforeExample:
      'Copy-Paste von Textwänden auf leere PowerPoint-Folien.',
    afterExample: [
      'Fertiger Foliensatz im Firmen-Template mit klarer Storyline',
      'Sprechernotizen aus dem Konzept abgeleitet',
      'Reduzierte Stichpunkte statt Textwänden',
    ],
    copyPrompt:
      'Erstelle eine Management-Präsentation mit maximal 8 Folien auf Basis von /[Konzept_Final.docx]. Zielgruppe: Geschäftsführung (Fokus auf Nutzen, Kosten, Risiken und nächste Schritte). Nutze kurze Stichpunkte auf den Folien und ausführlichere Erklärungen in den Sprechernotizen.',
    steps: [
      'Euer offizielles Corporate-Design-Template in PowerPoint öffnen (damit Layouts & Farben stimmen).',
      'Copilot in PowerPoint öffnen und das Word-Dokument über `/` verknüpfen.',
      'Folien-Layouts, Zahlen und Grafiken im Nachgang feinschleifen.',
    ],
    m365ClickPath: [
      'Word-Konzept auf OneDrive/SharePoint speichern',
      'PowerPoint mit eurem Firmen-Master öffnen → Menüband „Start“ → „Copilot“ klicken',
      'Im Copilot-Feld „Präsentation aus Datei erstellen“ wählen oder mit `/` das Word-Konzept auswählen',
    ],
    sampleInput: `Word-Konzept (12 Seiten): „Einführung M365 Copilot Pilotgruppe – Kosten: 18.000 €, Nutzen: -25 % Routinezeit, Risiko: fehlende Schulung.“`,
    sampleOutput: `Folie 1: Management Summary & Zielsetzung (3 Bulletpoints + Sprechernotiz)
Folie 2: Wirtschaftlichkeit (18.000 € Invest vs. 25 % Zeitersparnis)
Folie 3: Risiken & Gegenmaßnahmen (Schulungsplan vor Go-Live)
Folie 4: Nächste Schritte & Entscheidungsvorlage`,
    pitfall:
      'Immer im eigenen Firmen-Master starten, sonst erzeugt PowerPoint ein Standard-Design; das Quelldokument muss in OneDrive/SharePoint liegen.',
    learnUrl: 'https://learn.microsoft.com/de-de/training/courses/ms-4004',
    learnTitle: 'Microsoft Learn: Präsentationen aus Dateien erstellen (MS-4004)',
  },

  // 4. HR & People
  {
    id: 'recipe-hr-interview-guide',
    title: 'Strukturierten, fairen Interview-Leitfaden aus Stellenprofil erstellen',
    toolName: 'Copilot Chat / Copilot in Word',
    role: 'HR & People',
    licenseTier: 'Copilot Chat (Basis / Kostenlos)',
    timeSavedLabel: 'Spart ~30 Min. Vorbereitung',
    difficulty: 'Sofort-Start',
    situation:
      'Für eine neue IT- oder Beratungsstelle sollen Fachbereich und HR vergleichbare, strukturierte Interviews führen – mit klaren Bewertungskriterien.',
    beforeExample:
      'Spontane Bauchgefühl-Fragen ohne einheitliche Bewertungsmatrix.',
    afterExample: [
      '6 strukturierte Verhaltens- und Fachfragen passend zur Rolle',
      'Erwartete Antwortindikatoren (Stark / Mittel / Schwach)',
      'Einheitlicher Bewertungsbogen für alle Interviewenden',
    ],
    copyPrompt:
      'Erstelle auf Basis dieser anonymisierten Stellenbeschreibung einen strukturierten Interview-Leitfaden (45 Min.) für Fachbereich und HR. Liefere: 1) 5 verhaltensbasierte Fragen (STAR-Methode) inkl. worauf bei guten Antworten zu achten ist, 2) 2 praxisnahe Szenario-Fragen, 3) Eine kompakte Bewertungs-Checkliste (1–5). Vermeide unzulässige persönliche Fragen.',
    steps: [
      'Stellenbeschreibung (ohne personenbezogene Bewerberdaten!) in Copilot Chat einfügen.',
      'Leitfaden generieren und mit dem Fachbereich abstimmen.',
      'Bewertungsbogen in Word oder Loop für das Interview-Team bereitstellen.',
    ],
    pitfall:
      'Niemals echte Lebensläufe oder personenbezogene Bewerberdaten in ungeschützte Chats ohne freigegebene Tenant-Policy hochladen; finale Personalentscheidungen trifft immer der Mensch (EU AI Act beachten).',
    learnUrl:
      'https://learn.microsoft.com/de-de/training/browse/?products=ms-copilot',
    learnTitle: 'Microsoft Learn: Copilot Trainings für HR & Fachbereiche',
  },
  {
    id: 'recipe-hr-policy-agent',
    title: 'Richtlinien-FAQ als Self-Service-Agent bereitstellen',
    toolName: 'Agent Builder / Copilot Studio',
    role: 'HR & People',
    licenseTier: 'M365 Copilot Lizenz',
    timeSavedLabel: 'Spart ~5 Std./Monat bei Rückfragen',
    difficulty: 'Profi-Tipp',
    situation:
      'Mitarbeitende fragen ständig dieselben Dinge zu Reisekosten, Homeoffice oder Weiterbildungsbudget, obwohl alles in 4 SharePoint-PDFs steht.',
    beforeExample:
      'Wiederkehrende Einzelanfragen per Teams-Chat und E-Mail an HR/Office.',
    afterExample: [
      'Dedizierter Q&A-Agent, der ausschließlich auf den 4 offiziellen Richtlinien antwortet',
      'Jede Antwort mit direktem Link auf das Quelldokument',
      'Klare Grenze: Bei Ausnahmen Verweis an HR statt Halluzination',
    ],
    copyPrompt:
      'Du bist der interne Richtlinien-Lotse für Mitarbeitende. Beantworte Fragen ausschließlich auf Basis der hinterlegten SharePoint-Dokumente zu Reisekosten, Homeoffice und Weiterbildung. Nenne immer den genauen Abschnitt als Quelle. Wenn eine Frage nicht eindeutig in den Dokumenten steht, antworte: „Dazu liegt mir keine verbindliche Regelung vor – bitte wende dich direkt an HR/Office.“',
    steps: [
      'Die 4 gültigen PDFs auf einer sauber berechtigten SharePoint-Site ablegen.',
      'In Agent Builder einen neuen Agenten anlegen, die SharePoint-Ordner als Wissensquelle wählen und die Systemanweisung einfügen.',
      'Mit 5 typischen Fangfragen testen, bevor der Agent im Team geteilt wird.',
    ],
    m365ClickPath: [
      'SharePoint-Ordner mit den 4 gültigen Richtlinien-PDFs öffnen',
      'In Microsoft 365 Copilot Chat links „Agent erstellen“ wählen → Tab „Konfigurieren“',
      'Unter „Wissen“ den SharePoint-Ordner verknüpfen und unten die Systemanweisung einfügen',
    ],
    sampleInput: `Mitarbeiter-Frage im Chat: „Wie hoch ist die Homeoffice-Pauschale für Monitore und darf ich meinen Hund mitbringen?“`,
    sampleOutput: `Homeoffice-Ausstattung: Bis 250 € Zuschuss nach Vorlage der Rechnung (Quelle: Homeoffice-Richtlinie.pdf, Abschnitt 3.2).
Zur Mitnahme von Haustieren liegt mir in den hinterlegten Dokumenten keine verbindliche Regelung vor – bitte wende dich direkt an HR/Office.`,
    pitfall:
      'Agent Builder kann nur M365-Wissensquellen abfragen, aber keine externen Systeme/Workflows (z. B. Urlaubsantrag im HR-System buchen) ausführen – dafür wäre Copilot Studio (mit Copilot Credits) nötig.',
    learnUrl:
      'https://learn.microsoft.com/de-de/training/paths/create-custom-copilots-ai-studio/',
    learnTitle: 'Microsoft Learn: Deklarative Agenten & Copilot Studio',
  },

  // 5. IT-Admin & Support
  {
    id: 'recipe-it-kb-article',
    title: 'Service-Desk-Wissensartikel aus gelösten Ticket-Notizen bauen',
    toolName: 'Copilot in Word / Loop',
    role: 'IT-Admin & Support',
    licenseTier: 'Copilot Chat (Basis / Kostenlos)',
    timeSavedLabel: 'Spart ~25 Min. pro KB-Artikel',
    difficulty: 'Routine',
    situation:
      'Ein kniffliges VPN- oder Entra-ID-Problem wurde im Ticket gelöst – die rohen Admin-Notizen sollen als sauberer Self-Service-Artikel für User und 1st-Level-Support ins Wiki.',
    beforeExample:
      'Kryptische Ticket-Kommentare („Cache gelöscht, Token neu gezogen, geht wieder“).',
    afterExample: [
      'Saubere Struktur: Symptom · Ursache · Schritt-für-Schritt-Lösung',
      'Verständliche Sprache für Endanwender vs. Admin-Hinweis',
      'Direkt bereit für SharePoint-Wiki oder ITSM-Knowledge-Base',
    ],
    copyPrompt:
      'Wandle diese anonymisierten Ticket-Lösungsnotizen in einen strukturierten IT-Wissensartikel um. Aufbau: 1) Fehlerbild / Symptom, 2) Betroffene Systeme, 3) Schritt-für-Schritt-Lösung für Endanwender (ohne Fachjargon), 4) Hinweis für den 1st-Level-Support (wann eskalieren?). Erfinde keine nicht genannten Befehle oder Registry-Pfade.',
    steps: [
      'Ticket-Text vor dem Einfügen von Benutzernamen, IP-Adressen und Passwörtern bereinigen.',
      'Prompt in Copilot Chat oder Word ausführen.',
      'Befehle/Pfade technisch gegenprüfen und im IT-Wiki veröffentlichen.',
    ],
    pitfall:
      'Niemals Zugangsdaten, Tokens, interne IP-Pläne oder Kundennamen unbereinigt einfügen; generierte PowerShell-/CLI-Befehle vor Veröffentlichung zwingend auf Testsystem verifizieren.',
    learnUrl:
      'https://learn.microsoft.com/de-de/training/browse/?products=ms-copilot',
    learnTitle: 'Microsoft Learn: Copilot Trainings für IT & Support',
  },
  {
    id: 'recipe-it-license-rollout',
    title: 'Copilot Chat vs. M365 Copilot Lizenz sauber für Mitarbeitende erklären',
    toolName: 'Copilot Chat (Enterprise Data Protection)',
    role: 'IT-Admin & Support',
    licenseTier: 'Copilot Chat (Basis / Kostenlos)',
    timeSavedLabel: 'Spart ~50 % Rückfragen beim Rollout',
    difficulty: 'Sofort-Start',
    situation:
      'Nicht jeder im Unternehmen hat sofort eine kostenpflichtige M365 Copilot-Lizenz. Du musst verständlich kommunizieren, was alle kostenlos nutzen dürfen – und warum nicht die private ChatGPT-App genutzt werden darf.',
    beforeExample:
      'Verwirrung im Team („Ich habe keinen Copilot-Button in Word – darf ich stattdessen ChatGPT nehmen?“).',
    afterExample: [
      'Klare 2-Spalten-Übersicht: Copilot Chat (inklusive) vs. M365 Copilot (Add-on)',
      'Hinweis auf Enterprise Data Protection (EDP): Prompts trainieren kein Modell',
      'Konkrete Anleitung, woran man im Portal (copilot.cloud.microsoft) den eigenen Status erkennt',
    ],
    copyPrompt:
      'Formuliere eine kurze, mitarbeiterfreundliche Intranet-Meldung (max. 200 Wörter) zum Unterschied zwischen „Microsoft 365 Copilot Chat“ (für alle inklusive, mit Enterprise Data Protection, ideal für Web-Recherche & hochgeladene Einzeldateien) und der kostenpflichtigen „Microsoft 365 Copilot“-Lizenz (direkt in Word, Excel, PowerPoint, Outlook & Teams mit Zugriff auf eigene Arbeitsdaten). Ergänze 3 konkrete Tipps für den sicheren Einstieg.',
    steps: [
      'Meldung mit den tatsächlichen Lizenzregeln eures Tenants abgleichen.',
      'Hinweis auf copilot.cloud.microsoft (Anzeige unter dem eigenen Namen) ergänzen.',
      'Im Intranet oder Teams-Kanal „Digital Fitness“ veröffentlichen.',
    ],
    pitfall:
      'Vermeide pauschale Versprechen zu Word-/Excel-Integrationen für User ohne Add-on-Lizenz – das führt sofort zu Support-Tickets („Bei mir fehlt das Icon!“).',
    learnUrl:
      'https://learn.microsoft.com/de-de/copilot/microsoft-365/copilot-chat-vs-microsoft-365-copilot',
    learnTitle: 'Microsoft Learn: Copilot Chat vs. M365 Copilot Lizenz',
  },

  // 6. Software Engineering (Senior Consulting)
  {
    id: 'recipe-dev-pr-review',
    title: 'Pull-Request-Code-Review mit Severity-Fokus & Team-Regeln',
    toolName: 'GitHub Copilot Code Review',
    role: 'Software Engineering',
    licenseTier: 'GitHub Copilot',
    timeSavedLabel: 'Spart ~20 Min. pro PR-Review',
    difficulty: 'Profi-Tipp',
    situation:
      'Als Senior Consultant reviewst du täglich Pull Requests. Du willst Security-, Performance- und Architektur-Lücken systematisch abfangen, bevor Menschen ihre Zeit mit Stilfragen verlieren.',
    beforeExample:
      'Manuelles Durchscrollen großer Diffs; wiederkehrende Hinweise zu Error Handling oder Security.',
    afterExample: [
      'Automatisches Vorab-Review durch GitHub Copilot mit Prioritäten (High/Medium/Low)',
      'Konsistente Prüfung gegen eure Team-Standards via .github/copilot-instructions.md',
      'Fokus der menschlichen Reviewer auf Fachlogik & Architektur',
    ],
    copyPrompt:
      'Agier als Senior Security & Architecture Reviewer. Prüfe diesen Diff strikt auf: 1) OWASP Top 10 / Injection / unsichere Deserialisierung, 2) Unbehandelte Fehlerfälle und Race Conditions, 3) N+1-Queries oder Memory Leaks, 4) Abweichungen von unseren Konventionen in .github/copilot-instructions.md. Kategorisiere Funde nach High / Medium / Low und schlage minimale Patches vor.',
    steps: [
      'Team-Regeln in `.github/copilot-instructions.md` im Repository hinterlegen.',
      'Auf GitHub.com im Pull Request unter „Reviewers“ Copilot auswählen (oder im IDE-Chat vorab gegen den Diff laufen lassen).',
      'Vorgeschlagene Kommentare fachlich prüfen – Copilot ersetzt nicht das menschliche Approval.',
    ],
    pitfall:
      'Copilot Code Review gibt standardmäßig nur Kommentare ab und blockiert keinen Merge. Branch Protection, CI/CD-Tests und SAST-Scanner bleiben unverzichtbare Quality Gates.',
    learnUrl:
      'https://learn.microsoft.com/de-de/training/browse/?products=github-copilot',
    learnTitle: 'Microsoft Learn: GitHub Copilot Code Review & Enterprise',
  },
  {
    id: 'recipe-dev-legacy-refactor',
    title: 'Legacy-Code sicher refactoren: Erst Charakterisierungstests, dann Umbau',
    toolName: 'GitHub Copilot Chat (IDE)',
    role: 'Software Engineering',
    licenseTier: 'GitHub Copilot',
    timeSavedLabel: 'Spart ~45 Min. pro Modul-Umbau',
    difficulty: 'Profi-Tipp',
    situation:
      'Du musst eine historisch gewachsene Service-Klasse ohne Tests modernisieren, ohne stillschweigend das bestehende Verhalten zu brechen.',
    beforeExample:
      'Monolithische 400-Zeilen-Funktion ohne Tests; Risiko von Regressionen beim Umbau.',
    afterExample: [
      'Schritt 1: Belastbare Charakterisierungstests für das Ist-Verhalten',
      'Schritt 2: Saubere Extraktion kleiner, testbarer Einzelfunktionen',
      'Schritt 3: Verifizierte Testsuite vor & nach dem Refactoring',
    ],
    copyPrompt:
      'Refactore diese Methode NICHT sofort. Schritt 1: Erkläre knapp das aktuelle Verhalten inkl. aller Edge Cases (Null-Werte, Fehlerpfade, Seiteneffekte). Schritt 2: Schreibe vollständige Unit-Tests (z. B. Vitest/Jest/JUnit/PyTest), die genau dieses Ist-Verhalten absichern. Erst nach meiner Bestätigung zerlegen wir die Logik in kleine, reine Hilfsfunktionen.',
    steps: [
      'Nur die konkret betroffene Funktion/Datei in den IDE-Kontext nehmen (nicht das ganze Repo auf einmal).',
      'Zuerst Tests generieren lassen und lokal grün laufen lassen.',
      'Danach schrittweise refactoren und Tests nach jedem Schritt erneut ausführen.',
    ],
    pitfall:
      'Große Multi-File-Refactorings in einem einzigen Prompt führen oft zu subtilen Brüchen oder halluzinierten Imports. Immer iterativ vorgehen: Verstehen → Testen → Umbauen.',
    learnUrl:
      'https://learn.microsoft.com/de-de/training/browse/?products=github-copilot',
    learnTitle: 'Microsoft Learn: Refactoring & Tests mit GitHub Copilot',
  },
  {
    id: 'recipe-agent-interview',
    title: 'Eigenen Spezial-Agenten per Rückfrage-Interview bauen',
    toolName: 'Agent Builder',
    role: 'Projektmanagement',
    licenseTier: 'M365 Copilot Lizenz',
    timeSavedLabel: 'Spart ~10 Min. bei jeder Wiederholung',
    difficulty: 'Profi-Tipp',
    situation:
      'Du hast eine wiederkehrende Aufgabe (z. B. Statusbericht, Angebots-Check), aber keine Lust, selbst eine lange Agenten-Anweisung zu schreiben.',
    beforeExample: 'Leeres Eingabefeld im Agent Builder und unklare Prompt-Idee.',
    afterExample: [
      'Copilot stellt dir 5 kurze Verständnisfragen',
      'Du antwortest in Stichworten',
      'Fertige, strukturierte Agenten-Anweisung zum Kopieren in Agent Builder',
    ],
    copyPrompt:
      'Hilf mir, einen wiederverwendbaren Agenten für [DEINE AUFGABE] zu entwickeln. Stelle mir nacheinander höchstens 5 gezielte Fragen zu Ziel, Eingaben, Regeln und Ausgabeformat. Fasse danach dein Verständnis zusammen und erstelle erst dann die fertige Agenten-Anweisung.',
    steps: [
      'Prompt in Copilot Chat starten und deine Aufgabe kurz nennen.',
      'Die Rückfragen in kurzen Stichworten beantworten.',
      'Die fertige Anweisung in Agent Builder einfügen und an 2 Testfällen prüfen.',
    ],
    m365ClickPath: [
      'Microsoft 365 Copilot Chat öffnen und den Interview-Prompt unten absenden',
      'Die 5 kurzen Rückfragen von Copilot in Stichworten beantworten',
      'Links „Agent erstellen“ öffnen → Tab „Konfigurieren“ → generierte Anweisung in das Feld „Anweisungen“ kopieren',
    ],
    sampleInput: `Nutzer-Antwort auf die 5 Rückfragen:
1) Ziel: Wöchentlichen Projektstatus prüfen. 2) Input: Planner-Export. 3) Regel: Keine Fristen erfinden. 4) Format: Ampel-Tabelle.`,
    sampleOutput: `Fertige Agenten-Anweisung:
„Du bist mein Projektstatus-Prüfer. Analysiere hochgeladene Planner-Exporte und erstelle eine Ampel-Tabelle (Grün/Gelb/Rot). Erfinde keine fehlenden Fristen – markiere leere Felder als [Frist fehlt].“`,
    pitfall:
      'Ohne klare Negativ-Regeln („Erfinde keine Zahlen“, „Nenne immer die Quelle“) formulieren Agenten bei fehlenden Daten gerne plausible Lückenfüller.',
    learnUrl:
      'https://learn.microsoft.com/de-de/training/paths/create-custom-copilots-ai-studio/',
    learnTitle: 'Microsoft Learn: Eigene Agenten & Copilots bauen',
  },
];
