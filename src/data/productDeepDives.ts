import type { CatalogToolId, ProductDeepDive } from '../types/domain';

export const PRODUCT_DEEP_DIVES: Partial<Record<CatalogToolId, ProductDeepDive>> = {
  projects: {
    accessPath:
      'Microsoft 365 Copilot App öffnen → linke Navigation „Projekte“ → „Neues Projekt“ anlegen oder bestehendes Projekt öffnen.',
    canStartLive: {
      allowed: true,
      summary:
        'Ja – du kannst jederzeit sofort ein neues Projekt anlegen, auch mitten in einer laufenden Aufgabe.',
    },
    beforeYouStart: [
      'Klares Ziel des Vorhabens formulieren (1–2 Sätze für die Projektanweisungen).',
      'Nur die wirklich relevanten Referenzdateien aus OneDrive/SharePoint oder lokalem Upload bündeln.',
      'Vorab prüfen, ob das Thema rein privat bleibt oder künftig gemeinsam im Team bearbeitet wird.',
    ],
    howToUseSteps: [
      {
        title: '1. Projekt anlegen & benennen',
        detail:
          'Wähle einen eindeutigen Namen (z. B. „Q1-Budgetplanung 2027“), damit du zusammengehörige Chats und Outputs später schnell wiederfindest.',
      },
      {
        title: '2. Projektanweisungen hinterlegen',
        detail:
          'Definiere Tonalität, Rolle, Ausgabeformat und No-Gos einmalig im Projekt – Copilot berücksichtigt diese Vorgaben bei weiteren Chats im Projekt.',
      },
      {
        title: '3. Referenzdateien & Outputs sammeln',
        detail:
          'Lege Hintergrunddokumente, Entwürfe und zugehörige Aufgaben im Projekt ab, damit du den Kontext nicht in jedem neuen Chat neu einfügen musst.',
      },
      {
        title: '4. Bei Team-Übergabe gezielt wechseln',
        detail:
          'Sobald andere mitarbeiten sollen, überführe abgestimmte Ergebnisse in eine Copilot Page, einen Copilot Workspace oder eine SharePoint-Seite.',
      },
    ],
    supportedScenariosNote:
      'Ausgelegt für fortlaufende Einzelarbeit. Für gleichzeitige Team-Bearbeitung nicht geeignet.',
    whoCanUse:
      'Jede Person mit berechtigter Microsoft 365 Copilot-Lizenz. Projekte sind standardmäßig privat für die erstellende Person.',
    roleBreakdown: [
      {
        role: 'Ersteller/in (mit M365 Copilot-Lizenz)',
        canDo:
          'Kann Projekte anlegen, Projektanweisungen pflegen, Dateien hinzufügen und zugehörige Chats/Outputs organisieren.',
      },
      {
        role: 'Andere Teammitglieder',
        canDo:
          'Haben keinen automatischen Zugriff auf private Projekte; Ergebnisse müssen bewusst über Pages, Workspaces oder Dateien geteilt werden.',
      },
      {
        role: 'Externe / Gäste',
        canDo:
          'Kein direkter Zugriff auf persönliche Copilot-Projekte.',
      },
    ],
    adminRequirements: [
      'Zugewiesene Microsoft 365 Copilot-Lizenz (Work-IQ-Kontext).',
      'Freigegebener Zugriff auf die Microsoft 365 Copilot App und die zugrunde liegenden OneDrive-/SharePoint-Berechtigungen.',
    ],
    worksStandalone:
      'Ja – Copilot-Projekte funktionieren eigenständig als persönlicher Arbeitsraum ohne zusätzliche Team-Einrichtung.',
    synergies: [
      {
        toolId: 'copilot-chat',
        name: 'Copilot Chat',
        howTheyConnect:
          'Starte Einzelanfragen im Chat und bündele wiederkehrende Themen mit Kontext und Anweisungen dauerhaft in einem Projekt.',
      },
      {
        toolId: 'copilot-pages',
        name: 'Copilot Pages',
        howTheyConnect:
          'Verwandle fertige Projekt-Entwürfe per Klick in eine geteilte Page, wenn du Feedback vom Team brauchst.',
      },
      {
        toolId: 'workspaces',
        name: 'Copilot Workspaces',
        howTheyConnect:
          'Der natürliche nächste Schritt, sobald aus deiner privaten Vorarbeit ein gemeinsamer Team-Arbeitsstrom wird.',
      },
    ],
    boundaryNote:
      'Trennlinie: Copilot-Projekte sind privat für dich allein. Für gemeinsame Teamarbeit sind Copilot Workspaces oder Copilot Pages die richtige Wahl.',
    deepDiveNote:
      'Orientierungshilfe auf Basis der im Explorer verlinkten Microsoft-Dokumentation. Rollout- und Tenant-Abweichungen möglich.',
  },

  notebooks: {
    accessPath:
      'Microsoft 365 Copilot App öffnen → linke Navigation „Notizbücher“ (bzw. je nach Rollout-Stand bereits über „Workspaces“ erreichbar).',
    canStartLive: {
      allowed: true,
      summary:
        'Ja – du kannst ein neues Notizbuch jederzeit erstellen und schrittweise mit Quellen befüllen.',
    },
    beforeYouStart: [
      'Relevante Quellen (Word, PDF, PowerPoint, Links, Besprechungsnotizen) vorab bereitlegen.',
      'Prüfen, ob in eurem Tenant bereits Copilot Workspaces ausgerollt sind – dann für neue Team-Vorhaben direkt dort starten.',
      'Vertraulichkeit der Dateien prüfen, bevor du Inhalte im Team freigibst.',
    ],
    howToUseSteps: [
      {
        title: '1. Quellen kuratieren',
        detail:
          'Füge gezielt die Dokumente und Seiten hinzu, auf denen Copilot seine Antworten verankern soll – weniger, aber hochwertige Quellen liefern präzisere Ergebnisse.',
      },
      {
        title: '2. Fragen streng quellenbezogen stellen',
        detail:
          'Nutze den Notizbuch-Chat für Zusammenfassungen, Vergleiche und Widerspruchsprüfungen über genau diese Quellensammlung.',
      },
      {
        title: '3. Erkenntnisse strukturieren & prüfen',
        detail:
          'Prüfe die zitierten Fundstellen im Originaldokument, bevor du Kernaussagen übernimmst oder weiterteilst.',
      },
    ],
    supportedScenariosNote:
      'Microsoft entwickelt Copilot-Notizbücher aktiv zu Copilot Workspaces weiter; bestehende Inhalte bleiben laut Dokumentation erhalten.',
    whoCanUse:
      'Mitarbeitende mit qualifizierter Copilot- bzw. Copilot-Chat-Lizenz und aktivem OneDrive-/SharePoint-Dienstplan.',
    roleBreakdown: [
      {
        role: 'Ersteller/in',
        canDo:
          'Legt Quellen fest, stellt Fragen auf Basis der Sammlung und verwaltet Freigaben.',
      },
      {
        role: 'Interne Teilnehmende (freigegeben)',
        canDo:
          'Können freigegebene Inhalte einsehen und je nach Freigabe/Rollout mit den hinterlegten Quellen arbeiten.',
      },
      {
        role: 'Externe / Gäste',
        canDo:
          'Abhängig von den externen OneDrive-/SharePoint-Freigaberichtlinien der Organisation.',
      },
    ],
    adminRequirements: [
      'Aktiver OneDrive- und SharePoint-Dienstplan im Microsoft 365-Tenant.',
      'Passende Copilot-Lizenzierung sowie Freigaberichtlinien für die Weiterentwicklung zu Workspaces.',
    ],
    worksStandalone:
      'Ja – nutzbar als fokussierte Quellensammlung für Recherche und Einarbeitung.',
    synergies: [
      {
        toolId: 'workspaces',
        name: 'Copilot Workspaces',
        howTheyConnect:
          'Nachfolger und Weiterentwicklung der Notizbücher mit stärkerem Team-Fokus.',
      },
      {
        toolId: 'researcher',
        name: 'Researcher Agent',
        howTheyConnect:
          'Nutze Researcher für breite Vorab-Recherche und bündele die geprüften Kerndokumente anschließend im Notizbuch.',
      },
      {
        toolId: 'copilot-onenote',
        name: 'Copilot in OneNote',
        howTheyConnect:
          'Für freie persönliche Notizen neben den kuratierten Quelldokumenten.',
      },
    ],
    boundaryNote:
      'Trennlinie: Ein Copilot-Notizbuch ist nicht dasselbe wie klassisches Microsoft OneNote – es ist eine quellengebundene KI-Sammlung, die in Workspaces übergeht.',
    deepDiveNote:
      'Orientierungshilfe auf Basis der im Explorer verlinkten Microsoft-Dokumentation. Rollout- und Tenant-Abweichungen möglich.',
  },

  workspaces: {
    accessPath:
      'Microsoft 365 Copilot App → Bereich „Workspaces“ (je nach Rollout-Stand) → Workspace erstellen oder über einen geteilten Team-Link öffnen.',
    canStartLive: {
      allowed: true,
      summary:
        'Ja – ein Workspace lässt sich sofort anlegen und schrittweise um Dateien, Seiten und Teammitglieder erweitern.',
    },
    beforeYouStart: [
      'Klären, welches Team bzw. welche Projektgruppe Zugriff erhalten soll.',
      'Sicherstellen, dass die eingebundenen SharePoint-/OneDrive-Dateien korrekt berechtigt sind.',
      'Kurze Struktur festlegen (z. B. Ziel, zentrale Quellen, offene Fragen, Entscheidungen).',
    ],
    howToUseSteps: [
      {
        title: '1. Team-Kontext aufbauen',
        detail:
          'Bündele relevante Dateien, Copilot Pages und Besprechungsnotizen an einem gemeinsamen Ort.',
      },
      {
        title: '2. Mit geteiltem Wissen fragen & entwerfen',
        detail:
          'Alle berechtigten Teammitglieder nutzen denselben Kontext, um Briefings, Statusübersichten oder Konzepte weiterzuentwickeln.',
      },
      {
        title: '3. Änderungen & Entscheidungen nachvollziehen',
        detail:
          'Nutze die Aktivitätsübersicht, um den aktuellen Stand im Team transparent zu halten.',
      },
    ],
    supportedScenariosNote:
      'Einzelne Team-Funktionen sind rollout-abhängig und orientieren sich am Tenant-Stand.',
    whoCanUse:
      'Teams mit qualifizierter Copilot-/Copilot-Chat-Lizenz sowie passenden SharePoint-/OneDrive-Zugriffsrechten.',
    roleBreakdown: [
      {
        role: 'Workspace-Ersteller / Eigentümer',
        canDo:
          'Richtet den Raum ein, bindet zentrale Quellen an und steuert die Freigabe für das Team.',
      },
      {
        role: 'Teammitglieder',
        canDo:
          'Arbeiten gemeinsam an Inhalten, Pages und Notizen – jeweils nur auf Dateien, für die sie selbst berechtigt sind.',
      },
      {
        role: 'Externe / Gäste',
        canDo:
          'Nur soweit die externen SharePoint-/OneDrive-Richtlinien des Tenants dies zulassen.',
      },
    ],
    adminRequirements: [
      'Aktive SharePoint- und OneDrive-Dienstpläne.',
      'Eingerichtete Copilot- bzw. Copilot-Chat-Lizenzen und klare Freigabe-/Sensitivity-Label-Richtlinien.',
    ],
    worksStandalone:
      'Ja – Workspaces bündeln Quellen, Pages und Teamarbeit eigenständig in einer Oberfläche.',
    synergies: [
      {
        toolId: 'projects',
        name: 'Copilot-Projekte',
        howTheyConnect:
          'Private Vorarbeiten im Projekt lassen sich nach Klärung in den gemeinsamen Workspace überführen.',
      },
      {
        toolId: 'copilot-pages',
        name: 'Copilot Pages',
        howTheyConnect:
          'Geteilte Pages bilden lebendige Zwischenstände und Entscheidungen direkt im Workspace ab.',
      },
      {
        toolId: 'copilot-sharepoint',
        name: 'Copilot in SharePoint',
        howTheyConnect:
          'Veröffentliche fertige, freigegebene Team-Ergebnisse dauerhaft in einer SharePoint-Wissensseite.',
      },
    ],
    boundaryNote:
      'Trennlinie: Workspaces sind für aktive Team-Zusammenarbeit rund um Quellen und Entwürfe gedacht – kein Ersatz für formale Dokumentenlenkung mit strengen Freigabeworkflows.',
    deepDiveNote:
      'Orientierungshilfe auf Basis der im Explorer verlinkten Microsoft-Dokumentation. Rollout- und Tenant-Abweichungen möglich.',
  },

  cowork: {
    accessPath:
      'Microsoft 365 Copilot App → Cowork / Aufgaben-Bereich (sofern im Tenant freigeschaltet).',
    canStartLive: {
      allowed: true,
      summary:
        'Ja – du kannst eine mehrstufige Aufgabe direkt beauftragen; Cowork legt dir vor kritischen Schritten einen Plan zur Freigabe vor.',
    },
    beforeYouStart: [
      'Zuerst mit unkritischen Test- oder Beispielaufgaben ausprobieren.',
      'Ziel, Zeitrahmen, Empfängerkreis und Grenzen klar benennen.',
      'Prüfen, welche Aktionen (z. B. Mail-Versand, Kalendereinladung) du ausdrücklich selbst freigeben willst.',
    ],
    howToUseSteps: [
      {
        title: '1. Gesamtaufgabe beschreiben',
        detail:
          'Formuliere das gewünschte Endergebnis über Outlook, Teams, Kalender und Dateien hinweg statt einzelner Mini-Prompts.',
      },
      {
        title: '2. Vorgeschlagenen Arbeitsplan prüfen',
        detail:
          'Cowork zerlegt die Aufgabe in Einzelschritte und zeigt transparent, welche Daten und Aktionen geplant sind.',
      },
      {
        title: '3. Sensible Schritte bewusst freigeben',
        detail:
          'Kontrolliere Entwürfe, Empfänger und Termine vor jeder Bestätigung – erst nach deiner Freigabe wird ausgeführt.',
      },
      {
        title: '4. Ergebnis im Postfach/Kalender nachprüfen',
        detail:
          'Vergewissere dich abschließend, dass alle erzeugten Termine, Entwürfe oder Dokumente korrekt abgelegt wurden.',
      },
    ],
    supportedScenariosNote:
      'Rollout-, lizenz- und governance-abhängig; je nach Tarif können nutzungsbasierte Copilot Credits anfallen.',
    whoCanUse:
      'Nur Mitarbeitende in Tenants mit expliziter Freischaltung durch die Unternehmens-IT und berechtigter Copilot-Lizenz.',
    roleBreakdown: [
      {
        role: 'Auftraggebende Person (mit Lizenz)',
        canDo:
          'Beauftragt mehrstufige Workflows ausschließlich im Rahmen der eigenen Berechtigungen und gibt kritische Aktionen frei.',
      },
      {
        role: 'Kollegium / Empfänger',
        canDo:
          'Sehen lediglich die freigegebenen Ergebnisse (z. B. Termineinladung oder E-Mail), nicht den internen Zwischenprozess.',
      },
      {
        role: 'IT-Administration',
        canDo:
          'Steuert Rollout, Agent-Governance, erlaubte Aktionen und Kostenkontingente.',
      },
    ],
    adminRequirements: [
      'Freischaltung durch die Unternehmens-IT im Microsoft 365 Admin Center.',
      'Eingerichtete Agent-Governance- und Berechtigungsrichtlinien sowie ggf. Kontingente für Copilot Credits.',
    ],
    worksStandalone:
      'Ja – wirkt als übergeordneter Orchestrator über deine bestehenden M365-Werkzeuge.',
    synergies: [
      {
        toolId: 'copilot-outlook',
        name: 'Copilot in Outlook',
        howTheyConnect:
          'Für einzelne schnelle Mail-Antworten reicht Outlook; für komplette Termin- und Mail-Pakete übernimmt Cowork.',
      },
      {
        toolId: 'projects',
        name: 'Copilot-Projekte',
        howTheyConnect:
          'Organisiere Cowork-Aufgaben und deren Ergebnisse dauerhaft in einem persönlichen Projekt.',
      },
    ],
    boundaryNote:
      'Trennlinie: Copilot Chat liefert dir Textvorschläge zum Selbstausführen; Cowork plant und führt nach deiner Freigabe mehrstufige Aktionen direkt aus.',
    deepDiveNote:
      'Orientierungshilfe auf Basis der im Explorer verlinkten Microsoft-Dokumentation. Rollout- und Tenant-Abweichungen möglich.',
  },

  'agent-builder': {
    accessPath:
      'Microsoft 365 Copilot App → „Agent erstellen“ (bzw. Agent Builder im Copilot-Chat-Bereich).',
    canStartLive: {
      allowed: true,
      summary:
        'Ja – du kannst einen einfachen No-Code-Agenten in wenigen Minuten anlegen, testen und bei Bedarf sofort einsetzen.',
    },
    beforeYouStart: [
      'Wiederkehrende Aufgabe eindeutig eingrenzen (Input, Erwartung, Zielgruppe).',
      'Saubere, aktuelle Wissensquellen (z. B. SharePoint-Ordner oder Dateien) auswählen.',
      'Testfragen vorbereiten, um Qualität und Grenzen vor dem Teilen zu prüfen.',
    ],
    howToUseSteps: [
      {
        title: '1. Agent per natürlicher Sprache oder Formular starten',
        detail:
          'Beschreibe Aufgabe, Tonalität und gewünschtes Antwortformat – oder trage Name, Beschreibung und Anweisungen direkt manuell ein.',
      },
      {
        title: '2. Wissensquellen gezielt anbinden',
        detail:
          'Wähle nur die Dokumente oder Sites aus, auf die sich der Agent stützen soll, damit Antworten fokussiert bleiben.',
      },
      {
        title: '3. Starter-Prompts & Regeln ergänzen',
        detail:
          'Lege fest, wie der Agent bei fehlenden Informationen reagiert (z. B. nachfragen statt raten).',
      },
      {
        title: '4. Testen & kontrolliert teilen',
        detail:
          'Prüfe mindestens 3–5 reale Beispielfragen inklusive Grenzfall, bevor du den Agenten für Teammitglieder freigibst.',
      },
    ],
    whoCanUse:
      'Fachanwender ohne Programmierkenntnisse mit Microsoft 365 Copilot-Lizenz (oder freigegebener Pay-As-You-Go-Abrechnung).',
    roleBreakdown: [
      {
        role: 'Agent-Ersteller/in',
        canDo:
          'Erstellt, testet, aktualisiert und teilt deklarative Agenten im Rahmen der Unternehmensrichtlinien.',
      },
      {
        role: 'Nutzende eines geteilten Agenten',
        canDo:
          'Können den Agenten nur auf Wissensquellen befragen, für die sie selbst eigene Berechtigungen besitzen.',
      },
      {
        role: 'IT-Administration',
        canDo:
          'Regelt im M365 Admin Center, wer Agenten erstellen, teilen und veröffentlichen darf.',
      },
    ],
    adminRequirements: [
      'Aktivierter Agent Builder im Microsoft 365-Tenant.',
      'Klare Governance-Regeln für das Teilen von Agenten und den Zugriff auf SharePoint-Quellen.',
    ],
    worksStandalone:
      'Ja – fertige Agenten lassen sich direkt im Copilot Chat aufrufen und wiederverwenden.',
    synergies: [
      {
        toolId: 'copilot-studio',
        name: 'Copilot Studio',
        howTheyConnect:
          'Starte schnell im Agent Builder; wechsle erst zu Copilot Studio, wenn externe APIs, Trigger oder komplexe Workflows nötig werden.',
      },
      {
        toolId: 'skills-plugins',
        name: 'Skills & Plugins',
        howTheyConnect:
          'Ergänze wiederkehrende Abläufe durch klare Schritt-für-Schritt-Rezepte und Werkzeuge.',
      },
    ],
    boundaryNote:
      'Trennlinie: Agent Builder ist ideal für schnelle Q&A- und Text-Assistenten auf M365-Wissen. Sobald externe Systeme oder Genehmigungsprozesse angebunden werden, ist Copilot Studio zuständig.',
    deepDiveNote:
      'Orientierungshilfe auf Basis der im Explorer verlinkten Microsoft-Dokumentation. Rollout- und Tenant-Abweichungen möglich.',
  },

  'copilot-studio': {
    accessPath:
      'Browser öffnen → Copilot Studio Portal (Power Platform Umgebung) → passenden Arbeitsbereich/Umgebung auswählen → neuen Agenten erstellen.',
    canStartLive: {
      allowed: false,
      summary:
        'Nein – vor produktiver Nutzung sind Konzeption, Konnektor-Freigaben, systematische Tests und IT-Governance erforderlich.',
    },
    beforeYouStart: [
      'Prüfen, ob nicht ein einfacher Agent im Agent Builder ausreicht.',
      'Ziele, Datenquellen, externe APIs/Konnektoren, Auslöser und Sicherheitsanforderungen dokumentieren.',
      'Mit der IT die passende Umgebung, Lizenzierung (Copilot Credits) und Freigaberichtlinien klären.',
    ],
    howToUseSteps: [
      {
        title: '1. Architektur & Themen entwerfen',
        detail:
          'Definiere Anweisungen, Wissensquellen, Gesprächspfade und konkrete Aktionen/Workflows.',
      },
      {
        title: '2. Werkzeuge & Konnektoren anbinden',
        detail:
          'Verbinde erlaubte Fachsysteme (z. B. Ticketsystem, Datenbank, Genehmigungs-Flow) über freigegebene Konnektoren.',
      },
      {
        title: '3. Systematisch testen',
        detail:
          'Nutze Test-Chats und Bewertungsfälle, um Falschantworten, Berechtigungslücken und Abbruchpfade vor dem Go-live aufzudecken.',
      },
      {
        title: '4. Kontrolliert veröffentlichen & monitoren',
        detail:
          'Veröffentliche erst nach Abnahme und beobachte Nutzung, Fehlerquote und Credit-Verbrauch laufend.',
      },
    ],
    whoCanUse:
      'Power User, Lösungsarchitekt/innen und IT-Teams mit passender Copilot Studio-Lizenz und Maker-Berechtigung.',
    roleBreakdown: [
      {
        role: 'Maker / Entwicklungsteam',
        canDo:
          'Konfiguriert Themen, Flows, Konnektoren, Authentifizierung und Tests in der zugewiesenen Umgebung.',
      },
      {
        role: 'IT-Governance & Security',
        canDo:
          'Genehmigt Konnektoren, DLP-Richtlinien, Datenzugriffe und die Veröffentlichung für Fachabteilungen.',
      },
      {
        role: 'Endanwender/innen',
        canDo:
          'Nutzen den veröffentlichten Agenten über freigegebene Kanäle (z. B. Teams oder Web) ohne eigenen Maker-Zugriff.',
      },
    ],
    adminRequirements: [
      'Copilot Studio Lizenz / Kapazität (Copilot Credits oder Pay-As-You-Go).',
      'Passende Power Platform- / Dataverse-Umgebung und freigegebene DLP-/Konnektor-Richtlinien.',
    ],
    worksStandalone:
      'Ja – Copilot Studio ist eine eigenständige Entwicklungsplattform, kann Agenten aber direkt in Teams und Microsoft 365 bereitstellen.',
    synergies: [
      {
        toolId: 'agent-builder',
        name: 'Agent Builder',
        howTheyConnect:
          'Einfache Anwendungsfälle zuerst als Prototyp im Agent Builder testen und bei wachsender Komplexität nach Copilot Studio heben.',
      },
      {
        toolId: 'copilot-teams',
        name: 'Copilot in Teams',
        howTheyConnect:
          'Veröffentlichte Studio-Agenten lassen sich direkt dort bereitstellen, wo das Team täglich kommuniziert.',
      },
    ],
    boundaryNote:
      'Trennlinie: Überdimensioniert für reine Q&A-Assistenten auf SharePoint-Dokumenten ohne externe Aktionen – dafür ist der Agent Builder schneller und günstiger.',
    deepDiveNote:
      'Orientierungshilfe auf Basis der im Explorer verlinkten Microsoft-Dokumentation. Rollout- und Tenant-Abweichungen möglich.',
  },

  'skills-plugins': {
    accessPath:
      'In unterstützten Microsoft 365 Copilot-Anwendungen oder über den Bereich für Erweiterungen/Plugins (je nach Tenant-Freigabe).',
    canStartLive: {
      allowed: true,
      summary:
        'Ja – einmal freigegebene Skills und Plugins lassen sich direkt bei passenden Aufgaben aufrufen.',
    },
    beforeYouStart: [
      'Wiederkehrenden Prozess in klare, prüfbare Schritte zerlegen.',
      'Prüfen, ob IT/Admin benötigte Plugins im M365 Admin Center zugelassen hat.',
      'Neue Skills grundsätzlich zuerst mit fiktiven Testdaten erproben.',
    ],
    howToUseSteps: [
      {
        title: '1. Standardaufgabe identifizieren',
        detail:
          'Wähle Aufgaben, die im Team häufig identisch ablaufen (z. B. Tabellenformatierung, Qualitäts-Check oder Berichtsmuster).',
      },
      {
        title: '2. Skill oder Plugin auswählen / einbinden',
        detail:
          'Nutze ein freigegebenes Plugin-Paket oder bündele klare Schritt-für-Schritt-Anleitungen als wiederverwendbares Rezept.',
      },
      {
        title: '3. Ausgabe gegen Checkliste prüfen',
        detail:
          'Verlasse dich nicht blind auf die Automatisierung – prüfe Randfälle und halte das Rezept aktuell.',
      },
    ],
    whoCanUse:
      'Mitarbeitende und Power User in unterstützten M365 Copilot-Apps, abhängig von den Admin-Freigaben.',
    roleBreakdown: [
      {
        role: 'Endanwender/innen',
        canDo:
          'Rufen freigegebene Skills/Plugins in ihrer jeweiligen App auf.',
      },
      {
        role: 'Power User / Fachverantwortliche',
        canDo:
          'Standardisieren wiederkehrende Abläufe und dokumentieren Voraussetzungen und Testfälle.',
      },
      {
        role: 'IT-Administration',
        canDo:
          'Prüft Sicherheit, Berechtigungen und gibt Plugins zentral im M365 Admin Center frei.',
      },
    ],
    adminRequirements: [
      'Unterstützte M365 Copilot-Umgebung.',
      'Zentrale Freigabe der gewünschten Plugins/Erweiterungen im Microsoft 365 Admin Center.',
    ],
    worksStandalone:
      'Nein – Skills & Plugins erweitern immer eine bestehende Host-Anwendung (z. B. Excel, PowerPoint, Copilot Chat oder einen Agenten).',
    synergies: [
      {
        toolId: 'agent-builder',
        name: 'Agent Builder',
        howTheyConnect:
          'Verpacke wiederverwendbare Rollenregeln und Spezialwissen als Agent und kombiniere sie mit passenden Skills.',
      },
      {
        toolId: 'copilot-excel',
        name: 'Copilot in Excel',
        howTheyConnect:
          'Besonders nützlich für wiederkehrende Tabellen- und Prüfroutinen.',
      },
    ],
    boundaryNote:
      'Trennlinie: Für einmalige Ad-hoc-Aufgaben lohnt sich kein eigener Skill – dort ist ein direkter Prompt im Chat schneller.',
    deepDiveNote:
      'Orientierungshilfe auf Basis der im Explorer verlinkten Microsoft-Dokumentation. Rollout- und Tenant-Abweichungen möglich.',
  },

  researcher: {
    accessPath:
      'Microsoft 365 Copilot Chat öffnen → Bereich „Agenten“ / Werkzeugauswahl → „Researcher“ auswählen (je nach Rollout-Stand).',
    canStartLive: {
      allowed: true,
      summary:
        'Ja – direkt im Chat wählbar; plane jedoch bewusst etwas mehr Laufzeit für die mehrstufige Tiefenrecherche ein.',
    },
    beforeYouStart: [
      'Konkrete Leitfrage, gewünschten Blickwinkel und Zeitrahmen festlegen.',
      'Entscheiden, ob interne Arbeitsdaten, Webquellen oder beides einbezogen werden sollen.',
      'Erwünschtes Ergebnisformat vorgeben (z. B. Executive Summary, Vergleichstabelle, offene Risiken).',
    ],
    howToUseSteps: [
      {
        title: '1. Forschungsauftrag klar formulieren',
        detail:
          'Stelle keine vage Ein-Wort-Frage, sondern beschreibe Zielgruppe, Zweck und Kriterien für gute Quellen.',
      },
      {
        title: '2. Rückfragen / Plan bestätigen',
        detail:
          'Wenn Researcher Rückfragen zur Eingrenzung stellt, beantworte sie präzise – das verbessert die Berichtsqualität deutlich.',
      },
      {
        title: '3. Quellen & Zitate im Original prüfen',
        detail:
          'Öffne zentrale zitierte Dateien und Weblinks stichprobenartig, bevor du Aussagen in Entscheidungen oder Kundentermine mitnimmst.',
      },
    ],
    whoCanUse:
      'Nutzende mit kostenpflichtiger Microsoft 365 Copilot-Lizenz (inkl. Work-IQ-Kontext), sofern Researcher im Tenant aktiviert ist.',
    roleBreakdown: [
      {
        role: 'Lizenzierte Nutzende',
        canDo:
          'Starten Tiefenrecherchen über Web und eigene berechtigte Arbeitsdaten (Mails, Dateien, Chats).',
      },
      {
        role: 'Kostenlose Copilot-Chat-Basis',
        canDo:
          'Researcher ist nicht Teil der kostenlosen Basisversion.',
      },
      {
        role: 'Datenschutz / Berechtigungen',
        canDo:
          'Es werden ausschließlich interne Quellen einbezogen, auf die die anfragende Person selbst Zugriff hat.',
      },
    ],
    adminRequirements: [
      'Microsoft 365 Copilot-Lizenz und aktivierter Researcher Agent im Tenant.',
      'Richtlinien für Websuche und Arbeitskontext-Zugriff (Work IQ).',
    ],
    worksStandalone:
      'Ja – liefert eigenständig einen strukturierten, belegten Recherchebericht direkt im Chat.',
    synergies: [
      {
        toolId: 'copilot-pages',
        name: 'Copilot Pages',
        howTheyConnect:
          'Speichere den fertigen Recherchebericht als Page, um ihn gemeinsam im Team zu kommentieren und zu ergänzen.',
      },
      {
        toolId: 'copilot-powerpoint',
        name: 'Copilot in PowerPoint',
        howTheyConnect:
          'Verwandle die geprüften Kernaussagen anschließend in eine kompakte Entscheidungspräsentation.',
      },
    ],
    boundaryNote:
      'Trennlinie: Für schnelle 5-Sekunden-Fragen ist der normale Copilot Chat deutlich schneller; Researcher spielt seine Stärke bei mehrstufigen Analysen aus.',
    deepDiveNote:
      'Orientierungshilfe auf Basis der im Explorer verlinkten Microsoft-Dokumentation. Rollout- und Tenant-Abweichungen möglich.',
  },

  analyst: {
    accessPath:
      'Microsoft 365 Copilot Chat öffnen → Bereich „Agenten“ → „Analyst“ auswählen und Tabellen/CSV-Dateien beifügen (rolloutabhängig).',
    canStartLive: {
      allowed: true,
      summary:
        'Ja – lade eine oder mehrere Tabellen hoch und stelle deine Analysefrage direkt im Chat.',
    },
    beforeYouStart: [
      'Auf saubere Spaltenüberschriften, eindeutige Einheiten und Datumsformate achten.',
      'Prüfen, ob die Datenklasse für Copilot freigegeben ist (keine unnötigen personenbezogenen Rohdaten).',
      'Konkrete Geschäftsfrage formulieren (z. B. Trend, Abweichung, Top-5-Treiber).',
    ],
    howToUseSteps: [
      {
        title: '1. Tabellen bereitstellen',
        detail:
          'Füge Excel- oder CSV-Dateien hinzu und beschreibe kurz, was die einzelnen Blätter bzw. Spalten bedeuten.',
      },
      {
        title: '2. Analyse & Berechnungsweg anfordern',
        detail:
          'Lass dir nicht nur das Ergebnis zeigen, sondern auch Annahmen, Berechnungslogik und mögliche Datenlücken auflisten.',
      },
      {
        title: '3. Stichprobe gegenrechnen & visualisieren',
        detail:
          'Kontrolliere Summen und Ausreißer manuell, bevor du Diagramme oder Kennzahlen in Berichte übernimmst.',
      },
    ],
    whoCanUse:
      'Mitarbeitende mit kostenpflichtiger Microsoft 365 Copilot-Lizenz in Tenants mit aktiviertem Analyst Agent.',
    roleBreakdown: [
      {
        role: 'Lizenzierte Nutzende',
        canDo:
          'Führen dateiübergreifende Berechnungen, Trend- und Ausreißeranalysen ohne Programmierkenntnisse aus.',
      },
      {
        role: 'Kostenlose Copilot-Chat-Basis',
        canDo:
          'Analyst ist nicht Teil der kostenlosen Basisversion.',
      },
    ],
    adminRequirements: [
      'Microsoft 365 Copilot-Lizenz und aktivierter Analyst Agent im Tenant.',
      'Einhaltung interner Datenklassifizierungs- und DLP-Richtlinien.',
    ],
    worksStandalone:
      'Ja – wertet hochgeladene Dateien direkt eigenständig im Chat aus.',
    synergies: [
      {
        toolId: 'copilot-excel',
        name: 'Copilot in Excel',
        howTheyConnect:
          'Nutze Excel für laufende Formeln und direkte Bearbeitung einer einzelnen Mappe – Analyst für dateiübergreifende Tiefenanalysen.',
      },
      {
        toolId: 'copilot-powerpoint',
        name: 'Copilot in PowerPoint',
        howTheyConnect:
          'Bereite bestätigte Kennzahlen und Visualisierungen für Management-Folien auf.',
      },
    ],
    boundaryNote:
      'Trennlinie: Kein Ersatz für geprüfte BI-Dashboards (Power BI) oder rechtsverbindliche Finanzabschlüsse – Zahlen stets stichprobenartig gegenprüfen.',
    deepDiveNote:
      'Orientierungshilfe auf Basis der im Explorer verlinkten Microsoft-Dokumentation. Rollout- und Tenant-Abweichungen möglich.',
  },

  'copilot-pages': {
    accessPath:
      'Im Copilot Chat unter einer Antwort auf „Auf Seite bearbeiten“ klicken – die lebendige Copilot Page öffnet sich direkt neben dem Chat.',
    canStartLive: {
      allowed: true,
      summary:
        'Ja – jede passende Chat-Antwort lässt sich mit einem Klick live in eine dauerhafte, teilbare Page verwandeln.',
    },
    beforeYouStart: [
      'Zuerst im Chat eine brauchbare Struktur oder Rohfassung erzeugen.',
      'Vor dem Teilen prüfen, ob der Speicherort (OneDrive/SharePoint) und die Freigaberechte für die Zielgruppe passen.',
    ],
    howToUseSteps: [
      {
        title: '1. Antwort auf eine Page überführen',
        detail:
          'Klicke unter einer Copilot-Antwort auf „Auf Seite bearbeiten“, damit der Inhalt dauerhaft neben dem Chat editierbar bleibt.',
      },
      {
        title: '2. Inhalte direkt im Team weiterentwickeln',
        detail:
          'Teile den Link zur Page mit Kollegium; alle Berechtigten können gleichzeitig ergänzen, kürzen und kommentieren.',
      },
      {
        title: '3. Weiteren Chat-Output anhängen',
        detail:
          'Ergänze zusätzliche Abschnitte aus demselben Chat nahtlos in die bestehende Seite statt Copy-Paste zu betreiben.',
      },
      {
        title: '4. Bei Finalisierung sauber ablegen',
        detail:
          'Überführe abgestimmte Dokumente bei Bedarf in Word oder SharePoint, wenn formale Versionierung nötig ist.',
      },
    ],
    whoCanUse:
      'Alle Microsoft 365 Copilot- und berechtigten Copilot-Chat-Nutzenden (mit aktiviertem SharePoint-/OneDrive-Speicher).',
    roleBreakdown: [
      {
        role: 'Ersteller/in',
        canDo:
          'Erstellt die Page, bearbeitet Inhalte direkt und steuert, wer den Link öffnen oder mitbearbeiten darf.',
      },
      {
        role: 'Eingeladene Teammitglieder',
        canDo:
          'Bearbeiten in Echtzeit gemeinsam mit – oft auch ohne eigene M365 Copilot-Lizenz (je nach Loop-/SharePoint-Berechtigung).',
      },
      {
        role: 'Externe / Gäste',
        canDo:
          'Nur gemäß externer Freigaberichtlinien des Tenants.',
      },
    ],
    adminRequirements: [
      'Aktivierte Loop-/Copilot-Pages-Funktion im Tenant.',
      'OneDrive-/SharePoint-Speicherplatz und passende Freigabe-Policies.',
    ],
    worksStandalone:
      'Ja – nach der Erstellung bleibt die Page als eigenständige, geteilte Arbeitsseite nutzbar.',
    synergies: [
      {
        toolId: 'copilot-chat',
        name: 'Copilot Chat',
        howTheyConnect:
          'Ideen im Chat entwickeln und mit einem Klick in eine dauerhafte Page überführen.',
      },
      {
        toolId: 'workspaces',
        name: 'Copilot Workspaces',
        howTheyConnect:
          'Bündele mehrere zusammengehörige Pages dauerhaft in einem Team-Workspace.',
      },
      {
        toolId: 'copilot-word',
        name: 'Copilot in Word',
        howTheyConnect:
          'Nutze Pages für schnelle Abstimmung und Word für finale, streng versionierte Dokumente.',
      },
    ],
    boundaryNote:
      'Trennlinie: Pages sind eine agile Team-Leinwand – kein Ersatz für formal versionierte Verträge oder finale Kundenangebote.',
    deepDiveNote:
      'Orientierungshilfe auf Basis der im Explorer verlinkten Microsoft-Dokumentation. Rollout- und Tenant-Abweichungen möglich.',
  },

  'copilot-chat': {
    accessPath:
      'Microsoft 365 Copilot App (Web, Desktop, Teams oder Edge) öffnen → Standardansicht „Chat“ → bei verfügbarer Lizenz zwischen „Arbeit“ (Work) und „Web“ wählen.',
    canStartLive: {
      allowed: true,
      summary:
        'Ja – der schnellste Soforteinstieg für alle Alltagsfragen, Zusammenfassungen und Entwürfe.',
    },
    beforeYouStart: [
      'Kurz prüfen, ob du im richtigen Modus bist („Web“ für öffentliche Infos, „Arbeit“ für interne M365-Dateien/Mails).',
      'Sensible oder personenbezogene Daten nur im Rahmen der Unternehmensfreigabe (Enterprise Data Protection) verarbeiten.',
    ],
    howToUseSteps: [
      {
        title: '1. Ziel, Kontext und Format nennen',
        detail:
          'Beschreibe kurz: Was soll entstehen, für wen ist es gedacht und wie soll es aufgebaut sein (z. B. Tabelle, Bulletpoints, Mail-Entwurf)?',
      },
      {
        title: '2. Dateien oder Personen referenzieren',
        detail:
          'Nutze Datei-Uploads oder (mit Work-IQ-Lizenz) Verweise auf freigegebene Dokumente, Mails und Meetings.',
      },
      {
        title: '3. Quellen prüfen & nachschärfen',
        detail:
          'Verifiziere genannte Quellen und verfeinere das Ergebnis im Dialog („kürzer“, „sachlicher“, „als Checkliste“).',
      },
    ],
    whoCanUse:
      'Alle Mitarbeitenden in der Chat-Basisversion (mit Enterprise Data Protection); volles Work-Grounding erfordert die M365 Copilot-Lizenz.',
    roleBreakdown: [
      {
        role: 'Copilot-Chat-Basis (ohne Add-on)',
        canDo:
          'Web-Recherche, Umformulierungen, Textentwürfe und Analyse hochgeladener Einzeldateien unter Enterprise Data Protection.',
      },
      {
        role: 'M365 Copilot (mit Add-on-Lizenz)',
        canDo:
          'Zusätzlich Work-Grounding über deine berechtigten Mails, Chats, Kalender, Dateien und Meetings.',
      },
    ],
    adminRequirements: [
      'Aktivierte Microsoft 365 Copilot App im Tenant.',
      'Für Work-Grounding: zugewiesene Microsoft 365 Copilot-Lizenzen.',
    ],
    worksStandalone:
      'Ja – die zentrale, eigenständige Einstiegsoberfläche für die gesamte Copilot-Welt.',
    synergies: [
      {
        toolId: 'copilot-pages',
        name: 'Copilot Pages',
        howTheyConnect:
          'Überführe wertvolle Antworten direkt in eine teilbare Page.',
      },
      {
        toolId: 'projects',
        name: 'Copilot-Projekte',
        howTheyConnect:
          'Sammle wiederkehrende Chats zu einem Thema dauerhaft in einem Projekt.',
      },
      {
        toolId: 'researcher',
        name: 'Researcher Agent',
        howTheyConnect:
          'Wechsle für mehrstufige Hintergrundberichte direkt aus dem Chat zu Researcher.',
      },
    ],
    boundaryNote:
      'Trennlinie: Ideal für schnelle Einzelanfragen. Für dauerhafte Quellenbindung oder Teamarbeit sind Projekte, Notizbücher oder Workspaces besser geeignet.',
    deepDiveNote:
      'Orientierungshilfe auf Basis der im Explorer verlinkten Microsoft-Dokumentation. Rollout- und Tenant-Abweichungen möglich.',
  },

  'copilot-word': {
    accessPath:
      'Word (Web oder Desktop) öffnen → Copilot-Symbol im Menüband „Start“ (Seitenleiste) oder Inline-Symbol direkt links neben einem Absatz anklicken.',
    canStartLive: {
      allowed: true,
      summary:
        'Ja – direkt im geöffneten Dokument nutzbar, sowohl für einen ersten Rohentwurf als auch zum Überarbeiten.',
    },
    beforeYouStart: [
      'Dokument in OneDrive oder SharePoint speichern, wenn du auf andere Dateien verweisen willst.',
      'Kernaussagen, Zielgruppe und gewünschten Umfang (z. B. 1 Seite, 5 Abschnitte) vorab notieren.',
    ],
    howToUseSteps: [
      {
        title: '1. Entwurf erzeugen oder Datei referenzieren',
        detail:
          'Starte mit einem klaren Auftrag (z. B. „Erstelle ein Konzept auf Basis von /Datei.docx“) statt einer leeren Seite.',
      },
      {
        title: '2. Markierten Text gezielt überarbeiten',
        detail:
          'Markiere einen Absatz und lasse ihn umschreiben, kürzen, klarer strukturieren oder in eine Tabelle umwandeln.',
      },
      {
        title: '3. Zusammenfassen & gegenprüfen',
        detail:
          'Prüfe Fakten, Zahlen, Eigennamen und Quellen im Original – Copilot kann fehlende Details plausibel hinzudichten.',
      },
    ],
    whoCanUse:
      'Mitarbeitende mit Microsoft 365 Copilot-Lizenz.',
    roleBreakdown: [
      {
        role: 'Lizenzierte Autor/innen',
        canDo:
          'Nutzen Entwerfen, Umschreiben, Zusammenfassen und Dateireferenzen direkt in Word.',
      },
      {
        role: 'Prüfende ohne Lizenz',
        canDo:
          'Können das Dokument ganz normal lesen, kommentieren und manuell überarbeiten.',
      },
    ],
    adminRequirements: [
      'Zugewiesene Microsoft 365 Copilot-Lizenz.',
      'Freigegebene OneDrive-/SharePoint-Speicherung für Dateireferenzen.',
    ],
    worksStandalone:
      'Ja – arbeitet eigenständig direkt im Dokument.',
    synergies: [
      {
        toolId: 'copilot-powerpoint',
        name: 'Copilot in PowerPoint',
        howTheyConnect:
          'Erstelle aus einem fertigen Word-Konzept direkt einen ersten Foliensatz in PowerPoint.',
      },
      {
        toolId: 'copilot-pages',
        name: 'Copilot Pages',
        howTheyConnect:
          'Nutze Pages für schnelle Team-Vorabstimmung und Word für die finale, formatierte Fassung.',
      },
    ],
    boundaryNote:
      'Trennlinie: Für quellenstrikte Recherche über viele Dokumente sind Notizbuch, Workspace oder Researcher geeigneter als Word.',
    deepDiveNote:
      'Orientierungshilfe auf Basis der im Explorer verlinkten Microsoft-Dokumentation. Rollout- und Tenant-Abweichungen möglich.',
  },

  'copilot-excel': {
    accessPath:
      'Excel (Web oder Desktop) öffnen → Datei in OneDrive/SharePoint mit aktiviertem AutoSave → Copilot-Symbol im Menüband „Start“.',
    canStartLive: {
      allowed: true,
      summary:
        'Ja – sobald die Daten als Excel-Tabelle formatiert sind und AutoSave aktiv ist.',
    },
    beforeYouStart: [
      'Datenbereich über „Als Tabelle formatieren“ (Strg+T) strukturieren.',
      'Klare, eindeutige Spaltenüberschriften ohne verbundene Zellen verwenden.',
      'AutoSave einschalten (Datei in OneDrive oder SharePoint gespeichert).',
    ],
    howToUseSteps: [
      {
        title: '1. Struktur & Formeln vorschlagen lassen',
        detail:
          'Bitte Copilot um eine Formel für eine neue Spalte (z. B. Prozentabweichung Plan/Ist) und lass dir die Formel erklären.',
      },
      {
        title: '2. Auffälligkeiten & Sortierung prüfen',
        detail:
          'Nutze bedingte Formatierung, Filter oder schnelle Zusammenfassungen, um Ausreißer sofort sichtbar zu machen.',
      },
      {
        title: '3. Zahlen stichprobenartig gegenrechnen',
        detail:
          'Kontrolliere jede Formel, Summe und Filterung manuell, bevor du die Tabelle weiterreichst.',
      },
    ],
    whoCanUse:
      'Mitarbeitende mit Microsoft 365 Copilot-Lizenz.',
    roleBreakdown: [
      {
        role: 'Lizenzierte Nutzende',
        canDo:
          'Erhalten Formel-, Formatierungs- und Analysevorschläge direkt in der geöffneten Arbeitsmappe.',
      },
      {
        role: 'Kollegium ohne Lizenz',
        canDo:
          'Sieht und bearbeitet die erzeugten Tabellen und Standard-Excel-Formeln ganz normal.',
      },
    ],
    adminRequirements: [
      'Zugewiesene Microsoft 365 Copilot-Lizenz.',
      'OneDrive-/SharePoint-Speicher mit AutoSave.',
    ],
    worksStandalone:
      'Ja – arbeitet direkt auf der geöffneten Excel-Tabelle.',
    synergies: [
      {
        toolId: 'analyst',
        name: 'Analyst Agent',
        howTheyConnect:
          'Für dateiübergreifende Auswertungen, große CSV-Strecken oder tiefere Analysen über mehrere Mappen.',
      },
      {
        toolId: 'copilot-powerpoint',
        name: 'Copilot in PowerPoint',
        howTheyConnect:
          'Ergebnisse und Diagramme in eine Entscheidungspräsentation übernehmen.',
      },
    ],
    boundaryNote:
      'Trennlinie: Excel Copilot glänzt innerhalb *einer* formatierten Arbeitsmappe; für mehrere unstrukturierte Dateien ist der Analyst Agent oft besser.',
    deepDiveNote:
      'Orientierungshilfe auf Basis der im Explorer verlinkten Microsoft-Dokumentation. Rollout- und Tenant-Abweichungen möglich.',
  },

  'copilot-powerpoint': {
    accessPath:
      'PowerPoint (Web oder Desktop) öffnen → Firmen-Master/Template laden → Copilot-Symbol im Menüband „Start“.',
    canStartLive: {
      allowed: true,
      summary:
        'Ja – sowohl zum Erstellen einer neuen Rohpräsentation aus einem Dokument als auch zum Verdichten bestehender Folien.',
    },
    beforeYouStart: [
      'Immer direkt im offiziellen Firmen-Template (Folienmaster) starten.',
      'Falls du eine Datei umwandeln willst: Word-Konzept sauber mit Überschriften gliedern und in OneDrive/SharePoint ablegen.',
    ],
    howToUseSteps: [
      {
        title: '1. Folienstruktur aus Quelle erzeugen',
        detail:
          'Wähle „Präsentation aus Datei erstellen“ und verweise auf dein gegliedertes Word-Dokument.',
      },
      {
        title: '2. Folien verdichten & Sprechernotizen ergänzen',
        detail:
          'Kürze textlastige Folien auf klare Kernaussagen und lass dir passende Sprechernotizen vorschlagen.',
      },
      {
        title: '3. Design, Zahlen & Aussagen abnehmen',
        detail:
          'Prüfe Layout-Abstände, Markentreue und jede Zahl sorgfältig vor dem Vortrag.',
      },
    ],
    whoCanUse:
      'Mitarbeitende mit Microsoft 365 Copilot-Lizenz.',
    roleBreakdown: [
      {
        role: 'Lizenzierte Ersteller/innen',
        canDo:
          'Erstellen Folienentwürfe, Zusammenfassungen und Sprechernotizen direkt in PowerPoint.',
      },
      {
        role: 'Team ohne Lizenz',
        canDo:
          'Bearbeitet, präsentiert und kommentiert den entstandenen Foliensatz ganz regulär.',
      },
    ],
    adminRequirements: [
      'Zugewiesene Microsoft 365 Copilot-Lizenz.',
      'Zugriff auf OneDrive/SharePoint für Dateireferenzen.',
    ],
    worksStandalone:
      'Ja – funktioniert eigenständig direkt in PowerPoint.',
    synergies: [
      {
        toolId: 'copilot-word',
        name: 'Copilot in Word',
        howTheyConnect:
          'Gut gegliederte Word-Konzepte sind die beste Basis für hochwertige PowerPoint-Entwürfe.',
      },
      {
        toolId: 'researcher',
        name: 'Researcher Agent',
        howTheyConnect:
          'Faktenbasis zuerst recherchieren und prüfen, dann gezielt visualisieren.',
      },
    ],
    boundaryNote:
      'Trennlinie: Für reine Textentwürfe sind Word oder Copilot Chat schneller; für anspruchsvolle Infografiken bleiben Design-Werkzeuge nötig.',
    deepDiveNote:
      'Orientierungshilfe auf Basis der im Explorer verlinkten Microsoft-Dokumentation. Rollout- und Tenant-Abweichungen möglich.',
  },

  'copilot-outlook': {
    accessPath:
      'Outlook (neues Outlook / Web / Desktop) öffnen → lange Mail-Konversation anklicken → „Zusammenfassen“ über der Mail oder Copilot-Symbol beim Antworten.',
    canStartLive: {
      allowed: true,
      summary:
        'Ja – sofort im Postfach bei einzelnen Threads, Antwortentwürfen und Terminvorbereitungen.',
    },
    beforeYouStart: [
      'Sicherstellen, dass du das neue Outlook oder Outlook im Web nutzt.',
      'Bei Entwürfen Tonfall (z. B. sachlich, freundlich, knapp) und gewünschte Länge kurz vorgeben.',
    ],
    howToUseSteps: [
      {
        title: '1. Lange Threads in Sekunden erfassen',
        detail:
          'Nutze „Zusammenfassen“ bei verschachtelten Mail-Verläufen, um Kernaussagen, offene Fragen und Zusagen herauszuziehen.',
      },
      {
        title: '2. Antwortentwurf erstellen & nachschärfen',
        detail:
          'Lass dir einen ersten Entwurf vorschlagen und prüfe Fakten, Empfängerfeld (An/CC) und Zusagen vor dem Absenden.',
      },
      {
        title: '3. Coaching & Klarheit prüfen',
        detail:
          'Lass dir bei wichtigen Nachrichten Feedback zu Tonfall, Verständlichkeit und Wirkung geben.',
      },
    ],
    whoCanUse:
      'Mitarbeitende mit Microsoft 365 Copilot-Lizenz; Copilot sieht ausschließlich Postfächer und Kalender, auf die du selbst berechtigt bist.',
    roleBreakdown: [
      {
        role: 'Lizenzierte Postfach-Inhaber/innen',
        canDo:
          'Fassen Threads zusammen, erstellen Entwürfe und suchen offene Zusagen im eigenen berechtigten Postfach.',
      },
      {
        role: 'Externe / Mail-Empfänger',
        canDo:
          'Sehen niemals deinen Copilot-Dialog – nur die von dir geprüfte und abgesendete Nachricht.',
      },
    ],
    adminRequirements: [
      'Zugewiesene Microsoft 365 Copilot-Lizenz.',
      'Unterstützter Outlook-Client (neues Outlook / Web / Desktop).',
    ],
    worksStandalone:
      'Ja – wirkt direkt in deinem Postfach und Kalender.',
    synergies: [
      {
        toolId: 'copilot-teams',
        name: 'Copilot in Teams',
        howTheyConnect:
          'Kombiniere offene Mail-Zusagen aus Outlook mit Meeting-Entscheidungen aus Teams.',
      },
      {
        toolId: 'cowork',
        name: 'Copilot Cowork',
        howTheyConnect:
          'Für komplexe, mehrstufige Termin- und Mail-Abläufe über mehrere Apps hinweg.',
      },
    ],
    boundaryNote:
      'Trennlinie: Entwürfe nie ungeprüft absenden! Für app-übergreifende Planung mit mehreren Ausführungsschritten ist Cowork die bessere Wahl.',
    deepDiveNote:
      'Orientierungshilfe auf Basis der im Explorer verlinkten Microsoft-Dokumentation. Rollout- und Tenant-Abweichungen möglich.',
  },

  'copilot-teams': {
    accessPath:
      'Microsoft Teams öffnen → im laufenden oder vergangenen Meeting auf das „Copilot“-Symbol oben rechts klicken (oder in Chats/Kanälen).',
    canStartLive: {
      allowed: true,
      summary:
        'Ja – direkt während eines Meetings (sofern Transkription aktiv ist) sowie nachträglich im Meeting-Rückblick.',
    },
    beforeYouStart: [
      'In den Besprechungsoptionen prüfen, ob Transkription bzw. Aufzeichnung erlaubt ist.',
      'Teilnehmende transparent über die laufende Transkription informieren.',
    ],
    howToUseSteps: [
      {
        title: '1. Während des Meetings privat nachfragen',
        detail:
          'Stelle Copilot private Fragen („Was wurde in den ersten 15 Minuten beschlossen?“) – andere sehen weder Frage noch Antwort.',
      },
      {
        title: '2. Nach dem Meeting gezielt zusammenfassen',
        detail:
          'Nutze den Copilot-Bereich im Meeting-Rückblick für offene Punkte, Meinungsbilder und Aufgabenlisten.',
      },
      {
        title: '3. Chat-Threads schnell aufholen',
        detail:
          'Lass dir lange Gruppen- oder Kanalchats der letzten Tage strukturiert zusammenfassen.',
      },
    ],
    whoCanUse:
      'Mitarbeitende mit Microsoft 365 Copilot-Lizenz; abhängig von den Teams-Besprechungsrichtlinien des Tenants.',
    roleBreakdown: [
      {
        role: 'Organisator / Moderation',
        canDo:
          'Steuert in den Besprechungsoptionen, ob Copilot/Transkription nur während oder auch nach dem Termin erlaubt ist.',
      },
      {
        role: 'Interne Teilnehmende mit Lizenz',
        canDo:
          'Können privat Fragen zum Transkript und Chat stellen – unsichtbar für andere.',
      },
      {
        role: 'Externe / Gäste',
        canDo:
          'Kein automatischer Zugriff auf interne Copilot-Funktionen des Host-Tenants.',
      },
    ],
    adminRequirements: [
      'Microsoft 365 Copilot-Lizenz.',
      'In den Teams-Meeting-Richtlinien aktivierte Transkription und Copilot-Einstellungen.',
    ],
    worksStandalone:
      'Ja – beantwortet dir Fragen und fasst Meetings/Chats direkt eigenständig in Teams zusammen.',
    synergies: [
      {
        toolId: 'facilitator-loop',
        name: 'Facilitator & Loop',
        howTheyConnect:
          'Facilitator moderiert sichtbar für alle (Agenda, Zeitstrahl, Live-Notizen); Copilot in Teams ist dein privater Assistent daneben.',
      },
      {
        toolId: 'copilot-planner',
        name: 'Copilot in Planner',
        howTheyConnect:
          'Überführe bestätigte Aufgaben aus dem Meeting-Rückblick direkt in einen verfolgbaren Teamplan.',
      },
    ],
    boundaryNote:
      'Trennlinie: Copilot in Teams arbeitet privat für dich auf Basis von Transkript/Chat. Für ein gemeinsames Live-Protokoll im Termin ist Facilitator & Loop zuständig.',
    deepDiveNote:
      'Orientierungshilfe auf Basis der im Explorer verlinkten Microsoft-Dokumentation. Rollout- und Tenant-Abweichungen möglich.',
  },

  'copilot-loop': {
    accessPath:
      'Microsoft Loop App öffnen (loop.cloud.microsoft) oder direkt über eine Loop-Komponente in Teams/Outlook → „/“ tippen oder Copilot-Symbol öffnen.',
    canStartLive: {
      allowed: true,
      summary:
        'Ja – direkt in jeder gemeinsamen Loop-Seite oder -Komponente aufrufen, um Inhalte zu gliedern oder fortzuschreiben.',
    },
    beforeYouStart: [
      'Loop-Arbeitsbereich oder gemeinsame Seite mit den gewünschten Teammitgliedern teilen.',
      'Kurz festlegen, wofür die Seite dient (z. B. Meeting-Agenda, Ideenboard, Checkliste).',
    ],
    howToUseSteps: [
      {
        title: '1. Seite gemeinsam aufsetzen',
        detail:
          'Starte mit einer kurzen Struktur (Ziel, Themen, Entscheidungen, offene Aufgaben) – Copilot kann einen Vorschlag entwerfen.',
      },
      {
        title: '2. Inhalte live umformulieren & verdichten',
        detail:
          'Nutze Copilot direkt in der laufenden Seite, um lange Notizblöcke in klare Zusammenfassungen oder Tabellen zu verwandeln.',
      },
      {
        title: '3. Komponenten synchron einbetten',
        detail:
          'Teile einzelne Bausteine (z. B. Aufgabenliste) in Teams-Chats oder Mails – Änderungen bleiben überall synchron.',
      },
    ],
    whoCanUse:
      'Loop selbst läuft über den normalen M365-Dienstplan; Copilot-KI-Funktionen in Loop benötigen eine berechtigte Lizenz und Tenant-Freigabe.',
    roleBreakdown: [
      {
        role: 'Mitbearbeitende (mit Copilot-Lizenz)',
        canDo:
          'Können KI-Entwürfe, Zusammenfassungen und Umstrukturierungen direkt auf der Seite auslösen.',
      },
      {
        role: 'Mitbearbeitende (ohne Copilot-Lizenz)',
        canDo:
          'Können die Seite in Echtzeit gemeinsam lesen, kommentieren und manuell bearbeiten.',
      },
      {
        role: 'Externe / Gäste',
        canDo:
          'Abhängig von den externen Loop- und SharePoint-Freigaberichtlinien der Organisation.',
      },
    ],
    adminRequirements: [
      'Im Tenant aktivierte Loop-Umgebungen (Loop experiences).',
      'Copilot-Lizenz für KI-Funktionen innerhalb von Loop.',
    ],
    worksStandalone:
      'Ja – Loop funktioniert vollständig unabhängig ohne Facilitator und ohne Copilot-Lizenz für klassische Echtzeit-Zusammenarbeit.',
    synergies: [
      {
        toolId: 'facilitator-loop',
        name: 'Facilitator & Loop',
        howTheyConnect:
          'Loop liefert die gemeinsame Live-Notizfläche, die Facilitator während geplanter Teams-Meetings automatisch mitbefüllt.',
      },
      {
        toolId: 'copilot-onenote',
        name: 'Copilot in OneNote',
        howTheyConnect:
          'Persönliche Rohentwürfe in OneNote sammeln, abgestimmte Team-Inhalte in Loop pflegen.',
      },
    ],
    boundaryNote:
      'Trennlinie: Loop ist für agile, lebendige Team-Seiten gedacht – für dauerhafte, kuratierte Wissensportale ist SharePoint die bessere Wahl.',
    deepDiveNote:
      'Orientierungshilfe auf Basis der im Explorer verlinkten Microsoft-Dokumentation. Rollout- und Tenant-Abweichungen möglich.',
  },

  'copilot-sharepoint': {
    accessPath:
      'Gewünschte SharePoint-Site öffnen → Copilot-Symbol (Seitenleiste) bzw. beim Erstellen/Bearbeiten einer SharePoint-Seite direkt im Editor.',
    canStartLive: {
      allowed: true,
      summary:
        'Ja – direkt beim Lesen von Site-Inhalten oder beim Entwerfen neuer Intranet- und Teamseiten.',
    },
    beforeYouStart: [
      'Sicherstellen, dass veraltete Dateien archiviert oder eindeutig benannt sind (Qualität hängt von der Informationspflege ab).',
      'Zielgruppe und Freigabebereich der Seite vor der Veröffentlichung klären.',
    ],
    howToUseSteps: [
      {
        title: '1. Site-Wissen zusammenfassen',
        detail:
          'Frage Copilot auf einer berechtigten Site nach Kernaussagen, Richtlinien oder Unterschieden zwischen Dokumenten.',
      },
      {
        title: '2. Neue Seite per Vorlage entwerfen',
        detail:
          'Lass dir eine strukturierte Team- oder News-Seite aus vorhandenen Dateien vorschlagen.',
      },
      {
        title: '3. Fachlich prüfen & bewusst veröffentlichen',
        detail:
          'Redaktionelle Abnahme, Quellenprüfung und das eigentliche Veröffentlichen bleiben menschliche Verantwortung.',
      },
    ],
    whoCanUse:
      'Mitarbeitende mit Microsoft 365 Copilot-Lizenz; Copilot beachtet die bestehenden SharePoint-Berechtigungen strikt.',
    roleBreakdown: [
      {
        role: 'Site-Eigentümer / Redaktion',
        canDo:
          'Entwerfen und strukturieren neue Seiten mit Copilot und geben Inhalte nach Prüfung frei.',
      },
      {
        role: 'Lesende mit Lizenz',
        canDo:
          'Können ausschließlich Inhalte zusammenfassen, auf die sie selbst Lesezugriff besitzen.',
      },
      {
        role: 'IT / Wissensgovernance',
        canDo:
          'Pflegt Berechtigungsstruktur, Aufbewahrung und Oversharing-Schutz.',
      },
    ],
    adminRequirements: [
      'Microsoft 365 Copilot-Lizenz und SharePoint-Dienstplan.',
      'Saubere Berechtigungshygiene (Oversharing vermeiden).',
    ],
    worksStandalone:
      'Ja – wirkt direkt im Kontext der jeweiligen SharePoint-Site.',
    synergies: [
      {
        toolId: 'workspaces',
        name: 'Copilot Workspaces',
        howTheyConnect:
          'Veröffentliche abgestimmte Workspace-Ergebnisse dauerhaft in einer kuratierten SharePoint-Site.',
      },
      {
        toolId: 'agent-builder',
        name: 'Agent Builder',
        howTheyConnect:
          'Eine gepflegte SharePoint-Site ist die ideale Wissensquelle für einen Team-Agenten.',
      },
    ],
    boundaryNote:
      'Trennlinie: SharePoint steht für dauerhafte, strukturierte Wissensablage und Intranet-Seiten – für schnelle Einzelentwürfe sind Word oder Chat flotter.',
    deepDiveNote:
      'Orientierungshilfe auf Basis der im Explorer verlinkten Microsoft-Dokumentation. Rollout- und Tenant-Abweichungen möglich.',
  },

  'copilot-onenote': {
    accessPath:
      'OneNote (Web oder Desktop) öffnen → gewünschte Notizseite auswählen → Copilot-Symbol im Menüband „Start“.',
    canStartLive: {
      allowed: true,
      summary:
        'Ja – jederzeit direkt auf jeder geöffneten Notizseite nutzbar.',
    },
    beforeYouStart: [
      'Notizen grob mit Überschriften oder Stichpunkten sammeln – auch unordentliche Stichworte sind ein guter Start.',
      'Bei geteilten Notizbüchern kurz prüfen, wer Zugriff auf die Seite hat.',
    ],
    howToUseSteps: [
      {
        title: '1. Rohnotizen gliedern & verdichten',
        detail:
          'Lass Copilot lange Seiten mit Gesprächsnotizen in übersichtliche Abschnitte und Kernaussagen zusammenfassen.',
      },
      {
        title: '2. Nächste Schritte ableiten',
        detail:
          'Erzeuge automatisch eine Aufgabenliste aus deinen Stichpunkten und prüfe Fälligkeiten manuell.',
      },
      {
        title: '3. Weiterverwendbare Entwürfe bauen',
        detail:
          'Formuliere aus persönlichen Notizen eine sachliche E-Mail oder eine kurze Team-Update-Nachricht.',
      },
    ],
    whoCanUse:
      'Mitarbeitende mit Microsoft 365 Copilot-Lizenz; OneNote selbst ist Teil des regulären M365-Dienstplans.',
    roleBreakdown: [
      {
        role: 'Notizbuch-Inhaber/in (mit Lizenz)',
        canDo:
          'Strukturiert, fasst zusammen und wandelt eigene oder freigegebene Seiten um.',
      },
      {
        role: 'Andere Lesende / Schreibende',
        canDo:
          'Sehen die erzeugten Textstrukturierungen ganz normal in OneNote.',
      },
    ],
    adminRequirements: [
      'Microsoft 365 Copilot-Lizenz und aktueller OneNote-Client.',
    ],
    worksStandalone:
      'Ja – ideal als ruhiges, persönliches Notizbuch ohne Team-Zwang.',
    synergies: [
      {
        toolId: 'facilitator-loop',
        name: 'Facilitator & Loop',
        howTheyConnect:
          'Eigene Gedanken getrennt in OneNote sammeln, das offizielle gemeinsame Team-Protokoll in Loop.',
      },
      {
        toolId: 'copilot-planner',
        name: 'Copilot in Planner',
        howTheyConnect:
          'Abgeleitete Projekt-To-dos in Planner sauber nachverfolgen.',
      },
    ],
    boundaryNote:
      'Trennlinie: OneNote ist stark für persönliche Wissensspeicher; für gleichzeitige Echtzeit-Zusammenarbeit an Team-Agenden ist Loop besser.',
    deepDiveNote:
      'Orientierungshilfe auf Basis der im Explorer verlinkten Microsoft-Dokumentation. Rollout- und Tenant-Abweichungen möglich.',
  },

  'copilot-planner': {
    accessPath:
      'Microsoft Planner (Web oder in Teams) öffnen → Projektplan aufrufen → Copilot-Symbol oben rechts in der Plan-Ansicht.',
    canStartLive: {
      allowed: true,
      summary:
        'Ja – direkt in einem bestehenden Plan oder beim Aufsetzen einer neuen Aufgabenstruktur.',
    },
    beforeYouStart: [
      'Projektziel, grobe Phasen/Buckets und wichtige Meilensteine kurz beschreiben.',
      'Vorab prüfen, ob in eurem Tarif der erweiterte Project Manager Agent freigeschaltet ist.',
    ],
    howToUseSteps: [
      {
        title: '1. Aufgabenstruktur & Buckets entwerfen',
        detail:
          'Lass dir aus Kickoff-Notizen oder einem kurzen Zieltext einen ersten Strukturvorschlag mit Aufgaben erstellen.',
      },
      {
        title: '2. Verantwortliche & Fristen prüfen',
        detail:
          'Kontrolliere alle vorgeschlagenen Abhängigkeiten, Zeitschätzungen und Zuständigkeiten fachlich, bevor du Aufgaben zuweist.',
      },
      {
        title: '3. Statusbericht abrufen',
        detail:
          'Frage Copilot nach überfälligen Punkten, Engpässen oder einer kompakten Zusammenfassung für das nächste Statusmeeting.',
      },
    ],
    whoCanUse:
      'Mitarbeitende mit Microsoft 365 Copilot-Lizenz; erweiterte Agent-Funktionen können zusätzliche Lizenzen/Rollouts erfordern.',
    roleBreakdown: [
      {
        role: 'Projektleitung / Plan-Mitglieder (mit Lizenz)',
        canDo:
          'Erstellen Aufgabenstrukturen und lassen den Planstatus zusammenfassen.',
      },
      {
        role: 'Teammitglieder ohne Lizenz',
        canDo:
          'Bearbeiten zugewiesene Aufgaben, Checklisten und Status wie gewohnt in Planner.',
      },
    ],
    adminRequirements: [
      'Microsoft 365 Copilot-Lizenz.',
      'Für Project Manager Agent ggf. zusätzliche Planner-/Project-Lizenzierung und Rollout-Freigabe.',
    ],
    worksStandalone:
      'Ja – steuert Aufgaben und Pläne eigenständig in Planner.',
    synergies: [
      {
        toolId: 'facilitator-loop',
        name: 'Facilitator & Loop',
        howTheyConnect:
          'Aus Meetings gesammelte und bestätigte To-dos dauerhaft mit Fristen und Verantwortlichen in Planner verfolgen.',
      },
      {
        toolId: 'copilot-teams',
        name: 'Copilot in Teams',
        howTheyConnect:
          'Statusübersichten aus Planner direkt als Gesprächsgrundlage ins nächste Teammeeting mitnehmen.',
      },
    ],
    boundaryNote:
      'Trennlinie: Für einfache persönliche Checklisten sind To Do oder OneNote schneller; Planner glänzt bei geteilten Projektplänen – ersetzt aber keine Budgetkontrolle.',
    deepDiveNote:
      'Orientierungshilfe auf Basis der im Explorer verlinkten Microsoft-Dokumentation. Rollout- und Tenant-Abweichungen möglich.',
  },

  'github-copilot': {
    accessPath:
      'In der IDE (z. B. VS Code, Visual Studio, JetBrains) über die GitHub Copilot-Erweiterung/Chat-Ansicht sowie direkt in GitHub Pull Requests.',
    canStartLive: {
      allowed: true,
      summary:
        'Ja – sobald dein GitHub-Konto einer Copilot-Lizenz zugewiesen ist und die IDE-Erweiterung angemeldet wurde.',
    },
    beforeYouStart: [
      'Eigenes GitHub Copilot-Abonnement (Business/Enterprise) klären – nicht in M365 Copilot enthalten.',
      'Repository-Regeln (Branch Protection, Tests, Review-Pflicht, SAST) aktiv halten.',
      'Sensible Secrets/Zugangsdaten niemals in Prompts einfügen.',
    ],
    howToUseSteps: [
      {
        title: '1. Code erklären & Kontext verstehen',
        detail:
          'Lass dir unbekannte Module oder Fehlermeldungen direkt im IDE-Chat mit Bezug auf die geöffneten Dateien erläutern.',
      },
      {
        title: '2. Tests & Refactoring schrittweise anstoßen',
        detail:
          'Erzeuge zunächst Charakterisierungs-/Unit-Tests und refaktoriere in kleinen, überprüfbaren Schritten.',
      },
      {
        title: '3. Pull-Request-Review vorbereiten',
        detail:
          'Nutze KI-Hinweise als ersten Check auf Randfälle – das verbindliche Approval bleibt immer menschlich.',
      },
    ],
    whoCanUse:
      'Entwicklerinnen, Entwickler, Tech Leads und DevOps-Teams mit eigenem GitHub Copilot-Abonnement.',
    roleBreakdown: [
      {
        role: 'Entwicklungsteam (mit GitHub-Lizenz)',
        canDo:
          'Nutzt Inline-Vorschläge, IDE-Chat, Test-Generierung und PR-Unterstützung.',
      },
      {
        role: 'Reviewers / Tech Leads',
        canDo:
          'Nutzen Hinweise zur Priorisierung, behalten aber die volle Freigabe-Verantwortung.',
      },
      {
        role: 'Organisation / GitHub-Admin',
        canDo:
          'Verwaltet Seats, Richtlinien, Ausschlussregeln und Abrechnung getrennt von Microsoft 365.',
      },
    ],
    adminRequirements: [
      'Separates GitHub Copilot-Abonnement (Business oder Enterprise).',
      'Passende Repository-Berechtigungen sowie CI/CD-, Branch-Protection- und Sicherheitsrichtlinien.',
    ],
    worksStandalone:
      'Ja – eigenständige Plattform für Softwareentwicklung, unabhängig von Microsoft 365 Copilot.',
    synergies: [
      {
        toolId: 'copilot-chat',
        name: 'Copilot Chat',
        howTheyConnect:
          'Nicht-technische Projekt- und Fachkommunikation in M365 Copilot, eigentliche Code-Arbeit im Repository mit GitHub Copilot.',
      },
    ],
    boundaryNote:
      'Trennlinie: GitHub Copilot ist kein Ersatz für CI/CD-Checks, Security-Scans oder menschliches Code-Review – und nicht für allgemeine Office-Textarbeit gedacht.',
    deepDiveNote:
      'Orientierungshilfe auf Basis der im Explorer verlinkten GitHub- und Microsoft-Dokumentation.',
  },
};
