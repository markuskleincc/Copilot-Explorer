import type { CatalogToolId, ProductInfo } from '../types/domain';
import { PRODUCT_DEEP_DIVES } from './productDeepDives';

const BASE_PRODUCTS: ProductInfo[] = [
  {
    id: 'projects',
    name: 'Copilot-Projekte',
    subtitle: 'Persönlicher Arbeitsbereich',
    shortDescription:
      'Organisiere zusammengehörige Chats, Cowork-Aufgaben, Referenzdateien und eigene Projektanweisungen an einem privaten Ort.',
    primaryPurpose:
      'Persönliche, fortlaufende Arbeit strukturieren, ohne Kontext in jedem neuen Chat erneut erklären zu müssen.',
    whatItDoesBetter:
      'Hält private Vorhaben, eigene Projektanweisungen und daraus entstehende Outputs sauber zusammen – statt verstreuter Einzelchats.',
    typicalUseCase:
      'Einzelpersonen, die über Tage oder Wochen an einem Thema, Konzept oder einer Auswertung arbeiten.',
    targetAudience: 'Einzelne Mitarbeitende (persönliche Produktivität)',
    availabilityCategory: 'sofort',
    keyStrengths: [
      'Bündelt zusammengehörige Chats, Aufgaben (inkl. Cowork), Outputs und Referenzdateien',
      'Eigene Projektanweisungen steuern Antworten gezielt für dieses Vorhaben',
      'Standardmäßig privat für den Ersteller',
    ],
    knownLimitations: [
      'Nicht für gleichzeitige Team-Bearbeitung konzipiert',
      'Einzelne Nutzerberichte aus Dezember 2026 erwähnen Einschränkungen beim Start neuer Chats (nicht offiziell als allgemeiner Fehler bestätigt)',
    ],
    prerequisites: [
      'Berechtigte Microsoft 365 Copilot-Lizenz',
      'Zugriff über die Microsoft 365 Copilot App (Startseite → Projekte)',
    ],
    statusBadge: 'Sofort nutzbar · Persönlich',
    officialDocUrl: 'https://support.microsoft.com/de-de/copilot',
    freeTrainingUrl: 'https://learn.microsoft.com/de-de/training/courses/ms-4004',
    freeTrainingTitle: 'Microsoft Learn: Copilot-Anwendungsfälle (MS-4004)',
    sourceIds: ['ms-support-copilot', 'community-projects-chat-limitation'],
    licenseSummary:
      'Erfordert die kostenpflichtige Microsoft 365 Copilot-Lizenz (inkl. Work-IQ-Kontext). In der kostenlosen Copilot-Chat-Basisversion stehen keine persistenten M365-Projekte mit Graph-Integration zur Verfügung.',
    whenNotToUse:
      'Nicht verwenden, wenn mehrere Teammitglieder gleichzeitig an denselben Inhalten arbeiten oder Ergebnisse gemeinsam pflegen müssen – dafür sind Copilot Workspaces oder Copilot Pages gedacht.',
  },
  {
    id: 'notebooks',
    name: 'Copilot-Notizbücher',
    subtitle: 'Quellenorientierte Wissensarbeit (im Übergang)',
    shortDescription:
      'KI-gestützte Arbeit mit einer kuratierten Sammlung aus Dokumenten, Links, Seiten und Besprechungsnotizen.',
    primaryPurpose:
      'Wissen aus ausgewählten Quellen gezielt bündeln, strukturieren und für fundierte Copilot-Antworten nutzen.',
    whatItDoesBetter:
      'Verankert Antworten streng auf deinen handverlesenen Dokumenten und Quellen – ideal für Einarbeitung und Recherche.',
    typicalUseCase:
      'Quellenbasierte Recherche, Lernleitfäden, Einarbeitung in komplexe Themen.',
    targetAudience: 'Wissensarbeitende und Projektteams (Übergang zu Workspaces)',
    availabilityCategory: 'rollout',
    keyStrengths: [
      'Antworten stützen sich gezielt auf die hinterlegten Quellen',
      'Bündelung von Dateien, Notizen, Links und Copilot-Seiten',
      'Bestehende Notizbücher werden ohne Inhaltsverlust in Workspaces überführt',
    ],
    knownLimitations: [
      'Wird von Microsoft aktiv zu Copilot Workspaces weiterentwickelt',
      'Funktionsumfang und Oberfläche hängen vom aktuellen Rollout-Stand im Tenant ab',
    ],
    prerequisites: [
      'Qualifizierte Microsoft Copilot- oder Copilot-Chat-Lizenz',
      'OneDrive- bzw. SharePoint-Dienstplan im Microsoft 365 Tenant',
    ],
    transitionNote:
      'Microsoft entwickelt Copilot-Notizbücher zu Copilot Workspaces weiter. Bestehende Inhalte und Freigaben bleiben laut Microsoft-Dokumentation bei der Umstellung erhalten.',
    statusBadge: 'Übergang zu Workspaces',
    officialDocUrl: 'https://support.microsoft.com/de-de/copilot',
    freeTrainingUrl: 'https://learn.microsoft.com/de-de/training/courses/ms-4018',
    freeTrainingTitle: 'Microsoft Learn: Entwerfen & Analysieren (MS-4018)',
    sourceIds: ['ms-support-copilot', 'ms-roadmap-m365'],
    relatedLibraryId: 'KIKA-016',
    licenseSummary:
      'Verfügbar mit berechtigter M365 Copilot- oder Copilot-Chat-Lizenz sowie OneDrive-/SharePoint-Dienstplan.',
    whenNotToUse:
      'Nicht für neue, rein teamzentrierte Arbeitsströme als Langzeit-Basis neu aufsetzen, wenn in eurem Tenant bereits Copilot Workspaces ausgerollt sind (Notizbücher gehen darin auf).',
  },
  {
    id: 'workspaces',
    name: 'Copilot Workspaces',
    subtitle: 'Gemeinsamer Team-Arbeitsbereich',
    shortDescription:
      'Zentraler, geteilter Raum für Teams, um Informationen, Dokumente, Seiten und KI-Ergebnisse gemeinsam zu bearbeiten.',
    primaryPurpose:
      'Gemeinsame Wissens- und Dokumentenarbeit im Team entlang eines laufenden Arbeitsstroms.',
    whatItDoesBetter:
      'Bringt geteilte Dateien, Copilot-Seiten, Meeting-Notizen und Team-Aktivität in einem gemeinsamen Kontext zusammen.',
    typicalUseCase:
      'Projektteams, die gemeinsam Konzepte, Briefings, Besprechungsnotizen und Dokumente pflegen.',
    targetAudience: 'Teams, Abteilungen und Projektgruppen',
    availabilityCategory: 'rollout',
    keyStrengths: [
      'Team-First-Zusammenarbeit mit geteiltem Kontext und Aktivitätsübersicht',
      'Gemeinsames Arbeiten an Dateien, Copilot-Seiten und Besprechungsnotizen',
      'Einhaltung der Microsoft 365 Sicherheits-, Compliance- und Freigaberegeln',
    ],
    knownLimitations: [
      'Verfügbarkeit einzelner Team-Funktionen abhängig vom Rollout-Stand',
      'Setzt passende SharePoint-/OneDrive-Berechtigungen für alle Beteiligten voraus',
    ],
    prerequisites: [
      'Qualifizierte Microsoft Copilot- oder Copilot-Chat-Lizenz',
      'SharePoint- und OneDrive-Dienstplan für geteilte Inhalte',
    ],
    transitionNote:
      'Copilot Workspaces sind die Weiterentwicklung der bisherigen Copilot-Notizbücher mit Fokus auf Team-Zusammenarbeit.',
    statusBadge: 'Rollout / Team-Standard',
    officialDocUrl: 'https://learn.microsoft.com/de-de/copilot/microsoft-365/',
    freeTrainingUrl:
      'https://learn.microsoft.com/de-de/training/browse/?products=copilot-for-microsoft-365',
    freeTrainingTitle: 'Microsoft Learn: Alle M365 Copilot-Trainings',
    sourceIds: ['ms-learn-copilot', 'ms-support-copilot', 'ms-techcommunity-copilot'],
    licenseSummary:
      'Setzt eine qualifizierte Microsoft Copilot- / Copilot-Chat-Lizenz sowie aktive SharePoint- und OneDrive-Dienstpläne für alle Teammitglieder voraus.',
    whenNotToUse:
      'Nicht nötig für reine Einzelarbeit oder vertrauliche persönliche Entwürfe (dafür reichen Copilot-Projekte) und kein Ersatz für formale Dokumentenlenkung mit strengen Freigabeworkflows.',
  },
  {
    id: 'cowork',
    name: 'Copilot Cowork',
    subtitle: 'Agentische Aufgabenausführung',
    shortDescription:
      'Enthält E-Mail- und Kalender-Automatisierung: Plant und erledigt mehrstufige Aufgaben über Outlook, Teams, Kalender und Dateien hinweg – mit menschlicher Freigabe vor kritischen Schritten.',
    primaryPurpose:
      'Vom reinen Vorschlagen ins tatsächliche Ausführen mehrstufiger Arbeitsabläufe wechseln.',
    whatItDoesBetter:
      'Führt nach deiner Freigabe ganze Arbeitspakete aus (z. B. Mails vorbereiten, Termine planen, Dokumente anlegen) statt nur Textvorschläge zu liefern.',
    typicalUseCase:
      'Komplexe Meetingvorbereitung, Wochenplanung, Recherche + Entwurf + Ablage in einem Ablauf.',
    targetAudience: 'Mitarbeitende mit wiederkehrenden, mehrstufigen M365-Aufgaben',
    availabilityCategory: 'rollout',
    keyStrengths: [
      'Plant mehrstufige Workflows transparent Schritt für Schritt',
      'Verknüpft Kontext aus E-Mails, Chats, Meetings und Dateien (Work IQ)',
      'Fordert vor sensiblen Aktionen ausdrücklich deine Bestätigung ein',
    ],
    knownLimitations: [
      'Rollout- und lizenzabhängig; teils nutzungsbasierte Abrechnung (Copilot Credits) je nach Tarif',
      'Erfordert IT-Freigabe und Governance-Richtlinien im Unternehmen',
    ],
    prerequisites: [
      'Berechtigte Microsoft 365 Copilot-Lizenz / aktivierte Agent-Governance',
      'Freischaltung durch die Unternehmens-IT im M365 Admin Center',
    ],
    transitionNote:
      'Auch wenn Cowork in deinem Tenant noch nicht freigeschaltet ist, lohnt sich das Einlesen: So erkennst du frühzeitig, welche Routinen künftig delegierbar sind.',
    statusBadge: 'Rollout / Vorschau (Tenant-abhängig)',
    officialDocUrl: 'https://techcommunity.microsoft.com/category/microsoft365copilot',
    freeTrainingUrl:
      'https://learn.microsoft.com/de-de/training/modules/fundamentals-generative-ai/',
    freeTrainingTitle: 'Microsoft Learn: Generative KI & Agenten',
    sourceIds: ['ms-techcommunity-copilot', 'ms-learn-copilot'],
    relatedLibraryId: 'KIKA-028',
    licenseSummary:
      'Erfordert eine berechtigte Microsoft 365 Copilot-Lizenz sowie IT-Governance-Freigabe; je nach Tarif/Aktion können nutzungsbasierte Copilot Credits anfallen.',
    whenNotToUse:
      'Nicht einsetzen für einfache Einzelfragen (normaler Chat ist schneller) oder für kritische Transaktionen ohne menschliche Kontrollpflicht.',
  },
  {
    id: 'agent-builder',
    name: 'Agent Builder',
    subtitle: 'Eigene KI-Helfer ohne Code',
    shortDescription:
      'Erstelle spezialisierte KI-Agenten per natürlicher Sprache mit festen Regeln, Zielvorgaben und eigenen Wissensquellen.',
    primaryPurpose:
      'Wiederkehrende Aufgaben (z. B. Meetingvorbereitung, Fragenkataloge) als wiederverwendbaren Helfer speichern.',
    whatItDoesBetter:
      'Ersetzt langes Copy-Paste von Standardprompts durch einen fest konfigurierten Spezialisten mit klaren Regeln und Quellen.',
    typicalUseCase:
      'Lernhelfer, Meeting-Vorbereiter, Prüf-Assistent für definierte Dokumentvorlagen.',
    targetAudience: 'Fachanwender ohne Programmierkenntnisse',
    availabilityCategory: 'sofort',
    keyStrengths: [
      'Erstellung in natürlicher Sprache oder manueller Konfiguration',
      'Einbindung gezielter Wissensquellen passend zur Aufgabe',
      'Im Team teilbar (abhängig von Unternehmensrichtlinien)',
    ],
    knownLimitations: [
      'Berechtigungen begrenzen den Datenzugriff für andere Nutzende',
      'Für komplexe Systemintegrationen oder Trigger ist Copilot Studio nötig',
    ],
    prerequisites: [
      'Microsoft 365 Copilot-Umgebung mit aktiviertem Agent Builder',
    ],
    statusBadge: 'Sofort nutzbar · No-Code',
    officialDocUrl:
      'https://learn.microsoft.com/de-de/microsoft-365/copilot/extensibility/agent-builder-build-agents',
    freeTrainingUrl:
      'https://learn.microsoft.com/de-de/training/paths/create-custom-copilots-ai-studio/',
    freeTrainingTitle: 'Microsoft Learn: Eigene Agenten & Copilots bauen',
    sourceIds: ['ms-learn-copilot'],
    relatedLibraryId: 'KIKA-020',
    licenseSummary:
      'Erfordert eine Microsoft 365 Copilot-Lizenz (oder aktivierte Pay-As-You-Go-Abrechnung im Tenant). Keine separaten Entwickler-Gebühren für einfache deklarative Agenten.',
    whenNotToUse:
      'Nicht geeignet, sobald externe APIs, komplexe Verzweigungen, Genehmigungs-Workflows oder Daten außerhalb von Microsoft 365 benötigt werden – dann direkt in Copilot Studio wechseln.',
  },
  {
    id: 'copilot-studio',
    name: 'Copilot Studio',
    subtitle: 'Professionelle Agenten & Workflows',
    shortDescription:
      'Entwicklungsumgebung für fortgeschrittene KI-Agenten mit eigenen Workflows, Konnektoren, Auslösern und systematischen Tests.',
    primaryPurpose:
      'Unternehmensfähige Agenten bauen, die Systeme verbinden, Aktionen ausführen und vorab getestet werden.',
    whatItDoesBetter:
      'Geht weit über einfache Chat-Agenten hinaus: unterstützt Auslöser, externe Werkzeuge, Freigabeschritte und Testbewertungen.',
    typicalUseCase:
      'Abteilungs-Assistenten mit Anbindung an Ticketsysteme, Wissensdatenbanken oder Genehmigungs-Workflows.',
    targetAudience: 'Power User, Lösungsgestalter und IT-Teams',
    availabilityCategory: 'erweitert',
    keyStrengths: [
      'Kombiniert Anweisungen, Wissensquellen, Themen, Werkzeuge und Workflows',
      'Interaktive Tests und systematische Qualitätsprüfung vor Veröffentlichung',
      'Klare Governance- und Sicherheitskontrollen',
    ],
    knownLimitations: [
      'Erfordert eigene Lizenzierung bzw. Kapazitäten und IT-Governance',
      'Höherer Konfigurationsaufwand als im Agent Builder',
    ],
    prerequisites: [
      'Copilot Studio Lizenz / Umgebung im Tenant',
      'Abstimmung mit IT-Governance bei produktiven Workflows',
    ],
    statusBadge: 'Erweiterte Option · Pro-Tool',
    officialDocUrl:
      'https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-overview',
    freeTrainingUrl:
      'https://learn.microsoft.com/de-de/training/paths/create-custom-copilots-ai-studio/',
    freeTrainingTitle: 'Microsoft Learn: Lernpfad Copilot Studio',
    sourceIds: ['ms-learn-copilot'],
    relatedLibraryId: 'KIKA-021',
    licenseSummary:
      'Verbrauchsbasierte Abrechnung über Copilot Credits (monatliches Tenant-Kontingent oder Azure Pay-As-You-Go). Maker benötigen passende Power-Platform-/Dataverse-Berechtigungen.',
    whenNotToUse:
      'Überdimensioniert für reine Q&A-Assistenten auf SharePoint-Dokumenten ohne externe Aktionen – dafür ist der Agent Builder deutlich schneller und günstiger.',
  },
  {
    id: 'facilitator-loop',
    name: 'Facilitator & Loop',
    subtitle: 'KI-Meetingbegleitung & Team-Notizen',
    shortDescription:
      'Facilitator erstellt strukturierte Live-Notizen und Aufgaben in Teams-Meetings; Loop ermöglicht die gemeinsame Echtzeit-Bearbeitung.',
    primaryPurpose:
      'Besprechungen automatisch strukturieren und Entscheidungen sowie To-dos gemeinsam im Team festhalten.',
    whatItDoesBetter:
      'Verbindet automatische KI-Protokollierung während des Meetings mit lebendigen, überall synchronisierten Loop-Notizen.',
    typicalUseCase:
      'Projektmeetings, Workshops und wöchentliche Abstimmungen mit vielen Teilnehmenden.',
    targetAudience: 'Alle Teams-Nutzenden und Meeting-Moderationen',
    availabilityCategory: 'rollout',
    keyStrengths: [
      'Automatische Strukturierung von Themen, Notizen und Folgeaufgaben',
      'Gemeinsame Bearbeitung von Agenda und Aufgaben in Echtzeit über Loop',
      'Klare Nachbereitung ohne Medienbruch',
    ],
    knownLimitations: [
      'Facilitator steht nicht für jede Meetingart und nicht in jedem Tenant sofort bereit',
      'KI-erkannte Aufgaben müssen menschlich bestätigt werden',
    ],
    prerequisites: [
      'Microsoft Teams mit aktivierten Loop-Komponenten und Copilot-Lizenz',
    ],
    statusBadge: 'Rollout-abhängig · Teams',
    officialDocUrl:
      'https://support.microsoft.com/en-us/office/facilitator-in-microsoft-teams-meetings-37657f91-39b5-40eb-9421-45141e3ce9f6',
    freeTrainingUrl: 'https://learn.microsoft.com/de-de/training/courses/ms-4004',
    freeTrainingTitle: 'Microsoft Learn: Zusammenarbeit mit Copilot (MS-4004)',
    sourceIds: ['ms-support-copilot'],
    relatedLibraryId: 'KIKA-014',
    licenseSummary:
      'Erfordert eine Microsoft 365 Copilot-Lizenz sowie im Tenant aktivierte Teams-Transkription und Loop-Komponenten.',
    whenNotToUse:
      'Nicht verwenden in vertraulichen Personal- oder Betriebsratsgesprächen ohne explizite Zustimmung aller Teilnehmenden zur KI-Protokollierung.',
    deepDive: {
      accessPath:
        'Vor dem Termin: Microsoft Teams Kalender → Besprechung öffnen → Besprechungsoptionen → „Copilot und andere KI“ → Facilitator einschalten. Im laufenden Termin: Steuerung „Weitere Aktionen (…)“ → „Facilitator aktivieren“.',
      canStartLive: {
        allowed: true,
        summary:
          'Ja – in geplanten Teams-Meetings lässt sich Facilitator auch live über „Weitere Aktionen (…)“ starten, sofern Rolle, Lizenz und Tenant-Richtlinien passen.',
      },
      beforeYouStart: [
        'Geplanten Teams-Termin anlegen (Kalender-Einladung) – Facilitator ist für geplante Meetings ausgelegt.',
        'Agenda-Punkte möglichst schon in die Einladung oder als angehängte Loop-Komponente schreiben; daraus erkennt Facilitator die Themenstruktur.',
        'Zeitangaben pro Agenda-Punkt ergänzen, damit der Zeitstrahl und Countdown-Timer realistische Abschnitte abbilden.',
        'In den Besprechungsoptionen unter „Copilot und andere KI“ prüfen, ob Transkription und Facilitator erlaubt sind.',
      ],
      howToUseSteps: [
        {
          title: '1. Agenda automatisch erkennen lassen',
          detail:
            'Beim Meeting-Start liest Facilitator die Agenda aus der Einladung oder den verknüpften Loop-Notizen und teilt die Übersicht samt Zeitstrahl im Meeting/Chat.',
        },
        {
          title: '2. Zeitstrahl & Timer im Gespräch nutzen',
          detail:
            'Facilitator verfolgt die Diskussion mit, markiert behandelte Themen und steuert Countdown-Timer. Bei Themenwechsel oder Verzögerung lässt sich der Timer auch manuell im Chat über „@Facilitator“ anstoßen oder anpassen.',
        },
        {
          title: '3. Live-Notizen gemeinsam in Loop pflegen',
          detail:
            'Parallel schreibt Facilitator strukturierte Zwischenstände, offene Fragen und mögliche Aufgaben in die geteilte Loop-Notiz. Alle berechtigten Teilnehmenden können live ergänzen, korrigieren und Entscheidungen eindeutig markieren.',
        },
        {
          title: '4. Per @Facilitator gezielt steuern',
          detail:
            'Im öffentlichen Meeting-Chat können Teilnehmende Fragen stellen oder Zusammenfassungen abrufen, indem sie „@Facilitator“ erwähnen – etwa „Was haben wir bisher entschieden?“ oder „Starte einen 10-Minuten-Timer für Budget“.',
        },
        {
          title: '5. Nachbereitung & Aufgaben prüfen',
          detail:
            'Nach dem Termin bleiben Notizen und Aufgaben als Loop-Komponente erhalten. KI-erkannte To-dos vor der verbindlichen Übernahme (z. B. nach Planner) immer menschlich gegenprüfen und Verantwortliche bestätigen.',
        },
      ],
      supportedScenariosNote:
        'Ausgelegt für geplante Teams-Besprechungen. Für spontane Ad-hoc-Anrufe („Jetzt besprechen“), 1:1-/Gruppenchats oder Kanalbesprechungen in der Regel nicht verfügbar.',
      whoCanUse:
        'Zum Einschalten und Aktivieren von Facilitator wird eine Microsoft 365 Copilot-Lizenz sowie eine berechtigte Meeting-Rolle (Organisator bzw. berechtigte Moderation) benötigt.',
      roleBreakdown: [
        {
          role: 'Organisator / Aktivierung (mit Copilot-Lizenz)',
          canDo:
            'Kann Facilitator vorab in den Besprechungsoptionen oder live im Meeting einschalten und die Agenda/Notizen konfigurieren.',
        },
        {
          role: 'Interne Teilnehmende (auch ohne eigene Copilot-Lizenz)',
          canDo:
            'Sehen Echtzeit-Updates in den geteilten Loop-Notizen und im Meeting-Chat und können die gemeinsame Agenda mitbearbeiten (abhängig von Loop-Freigabe).',
        },
        {
          role: 'Externe / Gäste',
          canDo:
            'Zugriff auf Loop-Notizen, Transkription und KI-Chat hängt stark von den externen Freigabe- und Tenant-Richtlinien der Organisation ab – im Zweifel vorab testen.',
        },
      ],
      adminRequirements: [
        'Facilitator-App muss in den Microsoft Teams-App-Berechtigungsrichtlinien zugelassen sein.',
        'Loop-Umgebungen (Loop experiences) müssen im Microsoft 365-Tenant aktiviert sein, da Facilitator auf Loop-Komponenten aufbaut.',
        'Besprechungstranskription muss in der Teams-Meeting-Richtlinie (CsTeamsMeetingPolicy) für Organisator und Umgebung erlaubt sein.',
        'Rollout-Hinweis: Einzelne Facilitator-Funktionen können phasenweise über Microsoft Teams Public Preview ausgerollt werden.',
      ],
      worksStandalone:
        'Teilweise: Loop-Notizen und gemeinsame Agenden funktionieren vollständig unabhängig ohne Facilitator und ohne Copilot-Lizenz. Facilitator selbst hingegen setzt Teams-Meetings, Transkription und aktivierte Loop-Komponenten voraus.',
      synergies: [
        {
          toolId: 'copilot-teams',
          name: 'Copilot in Teams',
          howTheyConnect:
            'Facilitator übernimmt die aktive Moderation im Termin (Agenda, Zeitstrahl, Live-Notizen), während Copilot in Teams dir privat Rückfragen und persönliche Zusammenfassungen ermöglicht.',
        },
        {
          toolId: 'copilot-loop',
          name: 'Copilot in Loop',
          howTheyConnect:
            'Loop ist das technische Rückgrat für die geteilten Meeting-Notizen. Nach dem Termin lässt sich die Loop-Komponente nahtlos in Projektseiten, E-Mails oder Chats einbetten.',
        },
        {
          toolId: 'copilot-planner',
          name: 'Copilot in Planner',
          howTheyConnect:
            'Im Meeting gesammelte und bestätigte Aufgaben lassen sich im nächsten Schritt strukturiert mit Fristen und Verantwortlichen im Teamplan nachverfolgen.',
        },
        {
          toolId: 'copilot-onenote',
          name: 'Copilot in OneNote',
          howTheyConnect:
            'Eignet sich für persönliche Begleitnotizen, wenn du eigene Gedanken getrennt vom öffentlichen Team-Protokoll in Loop sammeln möchtest.',
        },
      ],
      boundaryNote:
        'Trennlinie: Facilitator wirkt sichtbar für das ganze Meeting (Transparenz, Agenda, gemeinsames Protokoll). Copilot in Teams beantwortet dir hingegen private Fragen, die andere Teilnehmende nicht sehen. KI-Vorschläge ersetzen keine verbindliche Beschlussfassung.',
      deepDiveNote:
        'Pilot-Vertiefung basierend auf offizieller Microsoft-Dokumentation (support.microsoft.com & learn.microsoft.com). Tenant-spezifische Abweichungen möglich.',
    },
  },
  {
    id: 'skills-plugins',
    name: 'Skills & Plugins',
    subtitle: 'Wiederverwendbare Aufgaben-Rezepte',
    shortDescription:
      'Skills verpacken wiederkehrende Arbeitsschritte (z. B. Tabellenformatierung) wie ein Kochrezept; Plugins bündeln mehrere Fähigkeiten.',
    primaryPurpose:
      'Wiederkehrende Standardaufgaben in Excel, PowerPoint oder Chat zuverlässig und einheitlich automatisieren.',
    whatItDoesBetter:
      'Standardisiert wiederkehrende Abläufe so, dass nicht jeder Mitarbeitende eigene Prompts neu erfinden muss.',
    typicalUseCase:
      'Einheitliche Tabellenaufbereitung, Präsentations-Checks oder standardisierte Berichtsmuster.',
    targetAudience: 'Teams und Power User für standardisierte Routinen',
    availabilityCategory: 'rollout',
    keyStrengths: [
      'Wiederverwendbare Schritt-für-Schritt-Anleitungen inkl. Hilfsdateien',
      'Plugins bündeln Skills, Werkzeuge oder Agenten als Paket',
      'Ideal zur Qualitätssicherung wiederkehrender Büroaufgaben',
    ],
    knownLimitations: [
      'Unterstützung und automatische Auswahl unterscheiden sich je nach M365-App und Rollout-Stand',
      'Neue Skills stets zuerst mit ungefährlichen Testdaten prüfen',
    ],
    prerequisites: [
      'Unterstützte Microsoft 365 Copilot-Anwendung und ggf. freigegebene Plugins',
    ],
    statusBadge: 'Rollout / Erweiterbar',
    officialDocUrl:
      'https://learn.microsoft.com/de-de/plugins/plugin-type-skills',
    freeTrainingUrl:
      'https://learn.microsoft.com/de-de/training/browse/?products=copilot-for-microsoft-365',
    freeTrainingTitle: 'Microsoft Learn: Copilot-Trainingskatalog',
    sourceIds: ['ms-learn-copilot'],
    relatedLibraryId: 'KIKA-022',
    licenseSummary:
      'Abhängig von der jeweiligen M365 Copilot-Anwendung und den vom IT-Admin freigegebenen Plugins/Erweiterungen im M365 Admin Center.',
    whenNotToUse:
      'Nicht für einmalige Ad-hoc-Aufgaben bauen; der Aufwand lohnt sich erst bei wiederkehrenden, standardisierbaren Abläufen.',
  },
  {
    id: 'researcher',
    name: 'Researcher Agent',
    subtitle: 'Tiefenrecherche über Arbeit & Web',
    shortDescription:
      'Vorgefertigter Reasoning-Agent in Copilot Chat, der komplexe Recherchen über deine Arbeitsdaten und das Web zu einem belegten Bericht verdichtet.',
    primaryPurpose:
      'Mehrstufige Hintergrundanalysen durchführen, statt zehn einzelne Such-Prompts hintereinander abzuschicken.',
    whatItDoesBetter:
      'Denkt in mehreren Schritten, verknüpft interne Dateien/Mails mit Webwissen und liefert einen strukturierten Bericht mit Quellen.',
    typicalUseCase:
      'Markt-/Themenbriefing, Vorbereitung wichtiger Kundengespräche oder Einarbeitung in neue Themenfelder.',
    targetAudience: 'Projektleitung, Beratung, Vertrieb & Management',
    availabilityCategory: 'rollout',
    keyStrengths: [
      'Kombiniert Reasoning-Modell mit Arbeitskontext (Work IQ) und Webdaten',
      'Erstellt strukturierte Berichte mit nachvollziehbaren Quellenangaben',
      'Direkt in Copilot Chat nutzbar (je nach Rollout-Stand)',
    ],
    knownLimitations: [
      'Längere Laufzeit als ein normaler Kurz-Chat wegen mehrstufiger Analyse',
      'Quellen und Schlussfolgerungen müssen vor Verwendung geprüft werden',
    ],
    prerequisites: [
      'Berechtigte Microsoft 365 Copilot-Lizenz und aktivierter Researcher Agent',
    ],
    statusBadge: 'Rollout · Reasoning-Agent',
    officialDocUrl: 'https://learn.microsoft.com/de-de/copilot/microsoft-365/',
    freeTrainingUrl:
      'https://learn.microsoft.com/de-de/training/modules/fundamentals-generative-ai/',
    freeTrainingTitle: 'Microsoft Learn: Generative KI & Agenten',
    sourceIds: ['ms-learn-copilot'],
    relatedLibraryId: 'KIKA-004',
    licenseSummary:
      'Enthalten in der kostenpflichtigen Microsoft 365 Copilot-Lizenz (inkl. Priority-Zugriff und Work-IQ-Verknüpfung). Nicht Teil der kostenlosen Copilot-Chat-Basisversion.',
    whenNotToUse:
      'Nicht für schnelle 5-Sekunden-Fragen nutzen (der normale Chat antwortet sofort, Researcher denkt bewusst mehrere Minuten nach).',
  },
  {
    id: 'analyst',
    name: 'Analyst Agent',
    subtitle: 'Datenanalyse & Auswertung',
    shortDescription:
      '(oder Copilot in Excel) Vorgefertigter Reasoning-Agent für Rohdaten: wertet Tabellen und mehrere Dateien aus, rechnet nachvollziehbar und erstellt Visualisierungen.',
    primaryPurpose:
      'Aus unübersichtlichen Excel-/CSV-Daten belastbare Auswertungen, Trends und Diagramme gewinnen.',
    whatItDoesBetter:
      'Arbeitet wie ein Datenanalyst über mehrere Tabellen hinweg und führt Berechnungen sauber aus, statt Zahlen nur zu schätzen.',
    typicalUseCase:
      'Monatsauswertungen, Kosten-/Aufwandsvergleiche, Ausreißer- und Trendanalysen.',
    targetAudience: 'Controlling, Service Delivery, Projektleitung & Fachabteilungen',
    availabilityCategory: 'rollout',
    keyStrengths: [
      'Verarbeitet rohe Tabellendaten über mehrere Blätter hinweg',
      'Erzeugt nachvollziehbare Berechnungen und Visualisierungen',
      'Keine eigenen Programmierkenntnisse nötig',
    ],
    knownLimitations: [
      'Qualität hängt stark von sauberen Spaltenüberschriften und Ausgangsdaten ab',
      'Ergebnisse vor Management-Berichten stets stichprobenartig gegenrechnen',
    ],
    prerequisites: [
      'Berechtigte Microsoft 365 Copilot-Lizenz und aktivierter Analyst Agent',
    ],
    statusBadge: 'Rollout · Daten-Agent',
    officialDocUrl: 'https://learn.microsoft.com/de-de/copilot/microsoft-365/',
    freeTrainingUrl: 'https://learn.microsoft.com/de-de/training/courses/ms-4018',
    freeTrainingTitle: 'Microsoft Learn: Analysieren mit Copilot (MS-4018)',
    sourceIds: ['ms-learn-copilot'],
    relatedLibraryId: 'KIKA-022',
    licenseSummary:
      'Enthalten in der kostenpflichtigen Microsoft 365 Copilot-Lizenz. Nicht Teil der kostenlosen Copilot-Chat-Basisversion.',
    whenNotToUse:
      'Kein Ersatz für geprüfte BI-Systeme (Power BI) oder rechtsverbindliche Finanzabschlüsse – Kennzahlen immer stichprobenartig gegenrechnen.',
  },
  {
    id: 'copilot-pages',
    name: 'Copilot Pages',
    subtitle: 'Kollaborative KI-Leinwand',
    shortDescription:
      'Verwandelt flüchtige Copilot-Antworten mit einem Klick in eine lebendige, geteilte Seite, auf der du und dein Team gemeinsam weiterarbeiten.',
    primaryPurpose:
      'Vom privaten Chat-Entwurf nahtlos in die gemeinsame Team-Bearbeitung wechseln.',
    whatItDoesBetter:
      'Hält KI-Ergebnisse dauerhaft fest, erlaubt direktes Umschreiben neben dem Chat und teilt den Stand über SharePoint/OneDrive.',
    typicalUseCase:
      'Gemeinsame Konzepte, Workshop-Ergebnisse, abgestimmte Projekt-Briefings.',
    targetAudience: 'Alle Microsoft 365 Copilot- und Copilot-Chat-Nutzenden',
    availabilityCategory: 'sofort',
    keyStrengths: [
      'Side-by-Side-Bearbeitung: Chat links, lebendige Seite rechts',
      'In Echtzeit im Team bearbeitbar und teilbar',
      'Ideal als Vorstufe vor finalen Word- oder PowerPoint-Dokumenten',
    ],
    knownLimitations: [
      'Benötigt SharePoint-/OneDrive-Speicherplatz im Tenant für das Teilen',
    ],
    prerequisites: [
      'Microsoft Copilot / Copilot Chat mit aktivierten Copilot Pages',
    ],
    statusBadge: 'Sofort nutzbar · Team-Canvas',
    officialDocUrl: 'https://support.microsoft.com/de-de/copilot',
    freeTrainingUrl: 'https://learn.microsoft.com/de-de/training/courses/ms-4018',
    freeTrainingTitle: 'Microsoft Learn: Entwerfen & Präsentieren (MS-4018)',
    sourceIds: ['ms-support-copilot'],
    relatedLibraryId: 'KIKA-014',
    licenseSummary:
      'Verfügbar in Microsoft 365 Copilot und Copilot Chat (mit Enterprise Data Protection); Teilen im Team nutzt den SharePoint-/OneDrive-Speicher des Tenants.',
    whenNotToUse:
      'Nicht als Ersatz für streng versionierte Verträge oder finale Kundenangebote nutzen – dafür nach der Abstimmung in Word exportieren.',
  },
  {
    id: 'copilot-chat',
    name: 'Copilot Chat',
    subtitle: 'Zentraler Chat für Arbeit und Web',
    shortDescription:
      'Chat-Oberfläche in der Microsoft 365 Copilot App für Fragen, Entwürfe und Recherche mit Arbeitskontext (Work) oder Web.',
    primaryPurpose:
      'Schnelle Antworten, Entwürfe und Zusammenfassungen im Chat – je nach Modus auf Arbeitsdaten oder Web gestützt.',
    whatItDoesBetter:
      'Bündelt Fragen, Dateien, Agenten und Pages in einer Oberfläche, ohne dass du zwischen Apps wechseln musst.',
    typicalUseCase:
      'Kurzrecherche, Umformulierungen, Zusammenfassungen und Vorbereitung von Mails, Terminen oder Entscheidungen.',
    targetAudience:
      'Alle Mitarbeitenden; als Chat-Basis ohne Copilot-Add-on nutzbar, mit Lizenz für Work-Grounding.',
    availabilityCategory: 'sofort',
    keyStrengths: [
      'Work- und Web-Grounding je nach gewähltem Modus',
      'Zugriff auf berechtigte Microsoft-365-Inhalte',
      'Einstieg in Agenten, Pages, Projekte und Workspaces',
    ],
    knownLimitations: [
      'Copilot Chat Basis und M365 Copilot unterscheiden sich in Funktion und Datenzugriff',
      'Antworten und Quellen müssen geprüft werden',
      'Kein dauerhafter Arbeitsbereich ohne Projekt oder Workspace',
    ],
    prerequisites: [
      'Microsoft 365 Copilot App',
      'Für Work-Grounding: berechtigte Microsoft 365 Copilot-Lizenz; Chat-Basis mit EDP für Web und Einzeldateien',
    ],
    statusBadge: 'Sofort nutzbar · Chat',
    officialDocUrl: 'https://learn.microsoft.com/de-de/copilot/microsoft-365/',
    freeTrainingUrl: 'https://learn.microsoft.com/de-de/training/courses/ms-4004',
    freeTrainingTitle: 'Microsoft Learn: Copilot im Arbeitsalltag (MS-4004)',
    sourceIds: ['ms-learn-copilot', 'ms-learn-training-catalog'],
    relatedLibraryId: 'KIKA-006',
    licenseSummary:
      'Copilot Chat ist in der Basisversion ohne Copilot-Add-on verfügbar. Work-Grounding und erweiterte Funktionen erfordern je nach Tenant die Microsoft 365 Copilot-Lizenz.',
    whenNotToUse:
      'Wenn du einen dauerhaften, geteilten Arbeitsbereich mit Quellenbindung brauchst, sind Projekt, Notizbuch oder Workspace die passendere Wahl.',
  },
  {
    id: 'copilot-word',
    name: 'Copilot in Word',
    subtitle: 'Entwerfen, prüfen und überarbeiten im Dokument',
    shortDescription:
      'Assistent in Word für Entwürfe, Umformulierungen, Zusammenfassungen und quellengestützte Textarbeit.',
    primaryPurpose:
      'Dokumente entwerfen, strukturieren und auf Basis eigener Dateien überarbeiten.',
    whatItDoesBetter:
      'Arbeitet direkt im geöffneten Dokument mit Absätzen, Kommentaren und referenzierten Dateien – ohne Copy-and-paste.',
    typicalUseCase:
      'Berichte, Konzepte, Kommentare, Interviewleitfäden oder längere Textentwürfe.',
    targetAudience:
      'Mitarbeitende, die regelmäßig Dokumente verfassen oder überarbeiten.',
    availabilityCategory: 'sofort',
    keyStrengths: [
      'Direkter Bezug auf das geöffnete Dokument und referenzierte Dateien',
      'Umformulieren, Kürzen und Zusammenfassen im Textkontext',
      'Entwürfe mit definierter Struktur, Länge und Tonalität',
    ],
    knownLimitations: [
      'Änderungen müssen fachlich geprüft werden',
      'Kann bei fehlenden Fakten plausible Ergänzungen erfinden',
      'Setzt eine Microsoft 365 Copilot-Lizenz voraus',
    ],
    prerequisites: [
      'Microsoft 365 Copilot-Lizenz',
      'Word im Web oder Desktop; Datei in OneDrive/SharePoint für Referenzen',
    ],
    statusBadge: 'In Word · Lizenz nötig',
    officialDocUrl: 'https://learn.microsoft.com/de-de/copilot/microsoft-365/',
    freeTrainingUrl: 'https://learn.microsoft.com/de-de/training/courses/ms-4004',
    freeTrainingTitle: 'Microsoft Learn: Copilot in Word & Chat (MS-4004)',
    sourceIds: ['ms-learn-copilot', 'ms-learn-training-catalog'],
    relatedLibraryId: 'KIKA-006',
    licenseSummary:
      'Erfordert die Microsoft 365 Copilot-Lizenz. Dokumentinhalte müssen nach den Organisationsregeln zur Verarbeitung freigegeben sein.',
    whenNotToUse:
      'Für quellenstrikte Recherche über viele Dokumente sind Notizbuch, Workspace oder Copilot Chat die bessere Wahl.',
  },
  {
    id: 'copilot-excel',
    name: 'Copilot in Excel',
    subtitle: 'Daten verstehen, formen und analysieren',
    shortDescription:
      'Assistent direkt in Excel für Formeln, Formatierung, Analysehinweise und Erklärungen in der geöffneten Arbeitsmappe.',
    primaryPurpose:
      'Tabellen strukturieren, Formeln vorschlagen und Auffälligkeiten in der geöffneten Arbeitsmappe analysieren.',
    whatItDoesBetter:
      'Arbeitet direkt auf der formatierten Excel-Tabelle statt auf losen Textkopien.',
    typicalUseCase:
      'Plan-Ist-Werte, Reisekosten, Exporte und Lizenzlisten strukturieren und auswerten.',
    targetAudience:
      'Mitarbeitende mit Zahlen, Tabellen und Berichten, z. B. Controlling und Fachabteilungen.',
    availabilityCategory: 'sofort',
    keyStrengths: [
      'Arbeitet direkt auf der geöffneten, formatierten Tabelle',
      'Schlägt Formeln, Formatierungen und Erklärungen vor',
      'Ergänzt den Analyst Agent bei dateiübergreifenden Analysen',
    ],
    knownLimitations: [
      'Summen, Formeln und Prozentwerte müssen nachgerechnet werden',
      'Aussagekraft hängt von sauberer Tabellenstruktur ab',
      'Setzt eine Microsoft 365 Copilot-Lizenz voraus',
    ],
    prerequisites: [
      'Microsoft 365 Copilot-Lizenz',
      'Excel im Web oder Desktop; Tabelle in OneDrive/SharePoint mit aktivem AutoSave',
    ],
    statusBadge: 'In Excel · Lizenz nötig',
    officialDocUrl: 'https://learn.microsoft.com/de-de/copilot/microsoft-365/',
    freeTrainingUrl: 'https://learn.microsoft.com/de-de/training/courses/ms-4004',
    freeTrainingTitle: 'Microsoft Learn: Copilot in Excel anwenden (MS-4004)',
    sourceIds: ['ms-learn-copilot', 'ms-learn-training-catalog'],
    licenseSummary:
      'Erfordert die Microsoft 365 Copilot-Lizenz. Für dateiübergreifende Analysen kann zusätzlich der Analyst Agent passend sein.',
    whenNotToUse:
      'Für mehrere Dateien, große CSV-Strecken oder aufwendige Visualisierungen ist der Analyst Agent oft die bessere Wahl.',
  },
  {
    id: 'copilot-powerpoint',
    name: 'Copilot in PowerPoint',
    subtitle: 'Folien entwerfen und verdichten',
    shortDescription:
      'Assistent in PowerPoint, der Präsentationen aus Dokumenten erzeugt, umstrukturiert und Sprechnotizen ergänzt.',
    primaryPurpose:
      'Präsentationen und Folienstrukturen aus vorhandenen Inhalten entwerfen und überarbeiten.',
    whatItDoesBetter:
      'Macht aus einem Konzept oder Bericht schnell eine Folienstruktur und kürzt Textwände zu Kernaussagen.',
    typicalUseCase:
      'Management-Präsentation aus einem Word-Konzept, Foliensatz überarbeiten oder Sprechnotizen ergänzen.',
    targetAudience:
      'Mitarbeitende, die Präsentationen erstellen oder vortragen.',
    availabilityCategory: 'sofort',
    keyStrengths: [
      'Erstellt Folienstrukturen aus vorhandenen Dateien',
      'Kürzt Texte und ergänzt Sprechernotizen',
      'Arbeitet im eigenen Firmen-Template weiter',
    ],
    knownLimitations: [
      'Design, Layout und Zahlen müssen fachlich nachgearbeitet werden',
      'Große Dokumente können die Detailtiefe begrenzen',
      'Setzt eine Microsoft 365 Copilot-Lizenz voraus',
    ],
    prerequisites: [
      'Microsoft 365 Copilot-Lizenz',
      'PowerPoint im Web oder Desktop; Quelldokument in OneDrive/SharePoint',
    ],
    statusBadge: 'In PowerPoint · Lizenz nötig',
    officialDocUrl: 'https://learn.microsoft.com/de-de/copilot/microsoft-365/',
    freeTrainingUrl: 'https://learn.microsoft.com/de-de/training/courses/ms-4004',
    freeTrainingTitle: 'Microsoft Learn: Präsentationen mit Copilot (MS-4004)',
    sourceIds: ['ms-learn-copilot', 'ms-learn-training-catalog'],
    relatedLibraryId: 'KIKA-011',
    licenseSummary:
      'Erfordert die Microsoft 365 Copilot-Lizenz. Für Corporate Design sollte die Präsentation im Firmen-Master gestartet werden.',
    whenNotToUse:
      'Für reine Textentwürfe sind Word oder Copilot Chat schneller; für Detailgrafiken bleiben Fachwerkzeuge nötig.',
  },
  {
    id: 'copilot-outlook',
    name: 'Copilot in Outlook',
    subtitle: 'Postfach und Termine im Griff',
    shortDescription:
      'Assistent in Outlook für Mail-Zusammenfassungen, Antwortentwürfe, Terminvorbereitung und das Finden offener Zusagen.',
    primaryPurpose:
      'E-Mails und Termine schneller verstehen, vorbereiten und beantworten.',
    whatItDoesBetter:
      'Verdichtet lange Mail-Verläufe direkt im Postfach und entwirft Antworten im Kontext der Konversation.',
    typicalUseCase:
      'Lange Threads zusammenfassen, Antworten entwerfen, Zusagen und Fristen der Woche herausziehen.',
    targetAudience:
      'Mitarbeitende mit Postfach und Kalender in Microsoft 365.',
    availabilityCategory: 'sofort',
    keyStrengths: [
      'Fasst lange E-Mail-Threads strukturiert zusammen',
      'Entwirft Antworten im Ton der Konversation',
      'Bereitet Termine und Besprechungsnotizen vor',
    ],
    knownLimitations: [
      'Sieht nur Postfächer und Kalender, für die du berechtigt bist',
      'Entwürfe dürfen nicht ungeprüft versendet werden',
      'Setzt eine Microsoft 365 Copilot-Lizenz voraus',
    ],
    prerequisites: [
      'Microsoft 365 Copilot-Lizenz',
      'Outlook im Web oder Desktop mit berechtigtem Postfach und Kalender',
    ],
    statusBadge: 'In Outlook · Lizenz nötig',
    officialDocUrl: 'https://support.microsoft.com/de-de/copilot',
    freeTrainingUrl: 'https://learn.microsoft.com/de-de/training/courses/ms-4004',
    freeTrainingTitle: 'Microsoft Learn: Copilot in Outlook (MS-4004)',
    sourceIds: ['ms-learn-copilot', 'ms-support-copilot'],
    licenseSummary:
      'Erfordert die Microsoft 365 Copilot-Lizenz. Der Zugriff folgt den bestehenden Postfach- und Kalenderberechtigungen.',
    whenNotToUse:
      'Für app-übergreifende Planung mit mehreren Ausführungsschritten ist Copilot Cowork die bessere Wahl.',
  },
  {
    id: 'copilot-teams',
    name: 'Copilot in Teams',
    subtitle: 'Meetings und Teamkommunikation',
    shortDescription:
      'Assistent in Teams für Meeting-Zusammenfassungen, Fragen zum Gespräch, Chat-Zusammenfassungen und Aufgabenlisten.',
    primaryPurpose:
      'Meetings und Team-Chats schneller erfassen, nachbereiten und durchsuchen.',
    whatItDoesBetter:
      'Nutzt Transkripte und Chatverläufe direkt im Team-Kontext, ohne manuelles Protokollieren.',
    typicalUseCase:
      'Meeting nachbereiten, offene Entscheidungen finden, Chat-Threads zusammenfassen.',
    targetAudience:
      'Teams-Nutzende, Meetingteilnehmende und Teamleitungen.',
    availabilityCategory: 'sofort',
    keyStrengths: [
      'Meeting-Zusammenfassungen und Aufgaben aus Transkripten',
      'Fragen an das laufende oder vergangene Meeting',
      'Zusammenfassungen von Chat- und Kanal-Threads',
    ],
    knownLimitations: [
      'Transkription und Aufzeichnung müssen aktiviert und freigegeben sein',
      'Live-Funktionen hängen von Lizenz, Tenant und Rollout ab',
      'KI-Zusammenfassungen müssen fachlich geprüft werden',
    ],
    prerequisites: [
      'Microsoft 365 Copilot-Lizenz',
      'Teams mit aktivierter Transkription und passenden Besprechungsrichtlinien',
    ],
    statusBadge: 'In Teams · Lizenz nötig',
    officialDocUrl: 'https://support.microsoft.com/de-de/copilot',
    freeTrainingUrl: 'https://learn.microsoft.com/de-de/training/courses/ms-4004',
    freeTrainingTitle: 'Microsoft Learn: Copilot in Teams (MS-4004)',
    sourceIds: ['ms-learn-copilot', 'ms-support-copilot'],
    relatedLibraryId: 'KIKA-012',
    licenseSummary:
      'Erfordert die Microsoft 365 Copilot-Lizenz. Meeting-Transkripte und Aufzeichnungen unterliegen den Organisationsrichtlinien.',
    whenNotToUse:
      'Für eigene Notizen eignen sich OneNote oder Loop; für die Aufgabensteuerung danach Planner.',
  },
  {
    id: 'copilot-loop',
    name: 'Copilot in Loop',
    subtitle: 'Gemeinsame Notizen und Arbeitsseiten',
    shortDescription:
      'Assistent in Loop für das Strukturieren, Zusammenfassen und Weiterbearbeiten gemeinsamer Seiten und Komponenten.',
    primaryPurpose:
      'Loop-Seiten und gemeinsame Notizen mit KI-Struktur und Zusammenfassungen effizienter bearbeiten.',
    whatItDoesBetter:
      'Arbeitet direkt am gemeinsamen Live-Inhalt, statt Ergebnisse in separate Dokumente zu kopieren.',
    typicalUseCase:
      'Meeting-Agenden, Projektnotizen, Checklisten und gemeinsam gepflegte Arbeitsseiten.',
    targetAudience:
      'Teams, die agil an gemeinsamen Notizen, Agenden und Arbeitsseiten arbeiten.',
    availabilityCategory: 'rollout',
    keyStrengths: [
      'Arbeitet direkt in kollaborativen Loop-Seiten und Komponenten',
      'Fasst Inhalte zusammen und schlägt Struktur vor',
      'Gemeinsame Nutzung über Teams und SharePoint',
    ],
    knownLimitations: [
      'Verfügbarkeit hängt vom Tenant-Rollout ab',
      'Kein Ersatz für Projektplanung oder dauerhafte Wissensgovernance',
      'Berechtigungen und Quellen müssen geprüft werden',
    ],
    prerequisites: [
      'Microsoft 365 Copilot-Lizenz bzw. freigegebene Loop-Funktion',
      'Microsoft Loop im Tenant mit passenden Berechtigungen',
    ],
    statusBadge: 'Rollout · Team-Notizen',
    officialDocUrl: 'https://support.microsoft.com/de-de/copilot',
    freeTrainingUrl: 'https://learn.microsoft.com/de-de/training/courses/ms-4004',
    freeTrainingTitle: 'Microsoft Learn: Copilot im Arbeitsalltag (MS-4004)',
    sourceIds: ['ms-learn-copilot', 'ms-support-copilot'],
    relatedLibraryId: 'KIKA-014',
    licenseSummary:
      'Erfordert je nach Tenant eine berechtigte Copilot-Lizenz und die Freigabe von Loop-Funktionen. Loop selbst läuft über den Microsoft-365-Dienstplan.',
    whenNotToUse:
      'Für persönliche Notizen ist OneNote oft passender; für dauerhafte Team-Wissensseiten SharePoint.',
  },
  {
    id: 'copilot-sharepoint',
    name: 'Copilot in SharePoint',
    subtitle: 'Sites, Seiten und Wissensquellen',
    shortDescription:
      'Assistent in SharePoint für Zusammenfassungen, Seitenerstellung und Arbeit auf berechtigten Site-Inhalten.',
    primaryPurpose:
      'Berechtigte SharePoint-Inhalte zusammenfassen, Seiten erstellen und Wissensarbeit unterstützen.',
    whatItDoesBetter:
      'Nutzt die Site als fachlichen Kontext und erzeugt Inhalte direkt im Ablage- und Berechtigungsrahmen des Teams.',
    typicalUseCase:
      'Intranet-Seiten, Team-Wissensbasis, Richtlinienzusammenfassungen und Site-Inhalte pflegen.',
    targetAudience:
      'Intranet-, Wissens- und Teamverantwortliche sowie Seitenbetreiber.',
    availabilityCategory: 'sofort',
    keyStrengths: [
      'Arbeitet auf berechtigten SharePoint-Inhalten',
      'Unterstützt beim Erstellen und Zusammenfassen von Seiten',
      'Gute Grundlage für Wissens- und Intranet-Arbeit',
    ],
    knownLimitations: [
      'Sieht nur Inhalte, für die du berechtigt bist',
      'Qualität hängt von Informationsarchitektur und Pflege ab',
      'Veröffentlichung und Freigabe bleiben menschliche Aufgaben',
    ],
    prerequisites: [
      'Microsoft 365 Copilot-Lizenz',
      'SharePoint-Site mit passenden Berechtigungen und SharePoint-Dienstplan',
    ],
    statusBadge: 'In SharePoint · Site-Kontext',
    officialDocUrl: 'https://learn.microsoft.com/de-de/copilot/microsoft-365/',
    freeTrainingUrl: 'https://learn.microsoft.com/de-de/training/courses/ms-4004',
    freeTrainingTitle: 'Microsoft Learn: Copilot im Arbeitsalltag (MS-4004)',
    sourceIds: ['ms-learn-copilot', 'ms-learn-training-catalog'],
    relatedLibraryId: 'KIKA-016',
    licenseSummary:
      'Erfordert die Microsoft 365 Copilot-Lizenz sowie einen SharePoint-Dienstplan. Die Site-Berechtigungen gelten unverändert weiter.',
    whenNotToUse:
      'Für schnell wechselnde Textarbeit in Word oder Chat ist der direkte Weg oft schneller; SharePoint braucht Informationspflege.',
  },
  {
    id: 'copilot-onenote',
    name: 'Copilot in OneNote',
    subtitle: 'Notizen strukturieren und ergänzen',
    shortDescription:
      'Assistent in OneNote, der Notizen zusammenfasst, gliedert und daraus Entwürfe oder Aufgaben ableitet.',
    primaryPurpose:
      'Notizen schneller ordnen, verdichten und für die nächste Aktion aufbereiten.',
    whatItDoesBetter:
      'Hält persönliche und geteilte Notizen an einem Ort und bereitet daraus strukturierte Texte vor.',
    typicalUseCase:
      'Meeting-Notizen, Recherche-Sammlungen, persönliche Wissensspeicher und Vorbereitungsnotizen.',
    targetAudience:
      'Einzelpersonen und kleinere Teams mit OneNote-Notizbüchern.',
    availabilityCategory: 'sofort',
    keyStrengths: [
      'Fasst Notizseiten zusammen und schlägt Gliederungen vor',
      'Leitet Entwürfe und Aufgaben aus Notizen ab',
      'Direkte Arbeit im persönlichen Notizbuch',
    ],
    knownLimitations: [
      'Weniger kollaborativ als Loop',
      'Keine Projektsteuerung oder dauerhafte Freigabe-Governance',
      'Funktionsumfang hängt vom Tenant-Rollout ab',
    ],
    prerequisites: [
      'Microsoft 365 Copilot-Lizenz',
      'OneNote im Web oder Desktop mit berechtigtem Notizbuch',
    ],
    statusBadge: 'In OneNote · Notizen',
    officialDocUrl: 'https://learn.microsoft.com/de-de/copilot/microsoft-365/',
    freeTrainingUrl: 'https://learn.microsoft.com/de-de/training/courses/ms-4004',
    freeTrainingTitle: 'Microsoft Learn: Copilot im Arbeitsalltag (MS-4004)',
    sourceIds: ['ms-learn-copilot', 'ms-support-copilot'],
    licenseSummary:
      'Erfordert die Microsoft 365 Copilot-Lizenz; OneNote ist über den Microsoft-365-Dienstplan verfügbar.',
    whenNotToUse:
      'Für Echtzeit-Zusammenarbeit an gemeinsamen Seiten ist Loop oder SharePoint die bessere Wahl.',
  },
  {
    id: 'copilot-planner',
    name: 'Copilot in Planner',
    subtitle: 'Projekte planen und Aufgaben steuern',
    shortDescription:
      'Assistent in Planner für Aufgabenstrukturen, Projektpläne, Status und Zusammenfassungen von Planner-Daten.',
    primaryPurpose:
      'Projektpläne entwerfen, Aufgaben strukturieren und den Planstatus nachvollziehbar zusammenfassen.',
    whatItDoesBetter:
      'Macht aus Kickoff-Notizen oder Statusinformationen direkt eine Aufgabenstruktur mit Verantwortlichkeiten.',
    typicalUseCase:
      'Neues Projekt aufsetzen, Statusbericht aus Planner, Aufgaben aus Meetings nachverfolgen.',
    targetAudience:
      'Projektleitungen, Teamleitungen und Teams mit wiederkehrenden Planungsaufgaben.',
    availabilityCategory: 'rollout',
    keyStrengths: [
      'Erzeugt Aufgabenstrukturen und Buckets aus Projektnotizen',
      'Fasst Planstatus und offene Punkte zusammen',
      'Verbindet Planung mit Meetings und Teams',
    ],
    knownLimitations: [
      'Project Manager Agent und erweiterte Funktionen sind lizenz- und rolloutabhängig',
      'Aufwandsschätzungen und Abhängigkeiten müssen geprüft werden',
      'Kein Ersatz für Projektgovernance und Budgetkontrolle',
    ],
    prerequisites: [
      'Microsoft 365 Copilot-Lizenz',
      'Planner-Plan mit passenden Berechtigungen; für Agent-Funktionen ggf. zusätzliche Lizenz',
    ],
    statusBadge: 'Rollout · Projektplanung',
    officialDocUrl: 'https://support.microsoft.com/de-de/copilot',
    freeTrainingUrl: 'https://learn.microsoft.com/de-de/training/courses/ms-4004',
    freeTrainingTitle: 'Microsoft Learn: Copilot im Arbeitsalltag (MS-4004)',
    sourceIds: ['ms-learn-copilot', 'ms-support-copilot'],
    licenseSummary:
      'Erfordert die Microsoft 365 Copilot-Lizenz. Erweiterte Funktionen wie der Project Manager Agent können zusätzlich lizenz- und rolloutabhängig sein.',
    whenNotToUse:
      'Für persönliche Notizen oder einfache Checklisten ohne Projektstruktur sind OneNote, Loop oder Microsoft To Do oft schneller.',
  },
  {
    id: 'github-copilot',
    name: 'GitHub Copilot',
    subtitle: 'KI-Unterstützung für Entwicklungsteams',
    shortDescription:
      'KI-Assistent für Code-Vorschläge, Erklärungen, Tests, Refactoring und Pull-Request-Reviews in GitHub und der IDE.',
    primaryPurpose:
      'Entwicklungsarbeit beschleunigen und Reviews systematischer vorbereiten.',
    whatItDoesBetter:
      'Arbeitet direkt im Repository und im Pull Request – mit Code-Kontext statt allgemeiner Textbeschreibung.',
    typicalUseCase:
      'Code-Review vorbereiten, Legacy-Code mit Charakterisierungstests refaktorisieren, Fehlerfälle erklären.',
    targetAudience:
      'Entwicklerinnen und Entwickler, Tech Leads und DevOps-Teams.',
    availabilityCategory: 'erweitert',
    keyStrengths: [
      'Inline-Vorschläge und Chat in der IDE',
      'Pull-Request-Reviews mit Priorisierung nach Schweregrad',
      'Unterstützt Tests, Erklärungen und schrittweises Refactoring',
    ],
    knownLimitations: [
      'Ersetzt kein menschliches Approval und keine CI/CD-Prüfungen',
      'Branch Protection, Tests und SAST bleiben Pflicht',
      'Eigenes Lizenzmodell und eigene Governance erforderlich',
    ],
    prerequisites: [
      'GitHub-Copilot-Abonnement (z. B. Business oder Enterprise)',
      'GitHub-Repository und passende Entwicklungsrechte',
    ],
    statusBadge: 'Entwickler-Tool · Eigenes Abo',
    officialDocUrl: 'https://docs.github.com/de/copilot',
    freeTrainingUrl: 'https://learn.microsoft.com/de-de/training/browse/?products=github-copilot',
    freeTrainingTitle: 'Microsoft Learn: GitHub Copilot Schulungen',
    sourceIds: ['github-copilot-docs', 'ms-learn-training-catalog'],
    licenseSummary:
      'GitHub Copilot ist ein eigenes Abonnement und nicht in der Microsoft 365 Copilot-Lizenz enthalten. Abrechnung und Governance laufen über GitHub bzw. die Organisation.',
    whenNotToUse:
      'Für allgemeine Text-, Office- oder Rechercheaufgaben sind die Microsoft-365-Copilot-Werkzeuge passender.',
  },
];

export const PRODUCTS: ProductInfo[] = BASE_PRODUCTS.map((product) => ({
  ...product,
  deepDive: product.deepDive ?? PRODUCT_DEEP_DIVES[product.id],
}));

export const PRODUCT_MAP: Record<CatalogToolId, ProductInfo> = Object.fromEntries(
  PRODUCTS.map((product) => [product.id, product])
) as Record<CatalogToolId, ProductInfo>;
