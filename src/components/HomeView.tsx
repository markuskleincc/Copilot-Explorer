import {
  ArrowRight,
  BarChart3,
  BookMarked,
  BookOpen,
  BookOpenCheck,
  Bot,
  CalendarCheck,
  Code,
  Compass,
  FileSpreadsheet,
  FileText,
  FolderKanban,
  GitCompare,
  GraduationCap,
  Layers,
  Library,
  Lightbulb,
  Mail,
  MessageSquareMore,
  Presentation,
  RefreshCw,
  Repeat,
  Route,
  Search,
  SearchCheck,
  Share2,
  Sparkles,
  Users,
  Wand2,
  Wrench,
} from 'lucide-react';
import { useState } from 'react';
import { KNOWLEDGE_MODULES } from '../data/knowledgeLibrary';
import { PRODUCTS } from '../data/products';
import { DAILY_IMPULSES } from '../data/promptBuilder';
import { PRACTICE_RECIPES } from '../data/recipes';
import { QUIZ_QUESTIONS } from '../data/quiz';
import { useLanguage } from '../i18n/LanguageContext';
import type {
  AppSection,
  AvailabilityCategory,
  CatalogToolId,
  FinderTask,
  ProductInfo,
} from '../types/domain';
import { trackEvent } from './ClarityAnalytics';
import { ProductDetailModal } from './ProductDetailModal';
import { RolePathExplorer } from './RolePathExplorer';

interface HomeViewProps {
  onNavigate: (section: AppSection) => void;
  onCompareTools: (tools: CatalogToolId[]) => void;
  onOpenLibraryModule: (moduleId: string) => void;
  onStartFinderTask?: (task: FinderTask) => void;
  onOpenRecipe?: (recipeId: string) => void;
  onOpenLab?: (labId: string) => void;
  onStartRoleQuiz?: (questionIds: string[]) => void;
  onOpenPreset?: (presetId: string) => void;
}

const PROBLEM_ENTRY_CARDS: {
  task: FinderTask;
  analyticsTask: 'meeting' | 'email' | 'excel' | 'knowledge' | 'agent';
  title: string;
  desc: string;
  icon: typeof CalendarCheck;
}[] = [
  {
    task: 'meeting_workflow',
    analyticsTask: 'meeting',
    title: 'Meeting nachbereiten',
    desc: 'Entscheidungen & Aufgaben in 90 Sekunden',
    icon: CalendarCheck,
  },
  {
    task: 'delegate_tasks',
    analyticsTask: 'email',
    title: 'E-Mails & Termine organisieren',
    desc: 'Postfach aufräumen, Zusagen tracken',
    icon: Mail,
  },
  {
    task: 'analyze_data',
    analyticsTask: 'excel',
    title: 'Excel-Daten auswerten',
    desc: 'Tabellen analysieren, Visualisierungen erstellen',
    icon: FileSpreadsheet,
  },
  {
    task: 'capture_share',
    analyticsTask: 'knowledge',
    title: 'Team-Wissen bündeln',
    desc: 'Onboarding, Recherche, geteilte Notizen',
    icon: BookOpenCheck,
  },
  {
    task: 'build_automation',
    analyticsTask: 'agent',
    title: 'KI-Assistenten erstellen',
    desc: 'Eigene Agenten für wiederkehrende Aufgaben',
    icon: Bot,
  },
];

const TOOL_ICONS: Record<CatalogToolId, typeof FolderKanban> = {
  projects: FolderKanban,
  notebooks: BookMarked,
  workspaces: Users,
  cowork: Sparkles,
  'agent-builder': Bot,
  'copilot-studio': Layers,
  'facilitator-loop': MessageSquareMore,
  'skills-plugins': Wrench,
  researcher: SearchCheck,
  analyst: BarChart3,
  'copilot-pages': FileText,
  'copilot-chat': MessageSquareMore,
  'copilot-word': FileText,
  'copilot-excel': FileSpreadsheet,
  'copilot-powerpoint': Presentation,
  'copilot-outlook': Mail,
  'copilot-teams': Users,
  'copilot-loop': Repeat,
  'copilot-sharepoint': Share2,
  'copilot-onenote': BookOpen,
  'copilot-planner': CalendarCheck,
  'github-copilot': Code,
};

