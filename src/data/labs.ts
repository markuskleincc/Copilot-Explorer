import type { LabModule } from '../types/domain';

export const LAB_MODULES: LabModule[] = [
  {
    id: 'lab-1-personal-project',
    number: 1,
    title: 'Ein persönliches Copilot-Projekt erstellen',
    durationMinutes: 8,
    relatedTools: ['projects'],
    situation:
      'Du erstellst jede Woche eine Zusammenfassung aus verschiedenen Projekt-Updates und möchtest nicht jedes Mal neu erklären, welches Format und welche Tonalität benötigt werden.',
    learningGoal:
      'Du lernst, wie ein Copilot-Projekt als privater Arbeitsbereich eingerichtet wird, um Kontext, Referenzdateien und Projektanweisungen dauerhaft zu bündeln.',
    prerequisites: [
      'Zugriff auf die Microsoft 365 Copilot App',
      'Vorbereitete Referenzdateien (z. B. Muster-Bericht oder Leitfaden)',
    ],
    steps: [
      {
        id: 'lab1-step1',
        title: 'Projektbereich öffnen',
        instruction:
          'Öffne in der Microsoft 365 Copilot App die Startseite und wähle in der linken Navigation den Bereich „Projekte“.',
        simulatedAction: 'Simulation: Navigationspunkt „Start → Projekte → Neues Projekt“ geöffnet.',
        tip: 'Projekte sind standardmäßig privat und nur für dich sichtbar.',
      },
      {
        id: 'lab1-step2',
        title: 'Projektanweisungen hinterlegen',
        instruction:
          'Formuliere klare Projektanweisungen (z. B. „Antworte immer im Management-Summary-Stil mit maximal 5 Bulletpoints auf Deutsch“).',
        simulatedAction: 'Simulation: Projektanweisungen gespeichert (überschreiben globale Vorgaben).',
        tip: 'Je konkreter Format, Zielgruppe und Tonalität beschrieben sind, desto konsistenter werden die Ergebnisse.',
      },
      {
        id: 'lab1-step3',
        title: 'Referenzdateien hinzufügen',
        instruction:
          'Lade ein Muster-Dokument oder relevante Hintergrundunterlagen in den Projektkontext hoch.',
        simulatedAction: 'Simulation: Referenzdatei „Q4-Vorlage.docx“ zum Projektkontext hinzugefügt.',
        tip: 'Halte den Projektkontext schlank und aktuell, damit Copilot sich auf die richtigen Informationen stützt.',
      },
      {
        id: 'lab1-step4',
        title: 'Ersten Chat und Output prüfen',
        instruction:
          'Starte einen Chat im Projekt und prüfe, ob die erzeugten Dateien sauber im Bereich „Outputs“ abgelegt werden.',
        simulatedAction: 'Simulation: Erster Entwurf generiert und unter „Outputs“ abgelegt.',
        tip: 'Sollte beim Start eines neuen Chats eine Störung auftreten, prüfe zunächst, ob ein bestehender Projekt-Chat fortgeführt werden kann.',
      },
    ],
    practiceExample:
      'Wöchentliches Status-Briefing für die Abteilungsleitung auf Basis von drei Notiz-Dateien.',
    commonMistakes: [
      'Veraltete Entwürfe im Projektkontext belassen, sodass Copilot widersprüchliche Zahlen nutzt.',
      'Zu allgemeine Projektanweisungen wie „Schreibe gut“ statt konkreter Strukturvorgaben.',
    ],
    expectedResult:
      'Ein sauber strukturierter, privater Arbeitsbereich, in dem alle wöchentlichen Chats, Vorlagen und Outputs an einem Ort liegen.',
    sourceIds: ['ms-support-copilot'],
  },
  {
    id: 'lab-2-notebook-knowledge',
    number: 2,
    title: 'Informationen mit einem Notizbuch organisieren',
    durationMinutes: 8,
    relatedTools: ['notebooks', 'workspaces'],
    situation:
      'Du musst dich in ein neues Compliance-Thema einarbeiten und hast fünf umfangreiche PDF-Richtlinien sowie mehrere Intranet-Links.',
    learningGoal:
      'Du verstehst, wie quellenorientierte Wissensarbeit funktioniert und wie Microsoft Copilot-Notizbücher schrittweise in Copilot Workspaces übergehen.',
    prerequisites: [
      'Qualifizierte Copilot- oder Copilot-Chat-Lizenz',
      'Kuratiertes Quellmaterial (Dokumente, Links, Notizen)',
    ],
    steps: [
      {
        id: 'lab2-step1',
        title: 'Quellen gezielt auswählen',
        instruction:
          'Stelle nur die wirklich relevanten Dokumente und Links für dein Thema zusammen.',
        simulatedAction: 'Simulation: 4 Richtlinien-PDFs und 2 Referenz-Links als Quellen markiert.',
        tip: 'Weniger, aber geprüfte Quellen liefern deutlich präzisere Antworten als unstrukturierte Sammlungen.',
      },
      {
        id: 'lab2-step2',
        title: 'Notizbuch bzw. Workspace anlegen',
        instruction:
          'Erstelle ein neues Notizbuch (oder direkt einen Workspace, falls dein Tenant bereits umgestellt wurde).',
        simulatedAction: 'Simulation: Wissensbereich „Compliance-Leitfaden“ angelegt.',
        tip: 'Bestehende Notizbücher werden laut Microsoft ohne Inhaltsverlust in Workspaces überführt.',
      },
      {
        id: 'lab2-step3',
        title: 'Quellenbasierte Fragen stellen',
        instruction:
          'Bitte Copilot um eine strukturierte Gegenüberstellung der wichtigsten Pflichten aus den hinterlegten Dokumenten.',
        simulatedAction: 'Simulation: Quellenbasierte Übersicht mit Verweisen erstellt.',
        tip: 'Prüfe wichtige Aussagen immer anhand der verlinkten Originalquelle.',
      },
    ],
    practiceExample:
      'Erstellung eines kompakten Lernleitfadens aus vier internen Sicherheitsrichtlinien.',
    commonMistakes: [
      'Quellen ohne Prüfung auf Aktualität hinzufügen.',
      'Vertrauliche Team-Dokumente versehentlich in einem geteilten Bereich für alle freigeben.',
    ],
    expectedResult:
      'Eine nachvollziehbare, quellenbasierte Wissenssammlung, die bei Bedarf nahtlos im Team als Workspace weitergeführt werden kann.',
    sourceIds: ['ms-support-copilot', 'ms-roadmap-m365'],
  },
  {
    id: 'lab-3-team-workspace',
    number: 3,
    title: 'Gemeinsam in Copilot Workspaces arbeiten',
    durationMinutes: 10,
    relatedTools: ['workspaces'],
    situation:
      'Ein fünfköpfiges Projektteam bereitet einen Produkt-Launch vor. Alle benötigen Zugriff auf aktuelle Briefings, Besprechungsnotizen und gemeinsame Entwürfe.',
    learningGoal:
      'Du lernst, wie ein Copilot Workspace als zentraler Team-Arbeitsbereich eingerichtet und sicher geteilt wird.',
    prerequisites: [
      'Microsoft 365 Copilot- oder Copilot-Chat-Lizenz im Team',
      'Geklärte SharePoint-/OneDrive-Berechtigungen',
    ],
    steps: [
      {
        id: 'lab3-step1',
        title: 'Team-Workspace erstellen',
        instruction:
          'Lege in der Copilot App unter „Workspaces“ einen neuen Bereich für das Launch-Projekt an.',
        simulatedAction: 'Simulation: Workspace „Produkt-Launch Q1“ erstellt.',
        tip: 'Wähle einen eindeutigen Namen, damit das Team den Bereich schnell wiederfindet.',
      },
      {
        id: 'lab3-step2',
        title: 'Teammitglieder und Berechtigungen prüfen',
        instruction:
          'Füge die benötigten Kolleginnen und Kollegen hinzu und prüfe, ob alle Lese- und Schreibrechte korrekt gesetzt sind.',
        simulatedAction: 'Simulation: 4 Teammitglieder mit Bearbeitungsrechten eingeladen.',
        tip: 'Teile Workspaces nach dem Minimalprinzip: nur Personen einladen, die aktiv mitarbeiten.',
      },
      {
        id: 'lab3-step3',
        title: 'Materialien und Besprechungsnotizen bündeln',
        instruction:
          'Verknüpfe zentrale Word-/PowerPoint-Dateien, Copilot-Seiten und aktuelle Meeting-Transkripte.',
        simulatedAction: 'Simulation: Kickoff-Protokoll und Launch-Präsentation verknüpft.',
        tip: 'So arbeitet Copilot für alle Teammitglieder auf derselben aktuellen Informationsbasis.',
      },
      {
        id: 'lab3-step4',
        title: 'Gemeinsame Ergebnisse abstimmen',
        instruction:
          'Nutze den gemeinsamen Workspace-Kontext, um offene Aufgaben und einen abgestimmten Statusbericht zu erzeugen.',
        simulatedAction: 'Simulation: Gemeinsame Copilot-Seite „Launch-Status“ aktualisiert.',
        tip: 'Achte auf die Aktivitätsübersicht, um Änderungen von Kolleginnen nachzuvollziehen.',
      },
    ],
    practiceExample:
      'Zentrale Launch-Steuerung für Marketing, Produktmanagement und Vertrieb.',
    commonMistakes: [
      'Dateien nur lokal auf dem eigenen Rechner speichern statt im geteilten Kontext.',
      'Zu breite Freigaben für die gesamte Organisation ohne fachlichen Grund.',
    ],
    expectedResult:
      'Ein gemeinsam genutzter Team-Workspace mit einheitlichem Wissensstand und klaren Berechtigungen.',
    sourceIds: ['ms-support-copilot', 'ms-learn-copilot'],
  },
  {
    id: 'lab-4-combine-project-workspace',
    number: 4,
    title: 'Ein Projekt mit einem Workspace kombinieren',
    durationMinutes: 10,
    relatedTools: ['projects', 'workspaces'],
    situation:
      'Du möchtest ein neues Konzept zunächst in Ruhe allein vordenken und verfeinern, bevor es im Team gemeinsam weiterbearbeitet wird.',
    learningGoal:
      'Du beherrschst den hybriden Workflow: Erst privat im Copilot-Projekt entwickeln, dann gezielt in einen Copilot Workspace überführen.',
    prerequisites: [
      'Grundverständnis von Copilot-Projekten und Workspaces',
      'Ein klares Arbeitsergebnis, das später geteilt werden soll',
    ],
    steps: [
      {
        id: 'lab4-step1',
        title: 'Entwurfsphase im persönlichen Projekt',
        instruction:
          'Erstelle ein privates Copilot-Projekt für deine Rohideen, ersten Gliederungen und Varianten.',
        simulatedAction: 'Simulation: Privates Projekt „Konzept-Vorentwurf“ gestartet.',
        tip: 'Hier kannst du ungestört experimentieren, ohne unfertige Zwischenstände im Team zu teilen.',
      },
      {
        id: 'lab4-step2',
        title: 'Reifes Ergebnis als Output sichern',
        instruction:
          'Erstelle aus deinen besten Chat-Ergebnissen eine saubere Output-Datei (z. B. Word-Konzept).',
        simulatedAction: 'Simulation: Finaler Entwurf „Konzept_v1.docx“ unter Outputs gespeichert.',
        tip: 'Trenne klar zwischen privaten Arbeitsnotizen und dem teilbaren Ergebnisdokument.',
      },
      {
        id: 'lab4-step3',
        title: 'Übergabe in den Team-Workspace',
        instruction:
          'Lege das abgestimmte Ergebnisdokument in den gemeinsamen Copilot Workspace des Teams.',
        simulatedAction: 'Simulation: „Konzept_v1.docx“ im Team-Workspace bereitgestellt.',
        tip: 'Ab diesem Moment arbeitet das Team gemeinsam auf dem aktuellen Stand weiter.',
      },
    ],
    practiceExample:
      'Vorbereitung eines Jahresplans durch die Teamleitung und anschließende Detailplanung im Team.',
    commonMistakes: [
      'Unfertige, widersprüchliche Rohentwürfe direkt ins Team kippen.',
      'Nach der Übergabe weiter heimlich in der privaten Kopie arbeiten, sodass zwei Versionen entstehen.',
    ],
    expectedResult:
      'Ein reibungsloser Übergang von der geschützten Einzelarbeit zur transparenten Team-Zusammenarbeit.',
    sourceIds: ['ms-support-copilot'],
  },
  {
    id: 'lab-5-recurring-task-selection',
    number: 5,
    title: 'Den passenden Arbeitsbereich für eine wiederkehrende Aufgabe auswählen',
    durationMinutes: 7,
    relatedTools: ['projects', 'workspaces'],
    situation:
      'Jeden Monat musst du Kennzahlen auswerten, Kommentare formulieren und einen Bericht versenden. Manchmal arbeitet eine Kollegin als Vertretung mit.',
    learningGoal:
      'Du triffst anhand klarer Kriterien (Nutzerkreis, Freigabe, Wiederholbarkeit) die richtige Werkzeugwahl.',
    prerequisites: [
      'Kenntnis der Unterschiede zwischen Projekt und Workspace',
    ],
    steps: [
      {
        id: 'lab5-step1',
        title: 'Nutzerkreis klären',
        instruction:
          'Prüfe, ob wirklich nur du dauerhaft mit den Daten arbeitest oder ob eine Vertretung bzw. ein Team Zugriff braucht.',
        simulatedAction: 'Simulation: Kriterium „Vertretungsregelung erforderlich“ mit Ja bewertet.',
        tip: 'Sobald eine zweite Person direkt im Kontext mitarbeiten soll, reicht ein privates Projekt nicht aus.',
      },
      {
        id: 'lab5-step2',
        title: 'Standardisierung und Anweisungen bewerten',
        instruction:
          'Entscheide, ob persönliche Projektanweisungen + Cowork-Aufgaben im Vordergrund stehen oder ein geteilter Team-Kontext.',
        simulatedAction: 'Simulation: Abwägung zwischen Projektanweisungen (Solo) und Workspace (Team).',
        tip: 'Für rein persönliche Routinen ist das Copilot-Projekt ideal; für vertretbare Team-Routinen der Workspace.',
      },
      {
        id: 'lab5-step3',
        title: 'Entscheidung dokumentieren',
        instruction:
          'Lege fest, wo die Vorlagen liegen und wie das Ergebnis monatlich geteilt wird.',
        simulatedAction: 'Simulation: Team-Workspace mit monatlicher Checkliste definiert.',
        tip: 'Überprüfe deine Wahl nach 2–3 Durchläufen und passe sie bei Bedarf an.',
      },
    ],
    practiceExample:
      'Monatliches KPI-Reporting mit Urlaubsvertretung.',
    commonMistakes: [
      'Eine Team-Aufgabe in einem privaten Projekt anlegen, sodass die Vertretung keinen Zugriff hat.',
    ],
    expectedResult:
      'Eine begründete, praxistaugliche Entscheidung für das passende Copilot-Werkzeug.',
    sourceIds: ['ms-support-copilot', 'ms-techcommunity-copilot'],
  },
  {
    id: 'lab-6-controlling-notebook',
    number: 6,
    title: 'Ein quellengebundenes Controlling-Notizbuch aufbauen',
    durationMinutes: 12,
    relatedTools: ['notebooks', 'workspaces'],
    situation:
      'Du erstellst monatlich den Kommentar zu den Monatszahlen. Plan, Ist, Vorjahreswerte und Abweichungsdefinitionen liegen in mehreren Dateien; Copilot soll nur auf dem abgestimmten Stand arbeiten.',
    learningGoal:
      'Du richtest ein quellengebundenes Notizbuch ein, formulierst Prüfregeln für Zahlen und dokumentierst die Vier-Augen-Freigabe.',
    prerequisites: [
      'Qualifizierte Copilot-Lizenz',
      'Abgestimmte Plan-/Ist-Tabelle inklusive Abweichungsdefinition',
      'Freigegebene Beispieldaten ohne personenbezogene Angaben',
    ],
    steps: [
      {
        id: 'lab6-step1',
        title: 'Quellen kuratieren und Versionen festlegen',
        instruction:
          'Lege nur die aktuelle Plan-/Ist-Tabelle, den Kommentar des Vormonats und die Abweichungsdefinition in das Notizbuch. Entferne veraltete Entwürfe.',
        simulatedAction:
          'Simulation: Drei freigegebene Dateien als Quellen ausgewählt, zwei veraltete Entwürfe entfernt.',
        tip: 'Die Dateiversion ist Teil des Nachweises. Benenne die Quelle eindeutig mit Monat und Stand.',
      },
      {
        id: 'lab6-step2',
        title: 'Prüf- und Quellregeln hinterlegen',
        instruction:
          'Hinterlege eine Anweisung wie: „Nutze ausschließlich die bereitgestellten Dateien. Nenne jede Zahl mit Fundstelle. Kennzeichne unbelegte Ursachen als offen und erfinde keine Werte.“',
        simulatedAction:
          'Simulation: Quellengebundene Anweisung mit Zahlen- und Lückenregel gespeichert.',
        tip: 'Regeln gehören an den Anfang oder ans Ende der Anweisung; wiederhole die wichtigste Negativregel.',
      },
      {
        id: 'lab6-step3',
        title: 'Abweichungsfrage stellen und nachrechnen',
        instruction:
          'Frage nach den drei größten Abweichungen mit Plan-, Ist- und Vorjahreswert samt Fundstelle. Rechne anschließend mindestens einen Wert in Excel nach.',
        simulatedAction:
          'Simulation: Quellenbasierte Abweichungsliste erstellt; ein Prozentwert in Excel nachgerechnet.',
        tip: 'Beobachtung und Ursachenvermutung müssen getrennt bleiben.',
      },
      {
        id: 'lab6-step4',
        title: 'Vier-Augen-Prüfung dokumentieren',
        instruction:
          'Halte fest, wer den Entwurf fachlich geprüft hat, welche Quelle maßgeblich war und welche Fragen an die Fachbereiche offen sind.',
        simulatedAction:
          'Simulation: Prüfvermerk mit Prüfperson, Datum und drei offenen Rückfragen angelegt.',
        tip: 'Die KI liefert den Entwurf, die Freigabe bleibt beim Controlling.',
      },
    ],
    practiceExample:
      'Monatskommentar zu den Kostenstellen 4711 und 4712 mit Vorjahresvergleich.',
    commonMistakes: [
      'Zahlen ohne Fundstelle übernehmen.',
      'Veraltete Dateiversion im Notizbuch belassen.',
      'Ursachenvermutung und belegte Ursache gleichsetzen.',
      'Prüfvermerk und Datum der Abstimmung vergessen.',
    ],
    expectedResult:
      'Ein quellengebundenes Controlling-Notizbuch, das Zahlen mit Fundstelle liefert, offene Punkte kennzeichnet und einen Prüfvermerk ermöglicht.',
    sourceIds: ['ms-learn-copilot', 'ms-support-copilot'],
  },
  {
    id: 'lab-7-marketing-brand-workspace',
    number: 7,
    title: 'Einen markenkonformen Kampagnen-Workspace aufbauen',
    durationMinutes: 12,
    relatedTools: ['workspaces'],
    situation:
      'Das Marketingteam plant eine Kampagne. Briefing, Brand-Voice-Leitfaden, Kanalvorgaben und Freigaben sollen für alle Beteiligten sichtbar und aktuell sein.',
    learningGoal:
      'Du baust einen Team-Workspace mit Brand- und Kampagnenquellen auf, steuerst Textvarianten per Anweisung und organisierst die Freigabe.',
    prerequisites: [
      'Qualifizierte Copilot- oder Copilot-Chat-Lizenz',
      'Freigegebenes Kampagnen-Briefing und aktueller Brand-Voice-Leitfaden',
      'Geklärte Berechtigungen für das Kampagnenteam',
    ],
    steps: [
      {
        id: 'lab7-step1',
        title: 'Nur aktuelle, freigegebene Quellen aufnehmen',
        instruction:
          'Lege Briefing, Brand-Voice-Leitfaden und Kanalvorgaben in den Workspace. Entferne Arbeitsstände, die nicht freigegeben sind.',
        simulatedAction:
          'Simulation: Drei freigegebene Quellen aufgenommen, zwei Entwurfsdateien entfernt.',
        tip: 'Ein veralteter Brand-Guide führt zu Antworten, die formal richtig und trotzdem falsch sind.',
      },
      {
        id: 'lab7-step2',
        title: 'Workspace-Anweisung mit Markenregeln formulieren',
        instruction:
          'Formuliere: „Nutze ausschließlich die bereitgestellten Quellen. Halte Kernbotschaft und Fakten identisch. Erfinde keine Claims und markiere fehlende Angaben als offen.“',
        simulatedAction:
          'Simulation: Anweisung mit Quellenbindung, Faktenregel und Lückenkennzeichnung gespeichert.',
        tip: 'Ergänze die Zielgruppe und die gewünschte Tonalität – aber nur aus freigegebenen Vorgaben.',
      },
      {
        id: 'lab7-step3',
        title: 'Kanalvarianten erzeugen und Fakten prüfen',
        instruction:
          'Lass drei Kanalvarianten für Intranet, LinkedIn und Newsletter erstellen. Vergleiche Kernbotschaft, Fakten, Länge und Call to Action mit dem Briefing.',
        simulatedAction:
          'Simulation: Drei Varianten erzeugt; eine unbelegte Zahl als offener Claim markiert.',
        tip: 'Gleiche Botschaft heißt nicht gleicher Text. Die Fakten müssen identisch bleiben, das Format darf variieren.',
      },
      {
        id: 'lab7-step4',
        title: 'Freigabe dokumentieren',
        instruction:
          'Halte fest, wer die Varianten geprüft und freigegeben hat, und versioniere die finale Fassung im Kampagnenordner.',
        simulatedAction:
          'Simulation: Freigabevermerk mit Prüfperson und Datum angelegt.',
        tip: 'Copilot bereitet vor; die Veröffentlichung gibt der Mensch frei.',
      },
    ],
    practiceExample:
      'Produktankündigung für Intranet, LinkedIn und Newsletter mit einheitlicher Kernbotschaft.',
    commonMistakes: [
      'Unbestätigte Claims übernehmen.',
      'Veraltete Brand-Guides verlinken.',
      'Freigabe als KI-Aufgabe verstehen.',
      'Kanalvorgaben wie Längenlimits ignorieren.',
    ],
    expectedResult:
      'Ein Team-Workspace mit aktuellen Markenquellen, prüfbaren Textvarianten und dokumentierter Freigabe.',
    sourceIds: ['ms-learn-copilot', 'ms-techcommunity-copilot'],
  },
];
