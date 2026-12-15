import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Download,
  ExternalLink,
  GraduationCap,
  HelpCircle,
  Lightbulb,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  Shuffle,
  Trash2,
  Upload,
  XCircle,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import {
  createEmptyKnowledgeModule,
  knowledgeStore,
} from '../logic/knowledgeStore';
import { shuffleArray } from '../logic/quizEngine';
import type { KnowledgeLevel, KnowledgeModule } from '../types/domain';
import { KnowledgeModuleEditorModal } from './KnowledgeModuleEditorModal';

interface LibraryViewProps {
  initialModuleId?: string | null;
}

const LEVELS: (KnowledgeLevel | 'Alle')[] = [
  'Alle',
  'Einsteiger',
  'Fortgeschritten',
  'Experte',
];

const CURATED_TRACKS = [
  {
    id: 'track-starter',
    title: 'Einsteiger-Starterpaket',
    subtitle: 'KI verstehen, sauber prompten & sicher prüfen',
    moduleIds: ['KIKA-001', 'KIKA-002', 'KIKA-006', 'KIKA-005', 'KIKA-023'],
  },
  {
    id: 'track-meetings',
    title: 'Meeting- & Team-Profi',
    subtitle: 'Teams, Transkripte, Facilitator, Loop & Whiteboard',
    moduleIds: ['KIKA-012', 'KIKA-013', 'KIKA-014', 'KIKA-026', 'KIKA-016'],
  },
  {
    id: 'track-agents',
    title: 'Agenten-Baumeister',
    subtitle: 'Von Agent Builder über Tests bis Copilot Studio & Skills',
    moduleIds: ['KIKA-019', 'KIKA-020', 'KIKA-027', 'KIKA-021', 'KIKA-022'],
  },
];

