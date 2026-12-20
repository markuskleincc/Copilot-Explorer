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
  {
    id: 'lab-8-facilitator-meeting',
    number: 8,
    title: 'Meeting mit Facilitator & Loop sauber moderieren',
    durationMinutes: 10,
    relatedTools: ['facilitator-loop', 'copilot-teams', 'copilot-loop'],
    situation:
      'Du planst ein 45-minütiges Projektmeeting mit sechs Teilnehmenden. Agenda, Zeitrahmen und verbindliche Entscheidungen sollen transparent für alle mitlaufen.',
    learningGoal:
      'Du aktivierst Facilitator vor dem Termin, pflegst Agenda & Zeitstrahl live in Loop und trennst KI-Vorschläge von echten Beschlüssen.',
    prerequisites: [
      'Geplantes Microsoft-Teams-Meeting',
      'Copilot-Lizenz bei der aktivierenden Person',
      'Im Tenant freigegebene Loop-Komponenten und Transkription',
    ],
    steps: [
      {
        id: 'lab8-step1',
        title: 'Termin vorbereiten & Facilitator einschalten',
        instruction:
          'Öffne den Kalendereintrag, trage die Agenda mit Zeitbudget ein und aktiviere Facilitator unter Besprechungsoptionen → „Copilot und andere KI“.',
        simulatedAction:
          'Simulation: Agenda mit 3 Themen (15/20/10 Min.) eingetragen und Facilitator vorab aktiviert.',
        tip: 'Klare Zeitangaben in der Einladung helfen dem Zeitstrahl und Countdown-Timer.',
      },
      {
        id: 'lab8-step2',
        title: 'Teilnehmende informieren & Live-Notizen starten',
        instruction:
          'Kündige kurz an, dass Transkription und Live-Notizen aktiv sind. Prüfe, ob die geteilte Loop-Agenda für alle sichtbar ist.',
        simulatedAction:
          'Simulation: Transparenzhinweis gegeben; Loop-Notizfläche mit Agenda im Meeting-Chat geöffnet.',
        tip: 'Bei sensiblen Personal- oder Betriebsratsthemen auf Facilitator verzichten.',
      },
      {
        id: 'lab8-step3',
        title: 'Per @Facilitator Zeit & Zwischenstand steuern',
        instruction:
          'Stelle im Chat eine Frage wie „@Facilitator: Was haben wir zu Thema 1 entschieden?“ oder starte einen 10-Minuten-Timer für den nächsten Punkt.',
        simulatedAction:
          'Simulation: Zwischenzusammenfassung im Chat abgerufen und Timer auf 10 Minuten gesetzt.',
        tip: 'Für private Rückfragen nutzt du stattdessen Copilot in Teams.',
      },
      {
        id: 'lab8-step4',
        title: 'Beschlüsse & Aufgaben menschlich bestätigen',
        instruction:
          'Prüfe die KI-erkannten To-dos am Terminende direkt in der Loop-Komponente und bestätige Verantwortliche sowie Fristen.',
        simulatedAction:
          'Simulation: 2 verbindliche Aufgaben bestätigt, 1 unverbindliche Idee als „offen“ markiert.',
        tip: 'KI-Vorschläge sind erst nach menschlicher Bestätigung echte Beschlüsse.',
      },
    ],
    practiceExample:
      'Wöchentliches Projektstatus-Meeting mit Agenda, Zeitstrahl und geteilter Loop-Aufgabenliste.',
    commonMistakes: [
      'Spontanes „Jetzt besprechen“ statt geplantem Kalendereintrag nutzen.',
      'KI-erkannte Aufgaben ungeprüft in den Teamplan übernehmen.',
      'Transparenzhinweis an Gäste und Teilnehmende vergessen.',
    ],
    expectedResult:
      'Ein strukturiertes Meeting mit nachvollziehbarem Zeitstrahl, gemeinsam gepflegten Loop-Notizen und bestätigten Aufgaben.',
    sourceIds: ['ms-support-facilitator', 'ms-learn-facilitator-admin'],
  },
  {
    id: 'lab-9-outlook-triage',
    number: 9,
    title: 'Volles Postfach mit Copilot in Outlook ordnen',
    durationMinutes: 8,
    relatedTools: ['copilot-outlook', 'copilot-chat'],
    situation:
      'Nach zwei Tagen außer Haus warten 15 lange Mail-Threads. Du brauchst in kurzer Zeit Überblick über echte Entscheidungen, Zusagen und Antworten.',
    learningGoal:
      'Du verdichtest verschachtelte Threads, prüfst offene Zusagen und erstellst präzise Antwortentwürfe ohne vorschnelles Versenden.',
    prerequisites: [
      'Microsoft 365 Copilot-Lizenz',
      'Neues Outlook, Outlook im Web oder aktueller Desktop-Client',
    ],
    steps: [
      {
        id: 'lab9-step1',
        title: 'Langen Thread zusammenfassen',
        instruction:
          'Öffne einen verschachtelten E-Mail-Verlauf und klicke auf „Zusammenfassen“, um Kernaussage, Entscheidungen und offene Fragen zu sehen.',
        simulatedAction:
          'Simulation: 18-teiliger Mail-Verlauf in 4 Kernaussagen und 1 offenen Entscheidungsbedarf verdichtet.',
        tip: 'Kritisches Datum oder Betrag immer kurz in der Original-Mail gegenlesen.',
      },
      {
        id: 'lab9-step2',
        title: 'Antwortentwurf im passenden Ton erzeugen',
        instruction:
          'Gib Ziel, Tonfall (sachlich, knapp) und maximale Länge vor. Lass einen Entwurf erzeugen statt sofort zu senden.',
        simulatedAction:
          'Simulation: Sachliche Vierzeiler-Antwort mit klarem Entscheidungsvorschlag erstellt.',
        tip: 'Empfängerfeld (An/CC) und Anhänge stets selbst kontrollieren.',
      },
      {
        id: 'lab9-step3',
        title: 'Verständlichkeit & Wirkung prüfen',
        instruction:
          'Nutze bei heiklen Themen das Schreib-Coaching, um Missverständnisse oder einen zu scharfen Ton früh zu erkennen.',
        simulatedAction:
          'Simulation: Zwei unklare Formulierungen entschärft und Frist konkretisiert.',
        tip: 'Copilot bereitet vor – das Absenden bleibt deine Entscheidung.',
      },
    ],
    practiceExample:
      'Wochenrückkehr nach Urlaub oder Kundentermin-Serie.',
    commonMistakes: [
      'Entwürfe ungeprüft an große Verteiler absenden.',
      'Implizite Zusagen oder Termine aus der KI-Zusammenfassung nicht verifizieren.',
    ],
    expectedResult:
      'Ein übersichtlicher Postfach-Abschluss mit geprüften Antwortentwürfen und klar benannten offenen Entscheidungen.',
    sourceIds: ['ms-learn-course-ms4004', 'ms-support-copilot'],
  },
  {
    id: 'lab-10-excel-analysis',
    number: 10,
    title: 'Tabellen sicher mit Copilot in Excel auswerten',
    durationMinutes: 10,
    relatedTools: ['copilot-excel', 'analyst'],
    situation:
      'Eine Export-Liste mit Kosten und Aufwänden soll auf Abweichungen, Ausreißer und Plan-Ist-Differenzen geprüft werden.',
    learningGoal:
      'Du bereitest die Tabelle sauber auf, lässt Formeln vorschlagen und rechnest zentrale Ergebnisse selbst nach.',
    prerequisites: [
      'Microsoft 365 Copilot-Lizenz',
      'Excel-Datei in OneDrive/SharePoint mit aktiviertem AutoSave',
    ],
    steps: [
      {
        id: 'lab10-step1',
        title: 'Als Excel-Tabelle formatieren',
        instruction:
          'Markiere den Datenbereich, drücke Strg+T („Als Tabelle formatieren“) und prüfe eindeutige Spaltenüberschriften ohne verbundene Zellen.',
        simulatedAction:
          'Simulation: Rohdaten in strukturierte Tabelle „Kosten_Q4“ mit 8 sauberen Spalten umgewandelt.',
        tip: 'Je sauberer die Tabelle, desto zuverlässiger sind Formelvorschläge.',
      },
      {
        id: 'lab10-step2',
        title: 'Formel vorschlagen und erklären lassen',
        instruction:
          'Bitte Copilot um eine neue Spalte für die prozentuale Plan-Ist-Abweichung und lass dir die Logik Schritt für Schritt erklären.',
        simulatedAction:
          'Simulation: Formelspalte „Abweichung %“ ergänzt und Sonderfall Division durch 0 abgefangen.',
        tip: 'Keine Formel übernehmen, die du selbst nicht kurz nachvollziehen kannst.',
      },
      {
        id: 'lab10-step3',
        title: 'Auffälligkeiten markieren & Stichprobe prüfen',
        instruction:
          'Lass Ausreißer farbig hervorheben und rechne mindestens zwei Zeilen sowie die Gesamtsumme manuell nach.',
        simulatedAction:
          'Simulation: Drei Ausreißer über +15 % hervorgehoben; Gesamtsumme per Summenzeile bestätigt.',
        tip: 'Für mehrere Dateien gleichzeitig anschließend den Analyst Agent prüfen.',
      },
    ],
    practiceExample:
      'Monatliche Plan-Ist-Prüfung oder Lizenzkosten-Auswertung.',
    commonMistakes: [
      'Unstrukturierte Zellbereiche mit Leerzeilen übergeben.',
      'Prozentwerte und Summen ohne Gegenprobe in Berichte übernehmen.',
    ],
    expectedResult:
      'Eine nachvollziehbare, sauber formatierte Excel-Auswertung mit geprüften Formeln.',
    sourceIds: ['ms-learn-course-ms4004', 'ms-learn-course-ms4018'],
  },
  {
    id: 'lab-11-powerpoint-storyline',
    number: 11,
    title: 'Vom Konzept zur Management-Präsentation in PowerPoint',
    durationMinutes: 10,
    relatedTools: ['copilot-powerpoint', 'copilot-word'],
    situation:
      'Dein gegliedertes Word-Konzept ist fertig – jetzt brauchst du für ein 15-minütiges Entscheidungsmeeting einen klaren, markenkonformen Foliensatz.',
    learningGoal:
      'Du startest im Firmen-Master, erzeugst eine schlanke Folienstruktur, ergänzt Sprechernotizen und prüfst Kernaussagen.',
    prerequisites: [
      'Microsoft 365 Copilot-Lizenz',
      'Sauber gegliedertes Word-Konzept in OneDrive/SharePoint',
    ],
    steps: [
      {
        id: 'lab11-step1',
        title: 'Im Firmen-Master starten',
        instruction:
          'Öffne zuerst das offizielle PowerPoint-Template deines Unternehmens, damit Farben, Schriften und Logos stimmen.',
        simulatedAction:
          'Simulation: Leere Präsentation im offiziellen Firmen-Folienmaster geöffnet.',
        tip: 'So sparst du später aufwendiges Nachformatieren.',
      },
      {
        id: 'lab11-step2',
        title: 'Folienstruktur aus Word-Datei erzeugen',
        instruction:
          'Nutze „Präsentation aus Datei erstellen“ und verweise auf dein gegliedertes Word-Konzept. Bitte um maximal 8 Folien mit klarer Kernbotschaft.',
        simulatedAction:
          'Simulation: 8-Folien-Entwurf (Ausgangslage, Optionen, Empfehlung, nächste Schritte) erzeugt.',
        tip: 'Weniger Text pro Folie erhöht die Aufmerksamkeit im Termin.',
      },
      {
        id: 'lab11-step3',
        title: 'Texte verdichten & Sprechernotizen prüfen',
        instruction:
          'Kürze lange Bullet-Listen auf Kernaussagen, ergänze Sprechernotizen und prüfe jede Zahl gegen das Ausgangsdokument.',
        simulatedAction:
          'Simulation: Folien 3–6 auf max. 4 Stichpunkte verdichtet; Kennzahlen mit Word-Vorlage abgeglichen.',
        tip: 'Foliendesign und fachliche Aussage bleiben deine Verantwortung.',
      },
    ],
    practiceExample:
      'Projektfreigabe-Pitch oder Quartalsrückblick für das Führungsteam.',
    commonMistakes: [
      'Ohne Firmen-Master starten.',
      'Zu viele Details aus langen Dokumenten ungekürzt auf Folien lassen.',
    ],
    expectedResult:
      'Ein kompakter, markenkonformer Foliensatz mit geprüften Zahlen und hilfreichen Sprechernotizen.',
    sourceIds: ['ms-learn-course-ms4004', 'ms-learn-course-ms4018'],
  },
  {
    id: 'lab-12-meeting-to-planner',
    number: 12,
    title: 'Vom Meeting-Ergebnis zum verfolgbaren Planner-Plan',
    durationMinutes: 10,
    relatedTools: ['copilot-planner', 'facilitator-loop', 'copilot-teams'],
    situation:
      'Ein Kickoff-Meeting hat viele Aufgaben ergeben, die nun strukturiert in Phasen, Fristen und Verantwortlichkeiten überführt werden sollen.',
    learningGoal:
      'Du verwandelst bestätigte Meeting-Notizen in eine saubere Planner-Struktur und erstellst kompakte Statusübersichten.',
    prerequisites: [
      'Microsoft 365 Copilot-Lizenz',
      'Planner-Plan mit passenden Team-Berechtigungen',
    ],
    steps: [
      {
        id: 'lab12-step1',
        title: 'Nur bestätigte Aufgaben übernehmen',
        instruction:
          'Sortiere Ideen und lose Vorschläge aus den Loop-/Meeting-Notizen aus. Übernimm nur abgestimmte Arbeitspakete.',
        simulatedAction:
          'Simulation: 6 bestätigte Aufgaben aus der Loop-Notiz ausgewählt, 3 Ideen in den Parkplatz verschoben.',
        tip: 'Ein aufgeräumter Plan schafft Vertrauen im Team.',
      },
      {
        id: 'lab12-step2',
        title: 'Buckets & Aufgaben mit Copilot strukturieren',
        instruction:
          'Erzeuge in Planner passende Buckets (z. B. Vorbereitung, Umsetzung, Review) und ergänze klare Aufgabenbeschreibungen.',
        simulatedAction:
          'Simulation: 3 Buckets angelegt und Aufgaben inkl. Checklisten-Schritten strukturiert.',
        tip: 'Prüfe jede vorgeschlagene Frist und Abhängigkeit realistisch.',
      },
      {
        id: 'lab12-step3',
        title: 'Kompaktes Status-Update abrufen',
        instruction:
          'Nutze Copilot in Planner vor dem nächsten Jour fixe, um überfällige Punkte und Risiken übersichtlich zusammenfassen zu lassen.',
        simulatedAction:
          'Simulation: 5-Zeilen-Statusbericht für das kommende Teammeeting erstellt.',
        tip: 'Planner ersetzt keine Budgetkontrolle, hält aber die Umsetzung transparent.',
      },
    ],
    practiceExample:
      'Rollout-Checkliste nach einem Projekt-Kickoff mit sechs Beteiligten.',
    commonMistakes: [
      'Unbestätigte KI-Aufgaben direkt an Kollegium zuweisen.',
      'Fristen und Zuständigkeiten nicht gemeinsam abstimmen.',
    ],
    expectedResult:
      'Ein sauber strukturierter Planner-Plan mit realistischen Fristen, klaren Zuständigkeiten und schnellem Statusbericht.',
    sourceIds: ['ms-learn-course-ms4004', 'ms-support-copilot'],
  },
  {
    id: 'lab-13-contract-agent',
    number: 13,
    title: 'Legal-sicheren Vertragsagenten mit eigenen Quellen aufbauen',
    durationMinutes: 15,
    relatedTools: ['agent-builder', 'copilot-sharepoint', 'workspaces'],
    situation:
      'Dein Unternehmen hat viele unterschiedliche Kundensituationen mit abweichenden Vertragsentwürfen. Du möchtest einen wiederverwendbaren Assistenten bauen, der streng gegen euer eigenes Playbook vorprüft – ohne Rechtsberatung vorzutäuschen.',
    learningGoal:
      'Du kuratierst einen sauberen Quellenordner, deaktivierst Webwissen, hinterlegst rechtlich vorsichtige Ampel-Anweisungen und definierst den Freigabeprozess mit Legal.',
    prerequisites: [
      'Microsoft 365 Copilot-Lizenz und aktivierter Agent Builder',
      'Freigegebene, aktuelle Vertragsstandards (Playbook, Standardklauseln, No-Go-Liste)',
      'Abstimmung mit Datenschutz und Rechtsabteilung vor Einsatz auf echten Verträgen',
    ],
    steps: [
      {
        id: 'lab13-step1',
        title: 'Quellenbasis streng kuratieren',
        instruction:
          'Lege eine eindeutige, aktuelle Sammlung aus Vertrags-Playbook, Standardklauseln, AVV-Vorgaben und No-Go-Liste an. Entferne alte Entwürfe konsequent.',
        simulatedAction:
          'Simulation: SharePoint-Ordner „Vertragsstandards_aktuell“ mit 4 freigegebenen Dokumenten vorbereitet; 2 veraltete Versionen archiviert.',
        tip: 'Die Qualität des Agenten steht und fällt mit sauberen, aktuellen Quellen.',
      },
      {
        id: 'lab13-step2',
        title: 'Agent anlegen & Websuche abschalten',
        instruction:
          'Öffne den Agent Builder, binde ausschließlich deinen Quellenordner ein und schalte die allgemeine Websuche bewusst aus, damit keine fremden Musterklauseln eingemischt werden.',
        simulatedAction:
          'Simulation: Agent „Vertrags-Vorprüfung (Intern)“ angelegt; nur interne Wissensquelle aktiv, Websuche deaktiviert.',
        tip: 'Weniger Freiheit bei der Quellenwahl bedeutet deutlich mehr Rechtssicherheit.',
      },
      {
        id: 'lab13-step3',
        title: 'Legal-Safe-Regeln & Ampelsystem eintragen',
        instruction:
          'Hinterlege feste Regeln: kein Rechtsrat, exakte Fundstelle je Aussage, Grün/Gelb/Rot-Ampel, „Eskalieren“ bei fehlender Quelle und Pflicht-Disclaimer am Ende.',
        simulatedAction:
          'Simulation: System-Anweisungen mit 6 Schutzregeln und Ampel-Ausgabeformat gespeichert.',
        tip: 'Die ausdrückliche Regel „nicht in Quellen belegt → eskalieren“ verhindert erfundene Klauselbewertungen.',
      },
      {
        id: 'lab13-step4',
        title: 'Mit Mustervertrag testen & Legal-Freigabe einholen',
        instruction:
          'Teste den Agenten mit einem anonymisierten Mustervertrag inklusive 2–3 absichtlicher Abweichungen (z. B. unbegrenzte Haftung, 90 Tage Zahlungsziel) und stimme das Ergebnis mit Legal ab.',
        simulatedAction:
          'Simulation: Unbegrenzte Haftung als ROT erkannt, Zahlungsziel 90 Tage als GELB markiert, Disclaimer korrekt angefügt.',
        tip: 'Erst nach schriftlicher Abnahme durch Legal/Datenschutz für den Pilotkreis freigeben.',
      },
    ],
    practiceExample:
      'Interne Vorprüfung unterschiedlicher Kundenverträge gegen das eigene Standard-Playbook (z. B. Haftung, AVV, Zahlungsziel, Laufzeit).',
    commonMistakes: [
      'Websuche im Agent Builder aktiviert lassen.',
      'Veraltete Vertragsversionen oder unklare Entwürfe im Wissensordner belassen.',
      'Echte, vertrauliche Kundenverträge ohne Datenschutz-/Legal-Freigabe hochladen.',
      'Ampel-Ausgabe mit einer verbindlichen Rechtsfreigabe verwechseln.',
    ],
    expectedResult:
      'Ein reproduzierbarer, quellengebundener Vertragsagent zum sicheren Vorprüfen – mit klarer Eskalation an die Rechtsabteilung.',
    sourceIds: ['ms-learn-agent-builder', 'ms-learn-edp-security'],
  },
];
