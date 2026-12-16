import { ClipboardList } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CONTENT_GOVERNANCE } from '../data/contentGovernance';
import { formatGermanDate } from '../logic/freshnessEngine';
import type { ContentKind, ContentReviewStatus } from '../types/domain';

const KIND_LABELS: Record<ContentKind, string> = {
  recipe: 'Praxis-Rezepte',
  lab: 'Lernmodule',
  quiz: 'Quizfragen',
  knowledge: 'Wissensmodule',
  preset: 'Prompt-Vorlagen',
  path: 'Rollenpfade',
  product: 'Werkzeuge',
  criterion: 'Vergleichskriterien',
};

const KIND_ORDER: ContentKind[] = [
  'recipe',
  'lab',
  'quiz',
  'knowledge',
  'preset',
  'path',
  'product',
  'criterion',
];

const STATUS_LABELS: Record<ContentReviewStatus, string> = {
  ausstehend: 'Freigabe ausstehend',
  geprueft: 'Fachlich geprüft',
  veraltet: 'Veraltet',
};

function statusStyle(status: ContentReviewStatus): string {
  if (status === 'geprueft') {
    return 'border-emerald-200 bg-emerald-50 text-emerald-800';
  }
  if (status === 'veraltet') {
    return 'border-red-200 bg-red-50 text-red-800';
  }
  return 'border-amber-200 bg-amber-50 text-amber-900';
}

export function ContentGovernanceSection() {
  const [activeKind, setActiveKind] = useState<ContentKind>('recipe');

  const counts = useMemo(() => {
    const result = {} as Record<ContentKind, number>;
    for (const kind of KIND_ORDER) {
      result[kind] = CONTENT_GOVERNANCE.filter((entry) => entry.kind === kind).length;
    }
    return result;
  }, []);

  const entries = useMemo(
    () => CONTENT_GOVERNANCE.filter((entry) => entry.kind === activeKind),
    [activeKind]
  );

  const total = CONTENT_GOVERNANCE.length;
  const withOwner = CONTENT_GOVERNANCE.filter((entry) => entry.owner.trim().length > 0).length;
  const withSources = CONTENT_GOVERNANCE.filter((entry) => entry.sources.length > 0).length;
  const reviewed = CONTENT_GOVERNANCE.filter(
    (entry) => entry.reviewStatus === 'geprueft'
  ).length;

  return (
    <section
      aria-labelledby="content-governance-heading"
      className="rounded-2xl border border-slate-200 bg-white p-6"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#B85300]">
            Content-Betrieb
          </p>
          <h2
            id="content-governance-heading"
            className="mt-1 text-xl font-bold text-[#10243D]"
          >
            Owner, Version, Prüfung & Quellen
          </h2>
          <p className="mt-1 max-w-3xl text-sm text-[#5E6B78]">
            Jeder Inhalt wird mit zuständiger Fachredaktion, Version, letzter
            Prüfung und Quelle geführt. Offene fachliche Freigaben sind hier als
            Arbeitsliste sichtbar.
          </p>
        </div>
        <ClipboardList className="h-8 w-8 shrink-0 text-[#183B61]" aria-hidden="true" />
      </div>

      <dl className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ['Inhalte insgesamt', `${total}`],
          ['Owner hinterlegt', `${withOwner} / ${total}`],
          ['Quelle hinterlegt', `${withSources} / ${total}`],
          ['Fachlich geprüft', `${reviewed} / ${total}`],
        ].map(([label, value]) => (
          <div key={label} className="rounded-xl bg-[#F4F6F8] p-4">
            <dt className="text-xs font-semibold uppercase text-[#5E6B78]">{label}</dt>
            <dd className="mt-1 text-xl font-extrabold text-[#10243D]">{value}</dd>
          </div>
        ))}
      </dl>

      <div
        className="mt-5 flex flex-wrap gap-2"
        role="group"
        aria-label="Inhaltsart für den Content-Betrieb wählen"
      >
        {KIND_ORDER.map((kind) => (
          <button
            key={kind}
            type="button"
            aria-pressed={activeKind === kind}
            onClick={() => setActiveKind(kind)}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              activeKind === kind
                ? 'bg-[#10243D] text-white'
                : 'border border-slate-200 bg-white text-[#5E6B78] hover:text-[#10243D]'
            }`}
          >
            {KIND_LABELS[kind]} ({counts[kind]})
          </button>
        ))}
      </div>

      <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
        <table className="w-full min-w-[900px] text-left text-xs">
          <thead className="bg-[#F4F6F8] text-[11px] uppercase tracking-wide text-[#5E6B78]">
            <tr>
              <th scope="col" className="px-3 py-2">Inhalt</th>
              <th scope="col" className="px-3 py-2">Owner</th>
              <th scope="col" className="px-3 py-2">Version</th>
              <th scope="col" className="px-3 py-2">Zuletzt geprüft</th>
              <th scope="col" className="px-3 py-2">Quelle</th>
              <th scope="col" className="px-3 py-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {entries.map((entry) => (
              <tr key={entry.key} className="border-t border-slate-100 align-top">
                <td className="px-3 py-2.5">
                  <span className="block font-semibold text-[#10243D]">
                    {entry.title}
                  </span>
                  {entry.context && (
                    <span className="text-[11px] text-[#5E6B78]">{entry.context}</span>
                  )}
                </td>
                <td className="px-3 py-2.5 text-[#172B45]">{entry.owner}</td>
                <td className="px-3 py-2.5 text-[#172B45]">{entry.version}</td>
                <td className="px-3 py-2.5 text-[#172B45]">
                  {entry.lastReviewed
                    ? formatGermanDate(entry.lastReviewed)
                    : 'Nicht hinterlegt'}
                </td>
                <td className="px-3 py-2.5 text-[#172B45]">
                  {entry.sources.length === 0 ? (
                    'Keine Quelle'
                  ) : (
                    entry.sources.map((source, index) => (
                      <span key={`${source.title}-${index}`} className="block">
                        {source.url ? (
                          <a
                            href={source.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline decoration-[#FF7900] underline-offset-2 hover:text-[#10243D]"
                          >
                            {source.title}
                          </a>
                        ) : (
                          source.title
                        )}
                      </span>
                    ))
                  )}
                </td>
                <td className="px-3 py-2.5">
                  <span
                    className={`inline-block rounded-full border px-2 py-0.5 font-semibold ${statusStyle(entry.reviewStatus)}`}
                  >
                    {STATUS_LABELS[entry.reviewStatus]}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-3 text-[11px] leading-relaxed text-[#5E6B78]">
        Owner ist als Fachredaktion-Rolle hinterlegt. Die namentliche Benennung
        und die fachliche Freigabe stehen aus.
      </p>
    </section>
  );
}