const LEARNING_PATH = [
  {
    step: '1. Entdecken',
    title: 'Werkzeuge kennenlernen',
    desc: 'Verstehe, welches Copilot-Werkzeug wofür gedacht ist – auch für kommende Funktionen.',
    target: 'finder' as AppSection,
  },
  {
    step: '2. Vergleichen',
    title: 'Funktionen gegenüberstellen',
    desc: 'Filtere nach Kriterien, erkenne Unterschiede und prüfe den Verifizierungsstatus.',
    target: 'compare' as AppSection,
  },
  {
    step: '3. Verstehen',
    title: 'Wissen testen',
    desc: `Zufällige 10er-Runden aus ${QUIZ_QUESTIONS.length} Fragen mit gemischten Antworten und direktem Feedback.`,
    target: 'quiz' as AppSection,
  },
  {
    step: '4. Anwenden',
    title: 'Im Praxislabor & Baukasten',
    desc: 'Geführte Lernmodule durchlaufen oder sofort eigene Profi-Prompts zusammenstellen.',
    target: 'workbench' as AppSection,
  },
];

export function HomeView({
  onNavigate,
  onCompareTools,
  onOpenLibraryModule,
  onStartFinderTask,
  onOpenRecipe,
  onOpenLab,
  onStartRoleQuiz,
  onOpenPreset,
}: HomeViewProps) {
  const { t } = useLanguage();
  const [selectedProduct, setSelectedProduct] = useState<ProductInfo | null>(null);
  const [availabilityFilter, setAvailabilityFilter] = useState<
    AvailabilityCategory | 'alle'
  >('alle');
  const [toolSearchQuery, setToolSearchQuery] = useState('');
  const [showAllTools, setShowAllTools] = useState(false);
  const [impulseIndex, setImpulseIndex] = useState(0);

  const availabilityFilters: { id: AvailabilityCategory | 'alle'; label: string }[] = [
    { id: 'alle', label: `${t.home.filterAll} (${PRODUCTS.length})` },
    { id: 'sofort', label: t.home.filterImmediate },
    { id: 'rollout', label: t.home.filterRollout },
    { id: 'erweitert', label: t.home.filterExtended },
  ];

  const visibleProducts = PRODUCTS.filter((p) => {
    if (
      availabilityFilter !== 'alle' &&
      p.availabilityCategory !== availabilityFilter
    ) {
      return false;
    }
    const q = toolSearchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      p.subtitle.toLowerCase().includes(q) ||
      p.shortDescription.toLowerCase().includes(q) ||
      p.primaryPurpose.toLowerCase().includes(q)
    );
  });

  const INITIAL_TOOL_LIMIT = 8;
  const hasActiveToolSearch = toolSearchQuery.trim().length > 0;
  const shouldTruncateTools =
    !showAllTools && !hasActiveToolSearch && visibleProducts.length > INITIAL_TOOL_LIMIT;
  const displayedProducts = shouldTruncateTools
    ? visibleProducts.slice(0, INITIAL_TOOL_LIMIT)
    : visibleProducts;

  const currentImpulse = DAILY_IMPULSES[impulseIndex];
  const nextImpulse = () =>
    setImpulseIndex((prev) => (prev + 1) % DAILY_IMPULSES.length);

  return (
    <div className="space-y-16">
      {/* Hero-Bereich */}
      <section className="bg-[#10243D] text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-xs font-semibold tracking-wide uppercase text-slate-200">
                {t.hero.badge}
              </p>
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                COPILOT EXPLORER
              </h1>
              <p className="mt-3 text-xl font-semibold text-[#FF7900] sm:text-2xl">
                {t.hero.claim}
              </p>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
                {t.hero.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('finder')}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#FF7900] px-5 py-3 text-sm font-bold text-[#10243D] shadow-sm transition hover:bg-[#e56d00]"
                >
                  <Compass className="h-4 w-4" aria-hidden="true" />
                  <span>{t.hero.ctaFinder}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('compare')}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-[#183B61] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1f4a78]"
                >
                  <GitCompare className="h-4 w-4" aria-hidden="true" />
                  <span>{t.hero.ctaCompare}</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    document
                      .getElementById('role-paths')
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
                >
                  <Route className="h-4 w-4" aria-hidden="true" />
                  <span>{t.hero.ctaPaths}</span>
                </button>
              </div>

              <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-3.5 py-2">
                <img
                  src="./markus-klein.jpg"
                  alt="Markus Klein"
                  className="h-11 w-11 rounded-full border-2 border-[#FF7900] object-cover object-top"
                />
                <div className="text-xs leading-tight">
                  <span className="block text-slate-300">{t.hero.designedBy}</span>
                  <span className="font-semibold text-white">
                    Markus Klein · Digital Fitness Arena
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/15 bg-white/5 p-6 shadow-lg backdrop-blur-xs">
                <p className="text-xs font-bold uppercase tracking-wider text-[#FF7900]">
                  Auf einen Blick
                </p>
                <h2 className="mt-1 text-lg font-bold text-white">
                  Dein Copilot-Kompass
                </h2>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('compare')}
                    className="rounded-xl border border-white/10 bg-white/5 p-4 text-left transition hover:border-[#FF7900]/70 hover:bg-white/10"
                  >
                    <span className="block text-2xl font-extrabold text-white">
                      {PRODUCTS.length}
                    </span>
                    <span className="mt-0.5 block text-xs text-slate-300">
                      Werkzeuge im Vergleich
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('labs')}
                    className="rounded-xl border border-white/10 bg-white/5 p-4 text-left transition hover:border-[#FF7900]/70 hover:bg-white/10"
                  >
                    <span className="block text-2xl font-extrabold text-white">
                      {PRACTICE_RECIPES.length}
                    </span>
                    <span className="mt-0.5 block text-xs text-slate-300">
                      Praxis-Rezepte
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('library')}
                    className="rounded-xl border border-white/10 bg-white/5 p-4 text-left transition hover:border-[#FF7900]/70 hover:bg-white/10"
                  >
                    <span className="block text-2xl font-extrabold text-white">
                      {KNOWLEDGE_MODULES.length}
                    </span>
                    <span className="mt-0.5 block text-xs text-slate-300">
                      Lerneinheiten
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('quiz')}
                    className="rounded-xl border border-white/10 bg-white/5 p-4 text-left transition hover:border-[#FF7900]/70 hover:bg-white/10"
                  >
                    <span className="block text-2xl font-extrabold text-white">
                      {QUIZ_QUESTIONS.length}
                    </span>
                    <span className="mt-0.5 block text-xs text-slate-300">
                      Quizfragen
                    </span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate('finder')}
                  className="mt-4 inline-flex w-full items-center justify-between rounded-xl border border-white/15 bg-[#183B61]/80 px-4 py-3 text-xs font-semibold text-white transition hover:border-[#FF7900] hover:bg-[#1f4a78]"
                >
                  <span>In 3 Schritten das passende Tool finden</span>
                  <ArrowRight className="h-4 w-4 text-[#FF7900]" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impuls des Tages + Prompt-Baukasten Quick-Banner */}
      <section aria-label="Tagesimpuls und Prompt-Baukasten" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-8">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF7900]/20 px-3 py-1 text-xs font-bold text-[#10243D]">
                  <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
                  {t.home.impulseTagPrefix} · {currentImpulse.tag}
                </span>
                <button
                  type="button"
                  onClick={nextImpulse}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#183B61] hover:text-[#10243D]"
                >
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.home.nextImpulse}</span>
                </button>
              </div>
              <h2 className="mt-3 text-lg font-bold text-[#10243D]">
                {currentImpulse.title}
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-[#5E6B78]">
                {currentImpulse.tip}
              </p>
            </div>
            <div className="mt-4">
              <button
                type="button"
                onClick={() => onOpenLibraryModule(currentImpulse.relatedModuleId)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#183B61] underline decoration-[#FF7900] underline-offset-4 hover:text-[#10243D]"
              >
                <span>{t.home.openModule}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl bg-[#183B61] p-6 text-white lg:col-span-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#FF7900]">
                <Wand2 className="h-4 w-4" aria-hidden="true" />
                {t.home.workbenchTag}
              </span>
              <h2 className="mt-2 text-lg font-bold">{t.home.workbenchTitle}</h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-200">
                {t.home.workbenchDesc}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('workbench')}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF7900] px-4 py-2.5 text-sm font-bold text-[#10243D] transition hover:bg-[#e56d00]"
            >
              <span>{t.home.workbenchCta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Problem-zentrierter Aufgaben-Einstieg */}
      <section
        id="problem-entry"
        aria-labelledby="problem-entry-heading"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div className="rounded-3xl border border-[#183B61]/15 bg-gradient-to-br from-[#10243D]/[0.04] via-white to-[#FF7900]/[0.08] p-6 shadow-xs sm:p-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#B85300]">
                Schnellstart nach Aufgabe
              </p>
              <h2
                id="problem-entry-heading"
                className="mt-1 text-2xl font-extrabold text-[#10243D]"
              >
                Wobei brauchst du heute Hilfe?
              </h2>
              <p className="mt-1 text-sm text-[#5E6B78]">
                Wähle dein konkretes Vorhaben – wir führen dich direkt zum passenden Copilot-Werkzeug.
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {PROBLEM_ENTRY_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <button
                  key={card.task}
                  type="button"
                  onClick={() => {
                    trackEvent('jtbd_entry_click', {
                      task: card.analyticsTask,
                    });
                    if (onStartFinderTask) {
                      onStartFinderTask(card.task);
                    } else {
                      onNavigate('finder');
                    }
                  }}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-xs transition hover:-translate-y-0.5 hover:border-[#FF7900] hover:shadow-md"
                >
                  <div>
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FF7900]/15 text-[#10243D] transition group-hover:bg-[#FF7900]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 text-base font-bold text-[#10243D] group-hover:text-[#183B61]">
                      {card.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#5E6B78]">
                      {card.desc}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#183B61]">
                    <span>Passendes Tool finden</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Rollenpfade */}
      {onOpenRecipe && onOpenLab && onStartRoleQuiz && onOpenPreset && (
        <RolePathExplorer
          onOpenRecipe={onOpenRecipe}
          onOpenLab={onOpenLab}
          onStartQuiz={onStartRoleQuiz}
          onOpenPreset={onOpenPreset}
        />
      )}

      {/* Erweiterte Werkzeuglandschaft */}
      <section aria-labelledby="products-heading" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 id="products-heading" className="text-2xl font-bold text-[#10243D]">
              {t.home.toolsHeading}
            </h2>
            <p className="mt-1 text-sm text-[#5E6B78]">
              {t.home.toolsSubtitle}
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:items-end">
            <div className="relative w-full sm:w-72">
              <Search
                className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#5E6B78]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={toolSearchQuery}
                onChange={(e) => setToolSearchQuery(e.target.value)}
                placeholder="Werkzeug suchen (z. B. Pages, Loop)..."
                aria-label="Werkzeug in der Werkzeuglandschaft suchen"
                className="w-full rounded-lg border border-slate-300 bg-white py-1.5 pl-9 pr-3 text-xs text-[#172B45] placeholder:text-[#5E6B78]"
              />
            </div>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Verfügbarkeit filtern">
            {availabilityFilters.map((filter) => (
              <button
                key={filter.id}
                type="button"
                aria-pressed={availabilityFilter === filter.id}
                onClick={() => setAvailabilityFilter(filter.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  availabilityFilter === filter.id
                    ? 'bg-[#FF7900] text-[#10243D]'
                    : 'border border-slate-200 bg-white text-[#5E6B78] hover:text-[#10243D]'
                }`}
              >
                {filter.label}
              </button>
            ))}
            </div>
          </div>
        </div>

        {visibleProducts.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
            <p className="text-sm font-semibold text-[#10243D]">
              Keine passenden Werkzeuge gefunden.
            </p>
            <p className="mt-1 text-xs text-[#5E6B78]">
              Passe deinen Suchbegriff oder den Verfügbarkeitsfilter an.
            </p>
            <button
              type="button"
              onClick={() => {
                setToolSearchQuery('');
                setAvailabilityFilter('alle');
              }}
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#10243D] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#183B61]"
            >
              Filter & Suche zurücksetzen
            </button>
          </div>
        ) : (
          <>
            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {displayedProducts.map((product) => {
                const Icon = TOOL_ICONS[product.id];
                return (
                  <article
                    key={product.id}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:-translate-y-0.5 hover:border-[#183B61]/40 hover:shadow-md"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#10243D] text-white">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="rounded-full bg-[#F4F6F8] px-2.5 py-1 text-[11px] font-semibold text-[#183B61]">
                          {product.statusBadge}
                        </span>
                      </div>

                      <h3 className="mt-4 flex flex-wrap items-center gap-2 text-lg font-bold text-[#10243D]">
                        <span>{product.name}</span>
                        {product.deepDive && (
                          <span className="rounded-full border border-[#FF7900]/40 bg-[#FF7900]/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#10243D]">
                            Leitfaden
                          </span>
                        )}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#5E6B78]">
                        {product.shortDescription}
                      </p>

                      <div className="mt-4 space-y-2 border-t border-slate-100 pt-3 text-xs">
                        <div>
                          <span className="font-semibold text-[#10243D]">{t.home.whatBetter}</span>
                          <p className="mt-0.5 text-[#5E6B78]">{product.whatItDoesBetter}</p>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedProduct(product)}
                      className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#183B61]/25 bg-[#F4F6F8] px-4 py-2 text-xs font-semibold text-[#10243D] transition hover:bg-[#183B61] hover:text-white"
                    >
                      <span>{t.home.detailsBtn}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </article>
                );
              })}
            </div>

            {!hasActiveToolSearch && visibleProducts.length > INITIAL_TOOL_LIMIT && (
              <div className="mt-6 flex justify-center">
                <button
                  type="button"
                  aria-expanded={showAllTools}
                  onClick={() => setShowAllTools((prev) => !prev)}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#183B61]/25 bg-white px-5 py-2.5 text-xs font-semibold text-[#10243D] shadow-xs transition hover:border-[#FF7900] hover:bg-[#F4F6F8]"
                >
                  <span>
                    {showAllTools
                      ? `Weniger anzeigen (Top ${INITIAL_TOOL_LIMIT})`
                      : `Alle ${visibleProducts.length} Werkzeuge anzeigen`}
                  </span>
                  <ArrowRight
                    className={`h-3.5 w-3.5 transition ${showAllTools ? '-rotate-90' : 'rotate-90'}`}
                    aria-hidden="true"
                  />
                </button>
              </div>
            )}
          </>
        )}
      </section>

      {/* Sofort-Mitmachen: Praxis-Rezepte */}
      <section aria-labelledby="recipes-heading" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#B85300]">
              {t.home.recipesEyebrow}
            </p>
            <h2 id="recipes-heading" className="mt-1 text-2xl font-bold text-[#10243D]">
              {t.home.recipesHeading}
            </h2>
            <p className="mt-1 text-sm text-[#5E6B78]">
              {t.home.recipesSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('labs')}
            className="inline-flex items-center gap-2 self-start rounded-xl bg-[#FF7900] px-4 py-2.5 text-xs font-bold text-[#10243D] transition hover:bg-[#e56d00]"
          >
            <GraduationCap className="h-4 w-4" aria-hidden="true" />
            <span>{t.home.recipesAllBtn} ({PRACTICE_RECIPES.length})</span>
          </button>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {PRACTICE_RECIPES.slice(0, 3).map((recipe) => (
            <article
              key={recipe.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                  <span
                    title="Unverbindlicher Erfahrungswert, kein Messergebnis."
                    className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-emerald-800 border border-emerald-200"
                  >
                    Erfahrungswert (nicht gemessen): {recipe.timeSavedEstimate}
                  </span>
                  <span className="text-[#183B61]">{recipe.difficulty}</span>
                </div>
                <h3 className="mt-3 text-lg font-bold text-[#10243D]">
                  {recipe.title}
                </h3>
                <p className="mt-1 text-xs text-[#5E6B78]">{recipe.situation}</p>
                <div className="mt-4 rounded-xl bg-[#F4F6F8] p-3 text-xs">
                  <span className="font-bold text-[#10243D]">{t.home.recipeResultLabel}</span>
                  <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[#172B45]">
                    {recipe.afterExample.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  onOpenRecipe ? onOpenRecipe(recipe.id) : onNavigate('labs')
                }
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#10243D] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#183B61]"
              >
                <span>{t.home.recipeStartBtn}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* KiKA-Wissensbibliothek Vorschau */}
      <section aria-labelledby="kika-heading" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#B85300]">
              {t.home.kikaEyebrow}
            </p>
            <h2 id="kika-heading" className="mt-1 text-2xl font-bold text-[#10243D]">
              {t.home.kikaHeading} ({KNOWLEDGE_MODULES.length})
            </h2>
            <p className="mt-1 text-sm text-[#5E6B78]">
              {t.home.kikaSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('library')}
            className="inline-flex items-center gap-2 self-start rounded-xl bg-[#10243D] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#183B61]"
          >
            <Library className="h-4 w-4" aria-hidden="true" />
            <span>{t.home.kikaAllBtn} ({KNOWLEDGE_MODULES.length})</span>
          </button>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {KNOWLEDGE_MODULES.slice(0, 6).map((mod) => (
            <button
              key={mod.id}
              type="button"
              onClick={() => onOpenLibraryModule(mod.id)}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-xs transition hover:-translate-y-0.5 hover:border-[#FF7900] hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                  <span className="truncate rounded-full bg-[#10243D] px-2.5 py-0.5 text-white">
                    {mod.category}
                  </span>
                  <span className="shrink-0 text-[#B85300]">
                    {mod.level} · {mod.estimatedMinutes} Min.
                  </span>
                </div>
                <h3 className="mt-3 font-bold text-[#10243D] group-hover:text-[#183B61]">
                  {mod.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#5E6B78]">
                  {mod.learningObjective}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#183B61]">
                <span>{t.home.kikaOpenUnit}</span>
                <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Visueller Lernpfad */}
      <section aria-labelledby="path-heading" className="mx-auto max-w-7xl px-4 pb-6 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 id="path-heading" className="text-xl font-bold text-[#10243D]">
                {t.home.pathHeading}
              </h2>
              <p className="text-sm text-[#5E6B78]">
                {t.home.pathSubtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('labs')}
              className="inline-flex items-center gap-2 self-start rounded-lg bg-[#10243D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#183B61]"
            >
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              <span>{t.home.pathCta}</span>
            </button>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {LEARNING_PATH.map((item) => (
              <button
                key={item.step}
                type="button"
                onClick={() => onNavigate(item.target)}
                className="group rounded-xl border border-slate-200 bg-[#F4F6F8] p-4 text-left transition hover:border-[#FF7900] hover:bg-white"
              >
                <span className="text-xs font-bold uppercase tracking-wider text-[#B85300]">
                  {item.step}
                </span>
                <h3 className="mt-1 font-bold text-[#10243D] group-hover:text-[#183B61]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#5E6B78]">
                  {item.desc}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onNavigate={onNavigate}
        onCompareTools={onCompareTools}
        onOpenLibraryModule={onOpenLibraryModule}
        onSelectProduct={setSelectedProduct}
      />
    </div>
  );
}
