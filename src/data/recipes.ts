import type { PracticeRecipe } from '../types/domain';

export const PRACTICE_RECIPES: PracticeRecipe[] = [
  // 1. Büro & Assistenz
  {
    id: 'recipe-meeting-90s',
    title: '60-Minuten-Meeting in 90 Sekunden nachbereiten',
    toolName: 'Teams Transkript + Copilot Chat',
    role: 'Büro & Assistenz',
    licenseTier: 'M365 Copilot Lizenz',
    timeSavedEstimate: '~25 Min. pro Meeting',
    difficulty: 'Sofort-Start',
    successCriterion:
      'Alle bestätigten Entscheidungen und Aufgaben stehen mit Zeitstempel im Ergebnis; Ideen sind davon getrennt; keine erfundenen Fristen oder Zuständigkeiten.',
    verificationStep:
      'Mindestens fünf Aussagen (zwei Entscheidungen, zwei Aufgaben, ein offener Punkt) im Originaltranskript prüfen: Zeitstempel und Namen müssen stimmen.',
    followUpAction:
      'Bestätigte Aufgaben mit Verantwortlichen in Planner oder To Do anlegen und im Team verlinken.',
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
    timeSavedEstimate: '~15 Min. pro Vorgang',
    difficulty: 'Sofort-Start',
    successCriterion:
      'Kernaussage in höchstens zwei Sätzen, klare Trennung in entschieden und offen, ein konkreter Entscheidungsbedarf; jede Aussage stammt aus dem Mailverlauf.',
    verificationStep:
      'Entscheidung, Betrag und Termin im Original-Thread nachlesen; mindestens zwei Aussagen wörtlich abgleichen.',
    followUpAction:
      'Vierzeilige Entscheidungsvorlage als Antwortentwurf an die zuständige Person senden.',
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
    timeSavedEstimate: '~20 Min. Wochenplanung',
    difficulty: 'Sofort-Start',
    successCriterion:
      'Jede gelistete Zusage hat Empfänger, Thema und Fundstelle; fehlende Fristen sind als offen markiert und nicht erfunden.',
    verificationStep:
      'Drei genannte Links öffnen und die Zusage im Original wörtlich abgleichen.',
    followUpAction:
      'Offene Zusagen mit Termin in To Do oder Planner anlegen; unklare Fristen beim Empfänger nachfragen.',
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
    timeSavedEstimate: '~20 Min. Tabellenarbeit',
    difficulty: 'Routine',
    successCriterion:
      'Die drei Auffälligkeiten enthalten konkrete Zeilenbezüge; genannte Summen und Formeln sind rechnerisch korrekt; die Rohwerte bleiben unverändert.',
    verificationStep:
      'Auffälligkeiten manuell nachrechnen und mindestens zwei vorgeschlagene Formeln stichprobenartig prüfen.',
    followUpAction:
      'Geprüfte Auswertung als Kopie speichern und die Datenverantwortlichen über Auffälligkeiten informieren.',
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
    timeSavedEstimate: '~45 Min. Setup-Zeit',
    difficulty: 'Routine',
    successCriterion:
      'Vier Phasen mit je vier bis fünf Aufgaben, Rollen und Abhängigkeiten; alle Aufgaben sind einem Bucket zugeordnet.',
    verificationStep:
      'Plan mit Projektleitung oder einer zweiten Person fachlich abgleichen und Aufwandsschätzungen gegen die Teamkapazität prüfen.',
    followUpAction:
      'Aufgaben im Planner anlegen und Verantwortliche zuweisen.',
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
    timeSavedEstimate: '~30 Min. Lesezeit',
    difficulty: 'Routine',
    successCriterion:
      'Jede Abweichung nennt Fundstellen in beiden Dokumenten; Übereinstimmung, Abweichung und Widerspruch sind korrekt klassifiziert; keine Aussagen außerhalb der beiden Dokumente.',
    verificationStep:
      'Alle Widersprüche und drei zufällige Übereinstimmungen im Original gegenlesen.',
    followUpAction:
      'Widersprüche an die Dokumentverantwortlichen melden und Korrektur oder Entscheidung terminieren.',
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
    timeSavedEstimate: '~35 Min. pro Woche',
    difficulty: 'Routine',
    successCriterion:
      'Höchstens eine Seite; Status, Meilensteine und Blocker sind belegt; Risiken haben Gegenmaßnahmen; Entscheidungsbedarfe sind konkret benannt.',
    verificationStep:
      'Ampel, Zahlen und Blocker gegen mindestens zwei Quellen prüfen (Chat, Mail, Recap).',
    followUpAction:
      'Status in die Standardvorlage übernehmen und vor dem Termin an den Lenkungsausschuss versenden.',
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
    timeSavedEstimate: '~40 Min. Vorbereitung',
    difficulty: 'Routine',
    successCriterion:
      'Höchstens eine Seite mit aktuellen öffentlichen Quellenlinks, internen Vereinbarungen und drei Gesprächsfragen; alle Links sind erreichbar und aktuell.',
    verificationStep:
      'Alle Webquellen öffnen und auf Datum und Aktualität prüfen; interne Fakten mit der Kundenhistorie abgleichen.',
    followUpAction:
      'Briefing mit dem Account-Team teilen und die Gesprächsfragen für den Termin festlegen.',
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
    timeSavedEstimate: '~60 Min. Erstanalyse',
    difficulty: 'Profi-Tipp',
    successCriterion:
      'Jede Muss-Anforderung ist einer Abdeckungsstufe zugeordnet; Lücken und Klärungen sind benannt; keine erfundene Abdeckung.',
    verificationStep:
      'Alle Lücken und drei zufällige Voll-Abdeckungen gegen RFP und Leistungsbeschreibung prüfen.',
    followUpAction:
      'Lücken und Klärungsbedarfe in die Rückfragenliste und die Angebotskalkulation übernehmen.',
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
    timeSavedEstimate: '~45 Min. Folienbau',
    difficulty: 'Sofort-Start',
    successCriterion:
      'Höchstens acht Folien; Kernaussagen und Zahlen stimmen mit dem Word-Konzept überein; das Firmen-Template ist erhalten.',
    verificationStep:
      'Jede Kernaussage und Zahl gegen das Word-Konzept prüfen und das Layout am Firmen-Master kontrollieren.',
    followUpAction:
      'Freigegebene Fassung versioniert ablegen und den fachlichen Review anstoßen.',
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
    timeSavedEstimate: '~30 Min. Vorbereitung',
    difficulty: 'Sofort-Start',
    successCriterion:
      'Fünf STAR-Fragen, zwei Szenariofragen und ein Bewertungsbogen; keine unzulässigen persönlichen Fragen; fachlich passend zur Stelle.',
    verificationStep:
      'Leitfaden von HR und Fachbereich prüfen lassen und auf diskriminierungsfreie Formulierungen achten.',
    followUpAction:
      'Bewertungsbogen im Interview-Team freigeben und im nächsten Auswahlverfahren einsetzen.',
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
    timeSavedEstimate: '~5 Std./Monat bei Rückfragen',
    difficulty: 'Profi-Tipp',
    successCriterion:
      'Fünf Fangfragen werden korrekt beantwortet; jede Antwort nennt die Quelle; bei Wissenslücken erfolgt der Verweis an HR.',
    verificationStep:
      'Fünf Testfragen an den Agenten stellen, darunter eine Frage ohne Antwort in den Quellen, und die Antworten gegen die PDFs prüfen.',
    followUpAction:
      'Agent nur für den berechtigten Personenkreis freigeben und einen Review- und Aktualisierungsprozess festlegen.',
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
    timeSavedEstimate: '~25 Min. pro KB-Artikel',
    difficulty: 'Routine',
    successCriterion:
      'Symptom, Ursache und Lösung sind vollständig; Befehle und Pfade sind technisch korrekt; keine personenbezogenen Daten; der Eskalationshinweis ist enthalten.',
    verificationStep:
      'Alle Befehle auf einem Testsystem oder mit einer Admin-Kollegin verifizieren und den Artikel gegen das Ticket abgleichen.',
    followUpAction:
      'Artikel im Wiki veröffentlichen und aus dem Ticket verlinken.',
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
    timeSavedEstimate: '~50 % Rückfragen beim Rollout',
    difficulty: 'Sofort-Start',
    successCriterion:
      'Meldung mit höchstens 200 Wörtern; Unterschied zwischen Copilot Chat und Add-on korrekt; keine falschen Funktionsversprechen; drei Einstiegstipps enthalten.',
    verificationStep:
      'Aussagen mit den Tenant-Lizenzregeln und der Microsoft-Dokumentation abgleichen und von der IT-Leitung prüfen lassen.',
    followUpAction:
      'Meldung im Intranet oder Teams-Kanal veröffentlichen und als FAQ verlinken.',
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
    timeSavedEstimate: '~20 Min. pro PR-Review',
    difficulty: 'Profi-Tipp',
    successCriterion:
      'Funde sind nach High, Medium und Low sortiert; jeder Fund nennt Datei, Zeile und Begründung; keine reinen Stilhinweise.',
    verificationStep:
      'Vorgeschlagene Änderungen lokal testen und die CI laufen lassen; Befunde am Code gegenprüfen.',
    followUpAction:
      'Geprüfte Funde im Pull Request kommentieren und menschliches Approval einholen.',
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
    timeSavedEstimate: '~45 Min. pro Modul-Umbau',
    difficulty: 'Profi-Tipp',
    successCriterion:
      'Charakterisierungstests sind vorhanden und grün; das Ist-Verhalten inklusive Randfällen ist abgesichert; der Umbau beginnt erst danach.',
    verificationStep:
      'Testlauf vor und nach jedem Refactoring-Schritt vergleichen und die Abdeckung der Randfälle prüfen.',
    followUpAction:
      'Tests in den Branch übernehmen und in die CI einbinden.',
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
    timeSavedEstimate: '~10 Min. bei jeder Wiederholung',
    difficulty: 'Profi-Tipp',
    successCriterion:
      'Die Agenten-Anweisung enthält Ziel, Eingaben, Regeln inklusive Negativregeln und Ausgabeformat; zwei Testfälle sind bestanden.',
    verificationStep:
      'Zwei Testfälle im Agent Builder laufen lassen, darunter einer mit fehlenden Angaben, und die Antworten prüfen.',
    followUpAction:
      'Agent im vorgesehenen Personenkreis freigeben und Änderungen versioniert notieren.',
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

  // 7. Finance & Controlling
  {
    id: 'recipe-fin-variance-analysis',
    title: 'Plan-Ist-Abweichungen in Excel prüfen und erklären',
    toolName: 'Copilot in Excel / Analyst Agent',
    role: 'Finance & Controlling',
    licenseTier: 'M365 Copilot Lizenz',
    timeSavedEstimate: '~30 Min. Abweichungsanalyse',
    difficulty: 'Routine',
    successCriterion:
      'Die größten Abweichungen sind mit Zeilenbezug benannt, die Abweichungsdefinition ist dokumentiert und mindestens fünf Werte sind gegen die Originaltabelle nachgerechnet; keine erfundenen Ursachen.',
    verificationStep:
      'Summen und Top-5-Abweichungen in Excel nachrechnen; Beobachtung und Vermutung im Text getrennt prüfen; Dateiversion notieren.',
    followUpAction:
      'Auffälligkeiten mit Fragen an die Kostenstellenverantwortlichen senden und die Rückmeldungen im Monatsabschluss dokumentieren.',
    situation:
      'Der Monatsabschluss steht an. In der Excel-Datei liegen Plan- und Ist-Werte mehrerer Kostenstellen; du willst die größten Abweichungen finden und die richtigen Rückfragen stellen.',
    beforeExample:
      'Große Tabelle mit Plan- und Ist-Werten; manuelles Sortieren und Suchen nach Ausreißern.',
    afterExample: [
      'Top-Abweichungen mit Zeilenbezug und Prozentwert',
      'Klare Trennung von Beobachtung und möglicher Ursache',
      'Fragenliste für die Kostenstellenverantwortlichen',
    ],
    copyPrompt:
      'Analysiere die bereitgestellte Tabelle mit Plan- und Ist-Werten. 1) Beschreibe die verwendeten Spalten und die Abweichungsdefinition. 2) Liste die fünf größten Abweichungen mit Zeilenbezug, Planwert, Istwert und Abweichung in Prozent. 3) Trenne beobachtete Zahlen von möglichen Ursachen und markiere fehlende Angaben als offen. Erfinde keine Werte oder Ursachen.',
    steps: [
      'Tabelle auf OneDrive/SharePoint speichern und in Excel als formatierte Tabelle öffnen.',
      'Prompt absenden und die Abweichungsdefinition prüfen.',
      'Top-Abweichungen in Excel nachrechnen und Rückfragen ableiten.',
    ],
    m365ClickPath: [
      'Excel-Datei auf OneDrive/SharePoint mit aktivem AutoSave öffnen',
      'Strg+T drücken („Als Tabelle formatieren“), damit Copilot die Spalten erkennt',
      'Menüband „Start“ → „Copilot“ öffnen oder die Datei an den Analyst Agent anhängen',
      'Prompt einfügen, Ergebnis prüfen und die Top-Werte in Excel nachrechnen',
    ],
    sampleInput: `Kostenstelle | Plan | Ist
4711 | 120.000 | 132.000
4712 | 95.000 | 93.500
4713 | 60.000 |
4714 | 80.000 | 86.000`,
    sampleOutput: `Abweichungsdefinition: Ist minus Plan; Prozent = Abweichung / Plan.

Beobachtete Abweichungen:
• Kostenstelle 4711: +12.000 (+10,0 %) – größte Abweichung.
• Kostenstelle 4714: +6.000 (+7,5 %).
• Kostenstelle 4712: −1.500 (−1,6 %).
• Kostenstelle 4713: Ist-Wert fehlt – nicht berechenbar.

Mögliche Ursachen (nicht belegt): …`,
    pitfall:
      'KI rechnet nicht automatisch jede Zeile korrekt und kennt eure Abweichungsdefinition nicht. Werte und Formeln immer nachrechnen; personenbezogene Gehaltsdaten gehören nicht in den Prompt.',
    learnUrl: 'https://learn.microsoft.com/de-de/training/courses/ms-4004',
    learnTitle: 'Microsoft Learn: Copilot in Excel anwenden (MS-4004)',
  },
  {
    id: 'recipe-fin-month-commentary',
    title: 'Monatskommentar für die Geschäftsführung entwerfen',
    toolName: 'Copilot in Word / Copilot Chat',
    role: 'Finance & Controlling',
    licenseTier: 'M365 Copilot Lizenz',
    timeSavedEstimate: '~25 Min. pro Kommentar',
    difficulty: 'Routine',
    successCriterion:
      'Jede Zahl im Kommentar hat eine Fundstelle in der Vorlage; Plan-, Ist- und Vorjahreswerte sind konsistent; unbelegte Ursachen sind als offen markiert; der Text ist maximal eine Seite lang.',
    verificationStep:
      'Zahlen, Zeiträume und Vorjahreswerte gegen die abgestimmte Tabelle prüfen; Ursachen mit dem Fachbereich bestätigen; Datum und Version im Dokument prüfen.',
    followUpAction:
      'Mit Vier-Augen-Vermerk an die Geschäftsführung senden und die abgestimmte Fassung versioniert ablegen.',
    situation:
      'Die Monatsauswertung liegt vor, aber der Management-Kommentar muss noch geschrieben werden. Du willst keine Ursache erfinden und trotzdem in 20 Minuten einen belastbaren Entwurf haben.',
    beforeExample:
      'Rohe Tabellen und Stichpunkte; der Kommentar entsteht unter Zeitdruck und ohne Quellenangabe.',
    afterExample: [
      'Kommentar mit maximal einer Seite und klarer Struktur',
      'Jede Zahl mit Fundstelle in der Vorlage',
      'Offene Ursachen und benötigte Rückmeldungen ausgewiesen',
    ],
    copyPrompt:
      'Erstelle aus der bereitgestellten Monatsauswertung und meinen Stichpunkten einen Kommentar von maximal einer Seite für die Geschäftsführung. Struktur: 1) Kurzfazit, 2) wichtigste Abweichungen mit Plan-, Ist- und Vorjahreswert inklusive Fundstelle, 3) belegte Ursachen, 4) offene Ursachen und benötigte Rückmeldungen. Zitiere jede Zahl aus der Vorlage. Erfinde keine Zahlen oder Ursachen; markiere Lücken als offen.',
    steps: [
      'Monatsauswertung und Stichpunkte als Datei oder Text bereitstellen.',
      'Prompt absenden und die Aussagen zu Ursachen prüfen.',
      'Zahlen abgleichen, offene Ursachen klären und Vier-Augen-Freigabe einholen.',
    ],
    m365ClickPath: [
      'Word-Dokument mit dem Kommentar öffnen',
      'Monatsauswertung über „/“ referenzieren oder als Datei anhängen',
      'Copilot öffnen und den Prompt einfügen',
      'Ergebnis in das Freigabedokument übernehmen und prüfen',
    ],
    sampleInput: `Monat 11/2026, Kostenstelle 4711:
Plan 120.000 €, Ist 132.000 €, Vorjahr 118.000 €.
Stichpunkt: Mehrverbrauch durch Sonderaktion? noch nicht bestätigt.`,
    sampleOutput: `Kurzfazit: Die Kostenstelle 4711 liegt mit 132.000 € um 12.000 € über Plan (Quelle: Auswertung 11/2026, Kostenstelle 4711) und um 14.000 € über dem Vorjahr.
Mögliche, noch nicht bestätigte Ursache: Sonderaktion. Offene Rückfrage: …`,
    pitfall:
      'Copilot formuliert Zusammenhänge schnell zu glatt. Unbestätigte Kausalität ist das größte Risiko; die fachliche Freigabe bleibt beim Controlling.',
    learnUrl: 'https://learn.microsoft.com/de-de/training/courses/ms-4004',
    learnTitle: 'Microsoft Learn: Copilot in Word & Chat (MS-4004)',
  },
  {
    id: 'recipe-fin-forecast-scenarios',
    title: 'Budget-Forecast mit drei Szenarien vorbereiten',
    toolName: 'Copilot in Excel / Copilot Chat',
    role: 'Finance & Controlling',
    licenseTier: 'M365 Copilot Lizenz',
    timeSavedEstimate: '~35 Min. Szenariovorbereitung',
    difficulty: 'Profi-Tipp',
    successCriterion:
      'Drei benannte Szenarien (Basis, Chance, Risiko) basieren auf dokumentierten Treibern; die Rechenlogik ist nachvollziehbar und die Summen stimmen; Annahmen sind ausdrücklich als Annahmen markiert.',
    verificationStep:
      'Jedes Szenario mit einer eigenen Excel-Formel nachrechnen; Treiberwerte gegen die freigegebene Annahmenliste prüfen; leere, negative und Null-Werte testen.',
    followUpAction:
      'Szenarien samt Annahmenliste an die Budgetrunde senden und die Entscheidung versioniert festhalten.',
    situation:
      'Für die Budgetrunde brauchst du ein Basisszenario sowie eine Chance- und eine Risikovariante. Die Treiber stehen in einer Tabelle, die Rechenlogik muss verteidigungsfähig sein.',
    beforeExample:
      'Basistabelle und manuelle Szenariokopien; jede Anpassung wird fehleranfällig nachgezogen.',
    afterExample: [
      'Drei Szenarien mit dokumentierten Treiberwerten',
      'Nachvollziehbare Formeln und Jahressummen',
      'Explizite Liste aller Annahmen und Lücken',
    ],
    copyPrompt:
      'Erstelle auf Basis der bereitgestellten Treibertabelle drei Szenarien: Basis, Chance und Risiko. Ändere ausschließlich die genannten Treiberwerte und nicht die Rohwerte. Liste je Szenario die Annahmen, die resultierenden Monatswerte und die Jahressumme. Kennzeichne Schätzungen und fehlende Annahmen. Beschreibe die Schritte so, dass ich sie in Excel nachrechnen kann.',
    steps: [
      'Treibertabelle und freigegebene Annahmen bereitlegen.',
      'Prompt absenden und die drei Szenarien vergleichen.',
      'Szenarien in Excel mit eigenen Formeln nachrechnen und abweichende Definitionen klären.',
    ],
    sampleInput: `Treiber: Neukunden pro Monat, Preis pro Kunde, Fixkosten.
Basis: 10 Kunden, 1.000 €, 30.000 € Fixkosten.
Chance: +2 Kunden ab Monat 6. Risiko: −2 Kunden ab Monat 4.`,
    sampleOutput: `Szenario Basis: 10 Kunden × 1.000 € = 10.000 € Umsatz pro Monat; Fixkosten 30.000 € pro Monat; Jahressumme mit eigener Formel nachzurechnen.
Annahmen: Chance und Risiko wirken erst ab dem genannten Monat; Preis und Fixkosten bleiben konstant. Fehlende Monatsangaben sind offen.`,
    pitfall:
      'Ein KI-generiertes Finanzmodell ist ein Entwurf, kein geprüftes Modell. Szenarien nie ohne Nachrechnen und Controlling-Freigabe als Entscheidungsgrundlage verwenden.',
    learnUrl: 'https://learn.microsoft.com/de-de/training/courses/ms-4004',
    learnTitle: 'Microsoft Learn: Szenarien & Analysen mit Copilot (MS-4004)',
  },
  {
    id: 'recipe-fin-audit-evidence',
    title: 'Audit-Anfragen in eine belegte Nachweisliste überführen',
    toolName: 'Copilot Chat (Work IQ) / Copilot in Word',
    role: 'Finance & Controlling',
    licenseTier: 'M365 Copilot Lizenz',
    timeSavedEstimate: '~40 Min. Nachweissuche',
    difficulty: 'Routine',
    successCriterion:
      'Jede gelistete Anfrage ist einem Dokument mit Abschnitt, Link und Stand zugeordnet; fehlende Nachweise sind als Lücke markiert; keine Belege oder Freigaben sind erfunden.',
    verificationStep:
      'Stichprobe von fünf Quellen öffnen und Fundstelle prüfen; Vollständigkeit gegen die ursprüngliche Audit-Liste abgleichen; Status „belegt“ nur bei sichtbarem Dokument setzen.',
    followUpAction:
      'Nachweisliste mit Lücken an die verantwortlichen Bereiche senden und Fristen im Audit-Tracker festhalten.',
    situation:
      'Die Revision hat Anfragen zu Prozessen und Kontrollen geschickt. Die Nachweise liegen in Richtlinien, Freigaben und Projektunterlagen – verteilt auf SharePoint und Ordner.',
    beforeExample:
      'Anfrageliste in Excel, Dokumente verstreut, manuelle Suche und Copy-and-paste von Fundstellen.',
    afterExample: [
      'Anfrage-Nachweis-Matrix mit Quelle und Abschnitt',
      'Liste fehlender oder unklarer Nachweise',
      'Konkrete Rückfragen mit Zuständigkeit',
    ],
    copyPrompt:
      'Erstelle eine Nachweis-Matrix zu den bereitgestellten Audit-Anfragen. Spalten: Anfrage-ID, Thema, benötigter Nachweis, gefundenes Dokument mit Abschnitt und Link, Status (belegt / teilweise / fehlt), offene Rückfrage. Nutze ausschließlich die bereitgestellten Quellen. Wenn ein Nachweis nicht enthalten ist, schreibe ausdrücklich, dass er in den vorliegenden Quellen fehlt. Erfinde keine Freigaben oder Belege.',
    steps: [
      'Anfrageliste und die aktuell freigegebenen Quellen zusammenstellen.',
      'Prompt absenden und die Zuordnung prüfen.',
      'Fundstellen stichprobenartig öffnen und unklare Status mit den Verantwortlichen klären.',
    ],
    m365ClickPath: [
      'Microsoft 365 Copilot Chat öffnen und den Schalter auf „Arbeit“ stellen',
      'Anfrageliste und freigegebene Quellen über „/“ referenzieren oder anhängen',
      'Prompt einfügen und die Ergebnis-Matrix prüfen',
      'Links öffnen und den Status der Nachweise verifizieren',
    ],
    sampleInput: `Anfrage A-01: Ist die Freigabe für Genehmigungen dokumentiert?
Anfrage A-02: Gibt es einen Nachweis zur Schulung von Schlüsselpersonal?
Quelle: Richtlinie Freigabeprozess.docx; weitere Unterlagen bereitgestellt.`,
    sampleOutput: `| ID | Thema | Nachweis | Quelle | Status | Rückfrage |
| A-01 | Freigabe | Abschnitt 4.2 | Richtlinie Freigabeprozess.docx | belegt | – |
| A-02 | Schulung | In den bereitgestellten Quellen fehlt ein Schulungsnachweis. | – | fehlt | Teilnehmerliste anfragen |`,
    pitfall:
      'Copilot durchsucht nur Quellen, für die du berechtigt bist, und kann Dokumentstände verwechseln. Freigaben und Personalakten nicht ohne Rechtsgrundlage in einen Chat geben.',
    learnUrl: 'https://learn.microsoft.com/de-de/training/courses/ms-4004',
    learnTitle: 'Microsoft Learn: Quellenbasierte Arbeit mit Copilot (MS-4004)',
  },

  // 8. Marketing & Kommunikation
  {
    id: 'recipe-mkt-campaign-channels',
    title: 'Kampagnen-Briefing in drei Kanaltexte übersetzen',
    toolName: 'Copilot in Word / Copilot Chat',
    role: 'Marketing & Kommunikation',
    licenseTier: 'M365 Copilot Lizenz',
    timeSavedEstimate: '~45 Min. pro Kampagne',
    difficulty: 'Routine',
    successCriterion:
      'Drei Kanalvarianten mit identischer Kernbotschaft; Länge und Format passen je Kanal; alle Produktfakten stammen aus dem Briefing; die Brand-Voice-Regeln sind eingehalten.',
    verificationStep:
      'Jede Variante gegen Brand-Voice-Leitfaden und Kanalvorgaben prüfen; eine zweite Person aus Brand oder Kommunikation prüft Kernbotschaft und Fakten.',
    followUpAction:
      'Freigegebene Varianten im Kampagnenordner ablegen und über den vereinbarten Freigabeprozess versenden.',
    situation:
      'Ein freigegebenes Kampagnen-Briefing liegt vor. Du brauchst Texte für Intranet, LinkedIn und Newsletter – gleiche Botschaft, unterschiedliches Format.',
    beforeExample:
      'Briefing als PDF, Brand-Leitfaden als Word-Datei; jede Kanalversion wird einzeln getextet und driftet auseinander.',
    afterExample: [
      'Drei Kanalvarianten mit gleicher Kernbotschaft',
      'Länge, Call to Action und Faktenbezug je Variante',
      'Liste offener Faktenfragen für die Freigabe',
    ],
    copyPrompt:
      'Erstelle aus dem bereitgestellten Kampagnen-Briefing drei Textvarianten für Intranet, LinkedIn und Newsletter. Halte Kernbotschaft und Produktfakten identisch. Gib je Variante Länge, Call to Action und die verwendeten Fakten an. Befolge die bereitgestellten Brand-Voice-Regeln. Erfinde keine Zahlen, Kundenstimmen oder Auszeichnungen; markiere fehlende Angaben als offen.',
    steps: [
      'Kampagnen-Briefing, Brand-Voice-Leitfaden und Kanalvorgaben bereitstellen.',
      'Prompt absenden und die drei Varianten nebeneinanderlegen.',
      'Fakten gegen das Briefing prüfen und über den Brand-Freigabeprozess geben.',
    ],
    m365ClickPath: [
      'Word-Dokument mit dem Kampagnen-Briefing öffnen',
      'Brand-Voice-Leitfaden und Briefing als Quellen referenzieren',
      'Copilot öffnen und den Prompt einfügen',
      'Varianten in das Freigabedokument übernehmen',
    ],
    sampleInput: `Briefing: Einführung eines digitalen Lernangebots für Führungskräfte.
Kernbotschaft: Lernen im Arbeitsalltag, ohne Präsenztage.
Kanalvorgaben: LinkedIn max. 600 Zeichen; Intranet 150 Wörter; Newsletter 200 Wörter.
Brand-Voice: sachlich, ermutigend, keine Superlative.`,
    sampleOutput: `Intranet (150 Wörter): …
LinkedIn (max. 600 Zeichen): …
Newsletter (200 Wörter): …
Offene Angaben: Starttermin und Anmeldelink fehlen im Briefing.`,
    pitfall:
      'Copilot darf keine Markenfreigabe ersetzen. Kundenstimmen, Zahlen und Claims nur verwenden, wenn sie im Briefing belegt sind; keine vertraulichen Kampagnenpläne in öffentliche Chats kopieren.',
    learnUrl: 'https://learn.microsoft.com/de-de/training/courses/ms-4004',
    learnTitle: 'Microsoft Learn: Copilot in Word & Chat (MS-4004)',
  },
  {
    id: 'recipe-mkt-brand-check',
    title: 'Text gegen Brand-Voice und Compliance prüfen',
    toolName: 'Copilot in Word / Copilot Chat',
    role: 'Marketing & Kommunikation',
    licenseTier: 'M365 Copilot Lizenz',
    timeSavedEstimate: '~20 Min. pro Textprüfung',
    difficulty: 'Routine',
    successCriterion:
      'Jede Abweichung nennt Textstelle und verletzte Brand- oder Compliance-Regel; Änderungen sind als Vorschlag markiert; keine Zahl und kein Zitat wurde ohne Hinweis verändert; Empfehlung ist begründet.',
    verificationStep:
      'Vorschläge gegen den Brand-Voice-Leitfaden prüfen und mit der Originalfassung vergleichen; zweite Person bestätigt die Freigabefähigkeit.',
    followUpAction:
      'Änderungen nachvollziehbar ins Freigabedokument übernehmen und den Brand-Owner über Ausnahmen informieren.',
    situation:
      'Ein Beitrag soll veröffentlicht werden, aber Markenstimme, Claims und Ansprache müssen vorher geprüft werden. Du willst eine prüfbare Änderungsliste statt Bauchgefühl.',
    beforeExample:
      'Entwurf in Word, Brand-Regeln als PDF; Review per Kommentarfunktion ohne Regelbezug.',
    afterExample: [
      'Änderungsliste mit Textstelle und Regelbezug',
      'Markierte offene Claims und Compliance-Fragen',
      'Kurze Freigabeempfehlung mit Risiken',
    ],
    copyPrompt:
      'Prüfe den bereitgestellten Text gegen die bereitgestellten Brand-Voice- und Compliance-Regeln. Liste jede Abweichung mit Textstelle, betroffener Regel und konkretem Änderungsvorschlag. Kennzeichne inhaltlich unklare Claims als offen. Verändere keine Zahlen oder Zitate und erfinde keine Regeln. Liefere am Ende eine kurze Freigabeempfehlung mit Risiken.',
    steps: [
      'Text und gültigen Brand-Voice-/Compliance-Leitfaden bereitstellen.',
      'Prompt absenden und die Änderungsliste prüfen.',
      'Offene Claims klären und die Freigabe durch Brand-Owner oder Compliance einholen.',
    ],
    sampleInput: `Text: „Unsere neue Lösung revolutioniert die Zusammenarbeit und sorgt für 30 % mehr Produktivität.“
Brand-Regel: Keine Superlative; Zahlen nur mit belegter Quelle.`,
    sampleOutput: `Abweichung 1: „revolutioniert“ – Regel: keine Superlative. Vorschlag: „unterstützt“.
Abweichung 2: „30 % mehr Produktivität“ – Regel: Zahl ohne Quelle. Status: offen, Quelle fehlt.`,
    pitfall:
      'Die KI ist kein Brand-Owner. Freigabe bleibt beim Menschen; vertrauliche Launch-Pläne gehören nicht in einen öffentlichen Chat.',
    learnUrl: 'https://learn.microsoft.com/de-de/training/courses/ms-4004',
    learnTitle: 'Microsoft Learn: Copilot in Word & Chat (MS-4004)',
  },
  {
    id: 'recipe-mkt-webinar-emails',
    title: 'Webinar-Kommunikation: Einladung, Erinnerung, Follow-up',
    toolName: 'Copilot in Outlook / Copilot in Word',
    role: 'Marketing & Kommunikation',
    licenseTier: 'M365 Copilot Lizenz',
    timeSavedEstimate: '~40 Min. pro Event',
    difficulty: 'Sofort-Start',
    successCriterion:
      'Alle drei Nachrichten sind inhaltlich konsistent; Datum, Uhrzeit und Links stimmen mit dem Event-Briefing; jede Nachricht hat eine klare Aktion und keine erfundenen Teilnehmerzahlen oder Zitate.',
    verificationStep:
      'Termine, Links und Ansprechpartner gegen das Briefing prüfen; Testmail an sich selbst senden und darstellen; Follow-up gegen die Agenda abgleichen.',
    followUpAction:
      'Mails im Planungstool terminieren und die Anmeldeliste mit der Einladung abgleichen.',
    situation:
      'Ein Kunden-Webinar steht an. Einladung, Erinnerung und Follow-up sollen aufeinander abgestimmt sein und dieselben Fakten verwenden.',
    beforeExample:
      'Event-Briefing und Foliennotizen; jede Mail wird einzeln formuliert, Termine und Links weichen ab.',
    afterExample: [
      'Drei abgestimmte Nachrichten mit konsistenten Fakten',
      'Termin- und Link-Checkliste',
      'Follow-up mit konkretem nächstem Schritt',
    ],
    copyPrompt:
      'Erstelle aus dem bereitgestellten Event-Briefing drei E-Mails: 1) Einladung mit Zielgruppe, Nutzen und klarer Anmeldung, 2) Erinnerung einen Tag vorher, 3) Follow-up nach dem Event mit Zusammenfassung und nächstem Schritt. Verwende nur Angaben aus dem Briefing; markiere fehlende Termine, Links oder Ansprechpartner als offen. Erfinde keine Teilnehmerzahlen oder Zitate.',
    steps: [
      'Event-Briefing mit Agenda, Termin und Anmeldelink bereitstellen.',
      'Prompt absenden und die drei Mails auf Konsistenz prüfen.',
      'Fehlende Angaben ergänzen, Testmail senden und im Planungstool terminieren.',
    ],
    m365ClickPath: [
      'In Outlook eine neue E-Mail erstellen und Copilot öffnen',
      'Event-Briefing über „/“ referenzieren oder als Text einfügen',
      'Prompt einfügen, Entwurf prüfen und in das Planungstool übernehmen',
    ],
    sampleInput: `Event: „Copilot im Alltag“, Online, 20.01.2027, 10:00–11:00 Uhr.
Anmeldung: [Link fehlt noch]. Agenda: 3 Use Cases, Q&A. Zielgruppe: Fachbereiche.`,
    sampleOutput: `Einladung: Datum, Uhrzeit, Agenda, Anmeldung [offen].
Erinnerung: 1 Tag vorher, Zugangslink [offen].
Follow-up: Kurzsummary, Aufzeichnung [offen], nächster Schritt: …`,
    pitfall:
      'Outlook-Copilot nutzt nur freigegebene Daten. Termine und Anmeldelinks nie ungeprüft versenden; Einwilligung und E-Mail-Freigaben beachten.',
    learnUrl: 'https://learn.microsoft.com/de-de/training/courses/ms-4004',
    learnTitle: 'Microsoft Learn: Copilot in Outlook & Kommunikation (MS-4004)',
  },
  {
    id: 'recipe-mkt-customer-story',
    title: 'Kundenstory aus freigegebenen Interviewnotizen entwerfen',
    toolName: 'Copilot Chat / Copilot in Word',
    role: 'Marketing & Kommunikation',
    licenseTier: 'Copilot Chat (Basis / Kostenlos)',
    timeSavedEstimate: '~35 Min. pro Case Study',
    difficulty: 'Routine',
    successCriterion:
      'Alle Zitate sind wörtlich aus den freigegebenen Notizen; Namen, Rollen und Zahlen sind belegt; keine Angabe ohne Einwilligung; erkennbare Freigabevermerke bleiben erhalten.',
    verificationStep:
      'Jedes Zitat und jede Zahl mit den Notizen abgleichen; Freigabeempfehlung von Kund:innen bestätigen lassen; Namen und Rollen prüfen.',
    followUpAction:
      'Freigabeversion an die Kund:innen senden und die schriftliche Zustimmung zur Veröffentlichung dokumentieren.',
    situation:
      'Ein Kundengespräch für eine Case Study ist geführt. Die Notizen liegen vor, aber nicht alles ist zitierfähig oder freigegeben.',
    beforeExample:
      'Langes Interviewprotokoll mit Randnotizen; Zitate, Zahlen und Freigaben sind unklar.',
    afterExample: [
      'Strukturierte Case Study mit maximal 400 Wörtern',
      'Zitat- und Faktenliste mit Fundstelle',
      'Liste ungeklärter Freigaben',
    ],
    copyPrompt:
      'Erstelle aus den bereitgestellten, freigegebenen Interviewnotizen eine Case Study in maximal 400 Wörtern. Struktur: Ausgangslage, Vorgehen, Ergebnis, Zitat. Verwende Zitate nur wörtlich und nenne die Fundstelle; kennzeichne alle nicht bestätigten Angaben. Ändere keine Zahlen, Namen oder Rollen. Erfinde keine Kundenaussagen und beachte die Freigabevermerke.',
    steps: [
      'Nur freigegebene, anonymisierte Notizen bereitstellen.',
      'Prompt absenden und Zitate mit den Notizen abgleichen.',
      'Offene Freigaben klären und die Zustimmung zur Veröffentlichung dokumentieren.',
    ],
    sampleInput: `Notiz: „Die Einarbeitung war deutlich schneller“ (Freigabe: ja, namentlich: nein).
Notiz: „Wir haben 30 % Zeit gespart“ (Zahl nicht belegt, Freigabe offen).`,
    sampleOutput: `Case Study: …
Zitat: „Die Einarbeitung war deutlich schneller“ (Quelle: Notiz 2, Freigabe ja).
Offen: „30 % Zeit gespart“ ist nicht belegt und darf nicht verwendet werden.`,
    pitfall:
      'Personenbezogene Daten, Kundengeheimnisse oder nicht freigegebene Zitate niemals in den Prompt geben. Freigabe und Rechtsprüfung bleiben bei Menschen.',
    learnUrl: 'https://learn.microsoft.com/de-de/training/courses/ms-4004',
    learnTitle: 'Microsoft Learn: Copilot in Word & Chat (MS-4004)',
  },
  // Welle 2: Erweiterte Alltags- und Synergie-Rezepte über alle 8 Rollen
  {
    id: 'recipe-facilitator-agenda-timer',
    title: 'Meeting-Agenda mit Zeitstrahl & Facilitator vorbereiten',
    toolName: 'Facilitator & Loop',
    role: 'Büro & Assistenz',
    licenseTier: 'M365 Copilot Lizenz',
    timeSavedEstimate: '~15 Min. pro Termin',
    difficulty: 'Sofort-Start',
    successCriterion:
      'Alle Agenda-Punkte haben ein realistisches Zeitbudget, einen Verantwortlichen und ein klares Terminziel; Facilitator ist vorab in den Besprechungsoptionen geprüft.',
    verificationStep:
      'Vor dem Termin prüfen, ob Summe der Zeitblöcke der Termindauer entspricht und die Loop-Agenda für interne Teilnehmende sichtbar ist.',
    followUpAction:
      'Im Termin die KI-Notizen in Loop gemeinsam gegenlesen und bestätigte Aufgaben an die zuständigen Personen übergeben.',
    situation:
      'Ein Regeltermin ufert regelmäßig aus, weil Agenda, Zeitbudget und Mitschrift nicht sauber zusammenlaufen.',
    beforeExample:
      'Kalendereinladung ohne Agenda und nachträgliches Suchen nach offenen Punkten im Chat.',
    afterExample: [
      'Zeitlich getaktete Agenda für den Facilitator-Zeitstrahl',
      'Klares Terminziel in einem Satz',
      'Kurzer Transparenzhinweis für den Meeting-Start',
    ],
    copyPrompt:
      'Erstelle eine straffe Meeting-Agenda für einen [45]-minütigen Teams-Termin zum Thema [Projektstatus]. Struktur: Terminziel (1 Satz), Themenblöcke mit realistischer Minutenzahl (Summe exakt 45 Min.), kurze Leitfrage je Thema und ein freundlicher 1-Satz-Transparenzhinweis für die Nutzung von Facilitator & Transkription.',
    steps: [
      'Prompt ausfüllen und Agenda-Vorschlag erstellen lassen.',
      'Agenda in die Teams-Kalendereinladung oder Loop-Notiz eintragen.',
      'Unter Besprechungsoptionen → „Copilot und andere KI“ Facilitator aktivieren.',
    ],
    m365ClickPath: [
      'Microsoft Teams → Kalender → Termin anlegen oder bearbeiten',
      'Agenda mit Zeitangaben in die Beschreibung bzw. Loop-Notiz einfügen',
      'Besprechungsoptionen → „Copilot und andere KI“ → Facilitator einschalten',
    ],
    sampleInput: `Dauer: 45 Min., Thema: Q1-Rollout-Abstimmung (Status, offene Risiken, nächste Schritte).`,
    sampleOutput: `Ziel: Gemeinsamer Stand zum Q1-Rollout und Entscheidung zu offenen Risiken.
• 00–10 Min.: Kurzstatus & Meilensteine
• 10–30 Min.: Offene Risiken bewerten & Maßnahmen festlegen
• 30–40 Min.: Aufgaben & Fristen bestätigen
• 40–45 Min.: Zusammenfassung & nächster Termin
Hinweis: Wir nutzen heute Facilitator & Transkription für geteilte Live-Notizen.`,
    pitfall:
      'Funktioniert nicht für spontane Ad-hoc-Anrufe („Jetzt besprechen“). In vertraulichen Personal- oder Betriebsratsterminen vorher ausdrückliche Zustimmung klären.',
    learnUrl: 'https://learn.microsoft.com/de-de/training/courses/ms-4004',
    learnTitle: 'Microsoft Learn: Zusammenarbeit mit Copilot (MS-4004)',
  },
  {
    id: 'recipe-pm-risk-to-planner',
    title: 'Meeting-Notizen in eine saubere Planner-Struktur umwandeln',
    toolName: 'Copilot in Planner + Loop',
    role: 'Projektmanagement',
    licenseTier: 'M365 Copilot Lizenz',
    timeSavedEstimate: '~20 Min. pro Kickoff',
    difficulty: 'Routine',
    successCriterion:
      'Jede Aufgabe hat ein klares Ergebnis, eine sinnvolle Phase (Bucket) und eine markierte offene Zuständigkeit, falls im Text keine Person genannt wurde.',
    verificationStep:
      'Mindestens drei vorgeschlagene Aufgaben gegen die Original-Notizen prüfen: keine erfundenen Fristen oder ungeklärten Zuweisungen.',
    followUpAction:
      'Bestätigte Aufgaben in Planner anlegen und Verantwortliche im Teammeeting kurz bestätigen.',
    situation:
      'Nach einem Workshop liegen zwanzig lose Stichpunkte vor – sie müssen schnell in einen verfolgbaren Projektplan.',
    beforeExample:
      'Ungeordnete Aufzählung ohne Reihenfolge, Phasen oder erkennbare Fertig-Kriterien.',
    afterExample: [
      'Gegliederte Buckets (Vorbereitung, Umsetzung, Abnahme)',
      'Konkrete Aufgaben mit Checklisten-Schritten',
      'Explizit markierte offene Zuständigkeiten',
    ],
    copyPrompt:
      'Verwandle diese Workshop-Notizen in eine Planner-Aufgabenstruktur. Gruppiere nach Buckets: Vorbereitung, Umsetzung, Review & Abnahme. Formuliere jede Aufgabe im Verb-Objekt-Stil. Markiere fehlende Verantwortliche oder Fristen ausdrücklich als „offen“ – erfinde nichts.',
    steps: [
      'Bestätigte Stichpunkte aus Loop oder OneNote kopieren.',
      'Strukturvorschlag erzeugen und offene Felder ergänzen.',
      'Geprüfte Aufgaben in Microsoft Planner übertragen.',
    ],
    pitfall:
      'Unbestätigte Ideen oder Brainstorming-Punkte gehören nicht als verbindliche Aufgabe in den Projektplan.',
    learnUrl: 'https://learn.microsoft.com/de-de/training/courses/ms-4004',
    learnTitle: 'Microsoft Learn: Copilot im Arbeitsalltag (MS-4004)',
  },
  {
    id: 'recipe-sales-account-briefing',
    title: 'Kundengespräch in 5 Minuten mit Quellenbriefing vorbereiten',
    toolName: 'Researcher Agent + Copilot Chat',
    role: 'Vertrieb & Beratung',
    licenseTier: 'M365 Copilot Lizenz',
    timeSavedEstimate: '~30 Min. pro Termin',
    difficulty: 'Sofort-Start',
    successCriterion:
      'Alle Aussagen zu letzten Aktivitäten, offenen Themen und Gesprächszielen nennen die jeweilige Quelle; Annahmen sind als solche gekennzeichnet.',
    verificationStep:
      'Letztes Angebot, offene Rückfragen und Ansprechpartner direkt in den Original-Mails oder CRM-/Dateieinträgen abgleichen.',
    followUpAction:
      'Kurz-Agenda (3 Punkte) als Vorbereitung in die persönliche Terminnotiz in OneNote übernehmen.',
    situation:
      'Vor einem wichtigen Folgetermin liegen Infos verstreut in Mails, alten Präsentationen und Besprechungsprotokollen.',
    beforeExample:
      'Hektisches Durchsuchen von Postfach, Chats und Ordnern zehn Minuten vor Gesprächsbeginn.',
    afterExample: [
      'Kompaktes 1-Seiten-Briefing (Historie, offene Zusagen, Risiken)',
      'Drei präzise Einstiegsfragen für den Termin',
      'Saubere Trennung zwischen Fakt und offener Frage',
    ],
    copyPrompt:
      'Erstelle ein kompaktes Gesprächsbriefing für unseren Termin mit [Kunde/Organisation] auf Basis unserer freigegebenen Unterlagen und Mails. Struktur: 1) Bisheriger Stand (max. 4 Punkte mit Quelle), 2) Offene Zusagen/Fragen, 3) Drei sinnvolle Leitfragen für das Gespräch. Kennzeichne fehlende Infos klar als offen.',
    steps: [
      'Im Copilot Chat (Arbeitsmodus / Researcher) Kontextdateien oder Namen angeben.',
      'Briefing erstellen und mindestens zwei Fakten in Originalquelle prüfen.',
      'Drei Leitfragen in den Termin übernehmen.',
    ],
    pitfall:
      'Veraltete Angebote oder interne Preisgrenzen nicht ungeprüft im Kundengespräch erwähnen; keine geheimen Daten extern teilen.',
    learnUrl: 'https://learn.microsoft.com/de-de/training/courses/ms-4004',
    learnTitle: 'Microsoft Learn: Copilot im Arbeitsalltag (MS-4004)',
  },
  {
    id: 'recipe-hr-interview-scorecard',
    title: 'Strukturierte Interview-Bewertungskarte erstellen',
    toolName: 'Copilot in Word / Copilot Chat',
    role: 'HR & People',
    licenseTier: 'M365 Copilot Lizenz',
    timeSavedEstimate: '~20 Min. pro Profil',
    difficulty: 'Sofort-Start',
    successCriterion:
      'Alle Fragen beziehen sich sachlich auf die Stellenanforderungen ohne diskriminierende oder unzulässige Kriterien; klare 1–4-Bewertungsskala enthalten.',
    verificationStep:
      'Jede Frage durch HR fachlich auf Objektivität, Datenschutz und Gleichbehandlung prüfen lassen.',
    followUpAction:
      'Abgestimmte Scorecard als neutrale Word-Vorlage für alle Interviewenden bereitstellen.',
    situation:
      'Für eine neue Rolle sollen mehrere Fachabteilungen vergleichbar und fair interviewen.',
    beforeExample:
      'Unterschiedliche, improvisierte Fragen ohne einheitliches Bewertungsraster.',
    afterExample: [
      'Kompetenzbasierte Interviewfragen mit Nachfragen',
      'Verankerte 1–4-Bewertungsskala',
      'Kurzcheck für faire, dokumentierbare Rückmeldungen',
    ],
    copyPrompt:
      'Erstelle eine neutrale, kompetenzbasierte Interview-Scorecard auf Basis der folgenden anonymisierten Stellenbeschreibung (ohne Bewerberdaten). Enthält: 5 Kernkompetenzen, je 1 offene Verhaltensfrage, 1 Vertiefungsfrage und eine objektive Skala von 1 bis 4. Keine unzulässigen oder personenbezogenen Merkmale.',
    steps: [
      'Nur die neutrale Stellenbeschreibung (niemals Bewerberunterlagen!) einfügen.',
      'Scorecard erstellen und juristisch/HR-fachlich prüfen.',
      'Als gemeinsame Vorlage im Team ablegen.',
    ],
    pitfall:
      'Niemals echte Bewerberdaten oder Lebensläufe ungeklärt in KI-Prompts eingeben – Auswahlentscheidungen treffen ausschließlich Menschen.',
    learnUrl: 'https://learn.microsoft.com/de-de/training/courses/ms-4004',
    learnTitle: 'Microsoft Learn: Copilot im Arbeitsalltag (MS-4004)',
  },
  {
    id: 'recipe-it-admin-policy-check',
    title: 'Rollout-Checkliste für Facilitator & Loop erstellen',
    toolName: 'Copilot Chat / Copilot Pages',
    role: 'IT-Admin & Support',
    licenseTier: 'Copilot Chat (Basis / Kostenlos)',
    timeSavedEstimate: '~30 Min. pro Checkliste',
    difficulty: 'Routine',
    successCriterion:
      'Checkliste deckt Lizenz, App-Berechtigung, Loop-Aktivierung, Transkriptionsrichtlinie und Gastzugriff getrennt mit Verantwortlichen ab.',
    verificationStep:
      'Alle technischen Richtliniennamen gegen die aktuelle Microsoft Learn Admin-Dokumentation abgleichen.',
    followUpAction:
      'Abgestimmte Checkliste als geteilte Copilot Page für IT, Datenschutz und Betriebsrat freigeben.',
    situation:
      'Fachabteilungen fragen nach Facilitator in Teams – du willst vor der Freigabe alle Tenant-Voraussetzungen sauber prüfen.',
    beforeExample:
      'Unkoordinierte Rückfragen zu Lizenzen, Transkription, Loop und Gastrechten per Chat.',
    afterExample: [
      'Vollständige Prüfliste nach Technik, Lizenz & Governance',
      'Klare Rollenverteilung (IT-Admin, Datenschutz, Fachbereich)',
      'Empfehlung für einen kleinen Pilotkreis',
    ],
    copyPrompt:
      'Erstelle eine kompakte Rollout-Checkliste für Facilitator & Loop in Microsoft Teams. Gliedere als Tabelle mit den Spalten: Prüfpunkt, Bereich (Lizenz / Teams-Richtlinie / Loop / Transkription / Datenschutz), Verantwortliche Rolle, Status (offen). Erfinde keine eigenen Richtliniennamen, markiere Tenant-Entscheidungen klar als „zu prüfen“.',
    steps: [
      'Checkliste im Copilot Chat erzeugen.',
      'Als Copilot Page öffnen und technische Werte mit Microsoft Learn abgleichen.',
      'Mit Datenschutz & Pilotgruppe abstimmen.',
    ],
    pitfall:
      'Keine Produktiv-Freigabe ohne geklärte Transkriptions- und Gastzugriffsrichtlinien.',
    learnUrl: 'https://learn.microsoft.com/en-us/microsoftteams/facilitator-agent',
    learnTitle: 'Microsoft Learn: Facilitator Agent Admin-Leitfaden',
  },
  {
    id: 'recipe-dev-pr-review-checklist',
    title: 'Pull-Request-Review mit Risiko-Fokus vorbereiten',
    toolName: 'GitHub Copilot',
    role: 'Software Engineering',
    licenseTier: 'GitHub Copilot',
    timeSavedEstimate: '~15 Min. pro PR',
    difficulty: 'Routine',
    successCriterion:
      'Hinweise sind nach Risiko (Hoch / Mittel / Niedrig) sortiert und benennen konkrete Dateien, Randfälle und fehlende Tests.',
    verificationStep:
      'Jeden kritischen Hinweis direkt im Diff prüfen und CI-/Teststatus unabhängig verifizieren.',
    followUpAction:
      'Konstruktive Review-Kommentare mit konkretem Lösungsvorschlag im Pull Request hinterlegen.',
    situation:
      'Ein größerer Pull Request soll zügig, aber ohne blinde Flecken auf Randfälle, Sicherheit und Wartbarkeit geprüft werden.',
    beforeExample:
      'Übersehener Edge-Case im Zeitdruck oder unstrukturierte Review-Kommentare.',
    afterExample: [
      'Priorisierte Liste möglicher Risiken & Edge-Cases',
      'Hinweis auf fehlende Unit-/Integrationstests',
      'Sachliche, direkt nutzbare Formulierungshilfen',
    ],
    copyPrompt:
      'Prüfe diesen Diff als erfahrener Reviewer. Sortiere Funde nach Risiko (Hoch / Mittel / Niedrig). Fokus: Fehlerbehandlung, Berechtigungen, Grenzwerte, Lesbarkeit und fehlende Tests. Zitiere konkrete Zeilen und schlage knappe Verbesserungen vor. Kein Stil-Nitpicking.',
    steps: [
      'Nur zulässigen Code (ohne Secrets/Schlüssel) im PR- oder IDE-Kontext prüfen.',
      'Hinweise kritisch verifizieren – nicht jede KI-Anmerkung trifft zu.',
      'Finale Entscheidung und Approval bewusst menschlich treffen.',
    ],
    pitfall:
      'Keine Secrets, Zugangsdaten oder Tokens in Prompts kopieren; branch protection und automatisierte Tests bleiben Pflicht.',
    learnUrl: 'https://learn.microsoft.com/de-de/training/browse/?products=github-copilot',
    learnTitle: 'Microsoft Learn: GitHub Copilot Schulungen',
  },
  {
    id: 'recipe-finance-excel-formula-explain',
    title: 'Komplexe Excel-Formel erklären und absichern',
    toolName: 'Copilot in Excel',
    role: 'Finance & Controlling',
    licenseTier: 'M365 Copilot Lizenz',
    timeSavedEstimate: '~15 Min. pro Arbeitsmappe',
    difficulty: 'Sofort-Start',
    successCriterion:
      'Die Formel wird in Alltagssprache erklärt, mögliche Fehlerfälle (z. B. #DIV/0!, leere Zellen) sind benannt und ein Testbeispiel liefert das erwartete Ergebnis.',
    verificationStep:
      'Mindestens zwei Testzeilen inklusive Grenzfall (0 oder leer) direkt in Excel gegenrechnen.',
    followUpAction:
      'Verifizierte Formel samt kurzem Kommentar in der Vorlage dokumentieren.',
    situation:
      'Du übernimmst eine gewachsene Controlling-Tabelle mit verschachtelten Formeln, die niemand im Team mehr auf Anhieb versteht.',
    beforeExample:
      'Unkommentierte Formelmonster mit schwer erkennbarem Fehlerrisiko.',
    afterExample: [
      'Verständliche Schritt-für-Schritt-Erklärung',
      'Konkrete Liste potenzieller Fehlerquellen',
      'Optional vereinfachte Alternative mit Fehlerabfang',
    ],
    copyPrompt:
      'Erkläre diese Excel-Formel in einfacher Sprache Schritt für Schritt. Nenne: 1) Was berechnet sie? 2) Bei welchen Eingaben (0, leer, Text, negative Werte) kann sie falsch laufen? 3) Schlage eine robuste, leicht lesbare Verbesserung vor und zeige ein kleines Rechenbeispiel.',
    steps: [
      'Formel in Excel markieren oder anonymisiert in Copilot in Excel eingeben.',
      'Erklärung lesen und vorgeschlagene Sonderfälle prüfen.',
      'Verbesserte Formel an zwei Zeilen und einem Grenzfall testen.',
    ],
    pitfall:
      'Niemals eine vorgeschlagene Formel blind auf den gesamten Monatsbericht ausrollen, ohne mindestens einen Grenzfall selbst nachzurechnen.',
    learnUrl: 'https://learn.microsoft.com/de-de/training/courses/ms-4018',
    learnTitle: 'Microsoft Learn: Analysieren mit Copilot (MS-4018)',
  },
  {
    id: 'recipe-marketing-deck-summary',
    title: 'Kampagnen-Folien aus Briefing-Dokument verdichten',
    toolName: 'Copilot in PowerPoint',
    role: 'Marketing & Kommunikation',
    licenseTier: 'M365 Copilot Lizenz',
    timeSavedEstimate: '~25 Min. pro Präsentation',
    difficulty: 'Sofort-Start',
    successCriterion:
      'Maximal 6 kompakte Folien mit einheitlicher Kernbotschaft, geprüften Zahlen und ohne unbestätigte Werbeversprechen.',
    verificationStep:
      'Jede Zahl, Zielgruppe und Aussage auf den Folien gegen das freigegebene Briefing prüfen.',
    followUpAction:
      'Finalen Entwurf im Firmen-Master mit der zuständigen Leitung freigeben.',
    situation:
      'Ein zweiseitiges Kampagnen-Briefing soll für die Geschäftsführung schnell in einen klaren 6-Folien-Pitch überführt werden.',
    beforeExample:
      'Textwände aus dem Dokument manuell auf einzelne Folien kopieren und kürzen.',
    afterExample: [
      'Strukturierter 6-Folien-Entwurf im Firmen-Master',
      'Klare Kernbotschaft pro Folie (max. 4 Stichpunkte)',
      'Passende Sprechernotizen für den Vortrag',
    ],
    copyPrompt:
      'Erstelle aus diesem freigegebenen Kampagnen-Briefing einen schlanken 6-Folien-Entwurf (Ziel, Zielgruppe, Kernbotschaft, Kanäle, Zeitplan, Erfolgsmessung). Maximal 4 kurze Stichpunkte pro Folie plus knappe Sprechernotizen. Erfinde keine Kennzahlen oder Werbeversprechen.',
    steps: [
      'PowerPoint im offiziellen Firmen-Template öffnen.',
      'Entwurf auf Basis der gegliederten Briefing-Datei erzeugen.',
      'Texte auf Markenton, Längen und belegte Aussagen abnehmen.',
    ],
    pitfall:
      'Nicht ohne Firmen-Master starten und keine unfreigegebenen Claims oder Bilder ungeprüft übernehmen.',
    learnUrl: 'https://learn.microsoft.com/de-de/training/courses/ms-4004',
    learnTitle: 'Microsoft Learn: Präsentationen mit Copilot (MS-4004)',
  },
  {
    id: 'recipe-contract-agent-legal-safe',
    title: 'Legal-sicheren Vertragsagenten mit eigenen Quellen nachbauen',
    toolName: 'Agent Builder + SharePoint',
    role: 'Vertrieb & Beratung',
    licenseTier: 'M365 Copilot Lizenz',
    timeSavedEstimate: '~30 Min. pro Vorprüfung',
    difficulty: 'Profi-Tipp',
    successCriterion:
      'Der Agent prüft ausschließlich gegen die hinterlegten internen Quellen (Playbook, Standardklauseln, No-Go-Liste), nutzt eine Grün/Gelb/Rot-Ampel mit genauer Fundstelle, erfindet keine Klauseln und weist sichtbar auf die Pflichtprüfung durch Legal hin.',
    verificationStep:
      'Mindestens zwei kritische Klauseln (z. B. Haftung, Laufzeit, Datenschutz/AVV) direkt im Originalvertrag und im eigenen Playbook gegenlesen; bei fehlender Quellenstelle muss der Agent „unklar / eskalieren“ ausgeben.',
    followUpAction:
      'Prüfbericht als Diskussionsgrundlage mit den markierten Gelb/Rot-Punkten an die Rechtsabteilung oder zuständige Vertragsprüfung übergeben – niemals ohne menschliche Freigabe zeichnen.',
    situation:
      'Jede Kundensituation bringt eigene Vertragsentwürfe, Sonderwünsche und Risiko-Klauseln mit. Teams brauchen eine reproduzierbare, rechtlich vorsichtige Vorprüfung auf Basis eurer eigenen Standards.',
    beforeExample:
      'Manuelles Durchsuchen langer PDFs und uneinheitliche Ad-hoc-Prompts ohne Bezug auf euer internes Vertrags-Playbook.',
    afterExample: [
      'Fertige, rechtlich abgesicherte Agent-Instructions zum 1:1-Übernehmen',
      'Ampel-Auswertung (Grün / Gelb / Rot) inkl. Klausel-Fundstelle',
      'Klare Eskalationspunkte für die Rechtsabteilung (kein Rechtsrat)',
    ],
    copyPrompt: `Du bist ein interner Assistent zur strukturierten Vertrags-Vorprüfung. Du gibst KEINEN Rechtsrat und erteilst KEINE Freigaben.

Verbindliche Regeln:
1. Nutze ausschließlich die hinterlegten freigegebenen Wissensquellen (Vertrags-Playbook, Standardklauseln, AGB, AVV-Vorgaben, No-Go-Liste).
2. Nenne zu jeder Bewertung die exakte Fundstelle (Dokumentname + Absatz/Ziffer) im Kundenentwurf und in unserer internen Vorgabe.
3. Wenn eine Regel oder Klausel nicht eindeutig durch unsere Quellen abgedeckt ist, schreibe „Nicht in internen Quellen belegt – an Legal eskalieren“. Erfinde niemals Klauseln, Fristen oder Bewertungen.
4. Bewerte jede relevante Klausel (Haftung, Gewährleistung, Kündigung/Laufzeit, Zahlungsziel, Datenschutz/AVV, Gerichtsstand, geistiges Eigentum) mit:
   • GRÜN: Entspricht unserem Standard.
   • GELB: Weicht ab – Prüfbedarf / alternativer Formulierungsvorschlag aus dem Playbook.
   • ROT: No-Go laut interner Liste – zwingende Eskalation an die Rechtsabteilung.
5. Trenne strikt zwischen Beobachtung (Zitat) und empfohlener Rückfrage an Kunde bzw. Legal.
6. Schließe jeden Bericht mit: „Hinweis: KI-gestützte Vorprüfung – keine Rechtsberatung. Verbindliche Freigabe nur durch berechtigte Fach-/Rechtsstelle.“`,
    steps: [
      'Eigenen, freigegebenen Quellenordner anlegen (Playbook, Standardklauseln, No-Go-Liste – aktuell versioniert, ohne alte Entwürfe).',
      'In Microsoft 365 Copilot den Agent Builder öffnen, die Anweisungen oben einfügen und ausschließlich diesen Quellenordner verknüpfen.',
      'Zuerst mit einem anonymisierten Mustervertrag testen (2–3 bekannte Abweichungen einbauen) und erst nach Freigabe durch Datenschutz/Legal produktiv nutzen.',
    ],
    m365ClickPath: [
      'Microsoft 365 Copilot App öffnen → „Agent erstellen“ (Agent Builder)',
      'Reiter „Konfigurieren“ → Name z. B. „Vertrags-Vorprüfung (Intern)“ und die obigen Regeln als Anweisungen einfügen',
      'Unter „Wissen“ (Knowledge) ausschließlich die freigegebene SharePoint-Site / den Playbook-Ordner einbinden',
      'Websuche bewusst DEAKTIVIEREN, damit der Agent streng an eure eigenen Quellen gebunden bleibt',
      'Mit anonymisiertem Testvertrag prüfen und nach Abstimmung mit Legal/Datenschutz gezielt teilen',
    ],
    sampleInput: `Kundenentwurf (fiktiv, anonymisiert):
„Ziffer 9 Haftung: Der Auftragnehmer haftet unbegrenzt für sämtliche mittelbaren und unmittelbaren Schäden.
Ziffer 12 Zahlungsziel: 90 Tage netto nach Rechnungseingang.“`,
    sampleOutput: `• Ziffer 9 Haftung → ROT (No-Go)
  Beobachtung: Unbegrenzte Haftung auch für mittelbare Schäden.
  Interne Quelle: Playbook Abschnitt 4.2 („Haftung stets gedeckelt, keine unbegrenzte Haftung“).
  Nächster Schritt: Eskalation an Legal; Standardklausel zur Haftungsbegrenzung vorschlagen.

• Ziffer 12 Zahlungsziel → GELB (Prüfbedarf)
  Beobachtung: 90 Tage netto statt Standard 30 Tage.
  Interne Quelle: AGB / Konditionenmatrix Ziffer 6.1.
  Nächster Schritt: Rückfrage an Finance & Vertrieb, ob Sonderfreigabe vorliegt.

Hinweis: KI-gestützte Vorprüfung – keine Rechtsberatung. Verbindliche Freigabe nur durch berechtigte Fach-/Rechtsstelle.`,
    pitfall:
      'Niemals reale, unvertraulich eingestufte Kundenverträge ohne Freigabe von Datenschutz/IT/Legal eingeben. Websuche im Agent Builder unbedingt ausschalten, sonst vermischt der Agent fremde Rechtsmeinungen mit eurem Playbook.',
    learnUrl:
      'https://learn.microsoft.com/de-de/microsoft-365/copilot/extensibility/agent-builder-build-agents',
    learnTitle: 'Microsoft Learn: Eigene Agenten im Agent Builder erstellen',
  },
];
