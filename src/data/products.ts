import type { CatalogToolId, ProductInfo, ToolId } from '../types/domain';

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
    sourceIds: ['ms-learn-copilot'],
    relatedLibraryId: 'KIKA-022',
  },
];

export const CORE_COMPARISON_TOOL_IDS: ToolId[] = [
  'projects',
  'notebooks',
  'workspaces',
];

export const PRODUCT_MAP: Record<CatalogToolId, ProductInfo> = Object.fromEntries(
  PRODUCTS.map((product) => [product.id, product])
) as Record<CatalogToolId, ProductInfo>;
