import type { ComparisonCell, CopilotAppToolId } from '../types/domain';

export type AppComparisonCriterionId =
  | 'hauptzweck'
  | 'zielgruppe'
  | 'persoenliche-nutzung'
  | 'zusammenarbeit'
  | 'chats'
  | 'aufgaben'
  | 'dateien'
  | 'kontextverwaltung'
  | 'projektanweisungen'
  | 'cowork-unterstuetzung'
  | 'freigaben'
  | 'lizenzvoraussetzungen'
  | 'typische-anwendungsfaelle'
  | 'bekannte-einschraenkungen';

function appCell(
  value: string,
  diffKey: string,
  sourceId = 'ms-learn-copilot'
): ComparisonCell {
  return { value, verified: 'IN PRÜFUNG', sourceId, diffKey };
}

function githubCell(value: string, diffKey: string): ComparisonCell {
  return appCell(value, diffKey, 'github-copilot-docs');
}

/**
 * Vergleichsdaten der neuen Copilot-Oberflächen und von GitHub Copilot.
 * Alle Zellen sind als "IN PRÜFUNG" markiert, bis die fachliche Freigabe vorliegt.
 */
export const APP_COMPARISON_VALUES: Record<
  AppComparisonCriterionId,
  Record<CopilotAppToolId, ComparisonCell>
