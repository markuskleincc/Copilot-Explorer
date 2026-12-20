import {
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { useState } from 'react';
import { KNOWLEDGE_MODULES } from '../data/knowledgeLibrary';
import { LAB_MODULES } from '../data/labs';
import { useLiveQuizQuestions } from '../logic/useLiveContent';
import { useLanguage } from '../i18n/LanguageContext';
import {
  createQuizSession,
  evaluateQuiz,
  isQuestionAnsweredCorrectly,
  type QuizAnswersMap,
} from '../logic/quizEngine';
import type { QuizQuestion } from '../types/domain';

interface QuizViewProps {
  onOpenLab: (labId: string) => void;
  onOpenLibraryModule?: (moduleId: string) => void;
  initialQuestionIds?: string[] | null;
}

const SESSION_SIZE = 10;

const LIBRARY_QUIZ_QUESTIONS: QuizQuestion[] = KNOWLEDGE_MODULES.flatMap((mod) =>
  mod.knowledgeQuestions.map((kq, idx) => ({
    id: `${mod.id}-q${idx + 1}`,
    type: 'single',
    topic: mod.title,
    question: kq.question,
    options: kq.options.map((text, optIdx) => ({
      id: String.fromCharCode(97 + optIdx),
      text,
    })),
    correctOptionIds: [String.fromCharCode(97 + kq.correctIndex)],
    explanation: kq.explanation,
    recommendedLabId: 'lab-5-recurring-task-selection',
    sourceId: 'ms-learn-copilot',
  }))
);

export function QuizView({
  onOpenLab,
  onOpenLibraryModule,
  initialQuestionIds,
}: QuizViewProps) {
  const { t } = useLanguage();
  const liveQuizQuestions = useLiveQuizQuestions();
  const allQuizQuestions: QuizQuestion[] = [
    ...liveQuizQuestions,
    ...LIBRARY_QUIZ_QUESTIONS,
  ];
  const rolePathPool = initialQuestionIds
    ? initialQuestionIds.flatMap((id) => {
        const match = allQuizQuestions.find((question) => question.id === id);
        return match ? [match] : [];
      })
    : [];
  const hasRolePathQuiz = rolePathPool.length > 0;
  const activePool = hasRolePathQuiz ? rolePathPool : allQuizQuestions;
  const activeSessionSize = hasRolePathQuiz ? rolePathPool.length : SESSION_SIZE;
  const [sessionQuestions, setSessionQuestions] = useState<QuizQuestion[]>(() =>
    createQuizSession(activePool, activeSessionSize)
  );
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswersMap>({});
  const [submittedIds, setSubmittedIds] = useState<Record<string, boolean>>({});
  const [showSummary, setShowSummary] = useState(false);

  const question = sessionQuestions[currentIdx];
  const selectedOptions = answers[question.id] ?? [];
  const isSubmitted = Boolean(submittedIds[question.id]);
  const isCorrect = isQuestionAnsweredCorrectly(question, selectedOptions);

  const toggleOption = (optionId: string) => {
    if (isSubmitted) return;

    setAnswers((prev) => {
      const current = prev[question.id] ?? [];
      if (question.type === 'multiple') {
        const next = current.includes(optionId)
          ? current.filter((id) => id !== optionId)
          : [...current, optionId];
        return { ...prev, [question.id]: next };
      }
      return { ...prev, [question.id]: [optionId] };
    });
  };

  const handleSubmitAnswer = () => {
    if (selectedOptions.length === 0) return;
    setSubmittedIds((prev) => ({ ...prev, [question.id]: true }));
  };

  const handleNext = () => {
    if (currentIdx < sessionQuestions.length - 1) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      setShowSummary(true);
    }
  };

  const handleRestart = () => {
    setSessionQuestions(createQuizSession(activePool, activeSessionSize));
    setCurrentIdx(0);
    setAnswers({});
    setSubmittedIds({});
    setShowSummary(false);
  };

  const evaluation = evaluateQuiz(sessionQuestions, answers);
  const progressPercent = Math.round(
    ((currentIdx + (showSummary ? 1 : 0)) / sessionQuestions.length) * 100
  );

  if (showSummary) {
    const recommendedLabs = LAB_MODULES.filter((lab) =>
      evaluation.recommendedLabIds.includes(lab.id)
    );
    const missedModuleIds = Array.from(
      new Set(
        sessionQuestions
          .filter(
            (q) =>
              q.id.startsWith('KIKA-') &&
              !isQuestionAnsweredCorrectly(q, answers[q.id] ?? [])
          )
          .map((q) => q.id.replace(/-q\d+$/, ''))
      )
    );
    const recommendedModules = KNOWLEDGE_MODULES.filter((mod) =>
      missedModuleIds.includes(mod.id)
    );

    return (
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <p className="text-xs font-bold uppercase tracking-wider text-[#B85300]">
            Wissenscheck abgeschlossen
          </p>
          <h1 className="mt-1 text-3xl font-extrabold text-[#10243D]">
            {evaluation.correctCount} von {evaluation.totalQuestions} Fragen richtig ({evaluation.percentage} %)
          </h1>
          <p className="mt-2 text-sm text-[#5E6B78]">
            Deine Antworten wurden ausschließlich lokal im Browser ausgewertet und nicht an Server übertragen.
          </p>

          {recommendedModules.length > 0 && onOpenLibraryModule ? (
            <div className="mt-6 rounded-2xl bg-[#F4F6F8] p-5">
              <h2 className="text-sm font-bold text-[#10243D]">
                Passende KiKA-Lerneinheiten zur Vertiefung
              </h2>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {recommendedModules.map((mod) => (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => onOpenLibraryModule(mod.id)}
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 text-left transition hover:border-[#FF7900]"
                  >
                    <div>
                      <span className="text-xs font-bold text-[#B85300]">
                        {mod.id} · {mod.level}
                      </span>
                      <span className="block text-sm font-bold text-[#10243D]">
                        {mod.title}
                      </span>
                    </div>
                    <GraduationCap
                      className="h-5 w-5 shrink-0 text-[#183B61]"
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {recommendedLabs.length > 0 ? (
            <div className="mt-6 rounded-2xl bg-[#F4F6F8] p-5">
              <h2 className="text-sm font-bold text-[#10243D]">
                Empfohlene Lernmodule zur Vertiefung
              </h2>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {recommendedLabs.map((lab) => (
                  <button
                    key={lab.id}
                    type="button"
                    onClick={() => onOpenLab(lab.id)}
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 text-left transition hover:border-[#FF7900]"
                  >
                    <div>
                      <span className="text-xs font-bold text-[#B85300]">
                        Modul {lab.number}
                      </span>
                      <span className="block text-sm font-bold text-[#10243D]">
                        {lab.title}
                      </span>
                    </div>
                    <GraduationCap
                      className="h-5 w-5 shrink-0 text-[#183B61]"
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="mt-6 rounded-2xl bg-emerald-50 p-5 text-sm font-medium text-emerald-900">
              Alle Fragen richtig beantwortet – du beherrschst die Unterschiede zwischen Projekten, Notizbüchern und Workspaces sicher.
            </div>
          )}

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex items-center gap-2 rounded-xl bg-[#FF7900] px-5 py-2.5 text-sm font-bold text-[#10243D] hover:bg-[#e56d00]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>
                {hasRolePathQuiz ? 'Rollen-Quiz neu starten' : 'Neue Zufallsrunde starten'}
              </span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6">
        <p className="text-xs font-bold uppercase tracking-wider text-[#B85300]">
          {hasRolePathQuiz
            ? `Rollen-Quiz · ${sessionQuestions.length} Fragen`
            : `${t.quiz.eyebrow} · ${t.quiz.randomRound} (${sessionQuestions.length} ${t.quiz.ofWord} ${allQuizQuestions.length} ${t.quiz.questionsWord})`}
        </p>
        <h1 className="mt-1 text-3xl font-extrabold text-[#10243D]">
          {t.quiz.heading}
        </h1>
      </div>

      {/* Fortschritt */}
      <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-4">
        <div className="flex items-center justify-between text-xs font-semibold text-[#10243D]">
          <span>
            {t.quiz.questionWord} {currentIdx + 1} {t.quiz.ofWord} {sessionQuestions.length} · {t.quiz.topicWord}: {question.topic}
          </span>
          <span>{progressPercent} %</span>
        </div>
        <div
          role="progressbar"
          aria-label="Fortschritt im Wissenscheck"
          aria-valuenow={progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200"
        >
          <div
            className="h-full rounded-full bg-[#FF7900] transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Fragekarte */}
      <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        {question.scenario && (
          <div className="mb-4 rounded-xl border border-[#183B61]/20 bg-[#F4F6F8] p-4 text-sm text-[#172B45]">
            <strong className="block text-xs uppercase tracking-wider text-[#183B61]">
              Szenario
            </strong>
            <p className="mt-1">{question.scenario}</p>
          </div>
        )}

        <h2 className="text-xl font-bold text-[#10243D]">{question.question}</h2>

        <div className="mt-5 space-y-3">
          {question.options.map((option, index) => {
            const isSelected = selectedOptions.includes(option.id);
            const displayLetter = String.fromCharCode(65 + index);
            return (
              <button
                key={option.id}
                type="button"
                disabled={isSubmitted}
                onClick={() => toggleOption(option.id)}
                aria-pressed={isSelected}
                className={`flex w-full items-start gap-3 rounded-xl border p-4 text-left text-sm transition ${
                  isSelected
                    ? 'border-[#10243D] bg-[#10243D] text-white'
                    : 'border-slate-200 bg-[#F4F6F8] text-[#172B45] hover:border-[#183B61]/50 hover:bg-white'
                }`}
              >
                <span className="mt-0.5 font-bold uppercase">{displayLetter}.</span>
                <span>{option.text}</span>
              </button>
            );
          })}
        </div>

        {isSubmitted && (
          <div
            className={`mt-6 rounded-xl border p-4 text-sm ${
              isCorrect
                ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                : 'border-red-300 bg-red-50 text-red-950'
            }`}
          >
            <div className="flex items-center gap-2 font-bold">
              {isCorrect ? (
                <>
                  <CheckCircle2 className="h-5 w-5 text-emerald-700" aria-hidden="true" />
                  <span>Richtig!</span>
                </>
              ) : (
                <>
                  <XCircle className="h-5 w-5 text-red-700" aria-hidden="true" />
                  <span>Nicht ganz richtig</span>
                </>
              )}
            </div>
            <p className="mt-2 leading-relaxed">{question.explanation}</p>
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5E6B78] hover:text-[#10243D]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Neu starten</span>
          </button>

          {!isSubmitted ? (
            <button
              type="button"
              onClick={handleSubmitAnswer}
              disabled={selectedOptions.length === 0}
              className="rounded-xl bg-[#FF7900] px-5 py-2.5 text-sm font-bold text-[#10243D] hover:bg-[#e56d00] disabled:opacity-40"
            >
              {t.quiz.checkAnswer}
            </button>
          ) : (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 rounded-xl bg-[#10243D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#183B61]"
            >
              <span>
                {currentIdx < sessionQuestions.length - 1
                  ? t.quiz.nextQuestion
                  : t.quiz.showResult}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </article>
    </div>
  );
}
