import type { ProductInfo, ToolId } from '../types/domain';

export const PRODUCTS: ProductInfo[] = [
  {
    id: 'projects',
    name: 'Copilot-Projekte',
    subtitle: 'Persönlicher Arbeitsbereich',
    shortDescription:
      'Organisiere zusammengehörige Chats, Cowork-Aufgaben, Referenzdateien und eigene Projektanweisungen an einem privaten Ort.',
    primaryPurpose:
      'Persönliche, fortlaufende Arbeit strukturieren, ohne Kontext in jedem neuen Chat erneut erklären zu müssen.',
    typicalUseCase:
      'Einzelpersonen, die über Tage oder Wochen an einem Thema, Konzept oder einer Auswertung arbeiten.',
    targetAudience: 'Einzelne Mitarbeitende (persönliche Produktivität)',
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
    statusBadge: 'Aktiv (persönlicher Fokus)',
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
    typicalUseCase:
      'Quellenbasierte Recherche, Lernleitfäden, Einarbeitung in komplexe Themen.',
    targetAudience: 'Wissensarbeitende und Projektteams (Übergang zu Workspaces)',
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
  },
  {
    id: 'workspaces',
    name: 'Copilot Workspaces',
    subtitle: 'Gemeinsamer Team-Arbeitsbereich',
    shortDescription:
      'Zentraler, geteilter Raum für Teams, um Informationen, Dokumente, Seiten und KI-Ergebnisse gemeinsam zu bearbeiten.',
    primaryPurpose:
      'Gemeinsame Wissens- und Dokumentenarbeit im Team entlang eines laufenden Arbeitsstroms.',
    typicalUseCase:
      'Projektteams, die gemeinsam Konzepte, Briefings, Besprechungsnotizen und Dokumente pflegen.',
    targetAudience: 'Teams, Abteilungen und Projektgruppen',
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
    statusBadge: 'Team-Standard',
    officialDocUrl: 'https://learn.microsoft.com/de-de/copilot/microsoft-365/',
    sourceIds: ['ms-learn-copilot', 'ms-support-copilot', 'ms-techcommunity-copilot'],
  },
];

export const PRODUCT_MAP: Record<ToolId, ProductInfo> = Object.fromEntries(
  PRODUCTS.map((product) => [product.id, product])
) as Record<ToolId, ProductInfo>;
