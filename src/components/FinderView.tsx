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
import { useState } from 'react';
import {
  evaluateFinder,
  getTotalSteps,
  needsSharingQuestion,
  PRIMARY_GOAL_OPTIONS,
  SHARING_INTENT_OPTIONS,
  WORK_MODE_OPTIONS,
} from '../logic/finderEngine';
import type {
  AppSection,
  FinderAnswers,
  PrimaryGoal,
  SharingIntent,
  WorkMode,
} from '../types/domain';

interface FinderViewProps {
  onNavigate: (section: AppSection) => void;
}

export function FinderView({ onNavigate }: FinderViewProps) {
  const [answers, setAnswers] = useState<FinderAnswers>({});
  const [step, setStep] = useState<number>(1);

  const totalSteps = getTotalSteps(answers);
  const recommendation = evaluateFinder(answers);

  const handleWorkMode = (workMode: WorkMode) => {
    setAnswers({ workMode });
    setStep(2);
  };

  const handlePrimaryGoal = (primaryGoal: PrimaryGoal) => {
    const nextAnswers: FinderAnswers = {
      workMode: answers.workMode,
      primaryGoal,
    };
    setAnswers(nextAnswers);
    if (needsSharingQuestion(nextAnswers)) {
      setStep(3);
    } else {
      setStep(2);
    }
  };

  const handleSharingIntent = (sharingIntent: SharingIntent) => {
    setAnswers((prev) => ({
      ...prev,
      sharingIntent,
    }));
  };

  const handleBack = () => {
    if (recommendation) {
      if (needsSharingQuestion(answers)) {
        setAnswers((prev) => ({
          workMode: prev.workMode,
          primaryGoal: prev.primaryGoal,
        }));
        setStep(3);
      } else {
        setAnswers((prev) => ({ workMode: prev.workMode }));
        setStep(2);
      }
      return;
    }

    if (step === 3) {
      setAnswers((prev) => ({ workMode: prev.workMode }));
      setStep(2);
    } else if (step === 2) {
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
          Interaktiver Werkzeugfinder
        </p>
        <h1 className="mt-1 text-3xl font-extrabold text-[#10243D]">
          In maximal 3 Schritten zum passenden Copilot-Werkzeug
        </h1>
        <p className="mt-2 text-sm text-[#5E6B78]">
          Deterministische Empfehlung ohne Zufallsantworten – basierend auf deiner Arbeitsweise und deinem Ziel.
        </p>
      </div>

      {/* Fortschrittsanzeige */}
      <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex items-center justify-between text-sm font-semibold text-[#10243D]">
          <span>
            {recommendation
              ? 'Empfehlung ermittelt'
              : `Schritt ${currentStepDisplay} von ${totalSteps}`}
          </span>
          <span>{progressPercent} %</span>
        </div>
        <div
          className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-200"
          role="progressbar"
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
                Frage 1: Wie möchtest du arbeiten?
              </h2>
              <div className="mt-5 grid gap-4">
                {WORK_MODE_OPTIONS.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => handleWorkMode(option.value)}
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

          {step === 2 && (
            <div>
              <h2 className="text-xl font-bold text-[#10243D]">
                Frage 2: Was möchtest du hauptsächlich erreichen?
              </h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {PRIMARY_GOAL_OPTIONS.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => handlePrimaryGoal(option.value)}
                    className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F4F6F8] p-4 text-left transition hover:border-[#FF7900] hover:bg-white"
                  >
                    <div>
                      <span className="block font-bold text-[#10243D]">
                        {option.label}
                      </span>
                      <span className="mt-1 block text-xs leading-relaxed text-[#5E6B78]">
                        {option.description}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 className="text-xl font-bold text-[#10243D]">
                Frage 3: Sollen die Ergebnisse privat bleiben oder gemeinsam bearbeitet werden?
              </h2>
              <div className="mt-5 grid gap-4">
                {SHARING_INTENT_OPTIONS.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => handleSharingIntent(option.value)}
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
                <span>Zurück</span>
              </button>
              <button
                type="button"
                onClick={handleRestart}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#5E6B78] hover:text-[#10243D]"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Neu starten</span>
              </button>
            </div>
          )}
        </div>
      ) : (
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="border-b border-slate-200 pb-5">
            <span className="inline-block rounded-full bg-[#FF7900]/20 px-3 py-1 text-xs font-bold text-[#10243D]">
              Empfohlenes Werkzeug
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-[#10243D] sm:text-3xl">
              {recommendation.recommendedTool}
            </h2>
            <p className="mt-2 text-base leading-relaxed text-[#5E6B78]">
              {recommendation.reasoning}
            </p>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="rounded-xl bg-[#F4F6F8] p-4">
              <h3 className="text-sm font-bold text-[#10243D]">Passendes Praxisbeispiel</h3>
              <p className="mt-1 text-sm text-[#172B45]">{recommendation.practiceExample}</p>
            </div>
            <div className="rounded-xl bg-[#F4F6F8] p-4">
              <h3 className="text-sm font-bold text-[#10243D]">Konkreter nächster Schritt</h3>
              <p className="mt-1 text-sm text-[#172B45]">{recommendation.nextStep}</p>
            </div>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="text-sm font-bold text-[#10243D]">Wichtigste Vorteile</h3>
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
              <h3 className="text-sm font-bold text-[#10243D]">Bekannte Einschränkungen</h3>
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
            <h3 className="text-sm font-bold text-[#10243D]">Voraussetzungen</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[#5E6B78]">
              {recommendation.prerequisites.map((req) => (
                <li key={req}>{req}</li>
              ))}
            </ul>
          </div>

          {recommendation.alternatives.length > 0 && (
            <div className="mt-6 rounded-xl border border-slate-200 p-4">
              <h3 className="text-sm font-bold text-[#10243D]">Alternative im Blick</h3>
              {recommendation.alternatives.map((alt) => (
                <p key={alt.name} className="mt-1 text-sm text-[#5E6B78]">
                  <strong className="text-[#10243D]">{alt.name}:</strong> {alt.reason}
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
                <span>Zurück</span>
              </button>
              <button
                type="button"
                onClick={handleRestart}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-[#10243D] hover:bg-slate-50"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Neu starten</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => onNavigate('compare')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#183B61] px-4 py-2 text-sm font-semibold text-white hover:bg-[#10243D]"
              >
                <GitCompare className="h-4 w-4" aria-hidden="true" />
                <span>Alternative vergleichen</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('labs')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#FF7900] px-4 py-2 text-sm font-bold text-[#10243D] hover:bg-[#e56d00]"
              >
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                <span>Mehr erfahren (Praxislabor)</span>
              </button>
              <a
                href={recommendation.officialDocUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-[#183B61] hover:bg-slate-50"
              >
                <span>Microsoft-Doku</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </article>
      )}
    </div>
  );
}
