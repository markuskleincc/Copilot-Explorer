import { Check, Copy, RotateCcw, Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  WORKBENCH_AUDIENCES,
  WORKBENCH_FORMATS,
  WORKBENCH_GOALS,
  WORKBENCH_GUARDS,
} from '../data/promptBuilder';

export function PromptWorkbench() {
  const [goalId, setGoalId] = useState(WORKBENCH_GOALS[0].id);
  const [audienceId, setAudienceId] = useState(WORKBENCH_AUDIENCES[0].id);
  const [formatId, setFormatId] = useState(WORKBENCH_FORMATS[0].id);
  const [selectedGuards, setSelectedGuards] = useState<string[]>([
    'no-hallucination',
    'cite-sources',
  ]);
  const [topic, setTopic] = useState('');
  const [copied, setCopied] = useState(false);

  const toggleGuard = (id: string) => {
    setSelectedGuards((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const generatedPrompt = useMemo(() => {
    const goal = WORKBENCH_GOALS.find((g) => g.id === goalId)?.text ?? '';
    const audience =
      WORKBENCH_AUDIENCES.find((a) => a.id === audienceId)?.text ?? '';
    const format = WORKBENCH_FORMATS.find((f) => f.id === formatId)?.text ?? '';
    const guards = WORKBENCH_GUARDS.filter((gd) =>
      selectedGuards.includes(gd.id)
    )
      .map((gd) => gd.text)
      .join(' ');

    const topicPart = topic.trim()
      ? `Thema / Kontext: ${topic.trim()}\n\n`
      : 'Thema / Kontext: [Hier dein Thema oder deinen Text einfügen]\n\n';

    return `${topicPart}Aufgabe: ${goal}\nZielgruppe & Stil: ${audience}\nAusgabeformat: ${format}${
      guards ? `\nQualitätsregeln: ${guards}` : ''
    }`;
  }, [goalId, audienceId, formatId, selectedGuards, topic]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedPrompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setGoalId(WORKBENCH_GOALS[0].id);
    setAudienceId(WORKBENCH_AUDIENCES[0].id);
    setFormatId(WORKBENCH_FORMATS[0].id);
    setSelectedGuards(['no-hallucination', 'cite-sources']);
    setTopic('');
    setCopied(false);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="text-xs font-bold uppercase tracking-wider text-[#B85300]">
          Prompt-Baukasten · 100 % lokal
        </p>
        <h1 className="mt-1 text-3xl font-extrabold text-[#10243D]">
          Profi-Prompts per Klick zusammenstellen
        </h1>
        <p className="mt-2 text-sm text-[#5E6B78]">
          Wähle Ziel, Zielgruppe, Format und Qualitätsregeln – und kopiere dir sofort einen strukturierten Prompt für Microsoft 365 Copilot.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7">
          <div>
            <label
              htmlFor="workbench-topic"
              className="block text-sm font-bold text-[#10243D]"
            >
              1. Worum geht es? (optional, keine vertraulichen Daten eingeben)
            </label>
            <input
              id="workbench-topic"
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="z. B. Einführung einer neuen Wissensdatenbank"
              className="mt-2 w-full rounded-xl border border-slate-300 bg-[#F4F6F8] px-4 py-2.5 text-sm text-[#172B45] focus:bg-white"
            />
          </div>

          <div>
            <span className="block text-sm font-bold text-[#10243D]">
              2. Was möchtest du erreichen?
            </span>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              {WORKBENCH_GOALS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setGoalId(item.id)}
                  className={`rounded-xl border p-3 text-left text-xs font-semibold transition ${
                    goalId === item.id
                      ? 'border-[#10243D] bg-[#10243D] text-white'
                      : 'border-slate-200 bg-[#F4F6F8] text-[#172B45] hover:border-[#183B61]/40'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="block text-sm font-bold text-[#10243D]">
              3. Für wen ist das Ergebnis?
            </span>
            <div className="mt-2 grid gap-2 sm:grid-cols-3">
              {WORKBENCH_AUDIENCES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setAudienceId(item.id)}
                  className={`rounded-xl border p-3 text-left text-xs font-semibold transition ${
                    audienceId === item.id
                      ? 'border-[#10243D] bg-[#10243D] text-white'
                      : 'border-slate-200 bg-[#F4F6F8] text-[#172B45] hover:border-[#183B61]/40'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="block text-sm font-bold text-[#10243D]">
              4. Welches Ausgabeformat?
            </span>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              {WORKBENCH_FORMATS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFormatId(item.id)}
                  className={`rounded-xl border p-3 text-left text-xs font-semibold transition ${
                    formatId === item.id
                      ? 'border-[#10243D] bg-[#10243D] text-white'
                      : 'border-slate-200 bg-[#F4F6F8] text-[#172B45] hover:border-[#183B61]/40'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="block text-sm font-bold text-[#10243D]">
              5. Qualitäts- & Sicherheitsregeln
            </span>
            <div className="mt-2 flex flex-wrap gap-2">
              {WORKBENCH_GUARDS.map((guard) => {
                const active = selectedGuards.includes(guard.id);
                return (
                  <button
                    key={guard.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleGuard(guard.id)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                      active
                        ? 'border-[#FF7900] bg-[#FF7900]/20 text-[#10243D]'
                        : 'border-slate-200 bg-[#F4F6F8] text-[#5E6B78]'
                    }`}
                  >
                    {guard.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Live-Vorschau */}
        <aside className="flex flex-col justify-between rounded-2xl bg-[#10243D] p-6 text-white lg:col-span-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#FF7900]">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Dein fertiger Prompt
              </span>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 text-xs text-slate-300 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Zurücksetzen
              </button>
            </div>

            <pre className="mt-4 whitespace-pre-wrap rounded-xl border border-white/15 bg-white/5 p-4 font-sans text-sm leading-relaxed text-slate-100">
              {generatedPrompt}
            </pre>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF7900] px-5 py-3 text-sm font-bold text-[#10243D] transition hover:bg-[#e56d00]"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>In Zwischenablage kopiert!</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>Prompt kopieren</span>
              </>
            )}
          </button>
        </aside>
      </div>
    </div>
  );
}
