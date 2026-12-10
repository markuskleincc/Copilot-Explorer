export interface DailyImpulse {
  id: string;
  tag: string;
  title: string;
  tip: string;
  relatedModuleId: string;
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
];

export const WORKBENCH_AUDIENCES = [
  { id: 'team', label: 'Projektteam (kollegial, klar)', text: 'Schreibe für ein Projektteam in klarer, kollegialer Sprache ohne unnötige Fachbegriffe.' },
  { id: 'management', label: 'Führung / Management (kompakt)', text: 'Formuliere für die Führungsebene kompakt, entscheidungsorientiert und auf den Punkt gebracht.' },
  { id: 'beginner', label: 'Einsteiger (einfach erklärt)', text: 'Erkläre für Einsteiger leicht verständlich mit kurzen Sätzen und einem anschaulichen Beispiel.' },
];

export const WORKBENCH_FORMATS = [
  { id: 'bullets', label: 'Max. 5 Bulletpoints', text: 'Gib das Ergebnis als Management-Summary mit maximal fünf prägnanten Stichpunkten aus.' },
  { id: 'table', label: 'Übersichtliche Tabelle', text: 'Stelle das Ergebnis in einer übersichtlichen Tabelle mit klaren Spaltenüberschriften dar.' },
  { id: 'checklist', label: 'Schritt-für-Schritt-Checkliste', text: 'Formatiere die Antwort als nummerierte Schritt-für-Schritt-Checkliste.' },
  { id: 'slides', label: 'Folien-Gliederung (4 Folien)', text: 'Gliedere die Antwort in vier Folien mit Titel, je maximal drei Stichpunkten und kurzen Sprechhinweisen.' },
];

export const WORKBENCH_GUARDS = [
  { id: 'no-hallucination', label: 'Keine Fakten/Termine erfinden', text: 'Erfinde keine Zahlen, Termine oder Verantwortlichkeiten. Kennzeichne fehlende Angaben ausdrücklich als unbekannt.' },
  { id: 'cite-sources', label: 'Quellen / Zeitangaben nennen', text: 'Belege jede wichtige Aussage mit der passenden Fundstelle bzw. Quelle aus dem bereitgestellten Material.' },
  { id: 'mark-conflicts', label: 'Widersprüche sichtbar machen', text: 'Falls sich Angaben widersprechen, weise ausdrücklich darauf hin statt eine Version zu raten.' },
];
