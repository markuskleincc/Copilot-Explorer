import { AlertTriangle, CheckCircle2, Info, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { COMPARISON_CRITERIA } from '../data/comparison';
import { CORE_COMPARISON_TOOL_IDS, PRODUCT_MAP } from '../data/products';
import {
  filterComparisonCriteria,
  hasCriterionDifference,
  summarizeComparison,
} from '../logic/comparisonEngine';
import type { CriterionCategory, ToolId, VerificationStatus } from '../types/domain';

const CATEGORIES: (CriterionCategory | 'Alle')[] = [
  'Alle',
  'Grundlagen',
  'Zusammenarbeit',
  'Funktionen',
  'Rahmenbedingungen',
];

function VerificationBadge({ status }: { status: VerificationStatus }) {
  if (status === 'BESTÄTIGT') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-800 border border-emerald-200">
        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
        Bestätigt
      </span>
    );
  }
  if (status === 'IN PRÜFUNG') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-900 border border-amber-200">
        <Info className="h-3 w-3" aria-hidden="true" />
        In Prüfung
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-[#172B45] border border-slate-300">
      <AlertTriangle className="h-3 w-3 text-[#B85300]" aria-hidden="true" />
      Nicht verifiziert
    </span>
  );
}

export function ComparisonView() {
  const [selectedTools, setSelectedTools] = useState<ToolId[]>([
    'projects',
    'notebooks',
    'workspaces',
  ]);
  const [category, setCategory] = useState<CriterionCategory | 'Alle'>('Alle');
  const [onlyDifferences, setOnlyDifferences] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const toggleTool = (toolId: ToolId) => {
    setSelectedTools((prev) => {
      if (prev.includes(toolId)) {
        return prev.length > 1 ? prev.filter((id) => id !== toolId) : prev;
      }
      return [...prev, toolId];
    });
  };

  const filteredCriteria = useMemo(
    () =>
      filterComparisonCriteria(COMPARISON_CRITERIA, {
        selectedTools,
        category,
        onlyDifferences,
        searchQuery,
      }),
    [selectedTools, category, onlyDifferences, searchQuery]
  );

  const summary = useMemo(
    () => summarizeComparison(COMPARISON_CRITERIA, selectedTools),
    [selectedTools]
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="text-xs font-bold uppercase tracking-wider text-[#B85300]">
          Interaktiver Funktionsvergleich
        </p>
        <h1 className="mt-1 text-3xl font-extrabold text-[#10243D]">
          Copilot-Werkzeuge direkt vergleichen
        </h1>
        <p className="mt-2 text-sm text-[#5E6B78]">
          Wähle Werkzeuge und Kriterien aus. Unterschiede werden hervorgehoben, nicht sicher belegte Funktionen klar als „Nicht verifiziert“ markiert.
        </p>
      </div>

      {/* Filterleiste */}
      <div className="mb-6 space-y-4 rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Werkzeuge auswählen">
            {CORE_COMPARISON_TOOL_IDS.map((toolId) => {
              const product = PRODUCT_MAP[toolId];
              const active = selectedTools.includes(product.id as ToolId);
              return (
                <button
                  key={product.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleTool(product.id as ToolId)}
                  className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
                    active
                      ? 'bg-[#10243D] text-white'
                      : 'border border-slate-300 bg-[#F4F6F8] text-[#172B45] hover:bg-slate-200'
                  }`}
                >
                  {product.name}
                </button>
              );
            })}
          </div>

          <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-[#10243D]">
            <input
              type="checkbox"
              checked={onlyDifferences}
              onChange={(e) => setOnlyDifferences(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 accent-[#FF7900]"
            />
            <span>Nur Unterschiede anzeigen</span>
          </label>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Kategorie filtern">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  category === cat
                    ? 'bg-[#FF7900] text-[#10243D]'
                    : 'bg-[#F4F6F8] text-[#5E6B78] hover:text-[#10243D]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search
              className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#5E6B78]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Kriterium oder Funktion suchen..."
              aria-label="Kriterium oder Funktion suchen"
              className="w-full rounded-lg border border-slate-300 bg-[#F4F6F8] py-2 pl-9 pr-3 text-sm text-[#172B45] placeholder:text-[#5E6B78] focus:bg-white"
            />
          </div>
        </div>
      </div>

      {/* Gemeinsamkeiten-Zusammenfassung */}
      {selectedTools.length >= 2 && (
        <div className="mb-6 rounded-2xl border border-[#183B61]/20 bg-white p-5">
          <h2 className="text-sm font-bold text-[#10243D]">
            Zusammenfassung der Auswahl ({summary.differencesCount} Unterschiede erkannt)
          </h2>
          <p className="mt-1 text-sm text-[#5E6B78]">
            {summary.commonalities.length > 0
              ? `Gemeinsamkeiten bei: ${summary.commonalities.join(', ')}.`
              : 'Die ausgewählten Werkzeuge unterscheiden sich in allen verglichenen Kriterien.'}
          </p>
        </div>
      )}

      {filteredCriteria.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-[#5E6B78]">
          Keine Kriterien für die aktuelle Filterung gefunden.
        </div>
      ) : (
        <>
          {/* Desktop-Tabelle */}
          <div className="hidden overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs md:block">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-[#10243D] text-white">
                  <th scope="col" className="w-56 p-4 font-bold">
                    Kriterium
                  </th>
                  {selectedTools.map((toolId) => (
                    <th key={toolId} scope="col" className="p-4 font-bold">
                      {PRODUCT_MAP[toolId].name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filteredCriteria.map((criterion) => {
                  const isDiff = hasCriterionDifference(criterion, selectedTools);
                  return (
                    <tr
                      key={criterion.id}
                      className={isDiff ? 'bg-[#FF7900]/[0.04]' : 'bg-white'}
                    >
                      <th scope="row" className="align-top p-4 font-semibold text-[#10243D]">
                        <div className="flex flex-col gap-1">
                          <span>{criterion.label}</span>
                          <span className="text-xs font-normal text-[#5E6B78]">
                            {criterion.description}
                          </span>
                          {isDiff && (
                            <span className="mt-1 inline-block w-fit rounded bg-[#FF7900]/20 px-2 py-0.5 text-[11px] font-bold text-[#10243D]">
                              Unterschied
                            </span>
                          )}
                        </div>
                      </th>
                      {selectedTools.map((toolId) => {
                        const cell = criterion.values[toolId];
                        return (
                          <td key={toolId} className="align-top p-4 text-[#172B45]">
                            <p className="leading-relaxed">{cell.value}</p>
                            <div className="mt-2">
                              <VerificationBadge status={cell.verified} />
                            </div>
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobiler Kartenvergleich */}
          <div className="grid gap-4 md:hidden">
            {filteredCriteria.map((criterion) => {
              const isDiff = hasCriterionDifference(criterion, selectedTools);
              return (
                <article
                  key={criterion.id}
                  className={`rounded-2xl border bg-white p-5 ${
                    isDiff ? 'border-[#FF7900]' : 'border-slate-200'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-bold text-[#10243D]">{criterion.label}</h3>
                      <p className="text-xs text-[#5E6B78]">{criterion.description}</p>
                    </div>
                    {isDiff && (
                      <span className="shrink-0 rounded bg-[#FF7900]/20 px-2 py-0.5 text-[11px] font-bold text-[#10243D]">
                        Unterschied
                      </span>
                    )}
                  </div>
                  <div className="mt-4 space-y-3">
                    {selectedTools.map((toolId) => {
                      const cell = criterion.values[toolId];
                      return (
                        <div key={toolId} className="rounded-xl bg-[#F4F6F8] p-3 text-sm">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-semibold text-[#10243D]">
                              {PRODUCT_MAP[toolId].name}
                            </span>
                            <VerificationBadge status={cell.verified} />
                          </div>
                          <p className="mt-1 text-[#172B45]">{cell.value}</p>
                        </div>
                      );
                    })}
                  </div>
                </article>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
