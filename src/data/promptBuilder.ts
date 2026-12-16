export interface DailyImpulse {
  id: string;
  tag: string;
  title: string;
  tip: string;
  relatedModuleId: string;
}

export interface WorkbenchPreset {
  id: string;
  label: string;
  topic: string;
  goalId: string;
  audienceId: string;
  formatId: string;
  guards: string[];
}

export const DAILY_IMPULSES: DailyImpulse[] = [
  {
    id: 'imp-1',
    tag: 'Prompting',
    title: 'Erst Rückfragen zulassen, dann Ergebnis anfordern',
    tip: 'Statt sofort einen langen Text zu verlangen: „Stelle mir zuerst bis zu 5 gezielte Fragen zu Ziel, Zielgruppe und Format – erst danach erstelle den Entwurf.“',
    relatedModuleId: 'KIKA-007',
  },
  {
    id: 'imp-2',
    tag: 'Faktenprüfung',
    title: '„Erfinde nichts“ ausdrücklich vorgeben',
    tip: 'Ergänze kritische Prompts immer um: „Kennzeichne fehlende Angaben ausdrücklich als unbekannt und erfinde keine Termine oder Zuständigkeiten.“',
    relatedModuleId: 'KIKA-005',
  },
  {
    id: 'imp-3',
    tag: 'Meetings',
    title: 'Angebote von verbindlichen Aufgaben trennen',
    tip: 'Bei Transkript-Auswertungen nachfragen: „Trenne bestätigte Entscheidungen sauber von unverbindlichen Vorschlägen und nenne zu jedem Punkt die Zeitangabe.“',
    relatedModuleId: 'KIKA-013',
  },
  {
    id: 'imp-4',
    tag: 'Agenten',
    title: 'Erst den Ablauf klären, dann den Agenten bauen',
    tip: 'Ein guter Agent startet nicht mit Technik, sondern mit 4 Fragen: Was ist das Ziel? Welche Eingaben braucht er? Welche Regeln gelten? Wie sieht das Format aus?',
    relatedModuleId: 'KIKA-020',
  },
  {
    id: 'imp-5',
    tag: 'Qualitätssicherung',
    title: 'Mit bekanntem Soll-Ergebnis testen',
    tip: 'Teste jeden neuen Agenten oder Prompt zuerst an einem Beispiel, bei dem du die richtige Antwort schon kennst – inklusive eines Falls mit fehlenden Infos.',
    relatedModuleId: 'KIKA-027',
  },
  {
    id: 'imp-6',
    tag: 'Sicherheit',
    title: 'Freigaben vor dem Teilen prüfen',
    tip: 'Wer ein Notizbuch oder einen Workspace teilt, sollte kurz prüfen, welche verknüpften Dateien und Berechtigungen für die Eingeladenen sichtbar werden.',
    relatedModuleId: 'KIKA-023',
  },
  {
    id: 'imp-7',
    tag: 'PowerPoint',
    title: 'Inhalt und Folien-Layout getrennt steuern',
    tip: 'Lass zuerst Struktur, Kernaussagen und Sprechhinweise je Folie ausarbeiten, bevor du das Design und die Textkürzung verfeinerst.',
    relatedModuleId: 'KIKA-011',
  },
  {
    id: 'imp-8',
    tag: 'Quellenarbeit',
    title: 'Weniger, aber geprüfte Quellen liefern bessere Antworten',
    tip: 'Binde in Notizbüchern und Projekten nur wirklich relevante, aktuelle Dokumente ein – veraltete Entwürfe verwirren das Grounding.',
    relatedModuleId: 'KIKA-004',
  },
];

export const WORKBENCH_GOALS = [
  { id: 'summarize', label: 'Meeting oder Dokument auswerten', text: 'Werte die bereitgestellten Informationen strukturiert aus und trenne bestätigte Entscheidungen, offene Aufgaben und offene Fragen.' },
  { id: 'draft', label: 'Konzept oder E-Mail entwerfen', text: 'Erstelle einen klaren, praxisnahen Entwurf für das unten genannte Thema.' },
  { id: 'interview', label: 'Anforderungen per Rückfragen klären', text: 'Stelle mir zunächst höchstens fünf gezielte Rückfragen zu Ziel, Eingaben und Ausgabeformat, bevor du das endgültige Ergebnis erstellst.' },
  { id: 'compare', label: 'Optionen oder Texte vergleichen', text: 'Vergleiche die vorliegenden Varianten übersichtlich nach Vor- und Nachteilen sowie Risiken.' },
  { id: 'analyze', label: 'Zahlen auswerten & Abweichungen erklären', text: 'Analysiere die bereitgestellten Zahlen oder Tabellen. Nenne die wichtigsten Abweichungen mit Fundstelle, trenne Beobachtung und Vermutung und markiere fehlende Angaben.' },
  { id: 'review', label: 'Text prüfen & verbessern', text: 'Prüfe den bereitgestellten Text gegen die genannten Regeln. Liste Abweichungen mit Textstelle und Änderungsvorschlag; erfinde keine Fakten.' },
];

