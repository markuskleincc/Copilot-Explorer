import { Plus, Trash2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type {
  KnowledgeLevel,
  KnowledgeModule,
  KnowledgeQuizItem,
  KnowledgeResource,
} from '../types/domain';

interface KnowledgeModuleEditorModalProps {
  isOpen: boolean;
  mode: 'create' | 'edit';
  initialModule: KnowledgeModule;
  existingCategories: string[];
  onClose: () => void;
  onSave: (module: KnowledgeModule) => Promise<void>;
}

type EditorTab = 'basics' | 'practice' | 'quiz' | 'meta';

const LEVELS: KnowledgeLevel[] = ['Einsteiger', 'Fortgeschritten', 'Experte'];

function linesToArray(value: string): string[] {
  return value
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
}

function arrayToLines(items: string[]): string {
  return items.join('\n');
}

export function KnowledgeModuleEditorModal({
  isOpen,
  mode,
  initialModule,
  existingCategories,
  onClose,
  onSave,
}: KnowledgeModuleEditorModalProps) {
  const [activeTab, setActiveTab] = useState<EditorTab>('basics');
  const [draft, setDraft] = useState<KnowledgeModule>(initialModule);
  const [takeawaysText, setTakeawaysText] = useState('');
  const [workflowText, setWorkflowText] = useState('');
  const [instructionsText, setInstructionsText] = useState('');
  const [errorsText, setErrorsText] = useState('');
  const [limitationsText, setLimitationsText] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setDraft(JSON.parse(JSON.stringify(initialModule)) as KnowledgeModule);
    setTakeawaysText(arrayToLines(initialModule.keyTakeaways));
    setWorkflowText(arrayToLines(initialModule.practicalExample.workflow));
    setInstructionsText(arrayToLines(initialModule.exercise.instructions));
    setErrorsText(arrayToLines(initialModule.commonErrors));
    setLimitationsText(arrayToLines(initialModule.limitations));
    setActiveTab('basics');
    setErrorMessage(null);
    setIsSaving(false);
  }, [isOpen, initialModule]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const handleAddQuizQuestion = () => {
    const newItem: KnowledgeQuizItem = {
      question: '',
      options: ['', '', '', ''],
      correctIndex: 0,
      explanation: '',
    };
    setDraft((prev) => ({
      ...prev,
      knowledgeQuestions: [...prev.knowledgeQuestions, newItem],
    }));
  };

  const handleUpdateQuizQuestion = (
    index: number,
    patch: Partial<KnowledgeQuizItem>
  ) => {
    setDraft((prev) => ({
      ...prev,
      knowledgeQuestions: prev.knowledgeQuestions.map((item, idx) =>
        idx === index ? { ...item, ...patch } : item
      ),
    }));
  };

  const handleRemoveQuizQuestion = (index: number) => {
    setDraft((prev) => ({
      ...prev,
      knowledgeQuestions: prev.knowledgeQuestions.filter((_, idx) => idx !== index),
    }));
  };

  const handleAddResource = () => {
    const newRes: KnowledgeResource = {
      title: '',
      provider: 'Microsoft Learn',
      url: 'https://learn.microsoft.com/de-de/',
    };
    setDraft((prev) => ({
      ...prev,
      publicLearningResources: [...prev.publicLearningResources, newRes],
    }));
  };

  const handleUpdateResource = (
    index: number,
    patch: Partial<KnowledgeResource>
  ) => {
    setDraft((prev) => ({
      ...prev,
      publicLearningResources: prev.publicLearningResources.map((item, idx) =>
        idx === index ? { ...item, ...patch } : item
      ),
    }));
  };

  const handleRemoveResource = (index: number) => {
    setDraft((prev) => ({
      ...prev,
      publicLearningResources: prev.publicLearningResources.filter(
        (_, idx) => idx !== index
      ),
    }));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setErrorMessage(null);

    if (!draft.id.trim()) {
      setActiveTab('basics');
      setErrorMessage('Bitte eine Modul-ID angeben (z. B. KIKA-028).');
      return;
    }
    if (!draft.title.trim()) {
      setActiveTab('basics');
      setErrorMessage('Bitte einen Modultitel angeben.');
      return;
    }
    if (!draft.category.trim()) {
      setActiveTab('basics');
      setErrorMessage('Bitte eine Kategorie angeben.');
      return;
    }
    if (!draft.learningObjective.trim() || !draft.explanation.trim()) {
      setActiveTab('basics');
      setErrorMessage('Bitte Lernziel und Erklärung ausfüllen.');
      return;
    }

    const sanitizedQuestions = draft.knowledgeQuestions
      .filter((q) => q.question.trim().length > 0)
      .map((q) => ({
        ...q,
        question: q.question.trim(),
        options: q.options.map((opt) => opt.trim()).filter(Boolean),
        explanation: q.explanation.trim(),
      }))
      .map((q) => ({
        ...q,
        options: q.options.length >= 2 ? q.options : ['Option A', 'Option B'],
        correctIndex: Math.min(q.correctIndex, Math.max(0, q.options.length - 1)),
      }));

    const sanitizedResources = draft.publicLearningResources.filter(
      (r) => r.title.trim().length > 0 && r.url.trim().length > 0
    );

    const prepared: KnowledgeModule = {
      ...draft,
      id: draft.id.trim(),
      title: draft.title.trim(),
      category: draft.category.trim(),
      estimatedMinutes: Math.max(1, Number(draft.estimatedMinutes) || 10),
      learningObjective: draft.learningObjective.trim(),
      explanation: draft.explanation.trim(),
      keyTakeaways: linesToArray(takeawaysText),
      practicalExample: {
        ...draft.practicalExample,
        title: draft.practicalExample.title.trim() || 'Praxisbeispiel',
        description: draft.practicalExample.description.trim(),
        workflow: linesToArray(workflowText),
        learningValue: draft.practicalExample.learningValue.trim(),
      },
      exercise: {
        ...draft.exercise,
        title: draft.exercise.title.trim() || 'Übung zum Ausprobieren',
        instructions: linesToArray(instructionsText),
        examplePrompt: draft.exercise.examplePrompt?.trim() || undefined,
        expectedResult: draft.exercise.expectedResult.trim(),
      },
      knowledgeQuestions: sanitizedQuestions,
      commonErrors: linesToArray(errorsText),
      limitations: linesToArray(limitationsText),
      publicLearningResources: sanitizedResources,
      reviewStatusLabel: draft.reviewStatusLabel.trim() || 'Entwurf',
      reviewNotes: draft.reviewNotes.trim(),
    };

    try {
      setIsSaving(true);
      await onSave(prepared);
      onClose();
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Das Modul konnte nicht gespeichert werden.'
      );
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#10243D]/70 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="module-editor-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-200 bg-[#10243D] px-6 py-4 text-white">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#FF7900]">
              Wissensbibliothek · Redaktion
            </p>
            <h2 id="module-editor-title" className="text-lg font-extrabold">
              {mode === 'create'
                ? 'Neues Wissensmodul anlegen'
                : `Modul bearbeiten: ${initialModule.id}`}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Editor schließen"
            className="rounded-lg p-2 text-slate-300 transition hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex flex-wrap gap-2 border-b border-slate-200 bg-[#F4F6F8] px-6 py-3">
          {(
            [
              ['basics', '1. Basis & Erklärung'],
              ['practice', '2. Praxis & Übung'],
              ['quiz', `3. Kurz-Check (${draft.knowledgeQuestions.length})`],
              ['meta', '4. Fehler, Grenzen & Quellen'],
            ] as const
          ).map(([tabId, label]) => (
            <button
              key={tabId}
              type="button"
              onClick={() => setActiveTab(tabId)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                activeTab === tabId
                  ? 'bg-[#10243D] text-white'
                  : 'bg-white text-[#5E6B78] hover:text-[#10243D]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="flex flex-1 flex-col overflow-hidden">
          <div className="flex-1 space-y-5 overflow-y-auto p-6">
            {errorMessage && (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-900"
              >
                {errorMessage}
              </div>
            )}

            {activeTab === 'basics' && (
              <div className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="mod-id"
                      className="block text-xs font-bold text-[#10243D]"
                    >
                      Modul-ID *
                    </label>
                    <input
                      id="mod-id"
                      type="text"
                      value={draft.id}
                      onChange={(e) =>
                        setDraft((prev) => ({ ...prev, id: e.target.value }))
                      }
                      placeholder="z. B. KIKA-028"
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#172B45]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="mod-level"
                      className="block text-xs font-bold text-[#10243D]"
                    >
                      Niveau *
                    </label>
                    <select
                      id="mod-level"
                      value={draft.level}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          level: e.target.value as KnowledgeLevel,
                        }))
                      }
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#172B45]"
                    >
                      {LEVELS.map((lvl) => (
                        <option key={lvl} value={lvl}>
                          {lvl}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="mod-minutes"
                      className="block text-xs font-bold text-[#10243D]"
                    >
                      Dauer (Minuten)
                    </label>
                    <input
                      id="mod-minutes"
                      type="number"
                      min={1}
                      max={180}
                      value={draft.estimatedMinutes}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          estimatedMinutes: Number(e.target.value) || 10,
                        }))
                      }
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#172B45]"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="mod-title"
                      className="block text-xs font-bold text-[#10243D]"
                    >
                      Titel *
                    </label>
                    <input
                      id="mod-title"
                      type="text"
                      value={draft.title}
                      onChange={(e) =>
                        setDraft((prev) => ({ ...prev, title: e.target.value }))
                      }
                      placeholder="z. B. Copilot in Excel sauber nutzen"
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#172B45]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="mod-category"
                      className="block text-xs font-bold text-[#10243D]"
                    >
                      Kategorie *
                    </label>
                    <input
                      id="mod-category"
                      type="text"
                      list="knowledge-category-suggestions"
                      value={draft.category}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          category: e.target.value,
                        }))
                      }
                      placeholder="Bestehende wählen oder neu eingeben"
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#172B45]"
                    />
                    <datalist id="knowledge-category-suggestions">
                      {existingCategories.map((cat) => (
                        <option key={cat} value={cat} />
                      ))}
                    </datalist>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="mod-objective"
                    className="block text-xs font-bold text-[#10243D]"
                  >
                    Lernziel *
                  </label>
                  <textarea
                    id="mod-objective"
                    rows={2}
                    value={draft.learningObjective}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        learningObjective: e.target.value,
                      }))
                    }
                    placeholder="Was sollen Lernende nach diesem Modul können?"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#172B45]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="mod-explanation"
                    className="block text-xs font-bold text-[#10243D]"
                  >
                    Einfach erklärt *
                  </label>
                  <textarea
                    id="mod-explanation"
                    rows={4}
                    value={draft.explanation}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        explanation: e.target.value,
                      }))
                    }
                    placeholder="Verständliche Erklärung des Themas..."
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#172B45]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="mod-takeaways"
                    className="block text-xs font-bold text-[#10243D]"
                  >
                    Wichtigste Erkenntnisse (eine Zeile pro Punkt)
                  </label>
                  <textarea
                    id="mod-takeaways"
                    rows={4}
                    value={takeawaysText}
                    onChange={(e) => setTakeawaysText(e.target.value)}
                    placeholder="Erkenntnis 1&#10;Erkenntnis 2"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#172B45]"
                  />
                </div>
              </div>
            )}

            {activeTab === 'practice' && (
              <div className="space-y-6">
                <div className="space-y-3 rounded-xl border border-slate-200 bg-[#F4F6F8] p-4">
                  <h3 className="text-sm font-bold text-[#10243D]">
                    Praxisbeispiel
                  </h3>
                  <div>
                    <label
                      htmlFor="prac-title"
                      className="block text-xs font-bold text-[#10243D]"
                    >
                      Titel des Praxisbeispiels
                    </label>
                    <input
                      id="prac-title"
                      type="text"
                      value={draft.practicalExample.title}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          practicalExample: {
                            ...prev.practicalExample,
                            title: e.target.value,
                          },
                        }))
                      }
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#172B45]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="prac-desc"
                      className="block text-xs font-bold text-[#10243D]"
                    >
                      Beschreibung
                    </label>
                    <textarea
                      id="prac-desc"
                      rows={2}
                      value={draft.practicalExample.description}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          practicalExample: {
                            ...prev.practicalExample,
                            description: e.target.value,
                          },
                        }))
                      }
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#172B45]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="prac-workflow"
                      className="block text-xs font-bold text-[#10243D]"
                    >
                      Ablaufschritte (ein Schritt pro Zeile)
                    </label>
                    <textarea
                      id="prac-workflow"
                      rows={3}
                      value={workflowText}
                      onChange={(e) => setWorkflowText(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#172B45]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="prac-value"
                      className="block text-xs font-bold text-[#10243D]"
                    >
                      Lernwert
                    </label>
                    <input
                      id="prac-value"
                      type="text"
                      value={draft.practicalExample.learningValue}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          practicalExample: {
                            ...prev.practicalExample,
                            learningValue: e.target.value,
                          },
                        }))
                      }
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#172B45]"
                    />
                  </div>
                </div>

                <div className="space-y-3 rounded-xl border border-slate-200 bg-[#F4F6F8] p-4">
                  <h3 className="text-sm font-bold text-[#10243D]">
                    Didaktische Übung
                  </h3>
                  <div>
                    <label
                      htmlFor="ex-title"
                      className="block text-xs font-bold text-[#10243D]"
                    >
                      Übungstitel
                    </label>
                    <input
                      id="ex-title"
                      type="text"
                      value={draft.exercise.title}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          exercise: {
                            ...prev.exercise,
                            title: e.target.value,
                          },
                        }))
                      }
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#172B45]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="ex-inst"
                      className="block text-xs font-bold text-[#10243D]"
                    >
                      Anleitungsschritte (ein Schritt pro Zeile)
                    </label>
                    <textarea
                      id="ex-inst"
                      rows={3}
                      value={instructionsText}
                      onChange={(e) => setInstructionsText(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#172B45]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="ex-prompt"
                      className="block text-xs font-bold text-[#10243D]"
                    >
                      Beispiel-Prompt (optional)
                    </label>
                    <textarea
                      id="ex-prompt"
                      rows={2}
                      value={draft.exercise.examplePrompt ?? ''}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          exercise: {
                            ...prev.exercise,
                            examplePrompt: e.target.value,
                          },
                        }))
                      }
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#172B45]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="ex-result"
                      className="block text-xs font-bold text-[#10243D]"
                    >
                      Erwartetes Ergebnis
                    </label>
                    <input
                      id="ex-result"
                      type="text"
                      value={draft.exercise.expectedResult}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          exercise: {
                            ...prev.exercise,
                            expectedResult: e.target.value,
                          },
                        }))
                      }
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#172B45]"
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'quiz' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-xs text-[#5E6B78]">
                    Optionale Verständnisfragen für den Kurz-Check am Ende des Moduls.
                  </p>
                  <button
                    type="button"
                    onClick={handleAddQuizQuestion}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#10243D] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#183B61]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Frage hinzufügen</span>
                  </button>
                </div>

                {draft.knowledgeQuestions.length === 0 ? (
                  <p className="rounded-xl border border-dashed border-slate-300 p-6 text-center text-sm text-[#5E6B78]">
                    Noch keine Quizfragen hinterlegt.
                  </p>
                ) : (
                  draft.knowledgeQuestions.map((qItem, qIdx) => (
                    <div
                      key={qIdx}
                      className="space-y-3 rounded-xl border border-slate-200 bg-[#F4F6F8] p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[#10243D]">
                          Frage {qIdx + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleRemoveQuizQuestion(qIdx)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 hover:underline"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>Entfernen</span>
                        </button>
                      </div>

                      <input
                        type="text"
                        value={qItem.question}
                        onChange={(e) =>
                          handleUpdateQuizQuestion(qIdx, {
                            question: e.target.value,
                          })
                        }
                        placeholder="Fragetext..."
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#172B45]"
                      />

                      <div className="space-y-2">
                        {qItem.options.map((opt, optIdx) => (
                          <div key={optIdx} className="flex items-center gap-2">
                            <input
                              type="radio"
                              name={`correct-${qIdx}`}
                              checked={qItem.correctIndex === optIdx}
                              onChange={() =>
                                handleUpdateQuizQuestion(qIdx, {
                                  correctIndex: optIdx,
                                })
                              }
                              aria-label={`Antwort ${optIdx + 1} als richtig markieren`}
                            />
                            <input
                              type="text"
                              value={opt}
                              onChange={(e) => {
                                const nextOpts = qItem.options.map((o, i) =>
                                  i === optIdx ? e.target.value : o
                                );
                                handleUpdateQuizQuestion(qIdx, {
                                  options: nextOpts,
                                });
                              }}
                              placeholder={`Antwortoption ${optIdx + 1}`}
                              className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-[#172B45]"
                            />
                          </div>
                        ))}
                      </div>

                      <input
                        type="text"
                        value={qItem.explanation}
                        onChange={(e) =>
                          handleUpdateQuizQuestion(qIdx, {
                            explanation: e.target.value,
                          })
                        }
                        placeholder="Begründung der richtigen Antwort..."
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-[#172B45]"
                      />
                    </div>
                  ))
                )}
              </div>
            )}

            {activeTab === 'meta' && (
              <div className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="mod-errors"
                      className="block text-xs font-bold text-[#10243D]"
                    >
                      Typische Fehler (eine Zeile pro Punkt)
                    </label>
                    <textarea
                      id="mod-errors"
                      rows={4}
                      value={errorsText}
                      onChange={(e) => setErrorsText(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#172B45]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="mod-limits"
                      className="block text-xs font-bold text-[#10243D]"
                    >
                      Grenzen & Hinweise (eine Zeile pro Punkt)
                    </label>
                    <textarea
                      id="mod-limits"
                      rows={4}
                      value={limitationsText}
                      onChange={(e) => setLimitationsText(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#172B45]"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="mod-status"
                      className="block text-xs font-bold text-[#10243D]"
                    >
                      Prüfstatus
                    </label>
                    <input
                      id="mod-status"
                      type="text"
                      value={draft.reviewStatusLabel}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          reviewStatusLabel: e.target.value,
                        }))
                      }
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#172B45]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="mod-notes"
                      className="block text-xs font-bold text-[#10243D]"
                    >
                      Redaktionsnotiz
                    </label>
                    <input
                      id="mod-notes"
                      type="text"
                      value={draft.reviewNotes}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          reviewNotes: e.target.value,
                        }))
                      }
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#172B45]"
                    />
                  </div>
                </div>

                <div className="space-y-3 rounded-xl border border-slate-200 bg-[#F4F6F8] p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#10243D]">
                      Weiterführende Quellen
                    </span>
                    <button
                      type="button"
                      onClick={handleAddResource}
                      className="inline-flex items-center gap-1 rounded-lg bg-[#10243D] px-2.5 py-1 text-xs font-semibold text-white hover:bg-[#183B61]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Quelle hinzufügen</span>
                    </button>
                  </div>

                  {draft.publicLearningResources.map((res, rIdx) => (
                    <div key={rIdx} className="grid gap-2 sm:grid-cols-12">
                      <input
                        type="text"
                        value={res.title}
                        onChange={(e) =>
                          handleUpdateResource(rIdx, { title: e.target.value })
                        }
                        placeholder="Titel"
                        className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs sm:col-span-5"
                      />
                      <input
                        type="text"
                        value={res.provider}
                        onChange={(e) =>
                          handleUpdateResource(rIdx, { provider: e.target.value })
                        }
                        placeholder="Anbieter"
                        className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs sm:col-span-2"
                      />
                      <input
                        type="url"
                        value={res.url}
                        onChange={(e) =>
                          handleUpdateResource(rIdx, { url: e.target.value })
                        }
                        placeholder="https://..."
                        className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs sm:col-span-4"
                      />
                      <button
                        type="button"
                        onClick={() => handleRemoveResource(rIdx)}
                        aria-label="Quelle entfernen"
                        className="flex items-center justify-center rounded-lg border border-red-200 bg-white p-1.5 text-red-700 hover:bg-red-50 sm:col-span-1"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between border-t border-slate-200 bg-[#F4F6F8] px-6 py-4">
            <span className="text-xs text-[#5E6B78]">
              * Pflichtfelder · Änderungen werden lokal im Browser gespeichert (Demo)
            </span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#10243D] hover:bg-slate-50"
              >
                Abbrechen
              </button>
              <button
                type="submit"
                disabled={isSaving}
                className="rounded-xl bg-[#FF7900] px-5 py-2 text-xs font-bold text-[#10243D] transition hover:bg-[#e56d00] disabled:opacity-50"
              >
                {isSaving ? 'Speichere...' : 'Modul speichern'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
