import {
  ArrowRight,
  BookOpen,
  Compass,
  ExternalLink,
  GraduationCap,
  Library,
  Route,
  Search,
  Sparkles,
  Wand2,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { buildMicrosoftLearnSearchUrl } from '../data/microsoftLearnCatalog';
import { PRODUCT_MAP } from '../data/products';
import {
  countMatchesByType,
  GLOBAL_SEARCH_INDEX,
  POPULAR_SEARCH_TERMS,
  SEARCH_TYPE_LABELS,
  searchGlobalIndex,
  splitHighlightSegments,
  type SearchItemType,
  type SearchResult,
} from '../logic/globalSearch';
import type { CatalogToolId, ProductInfo } from '../types/domain';

interface ToolLookupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: ProductInfo) => void;
  onOpenRecipe?: (recipeId: string) => void;
  onOpenLab?: (labId: string) => void;
  onOpenLibraryModule?: (moduleId: string) => void;
  onOpenPreset?: (presetId: string) => void;
  onOpenRolePaths?: () => void;
}

const TYPE_META: Record<
  SearchItemType,
  { icon: typeof Compass; badgeClass: string }
> = {
  tool: {
    icon: Compass,
    badgeClass: 'bg-[#10243D] text-white',
  },
  recipe: {
    icon: Sparkles,
    badgeClass: 'bg-[#FF7900]/20 text-[#10243D] border border-[#FF7900]/40',
  },
  lab: {
    icon: GraduationCap,
    badgeClass: 'bg-emerald-50 text-emerald-900 border border-emerald-200',
  },
  knowledge: {
    icon: Library,
    badgeClass: 'bg-indigo-50 text-indigo-900 border border-indigo-200',
  },
  preset: {
    icon: Wand2,
    badgeClass: 'bg-amber-50 text-amber-900 border border-amber-200',
  },
  role: {
    icon: Route,
    badgeClass: 'bg-slate-100 text-[#183B61] border border-slate-300',
  },
  learn: {
    icon: ExternalLink,
    badgeClass: 'bg-teal-50 text-teal-900 border border-teal-200',
  },
};

const FILTER_TABS: (SearchItemType | 'all')[] = [
  'all',
  'tool',
  'recipe',
  'lab',
  'knowledge',
  'preset',
  'role',
  'learn',
];

function HighlightText({ text, query }: { text: string; query: string }) {
  const segments = splitHighlightSegments(text, query);
  return (
    <>
      {segments.map((seg, idx) =>
        seg.match ? (
          <mark
            key={`${seg.text}-${idx}`}
            className="rounded bg-[#FF7900]/25 px-0.5 text-[#10243D]"
          >
            {seg.text}
          </mark>
        ) : (
          <span key={`${seg.text}-${idx}`}>{seg.text}</span>
        )
      )}
    </>
  );
}