export const WORKBENCH_AUDIENCES = [
  { id: 'team', label: 'Projektteam (kollegial, klar)', text: 'Schreibe für ein Projektteam in klarer, kollegialer Sprache ohne unnötige Fachbegriffe.' },
  { id: 'management', label: 'Führung / Management (kompakt)', text: 'Formuliere für die Führungsebene kompakt, entscheidungsorientiert und auf den Punkt gebracht.' },
  { id: 'beginner', label: 'Einsteiger (einfach erklärt)', text: 'Erkläre für Einsteiger leicht verständlich mit kurzen Sätzen und einem anschaulichen Beispiel.' },
  { id: 'customers', label: 'Kundinnen/Kunden & Öffentlichkeit', text: 'Schreibe für eine externe Zielgruppe: verständlich, markenkonform, ohne interne Abkürzungen oder nicht freigegebene Details.' },
];

export const WORKBENCH_FORMATS = [
  { id: 'bullets', label: 'Max. 5 Bulletpoints', text: 'Gib das Ergebnis als Management-Summary mit maximal fünf prägnanten Stichpunkten aus.' },
  { id: 'table', label: 'Übersichtliche Tabelle', text: 'Stelle das Ergebnis in einer übersichtlichen Tabelle mit klaren Spaltenüberschriften dar.' },
  { id: 'checklist', label: 'Schritt-für-Schritt-Checkliste', text: 'Formatiere die Antwort als nummerierte Schritt-für-Schritt-Checkliste.' },
  { id: 'slides', label: 'Folien-Gliederung (4 Folien)', text: 'Gliedere die Antwort in vier Folien mit Titel, je maximal drei Stichpunkten und kurzen Sprechhinweisen.' },
  { id: 'decision', label: 'Entscheidungsvorlage', text: 'Strukturiere die Antwort als Entscheidungsvorlage: Ausgangslage, zwei bis drei Optionen, Empfehlung, Risiken und offene Punkte.' },
  { id: 'variants', label: 'Drei Kanalvarianten', text: 'Erstelle drei Varianten für unterschiedliche Kanäle mit gleicher Kernbotschaft und jeweils passendem Format und Länge.' },
  { id: 'sequence', label: 'Drei abgestimmte Nachrichten', text: 'Erstelle drei aufeinander abgestimmte Nachrichten (z. B. Einladung, Erinnerung, Follow-up) mit klarer Aktion und konsistenten Angaben.' },
];

export const WORKBENCH_GUARDS = [
  { id: 'no-hallucination', label: 'Keine Fakten/Termine erfinden', text: 'Erfinde keine Zahlen, Termine oder Verantwortlichkeiten. Kennzeichne fehlende Angaben ausdrücklich als unbekannt.' },
  { id: 'cite-sources', label: 'Quellen / Zeitangaben nennen', text: 'Belege jede wichtige Aussage mit der passenden Fundstelle bzw. Quelle aus dem bereitgestellten Material.' },
  { id: 'mark-conflicts', label: 'Widersprüche sichtbar machen', text: 'Falls sich Angaben widersprechen, weise ausdrücklich darauf hin statt eine Version zu raten.' },
  { id: 'data-check', label: 'Nur freigegebene Daten verwenden', text: 'Verwende nur Daten, die für diesen Zweck freigegeben sind. Erkenne personenbezogene oder vertrauliche Angaben und ersetze sie durch Platzhalter.' },
  { id: 'brand-voice', label: 'Marken- und Tonalitätsregeln befolgen', text: 'Befolge die bereitgestellten Marken-, Tonalitäts- und Compliance-Vorgaben. Kennzeichne fehlende Vorgaben ausdrücklich.' },
  { id: 'four-eyes', label: 'Vier-Augen-Prüfung kennzeichnen', text: 'Markiere jede Aussage, die fachlich gegengeprüft werden muss, und kennzeichne, wer sie freigeben muss. Erfinde keine Freigaben.' },
];

