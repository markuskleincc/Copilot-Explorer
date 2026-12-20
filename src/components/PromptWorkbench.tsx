import {
  Bot,
  Check,
  Copy,
  ExternalLink,
  FileText,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { trackEvent } from './ClarityAnalytics';
import {
  WORKBENCH_AUDIENCES,
  WORKBENCH_FORMATS,
  WORKBENCH_GOALS,
  WORKBENCH_GUARDS,
  WORKBENCH_PRESETS,
} from '../data/promptBuilder';
import { useLanguage } from '../i18n/LanguageContext';

interface PromptWorkbenchProps {
  initialPresetId?: string | null;
}

export function PromptWorkbench({ initialPresetId }: PromptWorkbenchProps) {
  const { t } = useLanguage();
  const initialPreset = WORKBENCH_PRESETS.find(
    (preset) => preset.id === initialPresetId
  );
  const [goalId, setGoalId] = useState(
    initialPreset?.goalId ?? WORKBENCH_GOALS[0].id
  );
  const [audienceId, setAudienceId] = useState(
    initialPreset?.audienceId ?? WORKBENCH_AUDIENCES[0].id
  );
  const [formatId, setFormatId] = useState(
    initialPreset?.formatId ?? WORKBENCH_FORMATS[0].id
  );
  const [selectedGuards, setSelectedGuards] = useState<string[]>(
    initialPreset?.guards ?? ['no-hallucination', 'cite-sources']
  );
  const [topic, setTopic] = useState(initialPreset?.topic ?? '');
  const [activePresetId, setActivePresetId] = useState<string | null>(
    initialPreset?.id ?? null
  );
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
    trackEvent('workbench_prompt_copied', { goalId, formatId });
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
    setActivePresetId(null);
    setCopied(false);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="text-xs font-bold uppercase tracking-wider text-[#B85300]">
          {t.workbench.eyebrow}
        </p>
        <h1 className="mt-1 text-3xl font-extrabold text-[#10243D]">
          {t.workbench.heading}
        </h1>
        <p className="mt-2 text-sm text-[#5E6B78]">
          {t.workbench.subtitle}
        </p>
      </div>

      <div className="mb-6 rounded-2xl border border-[#183B61]/15 bg-white p-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#5E6B78]">
            Schnellstart-Vorlagen:
          </span>
          {WORKBENCH_PRESETS.map((preset) => {
            const isActivePreset = activePresetId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                aria-pressed={isActivePreset}
                onClick={() => {
                  setTopic(preset.topic);
                  setGoalId(preset.goalId);
                  setAudienceId(preset.audienceId);
                  setFormatId(preset.formatId);
                  setSelectedGuards(preset.guards);
                  setActivePresetId(preset.id);
                  setCopied(false);
                }}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                  isActivePreset
                    ? 'border-[#10243D] bg-[#10243D] text-white'
                    : 'border-[#183B61]/25 bg-[#F4F6F8] text-[#10243D] hover:border-[#FF7900] hover:bg-[#FF7900]/10'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7">
          <div>
            <label
              htmlFor="workbench-topic"
              className="block text-sm font-bold text-[#10243D]"
            >
              {t.workbench.topicLabel}
            </label>
            <input
              id="workbench-topic"
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder={t.workbench.topicPlaceholder}
              className="mt-2 w-full rounded-xl border border-slate-300 bg-[#F4F6F8] px-4 py-2.5 text-sm text-[#172B45] focus:bg-white"
            />
          </div>

          <div>
            <span className="block text-sm font-bold text-[#10243D]">
              2. Was möchtest du erreichen?
            </span>
            <div className="mt-2 grid gap-2 sm:grid-cols-2" role="group" aria-label="Ziel auswählen">
              {WORKBENCH_GOALS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={goalId === item.id}
                  onClick={() => {
                    setGoalId(item.id);
                    setActivePresetId(null);
                  }}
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
            <div className="mt-2 grid gap-2 sm:grid-cols-3" role="group" aria-label="Zielgruppe auswählen">
              {WORKBENCH_AUDIENCES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={audienceId === item.id}
                  onClick={() => {
                    setAudienceId(item.id);
                    setActivePresetId(null);
                  }}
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
            <div className="mt-2 grid gap-2 sm:grid-cols-2" role="group" aria-label="Ausgabeformat auswählen">
              {WORKBENCH_FORMATS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={formatId === item.id}
                  onClick={() => {
                    setFormatId(item.id);
                    setActivePresetId(null);
                  }}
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
        <aside className="flex flex-col justify-between rounded-2xl bg-[#10243D] p-6 text-white lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#FF7900]">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                {t.workbench.previewTitle}
              </span>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 text-xs text-slate-300 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                {t.workbench.reset}
              </button>
            </div>

            <pre className="mt-4 whitespace-pre-wrap rounded-xl border border-white/15 bg-white/5 p-4 font-sans text-sm leading-relaxed text-slate-100">
              {generatedPrompt}
            </pre>
            <p className="mt-2 text-right text-[11px] text-slate-300">
              {generatedPrompt.length} Zeichen · {selectedGuards.length}{' '}
              {selectedGuards.length === 1 ? 'Qualitätsregel' : 'Qualitätsregeln'}
            </p>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF7900] px-5 py-3 text-sm font-bold text-[#10243D] transition hover:bg-[#e56d00]"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>{t.workbench.copiedBtn}</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>{t.workbench.copyBtn}</span>
              </>
            )}
          </button>
        </aside>
      </div>

      {/* Integration: Microsoft 365 Community (PnP) Copilot Prompts Gallery */}
      <section
        aria-labelledby="pnp-gallery-heading"
        className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#B85300]">
              Community-Bibliothek · Open Source (Microsoft 365 PnP)
            </p>
            <h2
              id="pnp-gallery-heading"
              className="mt-1 text-2xl font-bold text-[#10243D]"
            >
              Noch mehr Inspiration: PnP Copilot Prompts Gallery
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-[#5E6B78]">
              Die offizielle Microsoft 365 & Power Platform Community sammelt dort hunderte praxiserprobte Vorlagen – passend zu unseren drei Bausteinen:
            </p>
          </div>
          <a
            href="https://pnp.github.io/copilot-prompts/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-xl bg-[#10243D] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#183B61]"
          >
            <span>Community-Galerie öffnen</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-[#F4F6F8] p-5">
            <div className="flex items-center gap-2 text-sm font-bold text-[#10243D]">
              <FileText className="h-4 w-4 text-[#183B61]" aria-hidden="true" />
              <span>1. Prompt Samples</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#5E6B78]">
              Fertige Aufgaben-Prompts für Word, Excel, PowerPoint, Outlook und Teams – ideal als Startpunkt zum Anpassen im Baukasten oben.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-[#F4F6F8] p-5">
            <div className="flex items-center gap-2 text-sm font-bold text-[#10243D]">
              <Bot className="h-4 w-4 text-[#183B61]" aria-hidden="true" />
              <span>2. Agent Instructions</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#5E6B78]">
              Erprobte Rollenbeschreibungen, Tonalitätsregeln und Prozess-Grenzen für eigene Agenten im Agent Builder oder Copilot Studio.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-[#F4F6F8] p-5">
            <div className="flex items-center gap-2 text-sm font-bold text-[#10243D]">
              <Wrench className="h-4 w-4 text-[#183B61]" aria-hidden="true" />
              <span>3. Wiederverwendbare Skills</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#5E6B78]">
              Standardisierte Schritt-für-Schritt-Pakete für wiederkehrende Aufgaben, inkl. Hinweisen zu Voraussetzungen und Einrichtung.
            </p>
          </div>
        </div>

        <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#183B61]/20 bg-[#F4F6F8] p-3.5 text-xs text-[#172B45]">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#B85300]" aria-hidden="true" />
          <span>
            <strong>Praxis-Tipp vor dem Einsatz:</strong> Community-Prompts immer an die eigenen Compliance- und Datenschutzregeln anpassen und neue Vorlagen zuerst mit fiktiven Testdaten ausprobieren.
          </span>
        </div>
      </section>
    </div>
  );
}
