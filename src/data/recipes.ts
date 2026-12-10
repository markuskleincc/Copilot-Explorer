import type { PracticeRecipe } from '../types/domain';

export const PRACTICE_RECIPES: PracticeRecipe[] = [
  {
    id: 'recipe-meeting-90s',
    title: '60-Minuten-Meeting in 90 Sekunden nachbereiten',
    toolName: 'Teams Transkript + Copilot Chat',
    timeSavedLabel: 'Spart ~25 Min. pro Meeting',
    difficulty: 'Sofort-Start',
    situation:
      'Du kommst aus einem langen Regeltermin und brauchst sofort eine saubere Übersicht: Was wurde wirklich beschlossen und was war nur Brainstorming?',
    beforeExample: 'Endloses Transkript oder unstrukturierte Stichworte im Notizblock.',
    afterExample: [
      '3 bestätigte Entscheidungen mit Zeitstempel',
      'Klare Aufgabenliste (nur verbindliche Zusagen, Angebote getrennt)',
      'Offene Fragen für den nächsten Termin',
    ],
    copyPrompt:
      'Werte dieses Meetingtranskript aus. Trenne streng in: 1) Bestätigte Entscheidungen, 2) Verbindlich vereinbarte Aufgaben, 3) Unverbindliche Angebote/Ideen, 4) Offene Fragen. Nenne zu jedem Punkt die Zeitangabe. Erfinde keine fehlenden Fristen oder Verantwortlichen.',
    steps: [
      'Meeting-Transkript in Teams oder Copilot öffnen.',
      'Den Prompt unten kopieren und absenden.',
      'Erkannte Aufgaben kurz gegenprüfen und in eine Copilot Page übernehmen.',
    ],
    learnUrl: 'https://learn.microsoft.com/de-de/training/courses/ms-4004',
    learnTitle: 'Kostenlose Schulung: Copilot in Teams & Alltag (MS-4004)',
  },
  {
    id: 'recipe-email-triage',
    title: 'Langen E-Mail-Verlauf für die Führungsebene verdichten',
    toolName: 'Copilot in Outlook / Copilot Chat',
    timeSavedLabel: 'Spart ~15 Min. pro Vorgang',
    difficulty: 'Sofort-Start',
    situation:
      'Eine Mail-Kette mit 18 Antworten landet bei dir – du musst in 2 Minuten verstehen, wo das Problem liegt und welche Entscheidung jetzt nötig ist.',
    beforeExample: '18 verschachtelte Antworten mit Widersprüchen und Nebenschauplätzen.',
    afterExample: [
      'Kernaussage in 2 Sätzen',
      'Was bereits geklärt ist vs. was blockiert',
      'Konkreter Entscheidungsvorschlag in 3 Bulletpoints',
    ],
    copyPrompt:
      'Fasse diesen E-Mail-Verlauf für die Führungsebene kompakt zusammen: 1) Worum geht es (max. 2 Sätze)? 2) Was ist bereits entschieden? 3) Welche Entscheidung oder Freigabe wird jetzt von mir benötigt? Kennzeichne offene Widersprüche.',
    steps: [
      'E-Mail-Thread in Outlook öffnen (oder anonymisierten Text in Copilot Chat einfügen).',
      'Prompt absenden und Entscheidungspunkt prüfen.',
      'Antwortentwurf direkt im selben Chat als 4-Zeiler formulieren lassen.',
    ],
    learnUrl: 'https://learn.microsoft.com/de-de/training/courses/ms-4004',
    learnTitle: 'Kostenlose Schulung: Copilot in Outlook & Kommunikation (MS-4004)',
  },
  {
    id: 'recipe-policy-check',
    title: 'Zwei Dokumente oder Angebote auf Widersprüche prüfen',
    toolName: 'Copilot-Notizbuch / Copilot Pages',
    timeSavedLabel: 'Spart ~30 Min. Lesezeit',
    difficulty: 'Routine',
    situation:
      'Du hast zwei PDFs oder Konzeptversionen und willst sofort wissen, wo sie sich unterscheiden oder widersprechen – ohne alles Zeile für Zeile zu vergleichen.',
    beforeExample: 'Zwei 20-seitige Dokumente nebeneinander auf dem Bildschirm.',
    afterExample: [
      'Kompakte Vergleichstabelle: Thema · Dokument A · Dokument B',
      'Klare Markierung echter Widersprüche',
      'Liste von Punkten, die nur in einem Dokument stehen',
    ],
    copyPrompt:
      'Vergleiche ausschließlich die beiden bereitgestellten Dokumente. Erstelle eine Tabelle mit den Spalten: Thema, Aussage Dokument A, Aussage Dokument B, Bewertung (Übereinstimmung / Abweichung / Widerspruch). Nenne zu jedem Punkt die Fundstelle.',
    steps: [
      'Beide Dateien im Notizbuch, Projekt oder Chat als Kontext anhängen.',
      'Vergleichs-Prompt absenden.',
      'Abweichungen gezielt in den Originaldokumenten verifizieren.',
    ],
    learnUrl: 'https://learn.microsoft.com/de-de/training/courses/ms-4018',
    learnTitle: 'Kostenlose Schulung: Dokumente analysieren & entwerfen (MS-4018)',
  },
  {
    id: 'recipe-agent-interview',
    title: 'Eigenen Spezial-Agenten per Rückfrage-Interview bauen',
    toolName: 'Agent Builder',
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
    learnUrl:
      'https://learn.microsoft.com/de-de/training/paths/create-custom-copilots-ai-studio/',
    learnTitle: 'Kostenlose Schulung: Eigene Agenten & Copilots bauen',
  },
  {
    id: 'recipe-excel-cleanup',
    title: 'Unübersichtliche Tabelle strukturieren & auswerten',
    toolName: 'Copilot in Excel / Analyst Agent',
    timeSavedLabel: 'Spart ~20 Min. Tabellenarbeit',
    difficulty: 'Routine',
    situation:
      'Du bekommst eine rohe Export-Tabelle und brauchst schnell Struktur, Auffälligkeiten und eine saubere Zusammenfassung ohne komplexe Formeln.',
    beforeExample: 'Rohe Zahlenwüste ohne Übersicht oder Hervorhebungen.',
    afterExample: [
      'Klare Spaltenstruktur und einheitliches Format',
      'Top-3-Auffälligkeiten und Ausreißer auf einen Blick',
      'Keine Veränderung der ursprünglichen Rohwerte',
    ],
    copyPrompt:
      'Analysiere diese Tabelle. 1) Schlage eine klare Formatierung für Überschriften, Zahlen und Währungen vor, ohne Rohwerte zu verändern. 2) Nenne die drei wichtigsten Auffälligkeiten oder Ausreißer mit konkreten Zeilenbezügen.',
    steps: [
      'Tabelle mit Testdaten in Excel (als Tabelle formatiert) oder im Analyst Agent öffnen.',
      'Prompt absenden und Vorschläge prüfen.',
      'Errechnete Kennzahlen stichprobenartig gegenrechnen.',
    ],
    learnUrl: 'https://learn.microsoft.com/de-de/training/courses/ms-4018',
    learnTitle: 'Kostenlose Schulung: Datenanalyse mit Copilot (MS-4018)',
  },
  {
    id: 'recipe-ppt-outline',
    title: 'Aus Stichworten eine überzeugende 4-Folien-Story bauen',
    toolName: 'Copilot in PowerPoint / Copilot Chat',
    timeSavedLabel: 'Spart ~30 Min. Folienbau',
    difficulty: 'Sofort-Start',
    situation:
      'Du musst eine Idee vor Kollegen oder der Geschäftsführung vorstellen und willst keine überladenen Textfolien, sondern einen klaren roten Faden.',
    beforeExample: 'Leere PowerPoint-Datei und unsortierte Gedanken.',
    afterExample: [
      '4 Folien mit klarem Nutzen-Bogen (Problem → Lösung → Beweis → Nächster Schritt)',
      'Maximal 3 prägnante Stichpunkte pro Folie',
      'Fertige Sprechhinweise für deine Präsentation',
    ],
    copyPrompt:
      'Erstelle aus diesen Stichworten eine 4-Folien-Gliederung für die Geschäftsführung (1: Ausgangslage, 2: Lösung, 3: Konkreter Nutzen, 4: Nächster Schritt). Pro Folie: aussagekräftiger Titel, maximal 3 kurze Stichpunkte und 2 Sätze Sprechhinweise. Erfinde keine Zahlen.',
    steps: [
      'Eigene Stichpunkte unter den Prompt setzen.',
      'Gliederung prüfen und ggf. nachschärfen.',
      'In PowerPoint übernehmen und mit realen Zahlen ergänzen.',
    ],
    learnUrl: 'https://learn.microsoft.com/de-de/training/courses/ms-4018',
    learnTitle: 'Kostenlose Schulung: Präsentieren mit Copilot (MS-4018)',
  },
];