export function LibraryView({ initialModuleId }: LibraryViewProps) {
  const { t } = useLanguage();
  const [modules, setModules] = useState<KnowledgeModule[]>(() =>
    knowledgeStore.readSync()
  );
  const [hasCustomOverrides, setHasCustomOverrides] = useState<boolean>(() =>
    knowledgeStore.hasCustomOverrides()
  );
  const [isEditMode, setIsEditMode] = useState(false);
  const [editorState, setEditorState] = useState<{
    mode: 'create' | 'edit';
    targetModule: KnowledgeModule;
    originalId?: string;
  } | null>(null);
  const [deleteCandidate, setDeleteCandidate] =
    useState<KnowledgeModule | null>(null);
  const [statusBanner, setStatusBanner] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [selectedModuleId, setSelectedModuleId] = useState<string | null>(
    initialModuleId ?? null
  );

  useEffect(() => {
    setSelectedModuleId(initialModuleId ?? null);
  }, [initialModuleId]);
  const [searchQuery, setSearchQuery] = useState('');
  const [levelFilter, setLevelFilter] = useState<KnowledgeLevel | 'Alle'>('Alle');
  const [categoryFilter, setCategoryFilter] = useState<string>('Alle');
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [copiedSample, setCopiedSample] = useState(false);

  const existingCategories = useMemo(
    () => Array.from(new Set(modules.map((m) => m.category))).sort(),
    [modules]
  );

  const categories = useMemo(
    () => ['Alle', ...existingCategories],
    [existingCategories]
  );

  // Modul-Kurzquiz-State
  const [quizAnswers, setQuizAnswers] = useState<Record<number, string>>({});
  const [quizChecked, setQuizChecked] = useState<Record<number, boolean>>({});

  const filteredModules = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return [...modules]
      .sort((a, b) => a.id.localeCompare(b.id))
      .filter((mod) => {
        if (levelFilter !== 'Alle' && mod.level !== levelFilter) return false;
        if (categoryFilter !== 'Alle' && mod.category !== categoryFilter) {
          return false;
        }
        if (!q) return true;
        return (
          mod.title.toLowerCase().includes(q) ||
          mod.category.toLowerCase().includes(q) ||
          mod.explanation.toLowerCase().includes(q) ||
          mod.id.toLowerCase().includes(q)
        );
      });
  }, [modules, searchQuery, levelFilter, categoryFilter]);

  const activeModule: KnowledgeModule | null =
    modules.find((m) => m.id === selectedModuleId) ?? null;

  const shuffledQuizItems = useMemo(() => {
    if (!activeModule) return [];
    return activeModule.knowledgeQuestions.map((item) => {
      const tagged = item.options.map((text, idx) => ({
        text,
        isCorrect: idx === item.correctIndex,
      }));
      return {
        ...item,
        shuffledOptions: shuffleArray(tagged),
      };
    });
  }, [activeModule]);

  const handleOpenModule = (id: string) => {
    setSelectedModuleId(id);
    setQuizAnswers({});
    setQuizChecked({});
    setCopiedPrompt(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyPrompt = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 2000);
    } catch {
      setCopiedPrompt(false);
    }
  };

  const handleCopySample = async (lines: string[]) => {
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopiedSample(true);
      setTimeout(() => setCopiedSample(false), 2000);
    } catch {
      setCopiedSample(false);
    }
  };

  const handleOpenCreate = () => {
    setStatusBanner(null);
    setEditorState({
      mode: 'create',
      targetModule: createEmptyKnowledgeModule(modules),
    });
  };

  const handleOpenEdit = (mod: KnowledgeModule) => {
    setStatusBanner(null);
    setEditorState({
      mode: 'edit',
      targetModule: mod,
      originalId: mod.id,
    });
  };

  const handleSaveModule = async (saved: KnowledgeModule) => {
    if (!editorState) return;
    if (editorState.mode === 'create') {
      const next = await knowledgeStore.create(saved);
      setModules(next);
      setHasCustomOverrides(true);
      setStatusBanner({
        type: 'success',
        text: `Modul "${saved.title}" (${saved.id}) wurde angelegt.`,
      });
    } else {
      const originalId = editorState.originalId ?? saved.id;
      const next = await knowledgeStore.update(originalId, saved);
      setModules(next);
      setHasCustomOverrides(true);
      if (selectedModuleId === originalId) {
        setSelectedModuleId(saved.id);
      }
      setStatusBanner({
        type: 'success',
        text: `Modul "${saved.title}" (${saved.id}) wurde aktualisiert.`,
      });
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteCandidate) return;
    const target = deleteCandidate;
    const next = await knowledgeStore.remove(target.id);
    setModules(next);
    setHasCustomOverrides(true);
    setDeleteCandidate(null);
    if (selectedModuleId === target.id) {
      setSelectedModuleId(null);
    }
    setStatusBanner({
      type: 'success',
      text: `Modul "${target.title}" (${target.id}) wurde gelöscht.`,
    });
  };

  const handleResetToDefaults = async () => {
    const next = await knowledgeStore.reset();
    setModules(next);
    setHasCustomOverrides(false);
    setSelectedModuleId(null);
    setStatusBanner({
      type: 'success',
      text: 'Wissensbibliothek auf die Standard-Module zurückgesetzt.',
    });
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(modules, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'wissensbibliothek-export.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const parsed: unknown = JSON.parse(text);
      const next = await knowledgeStore.importAll(parsed as KnowledgeModule[]);
      setModules(next);
      setHasCustomOverrides(true);
      setSelectedModuleId(null);
      setStatusBanner({
        type: 'success',
        text: `${next.length} Module erfolgreich importiert.`,
      });
    } catch (err) {
      setStatusBanner({
        type: 'error',
        text:
          err instanceof Error
            ? err.message
            : 'Import fehlgeschlagen: Ungültige JSON-Datei.',
      });
    }
  };

  const deleteConfirmationModal = deleteCandidate ? (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#10243D]/70 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-module-title"
      onClick={() => setDeleteCandidate(null)}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h2
          id="delete-module-title"
          className="text-lg font-extrabold text-[#10243D]"
        >
          Wissensmodul löschen?
        </h2>
        <p className="mt-2 text-sm text-[#5E6B78]">
          Möchtest du das Modul{' '}
          <strong className="text-[#10243D]">
            {deleteCandidate.id} – {deleteCandidate.title}
          </strong>{' '}
          wirklich aus der Wissensbibliothek entfernen?
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={() => setDeleteCandidate(null)}
            className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#10243D] hover:bg-slate-50"
          >
            Abbrechen
          </button>
          <button
            type="button"
            onClick={handleConfirmDelete}
            className="rounded-xl bg-red-600 px-4 py-2 text-xs font-bold text-white hover:bg-red-700"
          >
            Endgültig löschen
          </button>
        </div>
      </div>
    </div>
  ) : null;

  const editorModal = editorState ? (
    <KnowledgeModuleEditorModal
      isOpen={true}
      mode={editorState.mode}
      initialModule={editorState.targetModule}
      existingCategories={existingCategories}
      onClose={() => setEditorState(null)}
      onSave={handleSaveModule}
    />
  ) : null;

  if (activeModule) {
    return (
      <div className="mx-auto max-w-5xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setSelectedModuleId(null)}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-[#10243D] hover:bg-slate-50"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t.library.backToLibrary}</span>
          </button>

          {isEditMode && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleOpenEdit(activeModule)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#10243D] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#183B61]"
              >
                <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Modul bearbeiten</span>
              </button>
              <button
                type="button"
                onClick={() => setDeleteCandidate(activeModule)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-white px-3.5 py-2 text-xs font-semibold text-red-700 hover:bg-red-50"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Löschen</span>
              </button>
            </div>
          )}
        </div>

        {t.library.deNotice && (
          <div className="rounded-xl border border-[#183B61]/25 bg-white p-3 text-xs font-medium text-[#183B61]">
            {t.library.deNotice}
          </div>
        )}

        {/* Kopfbereich */}
        <header className="rounded-2xl bg-[#10243D] p-6 text-white sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span className="rounded-full bg-[#FF7900] px-3 py-1 text-[#10243D]">
              {activeModule.id}
            </span>
            <span className="rounded-full bg-white/10 px-3 py-1 text-slate-200">
              {activeModule.category}
            </span>
            <span className="rounded-full bg-white/10 px-3 py-1 text-slate-200">
              Niveau: {activeModule.level}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-slate-200">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {activeModule.estimatedMinutes} Min.
            </span>
          </div>
          <h1 className="mt-4 text-2xl font-extrabold sm:text-3xl">
            {activeModule.title}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-200">
            <strong>Lernziel:</strong> {activeModule.learningObjective}
          </p>
          <p className="mt-3 text-xs text-slate-300">
            Status: {activeModule.reviewStatusLabel} · {activeModule.reviewNotes}
          </p>
        </header>

        {(activeModule.practicalBenefit || activeModule.whereToStart) && (
          <section
            aria-label="Nutzen und Startpunkt"
            className="grid gap-4 md:grid-cols-2"
          >
            {activeModule.practicalBenefit && (
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5">
                <h2 className="text-xs font-bold uppercase tracking-wider text-emerald-900">
                  Was bringt dir das konkret?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-emerald-950">
                  {activeModule.practicalBenefit}
                </p>
              </div>
            )}
            {activeModule.whereToStart && (
              <div className="rounded-2xl border border-[#183B61]/25 bg-white p-5">
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#183B61]">
                  Wo fängst du an? (Tool &amp; Klickpfad)
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#172B45]">
                  {activeModule.whereToStart}
                </p>
              </div>
            )}
          </section>
        )}

        {/* Erklärung & Erkenntnisse */}
        <section className="grid gap-6 md:grid-cols-12">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 md:col-span-7">
            <h2 className="flex items-center gap-2 text-lg font-bold text-[#10243D]">
              <BookOpen className="h-5 w-5 text-[#183B61]" aria-hidden="true" />
              Einfach erklärt
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#172B45]">
              {activeModule.explanation}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 md:col-span-5">
            <h2 className="flex items-center gap-2 text-lg font-bold text-[#10243D]">
              <Lightbulb className="h-5 w-5 text-[#B85300]" aria-hidden="true" />
              Wichtigste Erkenntnisse
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-[#172B45]">
              {activeModule.keyTakeaways.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Praxisbeispiel & Übung */}
        <section className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <span className="inline-block rounded-full bg-[#183B61]/10 px-3 py-1 text-xs font-semibold text-[#183B61]">
              {activeModule.practicalExample.origin === 'kika_demonstration'
                ? 'Praxisbeispiel (KiKA-Vorführung, anonymisiert)'
                : 'Praxisbeispiel'}
            </span>
            <h2 className="mt-3 text-lg font-bold text-[#10243D]">
              {activeModule.practicalExample.title}
            </h2>
            <p className="mt-2 text-sm text-[#5E6B78]">
              {activeModule.practicalExample.description}
            </p>
            <ol className="mt-4 list-decimal space-y-1.5 pl-5 text-sm text-[#172B45]">
              {activeModule.practicalExample.workflow.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <p className="mt-4 rounded-xl bg-[#F4F6F8] p-3 text-xs text-[#172B45]">
              <strong>Lernwert:</strong> {activeModule.practicalExample.learningValue}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <span className="inline-block rounded-full bg-[#FF7900]/20 px-3 py-1 text-xs font-bold text-[#10243D]">
              Didaktische Übung zum Ausprobieren
            </span>
            <h2 className="mt-3 text-lg font-bold text-[#10243D]">
              {activeModule.exercise.title}
            </h2>
            <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm text-[#172B45]">
              {activeModule.exercise.instructions.map((inst) => (
                <li key={inst}>{inst}</li>
              ))}
            </ol>

            {activeModule.exercise.sampleLines &&
              activeModule.exercise.sampleLines.length > 0 && (
                <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase text-[#183B61]">
                      Beispieltext für die Übung
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopySample(activeModule.exercise.sampleLines!)
                      }
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-[#10243D] hover:bg-slate-100"
                    >
                      {copiedSample ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Kopiert</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Text kopieren</span>
                        </>
                      )}
                    </button>
                  </div>
                  <ul className="mt-2 space-y-1 font-mono text-xs text-[#172B45]">
                    {activeModule.exercise.sampleLines.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>
              )}

            {activeModule.exercise.examplePrompt && (
              <div className="mt-4 rounded-xl border border-slate-200 bg-[#F4F6F8] p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase text-[#183B61]">
                    Beispiel-Prompt
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopyPrompt(activeModule.exercise.examplePrompt!)
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#10243D] px-3 py-1 text-xs font-semibold text-white hover:bg-[#183B61]"
                  >
                    {copiedPrompt ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Kopiert</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Prompt kopieren</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#172B45]">
                  {activeModule.exercise.examplePrompt}
                </p>
              </div>
            )}

            <p className="mt-4 rounded-xl bg-emerald-50 p-3 text-xs text-emerald-950">
              <strong>Erwartetes Ergebnis:</strong>{' '}
              {activeModule.exercise.expectedResult}
            </p>
          </div>
        </section>

        {activeModule.tipsAndTricks && activeModule.tipsAndTricks.length > 0 && (
          <section className="rounded-2xl border border-[#FF7900]/40 bg-[#FF7900]/[0.06] p-6">
            <h2 className="flex items-center gap-2 text-base font-bold text-[#10243D]">
              <Lightbulb className="h-5 w-5 text-[#B85300]" aria-hidden="true" />
              Tipps &amp; Tricks beim Nachbauen
            </h2>
            <ul className="mt-3 grid gap-2 text-sm text-[#172B45] sm:grid-cols-2">
              {activeModule.tipsAndTricks.map((tip) => (
                <li key={tip} className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#FF7900]" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Modul-Kurzquiz */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="flex items-center gap-2 text-lg font-bold text-[#10243D]">
            <HelpCircle className="h-5 w-5 text-[#B85300]" aria-hidden="true" />
            Kurz-Check zum Modul (Antworten gemischt)
          </h2>
          <div className="mt-4 space-y-6">
            {shuffledQuizItems.map((qItem, qIdx) => {
              const selectedText = quizAnswers[qIdx];
              const isChecked = Boolean(quizChecked[qIdx]);
              const selectedOption = qItem.shuffledOptions.find(
                (o) => o.text === selectedText
              );
              const isCorrect = Boolean(selectedOption?.isCorrect);

              return (
                <div
                  key={qItem.question}
                  className="rounded-xl border border-slate-200 bg-[#F4F6F8] p-4"
                >
                  <p className="font-bold text-[#10243D]">
                    {qIdx + 1}. {qItem.question}
                  </p>
                  <div className="mt-3 space-y-2">
                    {qItem.shuffledOptions.map((opt, optIdx) => {
                      const active = selectedText === opt.text;
                      const letter = String.fromCharCode(65 + optIdx);
                      return (
                        <button
                          key={opt.text}
                          type="button"
                          disabled={isChecked}
                          onClick={() =>
                            setQuizAnswers((prev) => ({
                              ...prev,
                              [qIdx]: opt.text,
                            }))
                          }
                          className={`flex w-full items-start gap-2 rounded-lg border p-3 text-left text-sm transition ${
                            active
                              ? 'border-[#10243D] bg-[#10243D] text-white'
                              : 'border-slate-200 bg-white text-[#172B45] hover:border-[#183B61]/50'
                          }`}
                        >
                          <span className="font-bold">{letter}.</span>
                          <span>{opt.text}</span>
                        </button>
                      );
                    })}
                  </div>

                  {!isChecked ? (
                    <button
                      type="button"
                      disabled={!selectedText}
                      onClick={() =>
                        setQuizChecked((prev) => ({ ...prev, [qIdx]: true }))
                      }
                      className="mt-3 rounded-lg bg-[#FF7900] px-4 py-1.5 text-xs font-bold text-[#10243D] disabled:opacity-40"
                    >
                      Antwort prüfen
                    </button>
                  ) : (
                    <div
                      className={`mt-3 flex items-start gap-2 rounded-lg p-3 text-xs ${
                        isCorrect
                          ? 'bg-emerald-100 text-emerald-950'
                          : 'bg-red-100 text-red-950'
                      }`}
                    >
                      {isCorrect ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                      ) : (
                        <XCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      )}
                      <div>
                        <strong>{isCorrect ? 'Richtig!' : 'Nicht ganz:'}</strong>{' '}
                        {qItem.explanation}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Fehler, Grenzen & Microsoft-Quellen */}
        <section className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm">
            <h2 className="flex items-center gap-2 font-bold text-[#10243D]">
              <AlertTriangle className="h-4 w-4 text-[#B85300]" aria-hidden="true" />
              Typische Fehler & Grenzen
            </h2>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-[#5E6B78]">
              {activeModule.commonErrors.map((err) => (
                <li key={err}>{err}</li>
              ))}
              {activeModule.limitations.map((lim) => (
                <li key={lim}>{lim}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm">
            <h2 className="font-bold text-[#10243D]">
              Weiterführende Microsoft-Quellen
            </h2>
            <ul className="mt-3 space-y-2">
              {activeModule.publicLearningResources.map((res) => (
                <li key={res.url}>
                  <a
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#183B61] underline decoration-[#FF7900] underline-offset-4 hover:text-[#10243D]"
                  >
                    <span>
                      {res.title} ({res.provider})
                    </span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
        {editorModal}
        {deleteConfirmationModal}
      </div>
    );
  }

  const handleOpenRandom = () => {
    const pool = filteredModules.length > 0 ? filteredModules : modules;
    const randomMod = pool[Math.floor(Math.random() * pool.length)];
    if (randomMod) {
      handleOpenModule(randomMod.id);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#B85300]">
            {t.library.eyebrow}
          </p>
          <h1 className="mt-1 text-3xl font-extrabold text-[#10243D]">
            {t.library.heading} ({modules.length})
          </h1>
          <p className="mt-2 text-sm text-[#5E6B78]">
            {t.library.subtitle}
          </p>
          {t.library.deNotice && (
            <p className="mt-2 text-xs font-medium text-[#183B61]">
              {t.library.deNotice}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start">
          <button
            type="button"
            onClick={handleOpenRandom}
            className="inline-flex items-center gap-2 rounded-xl bg-[#FF7900] px-4 py-2.5 text-xs font-bold text-[#10243D] transition hover:bg-[#e56d00]"
          >
            <Shuffle className="h-4 w-4" aria-hidden="true" />
            <span>{t.library.randomBtn}</span>
          </button>
        </div>
      </div>

      {statusBanner && (
        <div
          role="status"
          className={`mb-6 flex items-center justify-between gap-4 rounded-xl border px-4 py-3 text-xs font-semibold ${
            statusBanner.type === 'success'
              ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
              : 'border-red-200 bg-red-50 text-red-900'
          }`}
        >
          <span>{statusBanner.text}</span>
          <button
            type="button"
            onClick={() => setStatusBanner(null)}
            className="underline"
          >
            Schließen
          </button>
        </div>
      )}

      {isEditMode && (
        <section
          aria-label="Redaktions-Werkzeugleiste"
          className="mb-8 flex flex-col gap-4 rounded-2xl border border-[#183B61]/30 bg-white p-5 sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#183B61]">
              Redaktionsmodus (Demo ohne Login)
            </p>
            <p className="mt-1 text-xs text-[#5E6B78]">
              Änderungen werden lokal im Browser gespeichert. Produktiv lässt sich derselbe Store per M365-Login an eine SharePoint-Liste anbinden.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleOpenCreate}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#FF7900] px-4 py-2 text-xs font-bold text-[#10243D] hover:bg-[#e56d00]"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Neues Modul</span>
            </button>
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-[#10243D] hover:bg-slate-50"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>JSON exportieren</span>
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-[#10243D] hover:bg-slate-50"
            >
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              <span>JSON importieren</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              onChange={handleImportJson}
              className="hidden"
              aria-label="JSON-Datei importieren"
            />
            {hasCustomOverrides && (
              <button
                type="button"
                onClick={handleResetToDefaults}
                className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-800 hover:bg-red-100"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Standard wiederherstellen</span>
              </button>
            )}
          </div>
        </section>
      )}

      {/* Kuratierte Lernpfade */}
      <section aria-label="Kuratierte Lernpfade" className="mb-8 grid gap-4 md:grid-cols-3">
        {CURATED_TRACKS.map((track) => (
          <div
            key={track.id}
            className="flex flex-col justify-between rounded-2xl border border-[#183B61]/20 bg-white p-5"
          >
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#B85300]">
                Lernpfad · {track.moduleIds.length} Module
              </span>
              <h2 className="mt-1 font-bold text-[#10243D]">{track.title}</h2>
              <p className="mt-1 text-xs text-[#5E6B78]">{track.subtitle}</p>
            </div>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {track.moduleIds
                .filter((id) => modules.some((m) => m.id === id))
                .map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => handleOpenModule(id)}
                    className="rounded-md bg-[#F4F6F8] px-2 py-1 text-[11px] font-semibold text-[#183B61] hover:bg-[#10243D] hover:text-white"
                  >
                    {id}
                  </button>
                ))}
            </div>
          </div>
        ))}
      </section>

      {/* Filterleiste */}
      <div className="mb-8 space-y-4 rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Niveau filtern">
            {LEVELS.map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setLevelFilter(lvl)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                  levelFilter === lvl
                    ? 'bg-[#FF7900] text-[#10243D]'
                    : 'bg-[#F4F6F8] text-[#5E6B78] hover:text-[#10243D]'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-80">
            <Search
              className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#5E6B78]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Thema, Kategorie oder ID suchen..."
              aria-label="Thema, Kategorie oder ID suchen"
              className="w-full rounded-lg border border-slate-300 bg-[#F4F6F8] py-2 pl-9 pr-3 text-sm text-[#172B45] placeholder:text-[#5E6B78] focus:bg-white"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2 border-t border-slate-100 pt-3" role="group" aria-label="Kategorie filtern">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`rounded-lg px-3 py-1 text-xs font-medium transition ${
                categoryFilter === cat
                  ? 'bg-[#10243D] text-white'
                  : 'bg-[#F4F6F8] text-[#5E6B78] hover:text-[#10243D]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Modulkarten */}
      {filteredModules.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-[#5E6B78]">
          Keine passenden Lerneinheiten gefunden.
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-3">
          {filteredModules.map((mod) => (
            <article
              key={mod.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-[#183B61]/40 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                  <span className="rounded-full bg-[#10243D] px-2.5 py-0.5 text-white">
                    {mod.id}
                  </span>
                  <span className="text-[#B85300]">{mod.level}</span>
                </div>
                <h2 className="mt-3 text-xl font-bold text-[#10243D]">
                  {mod.title}
                </h2>
                <p className="mt-1 text-xs font-medium text-[#183B61]">
                  {mod.category} · ca. {mod.estimatedMinutes} Min.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#5E6B78]">
                  {mod.learningObjective}
                </p>
              </div>

              <div className="mt-6 space-y-2">
                <button
                  type="button"
                  onClick={() => handleOpenModule(mod.id)}
                  className="w-full rounded-xl bg-[#F4F6F8] px-4 py-2.5 text-sm font-semibold text-[#10243D] transition hover:bg-[#10243D] hover:text-white"
                >
                  Lerneinheit öffnen
                </button>
                {isEditMode && (
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => handleOpenEdit(mod)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-[#10243D] hover:bg-slate-50"
                    >
                      <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Bearbeiten</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteCandidate(mod)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-red-200 bg-white px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Löschen</span>
                    </button>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
      {/* Offizielle kostenlose Microsoft Learn Schulungen */}
      <section
        aria-labelledby="mslearn-catalog-heading"
        className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#B85300]">
              Offiziell & kostenlos · Microsoft Learn
            </p>
            <h2
              id="mslearn-catalog-heading"
              className="mt-1 text-2xl font-bold text-[#10243D]"
            >
              Vertiefen mit kostenlosen Microsoft Learn Schulungen
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-[#5E6B78]">
              Viele wissen nicht, dass Microsoft komplette Lernpfade und Praxismodule kostenlos auf Deutsch bereitstellt – filterbar nach Rolle und Vorkenntnissen:
            </p>
          </div>
          <a
            href="https://learn.microsoft.com/de-de/training/browse/?products=ms-copilot"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-xl bg-[#10243D] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#183B61]"
          >
            <GraduationCap className="h-4 w-4" aria-hidden="true" />
            <span>Trainingskatalog öffnen</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <a
            href="https://learn.microsoft.com/de-de/training/browse/?products=ms-copilot"
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-xl border border-slate-200 bg-[#F4F6F8] p-5 transition hover:border-[#FF7900] hover:bg-white"
          >
            <span className="text-xs font-bold uppercase text-[#B85300]">
              Gesamtkatalog
            </span>
            <h3 className="mt-1 font-bold text-[#10243D] group-hover:text-[#183B61]">
              Alle Microsoft Copilot Trainings
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#5E6B78]">
              Nach Rolle (Geschäftsanwender, Admin, Entwickler) und Niveau (Anfänger bis Fortgeschritten) filterbar.
            </p>
          </a>

          <a
            href="https://learn.microsoft.com/de-de/training/courses/ms-4004"
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-xl border border-slate-200 bg-[#F4F6F8] p-5 transition hover:border-[#FF7900] hover:bg-white"
          >
            <span className="text-xs font-bold uppercase text-[#B85300]">
              Praxis-Kurs MS-4004
            </span>
            <h3 className="mt-1 font-bold text-[#10243D] group-hover:text-[#183B61]">
              Copilot-Anwendungsfälle im Alltag
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#5E6B78]">
              Reale Szenarien in Word, PowerPoint, Outlook und Teams für Vertrieb, HR, Finanzen & IT.
            </p>
          </a>

          <a
            href="https://learn.microsoft.com/de-de/training/paths/create-custom-copilots-ai-studio/"
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-xl border border-slate-200 bg-[#F4F6F8] p-5 transition hover:border-[#FF7900] hover:bg-white"
          >
            <span className="text-xs font-bold uppercase text-[#B85300]">
              Lernpfad Agenten
            </span>
            <h3 className="mt-1 font-bold text-[#10243D] group-hover:text-[#183B61]">
              Eigene Copilots & Agenten bauen
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#5E6B78]">
              Schritt-für-Schritt-Einstieg in eigene Agenten, Wissensquellen und Tests.
            </p>
          </a>
        </div>
      </section>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 text-xs text-[#5E6B78]">
        <span>Admin / Redaktion: Inhalte lokal testen oder pflegen</span>
        <button
          type="button"
          onClick={() => {
            setIsEditMode((prev) => !prev);
            setStatusBanner(null);
          }}
          aria-pressed={isEditMode}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
            isEditMode
              ? 'border-[#10243D] bg-[#10243D] text-white'
              : 'border-slate-300 bg-white text-[#5E6B78] hover:text-[#10243D]'
          }`}
        >
          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{isEditMode ? 'Pflege beenden' : 'Bibliothek pflegen'}</span>
        </button>
      </div>

      {editorModal}
      {deleteConfirmationModal}
    </div>
  );
}
