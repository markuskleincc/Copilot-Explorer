import { Route } from 'lucide-react';
import { useState } from 'react';
import { trackEvent } from './ClarityAnalytics';
import { LAB_MODULES } from '../data/labs';
import { WORKBENCH_PRESETS } from '../data/promptBuilder';
import { QUIZ_QUESTIONS } from '../data/quiz';
import { PRACTICE_RECIPES } from '../data/recipes';
import { ROLE_PATHS } from '../data/rolePaths';
import { getGovernanceEntry } from '../data/contentGovernance';
import { practiceExperimentStore } from '../logic/practiceTestStore';
import type { PracticeExperiment } from '../logic/practiceTestStore';
import { formatGermanDate } from '../logic/freshnessEngine';

interface RolePathExplorerProps {
  onOpenRecipe: (recipeId: string) => void;
  onOpenLab: (labId: string) => void;
  onStartQuiz: (questionIds: string[]) => void;
  onOpenPreset: (presetId: string) => void;
}

const recipeById = new Map(PRACTICE_RECIPES.map((recipe) => [recipe.id, recipe]));
const labById = new Map(LAB_MODULES.map((lab) => [lab.id, lab]));
const questionById = new Map(QUIZ_QUESTIONS.map((question) => [question.id, question]));
const presetById = new Map(WORKBENCH_PRESETS.map((preset) => [preset.id, preset]));

const REVIEW_STATUS_LABELS: Record<string, string> = {
  ausstehend: 'Freigabe ausstehend',
  geprueft: 'Fachlich geprüft',
  veraltet: 'Veraltet',
};

