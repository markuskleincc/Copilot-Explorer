import {
  ChevronDown,
  Download,
  Pencil,
  Plus,
  RotateCcw,
  Save,
  Search,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  createEntryId,
  EDITORIAL_AREA_LABELS,
  editorialStore,
  type EditorialArea,
  type EditorialEntry,
} from '../logic/editorialStore';

const AREAS: EditorialArea[] = ['recipes', 'labs', 'tools', 'quiz', 'sources'];

const EMPTY_FORM = (area: EditorialArea): EditorialEntry => ({
  id: createEntryId(area),
  area,
  title: '',
  summary: '',
  categoryOrRole: '',
  urlOrRef: '',
  details: '',
  isCustom: true,
  updatedAt: new Date().toISOString(),
});

interface EditorialStudioProps {
  defaultOpen?: boolean;
  defaultArea?: EditorialArea;
}

export function EditorialStudio({
  defaultOpen = false,
  defaultArea = 'recipes',
}: EditorialStudioProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [activeArea, setActiveArea] = useState<EditorialArea>(defaultArea);
  const [revision, setRevision] = useState(0);
  const [editing, setEditing] = useState<EditorialEntry | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (defaultOpen) {
      setIsOpen(true);
    }
    setActiveArea(defaultArea);
  }, [defaultOpen, defaultArea]);

  const items = useMemo(
    () => editorialStore.listMerged(activeArea),
    [activeArea, revision]
  );

  const totalChanges = useMemo(
    () => editorialStore.countChanges(),
    [revision]
  );

  const visibleItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.categoryOrRole.toLowerCase().includes(q)
    );
  }, [items, query]);

  const bump = () => setRevision((prev) => prev + 1);

  const handleSave = (event: React.FormEvent) => {
    event.preventDefault();
    if (!editing || !editing.title.trim()) {
      setStatusMessage('Bitte mindestens einen Titel eingeben.');
      return;
    }
    editorialStore.upsert({
      ...editing,
      title: editing.title.trim(),
      summary: editing.summary.trim(),
      categoryOrRole: editing.categoryOrRole.trim() || 'Allgemein',
      urlOrRef: editing.urlOrRef?.trim() ?? '',
      details: editing.details?.trim() ?? '',
    });
    const savedTitle = editing.title.trim();
    setEditing(null);
    bump();
    setStatusMessage(`„${savedTitle}“ gespeichert und direkt live in der App aktiv.`);
  };

  const handleDelete = (item: EditorialEntry) => {
    editorialStore.remove(item.area, item.id);
    if (expandedId === item.id) setExpandedId(null);
    bump();
    setStatusMessage(`„${item.title}“ ausgeblendet bzw. gelöscht.`);
  };

  const handleExport = () => {
    const blob = new Blob([editorialStore.exportJson()], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'copilot-explorer-inhalte.json';
    link.click();
    URL.revokeObjectURL(url);
    setStatusMessage('Änderungen als JSON exportiert.');
  };

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        editorialStore.importJson(String(reader.result ?? ''));
        bump();
        setStatusMessage('JSON-Änderungen erfolgreich geladen und live aktiviert.');
      } catch (error) {
        setStatusMessage(
          error instanceof Error ? error.message : 'Import fehlgeschlagen.'
        );
      }
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  const handleReset = () => {
    editorialStore.resetAll();
    setEditing(null);
    setExpandedId(null);
    bump();
    setStatusMessage('Alle Inhalte auf den Standardzustand zurückgesetzt.');
  };

  if (!isOpen) {
    return (
      <section className="rounded-2xl border border-[#183B61]/25 bg-white p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#B85300]">
              Direkt-Pflege · Ohne Login
            </p>
            <h2 className="mt-0.5 text-base font-bold text-[#10243D]">
              Pflegebereich für Rezepte, Lernmodule, Werkzeuge, Quiz &amp; Quellen
            </h2>
            <p className="mt-0.5 text-xs text-[#5E6B78]">
              Bearbeite bestehende Inhalte direkt oder füge neue hinzu – sofort live in diesem Browser ({totalChanges} lokale Änderung{totalChanges === 1 ? '' : 'en'}).
            </p>
          </div>
          <button
            type="button"
            aria-expanded={false}
            onClick={() => setIsOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-[#10243D] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#183B61]"
          >
            <Pencil className="h-3.5 w-3.5 text-[#FF7900]" aria-hidden="true" />
            <span>Pflegebereich öffnen</span>
          </button>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-label="Pflegebereich für alle Inhaltsbereiche"
      className="rounded-2xl border border-[#183B61]/25 bg-white p-6 shadow-xs"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#B85300]">
            Direkt-Pflege · Lokal gespeichert · per JSON teilbar
          </p>
          <h2 className="mt-1 text-xl font-extrabold text-[#10243D]">
            Inhalte live bearbeiten &amp; neue hinzufügen
          </h2>
          <p className="mt-1 text-xs text-[#5E6B78]">
            Änderungen wirken sofort in den Ansichten dieses Browsers. Da die Seite statisch ohne Server läuft, teilst du den Stand bei Bedarf per JSON-Export.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleExport}
            disabled={totalChanges === 0}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#10243D] hover:bg-slate-50 disabled:opacity-40"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>JSON-Export ({totalChanges})</span>
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#10243D] hover:bg-slate-50"
          >
            <Upload className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Import</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            onChange={handleImport}
            className="hidden"
          />
          {totalChanges > 0 && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-900 hover:bg-red-100"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Standard</span>
            </button>
          )}
          <button
            type="button"
            aria-expanded={true}
            onClick={() => {
              setEditing(null);
              setIsOpen(false);
            }}
            className="inline-flex items-center gap-1 rounded-lg bg-[#F4F6F8] px-3 py-1.5 text-xs font-semibold text-[#10243D] hover:bg-slate-200"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Schließen</span>
          </button>
        </div>
      </div>

      {statusMessage && (
        <div
          role="status"
          className="mt-4 flex items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-950"
        >
          <span>{statusMessage}</span>
          <button
            type="button"
            onClick={() => setStatusMessage(null)}
            className="underline"
          >
            OK
          </button>
        </div>
      )}

      <div
        role="tablist"
        aria-label="Inhaltsbereiche"
        className="mt-5 flex flex-wrap items-center justify-between gap-3"
      >
        <div className="flex flex-wrap gap-1.5">
          {AREAS.map((area) => {
            const count = editorialStore.listMerged(area).length;
            const isSelected = activeArea === area;
            return (
              <button
                key={area}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setActiveArea(area);
                  setEditing(null);
                  setQuery('');
                }}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition ${
                  isSelected
                    ? 'bg-[#10243D] text-white'
                    : 'bg-[#F4F6F8] text-[#5E6B78] hover:bg-slate-200 hover:text-[#10243D]'
                }`}
              >
                <span>{EDITORIAL_AREA_LABELS[area]}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                    isSelected ? 'bg-white/20 text-white' : 'bg-white text-[#172B45]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-2.5 top-2 h-3.5 w-3.5 text-[#5E6B78]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Suchen..."
              aria-label="Im Pflegebereich suchen"
              className="w-44 rounded-lg border border-slate-300 bg-[#F4F6F8] py-1.5 pl-8 pr-2.5 text-xs text-[#172B45] focus:bg-white"
            />
          </div>
          <button
            type="button"
            onClick={() => setEditing(EMPTY_FORM(activeArea))}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#FF7900] px-4 py-2 text-xs font-bold text-[#10243D] hover:bg-[#e56d00]"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Neuer Eintrag ({EDITORIAL_AREA_LABELS[activeArea]})</span>
          </button>
        </div>
      </div>

      {editing && (
        <form
          onSubmit={handleSave}
          className="mt-5 space-y-4 rounded-xl border border-[#FF7900]/40 bg-[#FF7900]/[0.05] p-5"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#10243D]">
              {editing.isCustom ? 'Neuen Inhalt anlegen' : 'Inhalt bearbeiten'} ·{' '}
              {EDITORIAL_AREA_LABELS[editing.area]}
            </h3>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="text-xs font-semibold text-[#5E6B78] hover:text-[#10243D]"
            >
              Abbrechen
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block text-xs font-semibold text-[#10243D]">
              Titel *
              <input
                type="text"
                required
                value={editing.title}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-[#172B45]"
              />
            </label>
            <label className="block text-xs font-semibold text-[#10243D]">
              Rolle / Kategorie / Quelle
              <input
                type="text"
                value={editing.categoryOrRole}
                onChange={(e) =>
                  setEditing({ ...editing, categoryOrRole: e.target.value })
                }
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-[#172B45]"
              />
            </label>
          </div>

          <label className="block text-xs font-semibold text-[#10243D]">
            Kurzbeschreibung
            <input
              type="text"
              value={editing.summary}
              onChange={(e) => setEditing({ ...editing, summary: e.target.value })}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-[#172B45]"
            />
          </label>

          <label className="block text-xs font-semibold text-[#10243D]">
            Quelle / Link (optional)
            <input
              type="text"
              value={editing.urlOrRef ?? ''}
              onChange={(e) => setEditing({ ...editing, urlOrRef: e.target.value })}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-[#172B45]"
            />
          </label>

          <label className="block text-xs font-semibold text-[#10243D]">
            Details / Prompt / Hauptinhalt
            <textarea
              rows={4}
              value={editing.details ?? ''}
              onChange={(e) => setEditing({ ...editing, details: e.target.value })}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-[#172B45]"
            />
          </label>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#10243D]"
            >
              Abbrechen
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#10243D] px-4 py-2 text-xs font-bold text-white hover:bg-[#183B61]"
            >
              <Save className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Speichern</span>
            </button>
          </div>
        </form>
      )}

      <div className="mt-5 max-h-[30rem] space-y-2 overflow-y-auto pr-1">
        {visibleItems.map((item) => {
          const isExpanded = expandedId === item.id;
          return (
            <article
              key={item.id}
              className="rounded-xl border border-slate-200 bg-[#F4F6F8] p-3.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                    {item.isCustom && (
                      <span className="rounded-full bg-[#FF7900] px-2 py-0.5 text-[#10243D]">
                        Neu
                      </span>
                    )}
                    {item.isModified && (
                      <span className="rounded-full bg-[#183B61] px-2 py-0.5 text-white">
                        Angepasst
                      </span>
                    )}
                    <span className="text-[#183B61]">{item.categoryOrRole}</span>
                  </div>
                  <h3 className="mt-0.5 text-sm font-bold text-[#10243D]">
                    {item.title}
                  </h3>
                  {item.summary && (
                    <p className="mt-0.5 line-clamp-1 text-xs text-[#5E6B78]">
                      {item.summary}
                    </p>
                  )}
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => setExpandedId(isExpanded ? null : item.id)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#10243D]"
                  >
                    <span>Details</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition ${isExpanded ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditing(item)}
                    aria-label={`${item.title} bearbeiten`}
                    className="rounded-lg border border-slate-300 bg-white p-1.5 text-[#10243D] hover:bg-slate-100"
                  >
                    <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(item)}
                    aria-label={`${item.title} löschen`}
                    className="rounded-lg border border-red-200 bg-red-50 p-1.5 text-red-900 hover:bg-red-100"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {isExpanded && (
                <div className="mt-3 space-y-2 border-t border-slate-200 pt-3 text-xs text-[#172B45]">
                  {item.summary && <p>{item.summary}</p>}
                  {item.urlOrRef && (
                    <p>
                      <strong>Quelle/Link:</strong> {item.urlOrRef}
                    </p>
                  )}
                  {item.details && (
                    <pre className="whitespace-pre-wrap rounded-lg bg-white p-3 font-sans text-xs leading-relaxed">
                      {item.details}
                    </pre>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
