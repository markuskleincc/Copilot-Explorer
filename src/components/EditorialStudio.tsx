import {
  ChevronDown,
  Download,
  Pencil,
  Plus,
  RotateCcw,
  Save,
  ShieldAlert,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { LAB_MODULES } from '../data/labs';
import { PRODUCTS } from '../data/products';
import { QUIZ_QUESTIONS } from '../data/quiz';
import { PRACTICE_RECIPES } from '../data/recipes';
import { SOURCES } from '../data/sources';
import {
  createDraftId,
  EDITORIAL_AREA_LABELS,
  editorialStore,
  type EditorialArea,
  type EditorialDraftItem,
} from '../logic/editorialStore';

const AREAS: EditorialArea[] = ['recipes', 'labs', 'tools', 'quiz', 'sources'];

const BASELINE_COUNTS: Record<EditorialArea, number> = {
  recipes: PRACTICE_RECIPES.length,
  labs: LAB_MODULES.length,
  tools: PRODUCTS.length,
  quiz: QUIZ_QUESTIONS.length,
  sources: SOURCES.length,
};

const EMPTY_FORM = (area: EditorialArea): EditorialDraftItem => ({
  id: createDraftId(area),
  area,
  title: '',
  summary: '',
  categoryOrRole: '',
  urlOrRef: '',
  details: '',
  status: 'Entwurf',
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

  useEffect(() => {
    if (defaultOpen) {
      setIsOpen(true);
    }
    setActiveArea(defaultArea);
  }, [defaultOpen, defaultArea]);
  const [drafts, setDrafts] = useState<EditorialDraftItem[]>(() =>
    editorialStore.readAll()
  );
  const [editing, setEditing] = useState<EditorialDraftItem | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const areaDrafts = useMemo(
    () => drafts.filter((item) => item.area === activeArea),
    [drafts, activeArea]
  );

  const handleSave = (event: React.FormEvent) => {
    event.preventDefault();
    if (!editing || !editing.title.trim()) {
      setStatusMessage('Bitte mindestens einen Titel eingeben.');
      return;
    }
    const updated: EditorialDraftItem = {
      ...editing,
      title: editing.title.trim(),
      summary: editing.summary.trim(),
      categoryOrRole: editing.categoryOrRole.trim() || 'Allgemein',
      urlOrRef: editing.urlOrRef?.trim() ?? '',
      details: editing.details?.trim() ?? '',
      updatedAt: new Date().toISOString(),
    };
    const next = editorialStore.upsert(updated);
    setDrafts(next);
    setEditing(null);
    setStatusMessage(`Entwurf „${updated.title}“ lokal gespeichert.`);
  };

  const handleDelete = (item: EditorialDraftItem) => {
    const next = editorialStore.remove(item.id);
    setDrafts(next);
    if (expandedId === item.id) setExpandedId(null);
    setStatusMessage(`Entwurf „${item.title}“ entfernt.`);
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(drafts, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'copilot-explorer-entwuerfe.json';
    link.click();
    URL.revokeObjectURL(url);
    setStatusMessage(`${drafts.length} Entwürfe als JSON exportiert.`);
  };

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = editorialStore.importFromJson(String(reader.result ?? ''));
        setDrafts(imported);
        setStatusMessage(`${imported.length} Entwürfe aus JSON geladen.`);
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
    setDrafts(editorialStore.clear());
    setEditing(null);
    setExpandedId(null);
    setStatusMessage('Alle lokalen Entwürfe gelöscht.');
  };

  if (!isOpen) {
    return (
      <section className="rounded-2xl border border-dashed border-[#183B61]/30 bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#B85300]">
              Prototyp · Ohne Benutzerverwaltung
            </p>
            <h2 className="mt-0.5 text-base font-bold text-[#10243D]">
              Pflegebereich für Rezepte, Lernmodule, Werkzeuge, Quiz &amp; Quellen
            </h2>
            <p className="mt-0.5 text-xs text-[#5E6B78]">
              Lege neue Inhalte oder Korrekturvorschläge lokal als Entwurf an und exportiere sie als JSON.
            </p>
          </div>
          <button
            type="button"
            aria-expanded={false}
            onClick={() => setIsOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-[#10243D] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#183B61]"
          >
            <Pencil className="h-3.5 w-3.5 text-[#FF7900]" aria-hidden="true" />
            <span>Pflegebereich öffnen (Demo)</span>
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
          <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#B85300]">
            <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
            Pflegebereich · Demo ohne Login
          </p>
          <h2 className="mt-1 text-xl font-extrabold text-[#10243D]">
            Inhalte lokal pflegen &amp; als Entwurf sammeln
          </h2>
          <p className="mt-1 text-xs text-[#5E6B78]">
            Alle Änderungen bleiben lokal in deinem Browser (kein Backend, keine Benutzerverwaltung). Über JSON-Export kannst du Entwürfe weitergeben.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleExport}
            disabled={drafts.length === 0}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#10243D] hover:bg-slate-50 disabled:opacity-40"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>JSON-Export ({drafts.length})</span>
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
          {drafts.length > 0 && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-900 hover:bg-red-100"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Leeren</span>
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
            const count = drafts.filter((d) => d.area === area).length;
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
                  {BASELINE_COUNTS[area]}
                  {count > 0 ? ` +${count}` : ''}
                </span>
              </button>
            );
          })}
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

      {editing && (
        <form
          onSubmit={handleSave}
          className="mt-5 space-y-4 rounded-xl border border-[#FF7900]/40 bg-[#FF7900]/[0.05] p-5"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#10243D]">
              Entwurf bearbeiten · {EDITORIAL_AREA_LABELS[editing.area]}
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
                placeholder="z. B. Angebotsprüfung mit Agent Builder"
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-[#172B45]"
              />
            </label>
            <label className="block text-xs font-semibold text-[#10243D]">
              Rolle / Kategorie
              <input
                type="text"
                value={editing.categoryOrRole}
                onChange={(e) =>
                  setEditing({ ...editing, categoryOrRole: e.target.value })
                }
                placeholder="z. B. Vertrieb & Beratung"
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
              placeholder="Wobei hilft dieser Eintrag konkret?"
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-[#172B45]"
            />
          </label>

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block text-xs font-semibold text-[#10243D]">
              Quelle / Link (optional)
              <input
                type="text"
                value={editing.urlOrRef ?? ''}
                onChange={(e) => setEditing({ ...editing, urlOrRef: e.target.value })}
                placeholder="https://learn.microsoft.com/..."
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-[#172B45]"
              />
            </label>
            <label className="block text-xs font-semibold text-[#10243D]">
              Status
              <select
                value={editing.status}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    status: e.target.value as EditorialDraftItem['status'],
                  })
                }
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-[#172B45]"
              >
                <option value="Entwurf">Entwurf</option>
                <option value="Prüfbedarf">Prüfbedarf</option>
                <option value="Freigegeben (lokal)">Freigegeben (lokal)</option>
              </select>
            </label>
          </div>

          <label className="block text-xs font-semibold text-[#10243D]">
            Details / Prompt / Schritte / Antwortoptionen
            <textarea
              rows={4}
              value={editing.details ?? ''}
              onChange={(e) => setEditing({ ...editing, details: e.target.value })}
              placeholder="Ausführliche Inhalte, Prompt-Vorlage, Prüfschritte oder Korrekturhinweise..."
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
              <span>Entwurf speichern</span>
            </button>
          </div>
        </form>
      )}

      <div className="mt-5 space-y-2">
        {areaDrafts.length === 0 ? (
          <p className="rounded-xl border border-dashed border-slate-300 bg-[#F4F6F8] p-6 text-center text-xs text-[#5E6B78]">
            Noch keine lokalen Entwürfe für <strong>{EDITORIAL_AREA_LABELS[activeArea]}</strong>. Bestehender Live-Stand: {BASELINE_COUNTS[activeArea]} Einträge.
          </p>
        ) : (
          areaDrafts.map((item) => {
            const isExpanded = expandedId === item.id;
            return (
              <article
                key={item.id}
                className="rounded-xl border border-slate-200 bg-[#F4F6F8] p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                      <span className="rounded-full bg-[#10243D] px-2 py-0.5 text-white">
                        {item.status}
                      </span>
                      <span className="text-[#183B61]">{item.categoryOrRole}</span>
                    </div>
                    <h3 className="mt-1 text-sm font-bold text-[#10243D]">
                      {item.title}
                    </h3>
                    {item.summary && (
                      <p className="mt-0.5 text-xs text-[#5E6B78]">{item.summary}</p>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5">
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
          })
        )}
      </div>
    </section>
  );
}