export function ToolLookupModal({
  isOpen,
  onClose,
  onSelectProduct,
  onOpenRecipe,
  onOpenLab,
  onOpenLibraryModule,
  onOpenPreset,
  onOpenRolePaths,
}: ToolLookupModalProps) {
  const [query, setQuery] = useState('');
  const [activeType, setActiveType] = useState<SearchItemType | 'all'>('all');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const results = useMemo(
    () => searchGlobalIndex(query, activeType, 36),
    [query, activeType]
  );

  const typeCounts = useMemo(() => countMatchesByType(query), [query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, activeType]);

  const openResult = (item: SearchResult) => {
    if (item.type === 'learn' && item.externalUrl) {
      window.open(item.externalUrl, '_blank', 'noopener,noreferrer');
      onClose();
      return;
    }
    onClose();
    if (item.type === 'tool') {
      const product = PRODUCT_MAP[item.entityId as CatalogToolId];
      if (product) {
        onSelectProduct(product);
      }
      return;
    }
    if (item.type === 'recipe' && onOpenRecipe) {
      onOpenRecipe(item.entityId);
      return;
    }
    if (item.type === 'lab' && onOpenLab) {
      onOpenLab(item.entityId);
      return;
    }
    if (item.type === 'knowledge' && onOpenLibraryModule) {
      onOpenLibraryModule(item.entityId);
      return;
    }
    if (item.type === 'preset' && onOpenPreset) {
      onOpenPreset(item.entityId);
      return;
    }
    if (item.type === 'role' && onOpenRolePaths) {
      onOpenRolePaths();
    }
  };

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    setActiveType('all');
    setSelectedIndex(0);
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 10);
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (results.length === 0) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % results.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + results.length) % results.length);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const target = results[selectedIndex];
      if (target) {
        openResult(target);
      }
    }
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#10243D]/70 p-4 pt-12 sm:pt-16 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tool-lookup-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[82vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-200 bg-[#10243D] px-5 py-3.5 text-white">
          <div className="flex items-center gap-2.5">
            <BookOpen className="h-4 w-4 text-[#FF7900]" aria-hidden="true" />
            <div>
              <h2 id="tool-lookup-title" className="text-sm font-extrabold">
                Globale Schnellsuche
              </h2>
              <p className="text-[11px] text-slate-300">
                {GLOBAL_SEARCH_INDEX.length} Inhalte indiziert: Werkzeuge, Rezepte, Labore, Wissen &amp; Prompts
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Globale Suche schließen"
            className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-3 border-b border-slate-200 bg-[#F4F6F8] p-4">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3.5 top-2.5 h-4 w-4 text-[#5E6B78]"
              aria-hidden="true"
            />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleInputKeyDown}
              placeholder="Tippe z. B. Vertragsagent, Facilitator, Excel, Outlook, Datenschutz..."
              aria-label="In allen Inhalten suchen"
              className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-24 text-sm text-[#172B45] placeholder:text-[#5E6B78] focus:border-[#FF7900]"
            />
            <span className="pointer-events-none absolute right-3 top-2.5 hidden rounded border border-slate-200 bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-[#5E6B78] sm:inline">
              ↑↓ Enter Esc
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Treffer nach Typ filtern">
            {FILTER_TABS.map((typeKey) => {
              const isSelected = activeType === typeKey;
              const label =
                typeKey === 'all' ? 'Alle' : SEARCH_TYPE_LABELS[typeKey];
              return (
                <button
                  key={typeKey}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveType(typeKey)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                    isSelected
                      ? 'bg-[#10243D] text-white'
                      : 'border border-slate-200 bg-white text-[#5E6B78] hover:text-[#10243D]'
                  }`}
                >
                  <span>{label}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                      isSelected ? 'bg-white/20 text-white' : 'bg-[#F4F6F8] text-[#172B45]'
                    }`}
                  >
                    {typeCounts[typeKey]}
                  </span>
                </button>
              );
            })}
          </div>

          {!query.trim() && (
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              <span className="font-semibold text-[#5E6B78]">Beliebt:</span>
              {POPULAR_SEARCH_TERMS.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setQuery(term)}
                  className="rounded-full border border-[#183B61]/20 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#183B61] transition hover:border-[#FF7900] hover:text-[#10243D]"
                >
                  {term}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex-1 space-y-2 overflow-y-auto p-4">
          {results.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center">
              <p className="text-sm font-semibold text-[#10243D]">
                Keine Treffer für „{query.trim()}“.
              </p>
              <p className="mt-1 text-xs text-[#5E6B78]">
                Versuche einen kürzeren Begriff oder wähle oben „Alle“.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setActiveType('all');
                }}
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#10243D] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#183B61]"
              >
                Suche zurücksetzen
              </button>
            </div>
          ) : (
            results.map((item, idx) => {
              const meta = TYPE_META[item.type];
              const Icon = meta.icon;
              const isHighlighted = idx === selectedIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={() => openResult(item)}
                  className={`flex w-full items-start justify-between gap-4 rounded-xl border p-3.5 text-left transition ${
                    isHighlighted
                      ? 'border-[#FF7900] bg-[#FF7900]/[0.05]'
                      : 'border-slate-200 bg-white hover:border-[#FF7900] hover:bg-[#F4F6F8]'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${meta.badgeClass}`}
                      >
                        <Icon className="h-3 w-3" aria-hidden="true" />
                        {SEARCH_TYPE_LABELS[item.type]}
                      </span>
                      <span className="text-sm font-bold text-[#10243D]">
                        <HighlightText text={item.title} query={query} />
                      </span>
                      {item.meta && (
                        <span className="rounded-full bg-[#F4F6F8] px-2 py-0.5 text-[10px] font-semibold text-[#5E6B78]">
                          {item.meta}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 line-clamp-2 text-xs text-[#5E6B78]">
                      <HighlightText text={item.subtitle} query={query} />
                    </p>
                  </div>
                  <ArrowRight
                    className="mt-1 h-4 w-4 shrink-0 text-[#B85300]"
                    aria-hidden="true"
                  />
                </button>
              );
            })
          )}
          {query.trim().length >= 2 && (
            <a
              href={buildMicrosoftLearnSearchUrl(query)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex items-center justify-between gap-3 rounded-xl border border-teal-200 bg-teal-50/70 p-3.5 text-xs font-semibold text-teal-950 transition hover:border-teal-400 hover:bg-teal-50"
            >
              <span className="inline-flex items-center gap-2">
                <GraduationCap className="h-4 w-4 text-teal-800" aria-hidden="true" />
                <span>
                  „{query.trim()}“ live auf Microsoft Learn (Schulungen &amp; Doku) weitersuchen
                </span>
              </span>
              <ExternalLink className="h-4 w-4 shrink-0 text-teal-800" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
