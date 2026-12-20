import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  GitCompare,
  GraduationCap,
  RotateCcw,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { trackEvent } from './ClarityAnalytics';
import { PRODUCT_MAP } from '../data/products';
import { PRACTICE_RECIPES } from '../data/recipes';
import { useLanguage } from '../i18n/LanguageContext';
import {
  evaluateFinder,
  getRefinementPrompt,
  getTotalSteps,
  needsRefinementQuestion,
  TASK_OPTIONS,
} from '../logic/finderEngine';
import type {
  AppSection,
  CatalogToolId,
  FinderAnswers,
  FinderRefinement,
  FinderTask,
} from '../types/domain';

interface FinderViewProps {
  onNavigate: (section: AppSection) => void;
  onCompareTools: (tools: CatalogToolId[]) => void;
  onOpenRecipe?: (recipeId: string) => void;
  onOpenLibraryModule?: (moduleId: string) => void;
  initialTask?: FinderTask | null;
}

export function FinderView({
  onNavigate,
  onCompareTools,
  onOpenRecipe,
  onOpenLibraryModule,
  initialTask,
}: FinderViewProps) {
  const { t } = useLanguage();
  const [answers, setAnswers] = useState<FinderAnswers>(() =>
    initialTask ? { task: initialTask } : {}
  );
  const [step, setStep] = useState<number>(() =>
    initialTask && needsRefinementQuestion({ task: initialTask }) ? 2 : 1
  );

  useEffect(() => {
    if (initialTask) {
      const nextAnswers: FinderAnswers = { task: initialTask };
      setAnswers(nextAnswers);
      setStep(needsRefinementQuestion(nextAnswers) ? 2 : 1);
    }
  }, [initialTask]);

  const totalSteps = getTotalSteps(answers);
  const refinementPrompt = getRefinementPrompt(answers.task);
  const recommendation = evaluateFinder(answers);
  const linkedRecipe = recommendation?.relatedRecipeId
    ? PRACTICE_RECIPES.find((r) => r.id === recommendation.relatedRecipeId)
    : undefined;
  const linkedLibraryId = recommendation?.toolIds[0]
    ? PRODUCT_MAP[recommendation.toolIds[0]]?.relatedLibraryId
    : undefined;
  const lastTrackedRecIdRef = useRef<string | null>(null);

  useEffect(() => {
    if (recommendation && lastTrackedRecIdRef.current !== recommendation.id) {
      lastTrackedRecIdRef.current = recommendation.id;
      trackEvent('finder_completed', {
        recommendedTool: recommendation.recommendedTool,
        hasRecipeLink: Boolean(recommendation.relatedRecipeId),
      });
    } else if (!recommendation) {
      lastTrackedRecIdRef.current = null;
    }
  }, [recommendation]);

  const handleTaskSelect = (task: FinderTask) => {
    const nextAnswers: FinderAnswers = { task };
    setAnswers(nextAnswers);
    if (needsRefinementQuestion(nextAnswers)) {
      setStep(2);
    } else {
      setStep(1);
    }
  };

  const handleRefinementSelect = (refinement: FinderRefinement) => {
    setAnswers((prev) => ({
      ...prev,
      refinement,
    }));
  };

  const handleBack = () => {
    if (recommendation) {
      if (needsRefinementQuestion(answers)) {
        setAnswers({ task: answers.task });
        setStep(2);
      } else {
        setAnswers({});
        setStep(1);
      }
      return;
    }

    if (step === 2) {
      setAnswers({});
      setStep(1);
    }
  };

  const handleRestart = () => {
    setAnswers({});
    setStep(1);
  };

  const currentStepDisplay = recommendation ? totalSteps : step;
  const progressPercent = Math.round((currentStepDisplay / totalSteps) * 100);

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="text-xs font-bold uppercase tracking-wider text-[#B85300]">
          {t.finder.eyebrow}
        </p>
        <h1 className="mt-1 text-3xl font-extrabold text-[#10243D]">
          {t.finder.heading}
        </h1>
        <p className="mt-2 text-sm text-[#5E6B78]">
          {t.finder.subtitle}
        </p>
      </div>

      {/* Fortschrittsanzeige */}
      <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex items-center justify-between text-sm font-semibold text-[#10243D]">
          <span>
            {recommendation
              ? t.finder.doneLabel
              : `${t.finder.stepOf} ${currentStepDisplay} / ${totalSteps}`}
          </span>
          <span>{progressPercent} %</span>
        </div>
        <div
          className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-200"
          role="progressbar"
          aria-label="Fortschritt im Werkzeugfinder"
          aria-valuenow={progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="h-full rounded-full bg-[#FF7900] transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Fragen oder Ergebnis */}
      {!recommendation ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
          {step === 1 && (
            <div>
              <h2 className="text-xl font-bold text-[#10243D]">
                {t.finder.q1Title}
              </h2>
              <p className="mt-1 text-sm text-[#5E6B78]">
                Wähle deine Aufgabe – wir fragen nur dann nach, wenn es für die Werkzeugwahl entscheidend ist.
              </p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {TASK_OPTIONS.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => handleTaskSelect(option.value)}
                    className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-[#F4F6F8] p-4 text-left transition hover:border-[#FF7900] hover:bg-white"
                  >
                    <div>
                      <span className="block font-bold text-[#10243D]">
                        {option.label}
                      </span>
                      <span className="mt-1 block text-xs leading-relaxed text-[#5E6B78]">
                        {option.description}
                      </span>
                    </div>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-[#183B61] transition group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && refinementPrompt && (
            <div>
              <h2 className="text-xl font-bold text-[#10243D]">
                {refinementPrompt.title}
              </h2>
              <div className="mt-5 grid gap-4">
                {refinementPrompt.options.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => handleRefinementSelect(option.value)}
                    className="group flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-[#F4F6F8] p-5 text-left transition hover:border-[#FF7900] hover:bg-white"
                  >
                    <div>
                      <span className="block font-bold text-[#10243D]">
                        {option.label}
                      </span>
                      <span className="mt-1 block text-sm text-[#5E6B78]">
                        {option.description}
                      </span>
                    </div>
                    <ArrowRight
                      className="h-5 w-5 shrink-0 text-[#183B61] transition group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>
            </div>
          )}

          {step > 1 && (
            <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={handleBack}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-[#10243D] hover:bg-slate-50"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>{t.finder.back}</span>
              </button>
              <button
                type="button"
                onClick={handleRestart}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#5E6B78] hover:text-[#10243D]"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>{t.finder.restart}</span>
              </button>
            </div>
          )}
        </div>
      ) : (
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="border-b border-slate-200 pb-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-block rounded-full bg-[#FF7900]/20 px-3 py-1 text-xs font-bold text-[#10243D]">
                {t.finder.recommendedBadge}
              </span>
              {PRODUCT_MAP[recommendation.toolIds[0]] && (
                <span
                  className={`inline-block rounded-full border px-3 py-1 text-xs font-semibold ${
                    PRODUCT_MAP[recommendation.toolIds[0]].availabilityCategory ===
                    'sofort'
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                      : PRODUCT_MAP[recommendation.toolIds[0]]
                            .availabilityCategory === 'rollout'
                        ? 'border-amber-200 bg-amber-50 text-amber-900'
                        : 'border-slate-300 bg-slate-100 text-[#172B45]'
                  }`}
                >
                  {PRODUCT_MAP[recommendation.toolIds[0]].statusBadge}
                </span>
              )}
            </div>
            <h2 className="mt-2 text-2xl font-extrabold text-[#10243D] sm:text-3xl">
              {recommendation.recommendedTool}
            </h2>
            <p className="mt-2 text-base leading-relaxed text-[#5E6B78]">
              {recommendation.reasoning}
            </p>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="rounded-xl bg-[#F4F6F8] p-4">
              <h3 className="text-sm font-bold text-[#10243D]">
                {t.finder.practiceExample}
              </h3>
              <p className="mt-1 text-sm text-[#172B45]">
                {recommendation.practiceExample}
              </p>
            </div>
            <div className="rounded-xl bg-[#F4F6F8] p-4">
              <h3 className="text-sm font-bold text-[#10243D]">
                {t.finder.nextStep}
              </h3>
              <p className="mt-1 text-sm text-[#172B45]">
                {recommendation.nextStep}
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="text-sm font-bold text-[#10243D]">
                {t.finder.advantages}
              </h3>
              <ul className="mt-2 space-y-2 text-sm">
                {recommendation.advantages.map((adv) => (
                  <li key={adv} className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                      aria-hidden="true"
                    />
                    <span>{adv}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold text-[#10243D]">
                {t.finder.limitations}
              </h3>
              <ul className="mt-2 space-y-2 text-sm">
                {recommendation.limitations.map((lim) => (
                  <li key={lim} className="flex items-start gap-2">
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#B85300]"
                      aria-hidden="true"
                    />
                    <span>{lim}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6">
            <h3 className="text-sm font-bold text-[#10243D]">
              {t.finder.prerequisites}
            </h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[#5E6B78]">
              {recommendation.prerequisites.map((req) => (
                <li key={req}>{req}</li>
              ))}
            </ul>
          </div>

          {recommendation.plainGlossary && recommendation.plainGlossary.length > 0 && (
            <div className="mt-6 rounded-2xl border border-[#183B61]/20 bg-[#F4F6F8] p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-[#10243D]">
                  Begriffe einfach erklärt &amp; Wo finde ich das?
                </h3>
                {linkedLibraryId && onOpenLibraryModule && (
                  <button
                    type="button"
                    onClick={() => onOpenLibraryModule(linkedLibraryId)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#183B61] underline decoration-[#FF7900] underline-offset-4 hover:text-[#10243D]"
                  >
                    <span>Ausführlich in der Lernbibliothek nachlesen</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
              <div className="mt-3 grid gap-3 md:grid-cols-3">
                {recommendation.plainGlossary.map((entry) => (
                  <div
                    key={entry.term}
                    className="rounded-xl border border-slate-200 bg-white p-3.5 text-xs"
                  >
                    <span className="block font-bold text-[#10243D]">
                      {entry.term}
                    </span>
                    <p className="mt-1 leading-relaxed text-[#5E6B78]">
                      {entry.explanation}
                    </p>
                    <p className="mt-2 border-t border-slate-100 pt-2 text-[11px] leading-relaxed text-[#172B45]">
                      <strong className="text-[#183B61]">So kommst du hin:</strong>{' '}
                      {entry.howToOpen}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {linkedRecipe && (
            <div className="mt-6 rounded-2xl border border-[#FF7900]/40 bg-[#FF7900]/[0.06] p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#B85300]">
                    Sofort anwenden · Konkretes Praxisbeispiel
                  </span>
                  <h3 className="mt-0.5 text-base font-bold text-[#10243D]">
                    {linkedRecipe.title}
                  </h3>
                </div>
                <span
                  title="Unverbindlicher Erfahrungswert, kein Messergebnis."
                  className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-800"
                >
                  Erfahrungswert (nicht gemessen): {linkedRecipe.timeSavedEstimate}
                </span>
              </div>

              {linkedRecipe.m365ClickPath && (
                <ol className="mt-3 list-decimal space-y-1 pl-5 text-xs text-[#172B45]">
                  {linkedRecipe.m365ClickPath.map((stepItem) => (
                    <li key={stepItem}>{stepItem}</li>
                  ))}
                </ol>
              )}

              {linkedRecipe.sampleOutput && (
                <div className="mt-3 rounded-xl border border-emerald-200 bg-white p-3 text-xs">
                  <span className="block text-[11px] font-bold uppercase text-emerald-900">
                    So sieht das fertige Copilot-Ergebnis aus:
                  </span>
                  <pre className="mt-1 whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#10243D]">
                    {linkedRecipe.sampleOutput}
                  </pre>
                </div>
              )}
            </div>
          )}

          {recommendation.alternatives.length > 0 && (
            <div className="mt-6 rounded-xl border border-slate-200 p-4">
              <h3 className="text-sm font-bold text-[#10243D]">
                {t.finder.alternatives}
              </h3>
              {recommendation.alternatives.map((alt) => (
                <p key={alt.name} className="mt-1 text-sm text-[#5E6B78]">
                  <strong className="text-[#10243D]">{alt.name}:</strong>{' '}
                  {alt.reason}
                </p>
              ))}
            </div>
          )}

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleBack}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-[#10243D] hover:bg-slate-50"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>{t.finder.back}</span>
              </button>
              <button
                type="button"
                onClick={handleRestart}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-[#10243D] hover:bg-slate-50"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>{t.finder.restart}</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  const altTools = recommendation.alternatives
                    .map((a) => a.toolId)
                    .filter((id): id is CatalogToolId => id !== 'combination');
                  const combined = Array.from(
                    new Set([...recommendation.toolIds, ...altTools])
                  );
                  onCompareTools(
                    combined.length > 0 ? combined : ['projects', 'workspaces']
                  );
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-[#183B61] px-4 py-2 text-sm font-semibold text-white hover:bg-[#10243D]"
              >
                <GitCompare className="h-4 w-4" aria-hidden="true" />
                <span>{t.finder.compareBtn}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  if (recommendation.relatedRecipeId && onOpenRecipe) {
                    onOpenRecipe(recommendation.relatedRecipeId);
                  } else {
                    onNavigate('labs');
                  }
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-[#FF7900] px-4 py-2 text-sm font-bold text-[#10243D] hover:bg-[#e56d00]"
              >
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                <span>{t.finder.moreBtn}</span>
              </button>
              <a
                href={recommendation.officialDocUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-[#183B61] hover:bg-slate-50"
              >
                <span>{t.finder.docsBtn}</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
              {PRODUCT_MAP[recommendation.toolIds[0]]?.freeTrainingUrl && (
                <a
                  href={PRODUCT_MAP[recommendation.toolIds[0]].freeTrainingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-900 hover:bg-emerald-100"
                >
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  <span>Kostenlose Microsoft Learn Schulung</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </article>
      )}
    </div>
  );
}
