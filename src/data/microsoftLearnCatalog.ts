import type { CatalogToolId } from '../types/domain';

export interface MicrosoftLearnEntry {
  id: string;
  toolIds: CatalogToolId[];
  title: string;
  kind: 'Microsoft Learn' | 'Microsoft Support' | 'GitHub Docs';
  summary: string;
  url: string;
}

export function buildMicrosoftLearnSearchUrl(query: string): string {
  const encoded = encodeURIComponent(query.trim());
  return `https://learn.microsoft.com/de-de/search/?terms=${encoded}&category=Training`;
}

export const MICROSOFT_LEARN_CATALOG: MicrosoftLearnEntry[] = [
  {
    id: 'ml-m365-apps',
    toolIds: ['copilot-word', 'copilot-excel', 'copilot-powerpoint', 'copilot-outlook', 'copilot-onenote'],
    title: 'Work Smarter with Copilot Across Your Microsoft 365 Apps',
    kind: 'Microsoft Learn',
    summary:
      'Praxismodul für den Einstieg in Word, PowerPoint, Excel, Outlook und OneNote mit konkreten Alltagsaufgaben.',
    url: 'https://learn.microsoft.com/training/modules/copilot-office-applications/',
  },
  {
    id: 'ml-ms4018-path',
    toolIds: ['copilot-word', 'copilot-excel', 'copilot-powerpoint', 'copilot-teams', 'copilot-outlook', 'analyst', 'notebooks'],
    title: 'Draft, Analyze, and Present with Microsoft Copilot (MS-4018)',
    kind: 'Microsoft Learn',
    summary:
      'Umfangreicher Lernpfad für Entwerfen, Datenanalyse und Präsentieren über die wichtigsten M365-Apps hinweg.',
    url: 'https://learn.microsoft.com/training/paths/draft-analyze-present-microsoft-copilot/',
  },
  {
    id: 'ms-excel-start',
    toolIds: ['copilot-excel', 'analyst'],
    title: 'Get started with Copilot in Excel',
    kind: 'Microsoft Support',
    summary:
      'Direkte Schritt-für-Schritt-Hilfe für Formeln, Tabellenformatierung, Diagramme und Datenanalysen in Excel.',
    url: 'https://support.microsoft.com/en-us/office/get-started-with-copilot-in-excel-42464bc1-a279-45e0-9ef7-ae7c9656a59b',
  },
  {
    id: 'ms-powerpoint-start',
    toolIds: ['copilot-powerpoint'],
    title: 'Create a new presentation with Copilot in PowerPoint',
    kind: 'Microsoft Support',
    summary:
      'Anleitung zum Erstellen neuer Präsentationen aus Prompts oder Dokumenten, inkl. Sprechernotizen und Folienstruktur.',
    url: 'https://support.microsoft.com/en-us/office/create-a-new-presentation-with-copilot-in-powerpoint-9aa96abb-fde3-4cb7-82ff-3c7eb22cf2dd',
  },
  {
    id: 'ms-word-start',
    toolIds: ['copilot-word'],
    title: 'Welcome to Copilot in Word',
    kind: 'Microsoft Support',
    summary:
      'Erste Schritte für Entwürfe, Umformulierungen, Zusammenfassungen und Fragen direkt im geöffneten Word-Dokument.',
    url: 'https://support.microsoft.com/en-us/office/welcome-to-copilot-in-word-e685f0cd-cae1-4560-a548-d30907d0f171',
  },
  {
    id: 'ms-outlook-start',
    toolIds: ['copilot-outlook'],
    title: 'Get started with Copilot in Outlook',
    kind: 'Microsoft Support',
    summary:
      'Lange E-Mail-Verläufe zusammenfassen, Antwortentwürfe erstellen und Tonfall mit Coaching verbessern.',
    url: 'https://support.microsoft.com/en-us/office/get-started-with-copilot-in-outlook-67a3acd4-12af-48c1-9d93-b4f24c3643bc',
  },
  {
    id: 'ms-facilitator-guide',
    toolIds: ['facilitator-loop', 'copilot-teams'],
    title: 'Facilitator in Microsoft Teams Meetings',
    kind: 'Microsoft Support',
    summary:
      'Offizielle Anleitung zu Agenda, Zeitstrahl, Countdown-Timern, @Facilitator-Steuerung und Live-Notizen.',
    url: 'https://support.microsoft.com/en-us/office/facilitator-in-microsoft-teams-meetings-37657f91-39b5-40eb-9421-45141e3ce9f6',
  },
  {
    id: 'ml-facilitator-admin',
    toolIds: ['facilitator-loop', 'copilot-teams', 'copilot-loop'],
    title: 'Set up Facilitator in Microsoft Teams (Admin-Leitfaden)',
    kind: 'Microsoft Learn',
    summary:
      'Technische Voraussetzungen für IT-Admins: App-Berechtigungen, Loop-Umgebungen und Transkriptionsrichtlinien.',
    url: 'https://learn.microsoft.com/en-us/microsoftteams/facilitator-agent',
  },
  {
    id: 'ml-facilitator-module',
    toolIds: ['facilitator-loop', 'copilot-teams'],
    title: 'Improve Meeting Collaboration With Facilitator in Teams',
    kind: 'Microsoft Learn',
    summary:
      'Spezialisiertes Trainingsmodul rund um Besprechungsmoderation und Zusammenarbeit mit Facilitator in Teams.',
    url: 'https://learn.microsoft.com/training/achievements/facilitator-in-microsoft-teams-social',
  },
  {
    id: 'ml-ms4004-course',
    toolIds: ['copilot-chat', 'copilot-teams', 'copilot-loop', 'copilot-sharepoint', 'copilot-planner', 'projects'],
    title: 'Kurs MS-4004: Copilot im Arbeitsalltag anwenden',
    kind: 'Microsoft Learn',
    summary:
      'Offizieller Einsteiger- und Praxiskurs zu Microsoft 365 Copilot über Chat, Teams, Dokumente und Zusammenarbeit.',
    url: 'https://learn.microsoft.com/de-de/training/courses/ms-4004',
  },
  {
    id: 'ml-agent-builder',
    toolIds: ['agent-builder'],
    title: 'Agent Builder: Eigene deklarative Agenten erstellen',
    kind: 'Microsoft Learn',
    summary:
      'No-Code-Dokumentation für eigene Agenten mit Wissensquellen, Schutzregeln und gezieltem Teilen.',
    url: 'https://learn.microsoft.com/de-de/microsoft-365/copilot/extensibility/agent-builder-build-agents',
  },
  {
    id: 'ml-copilot-studio',
    toolIds: ['copilot-studio', 'agent-builder'],
    title: 'Copilot Studio: Agenten-Architektur & Lernpfad',
    kind: 'Microsoft Learn',
    summary:
      'Übersicht und Trainingspfad für erweiterte Agenten, Workflows, Konnektoren und systematische Tests.',
    url: 'https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-overview',
  },
  {
    id: 'ml-skills-plugins',
    toolIds: ['skills-plugins'],
    title: 'Skills & Plugins für Microsoft Copilot',
    kind: 'Microsoft Learn',
    summary:
      'Technische Dokumentation zu wiederverwendbaren Skills und Plugin-Paketen in Microsoft 365.',
    url: 'https://learn.microsoft.com/de-de/plugins/plugin-type-skills',
  },
  {
    id: 'ml-edp-security',
    toolIds: ['copilot-chat', 'workspaces', 'projects', 'cowork', 'researcher', 'copilot-pages', 'copilot-sharepoint'],
    title: 'Enterprise Data Protection & Datenschutz in M365 Copilot',
    kind: 'Microsoft Learn',
    summary:
      'Grundlagen zu Mandantentrennung, Berechtigungen und Datenschutz bei der Arbeit mit Copilot und Copilot Chat.',
    url: 'https://learn.microsoft.com/de-de/copilot/microsoft-365/enterprise-data-protection',
  },
  {
    id: 'gh-copilot-docs',
    toolIds: ['github-copilot'],
    title: 'GitHub Copilot – Offizielle Dokumentation',
    kind: 'GitHub Docs',
    summary:
      'Anleitungen zu Code-Vorschlägen, IDE-Chat, Pull-Request-Reviews, Policies und Governance.',
    url: 'https://docs.github.com/de/copilot',
  },
];

export function getLearnEntriesForTool(toolId: CatalogToolId): MicrosoftLearnEntry[] {
  return MICROSOFT_LEARN_CATALOG.filter((entry) => entry.toolIds.includes(toolId));
}
