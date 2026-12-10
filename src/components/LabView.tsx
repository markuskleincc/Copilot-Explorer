import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Info,
  RotateCcw,
} from 'lucide-react';
import { useState } from 'react';
import { LAB_MODULES } from '../data/labs';
import type { LabModule } from '../types/domain';

interface LabViewProps {
  initialLabId?: string | null;
}

export function LabView({ initialLabId }: LabViewProps) {
  const defaultLab =
    LAB_MODULES.find((m) => m.id === initialLabId) ?? LAB_MODULES[0];
  const [activeLabId, setActiveLabId] = useState<string>(defaultLab.id);
  const [stepIndexByLab, setStepIndexByLab] = useState<Record<string, number>>({});
  const [completedStepsByLab, setCompletedStepsByLab] = useState<
    Record<string, string[]>
  >({});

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

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="text-xs font-bold uppercase tracking-wider text-[#B85300]">
          Interaktives Praxislabor
        </p>
        <h1 className="mt-1 text-3xl font-extrabold text-[#10243D]">
          Geführte Lernmodule für den Arbeitsalltag
        </h1>
        <p className="mt-2 text-sm text-[#5E6B78]">
          Alle Abläufe werden lokal im Browser simuliert – es werden keine echten Microsoft-365-Aktionen ausgeführt und keine Daten gespeichert.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Modulauswahl */}
        <aside className="space-y-3 lg:col-span-4" aria-label="Lernmodule">
          {LAB_MODULES.map((lab) => {
            const doneCount = (completedStepsByLab[lab.id] ?? []).length;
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
                  {doneCount} von {lab.steps.length} Schritten abgeschlossen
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
    </div>
  );
}
