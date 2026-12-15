import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  GraduationCap,
  Info,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { trackEvent } from './ClarityAnalytics';
import { LAB_MODULES } from '../data/labs';
import { PRACTICE_RECIPES } from '../data/recipes';
import { useLanguage } from '../i18n/LanguageContext';
import type { LabModule, RecipeRole } from '../types/domain';

const RECIPE_ROLES: (RecipeRole | 'Alle Rollen')[] = [
  'Alle Rollen',
  'Büro & Assistenz',
  'Projektmanagement',
  'Vertrieb & Beratung',
  'HR & People',
  'IT-Admin & Support',
  'Software Engineering',
];

interface LabViewProps {
  initialLabId?: string | null;
  initialRecipeId?: string | null;
}

export function LabView({ initialLabId, initialRecipeId }: LabViewProps) {
  const { t } = useLanguage();
  const defaultLab =
    LAB_MODULES.find((m) => m.id === initialLabId) ?? LAB_MODULES[0];
  const hasValidInitialRecipe = Boolean(
    initialRecipeId && PRACTICE_RECIPES.some((r) => r.id === initialRecipeId)
  );
  const [activeTab, setActiveTab] = useState<'recipes' | 'modules'>(
    hasValidInitialRecipe ? 'recipes' : initialLabId ? 'modules' : 'recipes'
  );
  const [focusedRecipeId, setFocusedRecipeId] = useState<string | null>(
    hasValidInitialRecipe ? (initialRecipeId ?? null) : null
  );
  const [activeLabId, setActiveLabId] = useState<string>(defaultLab.id);
  const [stepIndexByLab, setStepIndexByLab] = useState<Record<string, number>>({});
  const [completedStepsByLab, setCompletedStepsByLab] = useState<
    Record<string, string[]>
  >({});
  const [copiedRecipeId, setCopiedRecipeId] = useState<string | null>(null);
  const [doneRecipes, setDoneRecipes] = useState<Record<string, boolean>>({});
  const [roleFilter, setRoleFilter] = useState<RecipeRole | 'Alle Rollen'>(
    'Alle Rollen'
  );
  const lastTrackedDeepLinkRef = useRef<string | null>(null);

  useEffect(() => {
    if (
      initialRecipeId &&
      PRACTICE_RECIPES.some((r) => r.id === initialRecipeId)
    ) {
      setFocusedRecipeId(initialRecipeId);
      setActiveTab('recipes');
      setRoleFilter('Alle Rollen');
      if (lastTrackedDeepLinkRef.current !== initialRecipeId) {
        lastTrackedDeepLinkRef.current = initialRecipeId;
        trackEvent('recipe_opened_via_deeplink', {
          recipeId: initialRecipeId,
          source: 'finder',
        });
      }
    } else {
      setFocusedRecipeId(null);
      lastTrackedDeepLinkRef.current = null;
    }
  }, [initialRecipeId]);

  const roleFilteredRecipes =
    roleFilter === 'Alle Rollen'
      ? PRACTICE_RECIPES
      : PRACTICE_RECIPES.filter((r) => r.role === roleFilter);

  const visibleRecipes = focusedRecipeId
    ? roleFilteredRecipes.filter((r) => r.id === focusedRecipeId)
    : roleFilteredRecipes;

  const activeLab: LabModule =
    LAB_MODULES.find((m) => m.id === activeLabId) ?? LAB_MODULES[0];
  const currentStepIdx = stepIndexByLab[activeLab.id] ?? 0;
  const currentStep = activeLab.steps[currentStepIdx];
  const completedSteps = completedStepsByLab[activeLab.id] ?? [];

  const progressPercent = Math.round(
    (completedSteps.length / activeLab.steps.length) * 100
  );

  const markStepCompleted = () => {
    setCompletedStepsByLab((prev) => {
      const existing = prev[activeLab.id] ?? [];
      if (existing.includes(currentStep.id)) {
        return prev;
      }
      return {
        ...prev,
        [activeLab.id]: [...existing, currentStep.id],
      };
    });
  };

  const goNext = () => {
    if (currentStepIdx < activeLab.steps.length - 1) {
      setStepIndexByLab((prev) => ({
        ...prev,
        [activeLab.id]: currentStepIdx + 1,
      }));
    }
  };

  const goPrev = () => {
    if (currentStepIdx > 0) {
      setStepIndexByLab((prev) => ({
        ...prev,
        [activeLab.id]: currentStepIdx - 1,
      }));
    }
  };

  const restartLab = () => {
    setStepIndexByLab((prev) => ({ ...prev, [activeLab.id]: 0 }));
    setCompletedStepsByLab((prev) => ({ ...prev, [activeLab.id]: [] }));
  };

  const handleCopyRecipePrompt = async (recipeId: string, prompt: string) => {
    trackEvent('recipe_prompt_copied', { recipeId });
    try {
      await navigator.clipboard.writeText(prompt);
      setCopiedRecipeId(recipeId);
      setTimeout(() => setCopiedRecipeId(null), 2000);
    } catch {
      setCopiedRecipeId(null);
    }
  };

  const toggleRecipeDone = (recipeId: string) => {
    setDoneRecipes((prev) => ({ ...prev, [recipeId]: !prev[recipeId] }));
  };

  const doneCount = Object.values(doneRecipes).filter(Boolean).length;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#B85300]">
            {t.labs.eyebrow}
          </p>
          <h1 className="mt-1 text-3xl font-extrabold text-[#10243D]">
            {t.labs.heading}
          </h1>
          <p className="mt-2 text-sm text-[#5E6B78]">
            {t.labs.subtitle}
          </p>
          {t.labs.deNotice && (
            <p className="mt-1 text-xs font-medium text-[#183B61]">
              {t.labs.deNotice}
            </p>
          )}
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Praxislabor-Ansicht">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'recipes'}
            onClick={() => setActiveTab('recipes')}
            className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
              activeTab === 'recipes'
                ? 'bg-[#FF7900] text-[#10243D]'
                : 'border border-slate-300 bg-white text-[#10243D]'
            }`}
          >
            {t.labs.tabRecipes} ({PRACTICE_RECIPES.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'modules'}
            onClick={() => setActiveTab('modules')}
            className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
              activeTab === 'modules'
                ? 'bg-[#FF7900] text-[#10243D]'
                : 'border border-slate-300 bg-white text-[#10243D]'
            }`}
          >
            {t.labs.tabModules} ({LAB_MODULES.length})
          </button>
        </div>
      </div>

      {activeTab === 'recipes' ? (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-white p-4 text-sm">
            <span className="font-semibold text-[#10243D]">
              Dein Mitmach-Fortschritt in dieser Sitzung: {doneCount} von{' '}
              {PRACTICE_RECIPES.length} Rezepten ausprobiert
            </span>
            <span className="text-xs text-[#5E6B78]">
              Tipp: Rolle wählen, Prompt kopieren, direkt in Copilot einfügen und danach abhaken.
            </span>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Nach Rolle im IT-Unternehmen filtern"
          >
            {RECIPE_ROLES.map((role) => (
              <button
                key={role}
                type="button"
                onClick={() => {
                  setFocusedRecipeId(null);
                  setRoleFilter(role);
                }}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  roleFilter === role
                    ? 'bg-[#10243D] text-white'
                    : 'border border-slate-200 bg-white text-[#5E6B78] hover:text-[#10243D]'
                }`}
              >
                {role}
              </button>
            ))}
          </div>

          {focusedRecipeId && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#FF7900]/50 bg-[#FF7900]/10 px-4 py-3 text-sm">
              <span className="font-semibold text-[#10243D]">
                Direkt aus dem Werkzeugfinder geöffnet: passendes Praxis-Rezept
              </span>
              <button
                type="button"
                onClick={() => setFocusedRecipeId(null)}
                className="rounded-lg border border-[#10243D]/20 bg-white px-3 py-1.5 text-xs font-semibold text-[#10243D] hover:bg-slate-50"
              >
                Alle {PRACTICE_RECIPES.length} Rezepte anzeigen
              </button>
            </div>
          )}

          <div className="grid gap-6 lg:grid-cols-2">
            {visibleRecipes.map((recipe) => {
              const isDone = Boolean(doneRecipes[recipe.id]);
              const isCopied = copiedRecipeId === recipe.id;
              const isFocused = focusedRecipeId === recipe.id;
              return (
                <article
                  key={recipe.id}
                  className={`flex flex-col justify-between rounded-2xl border bg-white p-6 shadow-xs transition ${
                    isFocused
                      ? 'border-[#FF7900] ring-2 ring-[#FF7900]/40'
                      : isDone
                        ? 'border-emerald-400'
                        : 'border-slate-200'
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {recipe.role && (
                          <span className="rounded-full bg-[#10243D] px-2.5 py-0.5 text-white">
                            {recipe.role}
                          </span>
                        )}
                        <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-emerald-800">
                          {recipe.timeSavedLabel}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        {recipe.licenseTier && (
                          <span className="rounded-full border border-[#FF7900]/40 bg-[#FF7900]/10 px-2.5 py-0.5 text-[#10243D]">
                            {recipe.licenseTier}
                          </span>
                        )}
                        <span className="rounded-full bg-[#F4F6F8] px-2.5 py-0.5 text-[#183B61]">
                          {recipe.toolName}
                        </span>
                      </div>
                    </div>

                    <h2 className="mt-3 text-xl font-bold text-[#10243D]">
                      {recipe.title}
                    </h2>
                    <p className="mt-1 text-sm text-[#5E6B78]">{recipe.situation}</p>

                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      <div className="rounded-xl bg-slate-50 p-3 text-xs">
                        <span className="font-bold uppercase text-[#5E6B78]">
                          Vorher
                        </span>
                        <p className="mt-1 text-[#172B45]">{recipe.beforeExample}</p>
                      </div>
                      <div className="rounded-xl bg-[#F4F6F8] p-3 text-xs">
                        <span className="inline-flex items-center gap-1 font-bold uppercase text-[#183B61]">
                          <Sparkles className="h-3.5 w-3.5 text-[#B85300]" aria-hidden="true" />
                          Nachher
                        </span>
                        <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[#172B45]">
                          {recipe.afterExample.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-4">
                      <h3 className="text-xs font-bold uppercase text-[#10243D]">
                        In 3 Schritten nachbauen
                      </h3>
                      <ol className="mt-1.5 list-decimal space-y-1 pl-5 text-xs text-[#5E6B78]">
                        {recipe.steps.map((step) => (
                          <li key={step}>{step}</li>
                        ))}
                      </ol>
                    </div>

                    {recipe.m365ClickPath && recipe.m365ClickPath.length > 0 && (
                      <div className="mt-4 rounded-xl border border-[#183B61]/20 bg-[#183B61]/[0.04] p-3.5 text-xs">
                        <h3 className="font-bold uppercase tracking-wide text-[#10243D]">
                          Wo genau in Microsoft 365 klicken?
                        </h3>
                        <ol className="mt-2 list-decimal space-y-1 pl-4 text-[#172B45]">
                          {recipe.m365ClickPath.map((clickStep) => (
                            <li key={clickStep}>{clickStep}</li>
                          ))}
                        </ol>
                      </div>
                    )}

                    {recipe.sampleInput && recipe.sampleOutput && (
                      <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs">
                        <h3 className="font-bold uppercase tracking-wide text-[#10243D]">
                          Konkretes Praxisbeispiel (Input → Copilot-Ergebnis)
                        </h3>
                        <div className="mt-2 grid gap-3 lg:grid-cols-2">
                          <div className="rounded-lg border border-slate-200 bg-white p-3">
                            <span className="block text-[11px] font-bold uppercase text-[#5E6B78]">
                              Beispiel-Input (Rohdaten)
                            </span>
                            <pre className="mt-1.5 whitespace-pre-wrap font-mono text-[11px] leading-relaxed text-[#172B45]">
                              {recipe.sampleInput}
                            </pre>
                          </div>
                          <div className="rounded-lg border border-emerald-200 bg-emerald-50/60 p-3">
                            <span className="block text-[11px] font-bold uppercase text-emerald-900">
                              Fertiges Copilot-Ergebnis
                            </span>
                            <pre className="mt-1.5 whitespace-pre-wrap font-sans text-[11px] leading-relaxed text-[#10243D]">
                              {recipe.sampleOutput}
                            </pre>
                          </div>
                        </div>
                      </div>
                    )}

                    {recipe.pitfall && (
                      <div className="mt-4 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-950">
                        <AlertTriangle
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#B85300]"
                          aria-hidden="true"
                        />
                        <div>
                          <strong>Praxis-Stolperfalle:</strong> {recipe.pitfall}
                        </div>
                      </div>
                    )}

                    <div className="mt-4 rounded-xl border border-slate-200 bg-[#10243D] p-4 text-white">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#FF7900]">
                          1-Klick-Prompt
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopyRecipePrompt(recipe.id, recipe.copyPrompt)
                          }
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#FF7900] px-3 py-1 text-xs font-bold text-[#10243D] hover:bg-[#e56d00]"
                        >
                          {isCopied ? (
                            <>
                              <Check className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Kopiert!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Prompt kopieren</span>
                            </>
                          )}
                        </button>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-slate-100">
                        {recipe.copyPrompt}
                      </p>
                    </div>

                    {recipe.learnUrl && (
                      <a
                        href={recipe.learnUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#183B61] underline decoration-[#FF7900] underline-offset-4 hover:text-[#10243D]"
                      >
                        <GraduationCap className="h-4 w-4" aria-hidden="true" />
                        <span>{recipe.learnTitle ?? 'Kostenlose Microsoft Learn Schulung'}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleRecipeDone(recipe.id)}
                    aria-pressed={isDone}
                    className={`mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition ${
                      isDone
                        ? 'bg-emerald-700 text-white'
                        : 'border border-slate-300 bg-[#F4F6F8] text-[#10243D] hover:bg-slate-200'
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {isDone ? 'Ausprobiert & abgehakt' : 'Als ausprobiert abhaken'}
                    </span>
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Modulauswahl */}
          <aside className="space-y-3 lg:col-span-4" aria-label="Lernmodule">
            {LAB_MODULES.map((lab) => {
              const doneSteps = (completedStepsByLab[lab.id] ?? []).length;
              const isSelected = lab.id === activeLab.id;
              return (
                <button
                  key={lab.id}
                  type="button"
                  onClick={() => setActiveLabId(lab.id)}
                  className={`w-full rounded-2xl border p-4 text-left transition ${
                    isSelected
                      ? 'border-[#10243D] bg-[#10243D] text-white shadow-sm'
                      : 'border-slate-200 bg-white text-[#172B45] hover:border-[#183B61]/40'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className={isSelected ? 'text-[#FF7900]' : 'text-[#B85300]'}>
                      Modul {lab.number}
                    </span>
                    <span className="inline-flex items-center gap-1 opacity-80">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {lab.durationMinutes} Min.
                    </span>
                  </div>
                  <h2 className="mt-1 font-bold">{lab.title}</h2>
                  <p
                    className={`mt-2 text-xs ${
                      isSelected ? 'text-slate-300' : 'text-[#5E6B78]'
                    }`}
                  >
                    {doneSteps} von {lab.steps.length} Schritten abgeschlossen
                  </p>
                </button>
              );
            })}
          </aside>

          {/* Aktives Modul */}
          <section className="space-y-6 lg:col-span-8">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#B85300]">
                    Modul {activeLab.number} von {LAB_MODULES.length}
                  </span>
                  <h2 className="mt-1 text-2xl font-extrabold text-[#10243D]">
                    {activeLab.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={restartLab}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-[#10243D] hover:bg-slate-50"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Modul neu starten</span>
                </button>
              </div>

              {/* Fortschritt */}
              <div className="mt-4">
                <div className="flex items-center justify-between text-xs font-semibold text-[#10243D]">
                  <span>
                    Fortschritt: {completedSteps.length} / {activeLab.steps.length} Schritte abgeschlossen
                  </span>
                  <span>{progressPercent} %</span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full bg-[#FF7900] transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              {/* Rahmeninfos */}
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl bg-[#F4F6F8] p-4 text-sm">
                  <h3 className="font-bold text-[#10243D]">Ausgangssituation</h3>
                  <p className="mt-1 text-[#5E6B78]">{activeLab.situation}</p>
                </div>
                <div className="rounded-xl bg-[#F4F6F8] p-4 text-sm">
                  <h3 className="font-bold text-[#10243D]">Lernziel</h3>
                  <p className="mt-1 text-[#5E6B78]">{activeLab.learningGoal}</p>
                </div>
              </div>

              {/* Aktueller Schritt */}
              <div className="mt-6 rounded-2xl border-2 border-[#183B61]/25 bg-[#F4F6F8] p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#183B61]">
                    Schritt {currentStepIdx + 1} von {activeLab.steps.length}
                  </span>
                  {completedSteps.includes(currentStep.id) && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-900">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Abgeschlossen
                    </span>
                  )}
                </div>

                <h3 className="mt-2 text-lg font-bold text-[#10243D]">
                  {currentStep.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#172B45]">
                  {currentStep.instruction}
                </p>

                <div className="mt-4 rounded-xl border border-slate-200 bg-white p-3 text-xs font-medium text-[#183B61]">
                  {currentStep.simulatedAction}
                </div>

                <div className="mt-3 flex items-start gap-2 text-xs text-[#5E6B78]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#183B61]" aria-hidden="true" />
                  <span>{currentStep.tip}</span>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={goPrev}
                    disabled={currentStepIdx === 0}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-[#10243D] disabled:opacity-40"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    <span>Zurück</span>
                  </button>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={markStepCompleted}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#183B61] px-4 py-2 text-sm font-semibold text-white hover:bg-[#10243D]"
                    >
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      <span>Schritt abgeschlossen</span>
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      disabled={currentStepIdx === activeLab.steps.length - 1}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#FF7900] px-4 py-2 text-sm font-bold text-[#10243D] hover:bg-[#e56d00] disabled:opacity-40"
                    >
                      <span>Weiter</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Praxisbeispiel, Fehler, Ergebnis */}
              <div className="mt-6 grid gap-4 text-sm sm:grid-cols-3">
                <div className="rounded-xl border border-slate-200 p-4">
                  <h3 className="font-bold text-[#10243D]">Praxisbeispiel</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#5E6B78]">
                    {activeLab.practiceExample}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 p-4">
                  <h3 className="flex items-center gap-1.5 font-bold text-[#10243D]">
                    <AlertTriangle className="h-4 w-4 text-[#B85300]" aria-hidden="true" />
                    Typische Fehler
                  </h3>
                  <ul className="mt-1 list-disc space-y-1 pl-4 text-xs text-[#5E6B78]">
                    {activeLab.commonMistakes.map((err) => (
                      <li key={err}>{err}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl border border-slate-200 p-4">
                  <h3 className="font-bold text-[#10243D]">Erwartetes Ergebnis</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#5E6B78]">
                    {activeLab.expectedResult}
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