> = {
  hauptzweck: {
    'copilot-chat': appCell(
      'Zentraler Chat für Fragen, Entwürfe und Recherche mit Work- oder Web-Kontext.',
      'chat-entry'
    ),
    'copilot-word': appCell(
      'Dokumente direkt in Word entwerfen, strukturieren und überarbeiten.',
      'document-work'
    ),
    'copilot-excel': appCell(
      'Tabellen in Excel strukturieren, Formeln vorschlagen und Auffälligkeiten analysieren.',
      'spreadsheet-work'
    ),
    'copilot-powerpoint': appCell(
      'Folienstrukturen und Präsentationen aus vorhandenen Inhalten erzeugen.',
      'presentation-work'
    ),
    'copilot-outlook': appCell(
      'E-Mails und Termine verstehen, verdichten und vorbereiten.',
      'mail-calendar-work'
    ),
    'copilot-teams': appCell(
      'Meetings und Team-Chats zusammenfassen und durchsuchen.',
      'meeting-chat-work'
    ),
    'copilot-loop': appCell(
      'Gemeinsame Loop-Seiten und Notizen strukturieren und zusammenfassen.',
      'loop-work'
    ),
    'copilot-sharepoint': appCell(
      'Berechtigte SharePoint-Inhalte zusammenfassen und Seiten erstellen.',
      'site-knowledge-work'
    ),
    'copilot-onenote': appCell(
      'Notizen strukturieren, zusammenfassen und in Entwürfe überführen.',
      'notes-work'
    ),
    'copilot-planner': appCell(
      'Projektpläne, Aufgaben und Status in Planner strukturieren.',
      'planning-work'
    ),
    'github-copilot': githubCell(
      'Code schreiben, erklären, testen und Pull-Request-Reviews unterstützen.',
      'code-work'
    ),
  },
  zielgruppe: {
    'copilot-chat': appCell(
      'Alle Mitarbeitenden mit Zugriff auf die Microsoft 365 Copilot App.',
      'all-users'
    ),
    'copilot-word': appCell(
      'Alle, die regelmäßig Dokumente, Berichte oder Konzepte schreiben.',
      'all-users'
    ),
    'copilot-excel': appCell(
      'Controlling, Fachabteilungen und alle, die mit Tabellen arbeiten.',
      'analysts-managers'
    ),
    'copilot-powerpoint': appCell(
      'Alle, die Präsentationen erstellen, überarbeiten oder vortragen.',
      'all-users'
    ),
    'copilot-outlook': appCell(
      'Alle Mitarbeitenden mit Postfach und Kalender in Microsoft 365.',
      'all-users'
    ),
    'copilot-teams': appCell(
      'Teams-Nutzende, Meetingteilnehmende und Teamleitungen.',
      'teams'
    ),
    'copilot-loop': appCell(
      'Teams, die gemeinsam an Notizen, Agenden und Arbeitsseiten schreiben.',
      'teams'
    ),
    'copilot-sharepoint': appCell(
      'Intranet-, Wissens- und Teamverantwortliche sowie Seitenbetreiber.',
      'teams'
    ),
    'copilot-onenote': appCell(
      'Wissensarbeitende und Teams mit persönlichen oder geteilten Notizbüchern.',
      'knowledge-workers'
    ),
    'copilot-planner': appCell(
      'Projektleitungen, Teamleitungen und Teams mit Planungsaufgaben.',
      'teams'
    ),
    'github-copilot': githubCell(
      'Entwicklerinnen und Entwickler, Tech Leads und DevOps-Teams.',
      'developers'
    ),
  },
  'persoenliche-nutzung': {
    'copilot-chat': appCell(
      'Sehr hoch – schnelle Fragen und Entwürfe ohne Projektstruktur.',
      'private-first'
    ),
    'copilot-word': appCell(
      'Sehr hoch – direkt am eigenen Dokument arbeiten.',
      'private-first'
    ),
    'copilot-excel': appCell(
      'Sehr hoch – eigene Arbeitsmappe direkt auswerten.',
      'private-first'
    ),
    'copilot-powerpoint': appCell(
      'Sehr hoch – eigene Präsentation strukturieren und kürzen.',
      'private-first'
    ),
    'copilot-outlook': appCell(
      'Sehr hoch – im eigenen Postfach und Kalender arbeiten.',
      'private-first'
    ),
    'copilot-teams': appCell(
      'Gut für Meeting-Rückblick und Chatfragen; primär auf Team-Kontext ausgerichtet.',
      'team-first'
    ),
    'copilot-loop': appCell(
      'Gut für eigene Seiten, aber funktional auf gemeinsame Bearbeitung ausgerichtet.',
      'team-first'
    ),
    'copilot-sharepoint': appCell(
      'Eher Site- und Teamfokus; private Nutzung eingeschränkt.',
      'team-first'
    ),
    'copilot-onenote': appCell(
      'Sehr hoch – persönliches Notizbuch als ruhiger Arbeitsort.',
      'private-first'
    ),
    'copilot-planner': appCell(
      'Für eigene Aufgaben nutzbar, primär aber Team-Planung.',
      'team-first'
    ),
    'github-copilot': githubCell(
      'Sehr hoch – persönliche Arbeit in IDE und Repository.',
      'private-first'
    ),
  },
  zusammenarbeit: {
    'copilot-chat': appCell(
      'Ergebnisse teilen über Pages, Dateien oder Teams; kein eigener Team-Raum.',
      'output-share'
    ),
    'copilot-word': appCell(
      'Gemeinsam im Word-Dokument mit Co-Authoring; Copilot unterstützt den Text.',
      'document-collab'
    ),
    'copilot-excel': appCell(
      'Gemeinsam an der Arbeitsmappe; Copilot arbeitet auf der Datei.',
      'document-collab'
    ),
    'copilot-powerpoint': appCell(
      'Gemeinsam im Deck; Copilot erzeugt und überarbeitet Folien.',
      'document-collab'
    ),
    'copilot-outlook': appCell(
      'Indirekt über Mails, Kalendereinträge und geteilte Postfächer.',
      'indirect-collab'
    ),
    'copilot-teams': appCell(
      'Sehr hoch – Meeting, Chat und Kanal direkt im Team.',
      'full-team-collab'
    ),
    'copilot-loop': appCell(
      'Sehr hoch – Echtzeit-Co-Authoring an Seiten und Komponenten.',
      'full-team-collab'
    ),
    'copilot-sharepoint': appCell(
      'Sehr hoch – Site- und Seitenarbeit im Team mit Berechtigungen.',
      'full-team-collab'
    ),
    'copilot-onenote': appCell(
      'Geteilte Notizbücher möglich; weniger Echtzeit als Loop.',
      'notebook-collab'
    ),
    'copilot-planner': appCell(
      'Sehr hoch – Aufgaben und Plan gemeinsam im Team.',
      'full-team-collab'
    ),
    'github-copilot': githubCell(
      'PR-Reviews und gemeinsame Regeln im Repository.',
      'dev-collab'
    ),
  },
  chats: {
    'copilot-chat': appCell(
      'Zentraler Chat mit Verlauf; dauerhafte Struktur über Projekte oder Workspaces.',
      'central-chat'
    ),
    'copilot-word': appCell(
      'Dokumentbezogener Chat innerhalb von Word.',
      'in-app-chat'
    ),
    'copilot-excel': appCell(
      'Dateibezogener Chat innerhalb von Excel.',
      'in-app-chat'
    ),
    'copilot-powerpoint': appCell(
      'Präsentationsbezogener Chat innerhalb von PowerPoint.',
      'in-app-chat'
    ),
    'copilot-outlook': appCell(
      'Chat im Kontext von Mail und Kalender.',
      'in-app-chat'
    ),
    'copilot-teams': appCell(
      'Eingebettet in Meeting-Chat, Kanal und Teams-Oberfläche.',
      'meeting-chat'
    ),
    'copilot-loop': appCell(
      'Chat zur geöffneten Loop-Seite oder Komponente.',
      'in-app-chat'
    ),
    'copilot-sharepoint': appCell(
      'Chat im Kontext von Site und Seite.',
      'in-app-chat'
    ),
    'copilot-onenote': appCell(
      'Chat im Kontext des geöffneten Notizbuchs.',
      'in-app-chat'
    ),
    'copilot-planner': appCell(
      'Chat im Kontext von Plan und Aufgaben; Agent-Funktionen rolloutabhängig.',
      'in-app-chat'
    ),
    'github-copilot': githubCell(
      'Eigener Entwickler-Chat in IDE und GitHub, getrennt vom M365-Chat.',
      'code-chat'
    ),
  },
  aufgaben: {
    'copilot-chat': appCell(
      'Einzelne Fragen und Entwürfe; mehrstufige Aktionen über Agenten oder Cowork.',
      'chat-tasks'
    ),
    'copilot-word': appCell(
      'Entwerfen, Umschreiben und Zusammenfassen im Dokument.',
      'doc-focus'
    ),
    'copilot-excel': appCell(
      'Formatieren, Formeln vorschlagen und Auffälligkeiten auswerten.',
      'analysis-tasks'
    ),
    'copilot-powerpoint': appCell(
      'Folien erstellen, Texte kürzen und Sprechnotizen ergänzen.',
      'presentation-tasks'
    ),
    'copilot-outlook': appCell(
      'Mails zusammenfassen, Antworten entwerfen und Termine vorbereiten.',
      'mail-tasks'
    ),
    'copilot-teams': appCell(
      'Meeting-Aufgaben erkennen und Zusammenfassungen liefern.',
      'meeting-tasks'
    ),
    'copilot-loop': appCell(
      'Zusammenfassen, umstrukturieren und Aufgabenlisten im Loop pflegen.',
      'doc-focus'
    ),
    'copilot-sharepoint': appCell(
      'Seiten erstellen, Inhalte zusammenfassen und Wissensarbeit unterstützen.',
      'knowledge-focus'
    ),
    'copilot-onenote': appCell(
      'Notizen gliedern, zusammenfassen und Aufgaben daraus ableiten.',
      'knowledge-focus'
    ),
    'copilot-planner': appCell(
      'Aufgaben, Buckets, Abhängigkeiten und Status im Plan pflegen.',
      'planning-tasks'
    ),
    'github-copilot': githubCell(
      'Code erzeugen, erklären, testen und Review-Funde priorisieren.',
      'dev-tasks'
    ),
  },
  dateien: {
    'copilot-chat': appCell(
      'Dateianhänge und Referenzen; Work-Grounding auf berechtigte Dateien.',
      'chat-files'
    ),
    'copilot-word': appCell(
      'Arbeitet mit dem geöffneten Dokument und referenzierten Dateien.',
      'app-files'
    ),
    'copilot-excel': appCell(
      'Arbeitet mit der geöffneten Arbeitsmappe und formatierten Tabellen.',
      'app-files'
    ),
    'copilot-powerpoint': appCell(
      'Nutzt das geöffnete Deck und referenzierte Quellen.',
      'app-files'
    ),
    'copilot-outlook': appCell(
      'Nutzt Mails, Anhänge und Kalendereinträge im berechtigten Postfach.',
      'mail-files'
    ),
    'copilot-teams': appCell(
      'Nutzt Meeting-Transkripte, Chatverläufe und geteilte Dateien.',
      'meeting-files'
    ),
    'copilot-loop': appCell(
      'Arbeitet auf Seiten und Komponenten der Loop-Umgebung.',
      'loop-files'
    ),
    'copilot-sharepoint': appCell(
      'Arbeitet mit Site-Inhalten, Bibliotheken und Seiten.',
      'site-files'
    ),
    'copilot-onenote': appCell(
      'Arbeitet mit Seiten und Anhängen im Notizbuch.',
      'notebook-files'
    ),
    'copilot-planner': appCell(
      'Nutzt Plandaten, Aufgaben und Anhänge im Planner.',
      'plan-files'
    ),
    'github-copilot': githubCell(
      'Arbeitet mit Repository-Dateien, Diffs und Pull Requests.',
      'repo-files'
    ),
  },
  kontextverwaltung: {
    'copilot-chat': appCell(
      'Work- oder Web-Kontext je nach Modus; Zugriff auf berechtigte M365-Inhalte.',
      'chat-context'
    ),
    'copilot-word': appCell(
      'Dokumentinhalt und referenzierte Dateien; Berechtigungen bleiben wirksam.',
      'document-context'
    ),
    'copilot-excel': appCell(
      'Geöffnete Arbeitsmappe und formatierte Tabellen.',
      'tabular-context'
    ),
    'copilot-powerpoint': appCell(
      'Geöffnetes Deck und referenzierte Quelldateien.',
      'deck-context'
    ),
    'copilot-outlook': appCell(
      'Berechtigtes Postfach und Kalender über Work IQ.',
      'mail-calendar-context'
    ),
    'copilot-teams': appCell(
      'Meeting-Gespräch, Transkript und Team-Chatverlauf.',
      'meeting-context'
    ),
    'copilot-loop': appCell(
      'Aktuelle Loop-Seite und Komponenteninhalt.',
      'page-context'
    ),
    'copilot-sharepoint': appCell(
      'Site-Kontext und berechtigte Bibliotheksinhalte.',
      'site-context'
    ),
    'copilot-onenote': appCell(
      'Geöffnetes Notizbuch und aktuelle Seiten.',
      'notebook-context'
    ),
    'copilot-planner': appCell(
      'Plandaten, Aufgaben und Projektkontext.',
      'plan-context'
    ),
    'github-copilot': githubCell(
      'Repository, geöffnete Dateien und Pull Request.',
      'repo-context'
    ),
  },
  projektanweisungen: {
    'copilot-chat': appCell(
      'Keine dauerhaften Projektregeln; Vorgaben pro Prompt.',
      'prompt-only'
    ),
    'copilot-word': appCell(
      'Keine dauerhaften Projektregeln; Stil- und Formatvorgaben pro Auftrag.',
      'prompt-only'
    ),
    'copilot-excel': appCell(
      'Keine dauerhaften Projektregeln; Analyse- und Formatvorgaben pro Auftrag.',
      'prompt-only'
    ),
    'copilot-powerpoint': appCell(
      'Keine dauerhaften Projektregeln; Template und Stil werden pro Präsentation gewählt.',
      'prompt-only'
    ),
    'copilot-outlook': appCell(
      'Keine dauerhaften Projektregeln; Tonalität und Format pro Prompt.',
      'prompt-only'
    ),
    'copilot-teams': appCell(
      'Keine dauerhaften Projektregeln; Meeting- und Chat-Prompts.',
      'prompt-only'
    ),
    'copilot-loop': appCell(
      'Keine dauerhaften Projektregeln; Vorgaben pro Seite oder Chat.',
      'prompt-only'
    ),
    'copilot-sharepoint': appCell(
      'Keine dauerhaften Projektregeln; Site- und Seiten-Prompts.',
      'prompt-only'
    ),
    'copilot-onenote': appCell(
      'Keine dauerhaften Projektregeln; Vorgaben pro Notizbuchauftrag.',
      'prompt-only'
    ),
    'copilot-planner': appCell(
      'Keine frei definierbaren Dauerregeln; Plan und Projektauftrag liefern den Kontext.',
      'prompt-only'
    ),
    'github-copilot': githubCell(
      'Repo- und Pfadanweisungen, z. B. .github/copilot-instructions.md, sind möglich.',
      'custom-instructions-yes'
    ),
  },
  'cowork-unterstuetzung': {
    'copilot-chat': appCell(
      'Zentrale Chat-Oberfläche für Agenten; Copilot Chat selbst führt keine Aktionen aus.',
      'agent-entry'
    ),
    'copilot-word': appCell(
      'Kein eigener Agent; kann Ziel von Cowork-Aktionen sein.',
      'agent-target'
    ),
    'copilot-excel': appCell(
      'Kein eigener Agent; kann Ziel von Cowork-Aktionen sein.',
      'agent-target'
    ),
    'copilot-powerpoint': appCell(
      'Kein eigener Agent; kann Ziel von Cowork-Aktionen sein.',
      'agent-target'
    ),
    'copilot-outlook': appCell(
      'Kein eigener Agent; kann Ziel von Cowork-Aktionen sein.',
      'agent-target'
    ),
    'copilot-teams': appCell(
      'Meeting-Zusammenfassungen und Agenten-Aufrufe im Teamkontext; kein eigener Cowork-Ersatz.',
      'agent-target'
    ),
    'copilot-loop': appCell(
      'Cowork-Anbindung ist rolloutabhängig; kein dokumentierter Kernnutzen.',
      'cowork-rollout'
    ),
    'copilot-sharepoint': appCell(
      'Cowork-Anbindung ist rolloutabhängig; Site-Inhalte können als Kontext dienen.',
      'cowork-rollout'
    ),
    'copilot-onenote': appCell(
      'Keine dokumentierte direkte Cowork-Steuerung.',
      'cowork-unverified'
    ),
    'copilot-planner': appCell(
      'Project Manager Agent bzw. Cowork-Anbindung je nach Rollout und Lizenz.',
      'cowork-rollout'
    ),
    'github-copilot': githubCell(
      'Eigenes Ökosystem außerhalb von Microsoft 365 Cowork.',
      'separate-ecosystem'
    ),
  },
  freigaben: {
    'copilot-chat': appCell(
      'Ergebnisse teilen über Pages, Dateien oder Chat; kein eigener Freigaberaum.',
      'output-share-only'
    ),
    'copilot-word': appCell(
      'Über normale OneDrive-/SharePoint-Freigaben des Dokuments.',
      'team-share'
    ),
    'copilot-excel': appCell(
      'Über normale OneDrive-/SharePoint-Freigaben der Arbeitsmappe.',
      'team-share'
    ),
    'copilot-powerpoint': appCell(
      'Über normale OneDrive-/SharePoint-Freigaben des Decks.',
      'team-share'
    ),
    'copilot-outlook': appCell(
      'Über Mail-, Anhangs- und Kalenderfreigaben; Entwürfe nicht ungeprüft senden.',
      'output-share-only'
    ),
    'copilot-teams': appCell(
      'Über Teams- und SharePoint-Berechtigungen; Transkripte nur mit Freigabe.',
      'team-share'
    ),
    'copilot-loop': appCell(
      'Über Loop-Komponenten und die zugrunde liegenden Teams-/SharePoint-Rechte.',
      'team-share'
    ),
    'copilot-sharepoint': appCell(
      'Über Site- und Seitenberechtigungen; Veröffentlichung bleibt menschlich.',
      'team-share'
    ),
    'copilot-onenote': appCell(
      'Über OneNote-/SharePoint-Freigaben des Notizbuchs.',
      'notebook-share'
    ),
    'copilot-planner': appCell(
      'Über Plan- und Aufgabenberechtigungen in Planner/Teams.',
      'team-share'
    ),
    'github-copilot': githubCell(
      'Über GitHub-Berechtigungen, Pull Requests und Branch Protection.',
      'repo-permissions'
    ),
  },
  lizenzvoraussetzungen: {
    'copilot-chat': appCell(
      'Chat-Basis ohne Add-on; Work-Grounding und erweiterte Funktionen mit Microsoft 365 Copilot-Lizenz.',
      'chat-basis-or-license'
    ),
    'copilot-word': appCell(
      'Microsoft 365 Copilot-Lizenz und Word-Dienstplan.',
      'm365-copilot-license'
    ),
    'copilot-excel': appCell(
      'Microsoft 365 Copilot-Lizenz und Excel-Dienstplan.',
      'm365-copilot-license'
    ),
    'copilot-powerpoint': appCell(
      'Microsoft 365 Copilot-Lizenz und PowerPoint-Dienstplan.',
      'm365-copilot-license'
    ),
    'copilot-outlook': appCell(
      'Microsoft 365 Copilot-Lizenz und Outlook-Dienstplan.',
      'm365-copilot-license'
    ),
    'copilot-teams': appCell(
      'Microsoft 365 Copilot-Lizenz und Teams-Dienstplan; Transkription freigegeben.',
      'm365-copilot-license'
    ),
    'copilot-loop': appCell(
      'Microsoft 365 Copilot-Lizenz; Loop-Funktionen zusätzlich rollouthängig.',
      'm365-copilot-license'
    ),
    'copilot-sharepoint': appCell(
      'Microsoft 365 Copilot-Lizenz und SharePoint-Dienstplan.',
      'm365-copilot-license'
    ),
    'copilot-onenote': appCell(
      'Microsoft 365 Copilot-Lizenz und OneNote-Dienstplan.',
      'm365-copilot-license'
    ),
    'copilot-planner': appCell(
      'Microsoft 365 Copilot-Lizenz; Project Manager Agent ggf. zusätzlich lizenz- und rollouthängig.',
      'm365-copilot-license'
    ),
    'github-copilot': githubCell(
      'GitHub Copilot-Abonnement (Business/Enterprise); nicht in Microsoft 365 Copilot enthalten.',
      'github-copilot-license'
    ),
  },
  'typische-anwendungsfaelle': {
    'copilot-chat': appCell(
      'Kurzrecherche, Umformulieren, Zusammenfassen, Prompt-Entwurf.',
      'usecase-chat'
    ),
    'copilot-word': appCell(
      'Berichte, Konzepte, Kommentare und Interviewleitfäden verfassen.',
      'usecase-document'
    ),
    'copilot-excel': appCell(
      'Plan-Ist-Werte, Reisekosten und Exporte strukturieren und auswerten.',
      'usecase-data'
    ),
    'copilot-powerpoint': appCell(
      'Management-Präsentation aus Word-Konzept, Foliensatz verdichten.',
      'usecase-presentation'
    ),
    'copilot-outlook': appCell(
      'Langen Thread zusammenfassen, Antwort entwerfen, Zusagen der Woche finden.',
      'usecase-email'
    ),
    'copilot-teams': appCell(
      'Meeting nachbereiten, Entscheidungen und Aufgaben aus dem Transkript ziehen.',
      'usecase-meeting'
    ),
    'copilot-loop': appCell(
      'Agenda, Projektnotizen und Checklisten gemeinsam pflegen.',
      'usecase-team'
    ),
    'copilot-sharepoint': appCell(
      'Intranet-Seite erstellen, Richtlinien zusammenfassen, Team-Wissen pflegen.',
      'usecase-knowledge'
    ),
    'copilot-onenote': appCell(
      'Meeting-Notizen, Recherche-Sammlungen und persönliche Wissensspeicher.',
      'usecase-notes'
    ),
    'copilot-planner': appCell(
      'Projekt aus Kickoff-Notizen aufsetzen, Status und offene Aufgaben zusammenfassen.',
      'usecase-planning'
    ),
    'github-copilot': githubCell(
      'Code-Review, Legacy-Refactoring, Tests und Erklärungen im Repository.',
      'usecase-code'
    ),
  },
  'bekannte-einschraenkungen': {
    'copilot-chat': appCell(
      'Kein dauerhafter Arbeitsbereich; Antworten prüfen; Lizenz- und Tenant-Unterschiede.',
      'limitation-chat'
    ),
    'copilot-word': appCell(
      'Fachliche Prüfung nötig; kann bei fehlendem Kontext ergänzen; Lizenz nötig.',
      'limitation-word'
    ),
    'copilot-excel': appCell(
      'Werte und Formeln nachrechnen; Datenqualität entscheidend; personenbezogene Daten nur mit Freigabe.',
      'limitation-excel'
    ),
    'copilot-powerpoint': appCell(
      'Layout und Zahlen nacharbeiten; Detailtiefe bei großen Dokumenten begrenzt.',
      'limitation-powerpoint'
    ),
    'copilot-outlook': appCell(
      'Nur berechtigte Postfächer; Entwürfe nie ungeprüft senden; sensible Inhalte schützen.',
      'limitation-outlook'
    ),
    'copilot-teams': appCell(
      'Transkription und Richtlinien beachten; Live-Funktionen rollouthängig; Aufgaben bestätigen.',
      'limitation-teams'
    ),
    'copilot-loop': appCell(
      'Tenant-Rollout; kein Ersatz für Projektplanung oder Wissensgovernance; Berechtigungen prüfen.',
      'limitation-loop'
    ),
    'copilot-sharepoint': appCell(
      'Berechtigungen und Informationsarchitektur entscheiden; Veröffentlichung prüfen.',
      'limitation-sharepoint'
    ),
    'copilot-onenote': appCell(
      'Weniger kollaborativ; keine Projektsteuerung; Rollout je Tenant.',
      'limitation-onenote'
    ),
    'copilot-planner': appCell(
      'Schätzungen und Abhängigkeiten prüfen; Agent-Funktionen lizenz- und rollouthängig; kein PMO-Ersatz.',
      'limitation-planner'
    ),
    'github-copilot': githubCell(
      'Menschliches Approval, CI und SAST bleiben Pflicht; eigenes Lizenz- und Governance-Modell.',
      'limitation-github'
    ),
  },
};
