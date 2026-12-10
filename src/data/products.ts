import type { CatalogToolId, ProductInfo } from '../types/domain';

export const PRODUCTS: ProductInfo[] = [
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
  },
  {
    id: 'cowork',
    name: 'Copilot Cowork',
    subtitle: 'Agentische Aufgabenausführung',
    shortDescription:
      'Plant und erledigt mehrstufige Aufgaben über Outlook, Teams, Kalender und Dateien hinweg – mit menschlicher Freigabe vor kritischen Schritten.',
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
  },
  {
    id: 'analyst',
    name: 'Analyst Agent',
    subtitle: 'Datenanalyse & Auswertung',
    shortDescription:
      'Vorgefertigter Reasoning-Agent für Rohdaten: wertet Tabellen und mehrere Dateien aus, rechnet nachvollziehbar und erstellt Visualisierungen.',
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
  },
];

export const PRODUCT_MAP: Record<CatalogToolId, ProductInfo> = Object.fromEntries(
  PRODUCTS.map((product) => [product.id, product])
) as Record<CatalogToolId, ProductInfo>;