export const WORKBENCH_PRESETS: WorkbenchPreset[] = [
  {
    id: 'preset-meeting',
    label: 'Meeting-Zusammenfassung',
    topic: 'Wöchentliches Projektmeeting: Beschlüsse, Zusagen und offene Punkte aus dem Transkript',
    goalId: 'summarize',
    audienceId: 'team',
    formatId: 'table',
    guards: ['no-hallucination', 'cite-sources'],
  },
  {
    id: 'preset-mail',
    label: 'Kritische Mail beantworten',
    topic: 'Eskalierte Kunden- oder Lieferanten-E-Mail sachlich und lösungsorientiert beantworten',
    goalId: 'draft',
    audienceId: 'management',
    formatId: 'bullets',
    guards: ['no-hallucination', 'mark-conflicts'],
  },
  {
    id: 'preset-onboarding',
    label: 'Onboarding-Checkliste',
    topic: 'Einarbeitungsplan für ein neues Teammitglied in den ersten 14 Tagen',
    goalId: 'draft',
    audienceId: 'beginner',
    formatId: 'checklist',
    guards: ['no-hallucination'],
  },
  {
    id: 'preset-excel',
    label: 'Zahlen & Optionen vergleichen',
    topic: 'Zwei Angebots- oder Budgetvarianten für die Entscheidungsvorlage gegenüberstellen',
    goalId: 'compare',
    audienceId: 'management',
    formatId: 'table',
    guards: ['no-hallucination', 'cite-sources', 'mark-conflicts'],
  },
  {
    id: 'preset-variance',
    label: 'Controlling: Abweichungsanalyse',
    topic: 'Plan-Ist-Abweichungen der Kostenstellen im Monatsabschluss',
    goalId: 'analyze',
    audienceId: 'management',
    formatId: 'decision',
    guards: ['no-hallucination', 'cite-sources', 'mark-conflicts', 'four-eyes', 'data-check'],
  },
  {
    id: 'preset-month-comment',
    label: 'Controlling: Monatskommentar',
    topic: 'Kommentar zu den Monatszahlen mit Abweichungen und offenen Ursachen',
    goalId: 'draft',
    audienceId: 'management',
    formatId: 'bullets',
    guards: ['no-hallucination', 'cite-sources', 'four-eyes', 'data-check'],
  },
  {
    id: 'preset-stakeholder',
    label: 'Projekt: Stakeholder-Update',
    topic: 'Kompaktes Status-Update für die Projektleitung mit Entscheidungsbedarf',
    goalId: 'summarize',
    audienceId: 'management',
    formatId: 'bullets',
    guards: ['no-hallucination', 'mark-conflicts', 'four-eyes'],
  },
  {
    id: 'preset-campaign',
    label: 'Marketing: Kampagne auf 3 Kanäle',
    topic: 'Produktankündigung für Intranet, LinkedIn und Newsletter',
    goalId: 'draft',
    audienceId: 'customers',
    formatId: 'variants',
    guards: ['no-hallucination', 'brand-voice', 'data-check'],
  },
  {
    id: 'preset-brand-check',
    label: 'Marketing: Markencheck',
    topic: 'Pressemitteilung gegen Brand-Voice und Compliance-Regeln prüfen',
    goalId: 'review',
    audienceId: 'team',
    formatId: 'checklist',
    guards: ['brand-voice', 'cite-sources', 'data-check'],
  },
  {
    id: 'preset-webinar',
    label: 'Marketing: Webinar-Mails',
    topic: 'Einladung, Erinnerung und Follow-up für ein Kunden-Webinar',
    goalId: 'draft',
    audienceId: 'customers',
    formatId: 'sequence',
    guards: ['no-hallucination', 'brand-voice', 'data-check'],
  },
  {
    id: 'preset-sales-briefing',
    label: 'Vertrieb: Kunden-Briefing',
    topic: 'Gesprächs-Briefing für einen Kundentermin mit offenen Punkten und drei Fragen',
    goalId: 'summarize',
    audienceId: 'team',
    formatId: 'bullets',
    guards: ['no-hallucination', 'cite-sources', 'data-check'],
  },
  {
    id: 'preset-hr-interview',
    label: 'HR: Interview-Leitfaden',
    topic: 'Strukturierter Interview-Leitfaden aus einer Stellenbeschreibung',
    goalId: 'draft',
    audienceId: 'team',
    formatId: 'checklist',
    guards: ['no-hallucination', 'four-eyes', 'data-check'],
  },
  {
    id: 'preset-it-kb',
    label: 'IT: Wissensartikel',
    topic: 'Gelöstes Service-Desk-Ticket als Wissensartikel aufbereiten',
    goalId: 'draft',
    audienceId: 'beginner',
    formatId: 'checklist',
    guards: ['no-hallucination', 'mark-conflicts', 'data-check'],
  },
  {
    id: 'preset-code-review',
    label: 'Entwicklung: Code-Review',
    topic: 'Pull Request mit Fokus auf Sicherheit, Fehlerfälle und Architektur prüfen',
    goalId: 'review',
    audienceId: 'team',
    formatId: 'checklist',
    guards: ['no-hallucination', 'cite-sources', 'four-eyes'],
  },
];