export function RolePathExplorer({
  onOpenRecipe,
  onOpenLab,
  onStartQuiz,
  onOpenPreset,
}: RolePathExplorerProps) {
  const [selectedPathId, setSelectedPathId] = useState(ROLE_PATHS[0].id);
  const [experiments] = useState<Record<string, PracticeExperiment>>(() =>
    practiceExperimentStore.readAll()
  );

  const path = ROLE_PATHS.find((item) => item.id === selectedPathId) ?? ROLE_PATHS[0];
  const recipes = path.recipeIds.flatMap((id) => {
    const recipe = recipeById.get(id);
    return recipe ? [recipe] : [];
  });
  const lab = labById.get(path.labId);
  const quizQuestions = path.quizQuestionIds.flatMap((id) => {
    const question = questionById.get(id);
    return question ? [question] : [];
  });
  const presets = path.promptPresetIds.flatMap((id) => {
    const preset = presetById.get(id);
    return preset ? [preset] : [];
  });
  const meta = getGovernanceEntry('path', path.id);
  const provenRecipes = path.recipeIds.filter(
    (recipeId) => experiments[recipeId]?.status === 'proven'
  ).length;
  const progressPercent =
    recipes.length > 0 ? Math.round((provenRecipes / recipes.length) * 100) : 0;

  const selectPath = (pathId: string) => {
    setSelectedPathId(pathId);
    trackEvent('role_path_selected', { pathId });
  };

  const openRecipe = (recipeId: string) => {
    trackEvent('role_path_recipe_opened', { pathId: path.id, recipeId });
    onOpenRecipe(recipeId);
  };

  const openLab = (labId: string) => {
    trackEvent('role_path_lab_opened', { pathId: path.id, labId });
    onOpenLab(labId);
  };

  const startQuiz = () => {
    trackEvent('role_path_quiz_started', {
      pathId: path.id,
      questionCount: String(path.quizQuestionIds.length),
    });
    onStartQuiz(path.quizQuestionIds);
  };

  const openPreset = (presetId: string) => {
    trackEvent('role_path_preset_opened', { pathId: path.id, presetId });
    onOpenPreset(presetId);
  };

  return (
    <section
      id="role-paths"
      aria-labelledby="role-paths-heading"
      className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
    >
      <div className="rounded-3xl bg-[#10243D] p-6 text-white shadow-xs sm:p-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#FF7900]">
              <Route className="h-4 w-4" aria-hidden="true" />
              Rollenpfade
            </p>
            <h2 id="role-paths-heading" className="mt-1 text-2xl font-extrabold">
              Geführt nach Rolle
            </h2>
            <p className="mt-1 max-w-3xl text-sm text-slate-300">
              Wähle deine Rolle: Rezepte, Lernmodul, Quiz und Prompt-Vorlagen
              greifen in einer Reihenfolge ineinander.
            </p>
          </div>
          <span className="self-start rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-slate-200">
            {ROLE_PATHS.length} Rollen
          </span>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="space-y-2 lg:col-span-4" role="group" aria-label="Rolle wählen">
            {ROLE_PATHS.map((item) => {
              const isSelected = item.id === path.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectPath(item.id)}
                  aria-pressed={isSelected}
                  className={`w-full rounded-xl border p-3 text-left transition ${
                    isSelected
                      ? 'border-[#FF7900] bg-[#FF7900] text-[#10243D]'
                      : 'border-white/15 bg-white/5 text-slate-100 hover:bg-white/10'
                  }`}
                >
                  <span className="block text-sm font-bold">{item.role}</span>
                  <span
                    className={`mt-0.5 block text-xs ${
                      isSelected ? 'text-[#10243D]/80' : 'text-slate-300'
                    }`}
                  >
                    {item.recipeIds.length} Rezepte · {item.quizQuestionIds.length} Fragen
                  </span>
                </button>
              );
            })}
          </div>

          <div className="rounded-2xl bg-white p-5 text-[#10243D] sm:p-6 lg:col-span-8">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#B85300]">
                  {path.role}
                </p>
                <h3 className="mt-1 text-2xl font-extrabold">{path.title}</h3>
                <p className="mt-1 text-sm text-[#5E6B78]">{path.goal}</p>
              </div>
              <span className="rounded-full bg-[#10243D] px-3 py-1 text-xs font-semibold text-white">
                {provenRecipes} / {recipes.length} Rezepte belegt
              </span>
            </div>

            <div className="mt-4">
              <div className="flex items-center justify-between text-[11px] font-semibold text-[#10243D]">
                <span>Lokaler Fortschritt</span>
                <span>{progressPercent} %</span>
              </div>
              <div
                role="progressbar"
                aria-label="Lokaler Fortschritt für diesen Rollenpfad"
                aria-valuenow={progressPercent}
                aria-valuemin={0}
                aria-valuemax={100}
                className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200"
              >
                <div
                  className="h-full rounded-full bg-[#FF7900] transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-slate-200 p-4">
                <h4 className="text-xs font-bold uppercase tracking-wide text-[#183B61]">
                  1. Praxis-Rezepte
                </h4>
                <div className="mt-3 space-y-2">
                  {recipes.map((recipe) => (
                    <button
                      key={recipe.id}
                      type="button"
                      onClick={() => openRecipe(recipe.id)}
                      className="w-full rounded-lg border border-slate-200 bg-[#F4F6F8] p-3 text-left transition hover:border-[#FF7900] hover:bg-white"
                    >
                      <span className="block text-xs font-semibold text-[#10243D]">
                        {recipe.title}
                      </span>
                      <span className="mt-0.5 block text-[11px] text-[#5E6B78]">
                        {recipe.difficulty} · {recipe.toolName}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 p-4">
                <h4 className="text-xs font-bold uppercase tracking-wide text-[#183B61]">
                  2. Lernmodul
                </h4>
                {lab ? (
                  <button
                    type="button"
                    onClick={() => openLab(lab.id)}
                    className="mt-3 w-full rounded-lg border border-slate-200 bg-[#F4F6F8] p-3 text-left transition hover:border-[#FF7900] hover:bg-white"
                  >
                    <span className="block text-xs font-semibold text-[#10243D]">
                      {lab.title}
                    </span>
                    <span className="mt-0.5 block text-[11px] text-[#5E6B78]">
                      Modul {lab.number} · {lab.durationMinutes} Min.
                    </span>
                  </button>
                ) : (
                  <p className="mt-3 text-xs text-[#5E6B78]">Kein Lernmodul verknüpft.</p>
                )}
              </div>

              <div className="rounded-xl border border-slate-200 p-4">
                <h4 className="text-xs font-bold uppercase tracking-wide text-[#183B61]">
                  3. Wissenscheck
                </h4>
                <p className="mt-2 text-xs text-[#5E6B78]">
                  {quizQuestions.length} Fragen zu{' '}
                  {Array.from(new Set(quizQuestions.map((question) => question.topic)))
                    .slice(0, 3)
                    .join(' · ')}
                </p>
                <button
                  type="button"
                  onClick={startQuiz}
                  className="mt-3 inline-flex items-center justify-center rounded-lg bg-[#FF7900] px-3 py-2 text-xs font-bold text-[#10243D] transition hover:bg-[#e56d00]"
                >
                  Rollen-Quiz starten
                </button>
              </div>

              <div className="rounded-xl border border-slate-200 p-4">
                <h4 className="text-xs font-bold uppercase tracking-wide text-[#183B61]">
                  4. Prompt-Vorlagen
                </h4>
                <div className="mt-3 space-y-2">
                  {presets.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => openPreset(preset.id)}
                      className="w-full rounded-lg border border-slate-200 bg-[#F4F6F8] p-3 text-left text-xs font-semibold text-[#10243D] transition hover:border-[#FF7900] hover:bg-white"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {meta && (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-[11px] text-[#5E6B78]">
                <span>
                  Owner: {meta.owner} · Version {meta.version} · Zuletzt geprüft:{' '}
                  {meta.lastReviewed ? formatGermanDate(meta.lastReviewed) : 'nicht hinterlegt'}
                </span>
                <span
                  className={`rounded-full border px-2 py-0.5 font-semibold ${
                    meta.reviewStatus === 'geprueft'
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                      : 'border-amber-200 bg-amber-50 text-amber-900'
                  }`}
                >
                  {REVIEW_STATUS_LABELS[meta.reviewStatus]}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
