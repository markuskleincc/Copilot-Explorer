import {
  ArrowRight,
  BookMarked,
  Compass,
  FolderKanban,
  GitCompare,
  GraduationCap,
  HelpCircle,
  Library,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import { KNOWLEDGE_MODULES } from '../data/knowledgeLibrary';
import { PRODUCTS } from '../data/products';
import type { AppSection, ProductInfo, ToolId } from '../types/domain';
import { ProductDetailModal } from './ProductDetailModal';

interface HomeViewProps {
  onNavigate: (section: AppSection) => void;
  onOpenLibraryModule: (moduleId: string) => void;
}

const TOOL_ICONS: Record<ToolId, typeof FolderKanban> = {
  projects: FolderKanban,
  notebooks: BookMarked,
  workspaces: Users,
};

const LEARNING_PATH = [
  {
    step: '1. Entdecken',
    title: 'Werkzeuge kennenlernen',
    desc: 'Verstehe den Unterschied zwischen Projekten, Notizbüchern und Workspaces.',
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
    desc: 'Überprüfe dein Verständnis in 12 praxisnahen Quiz-Fragen mit sofortigem Feedback.',
    target: 'quiz' as AppSection,
  },
  {
    step: '4. Anwenden',
    title: 'Im Praxislabor üben',
    desc: 'Durchlaufe 5 geführte Schritt-für-Schritt-Module für deinen Arbeitsalltag.',
    target: 'labs' as AppSection,
  },
];

export function HomeView({ onNavigate, onOpenLibraryModule }: HomeViewProps) {
  const [selectedProduct, setSelectedProduct] = useState<ProductInfo | null>(null);

  return (
    <div className="space-y-16">
      {/* Hero-Bereich */}
      <section className="bg-[#10243D] text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-xs font-semibold tracking-wide uppercase text-slate-200">
              Digital Fitness Arena · Microsoft 365 Copilot
            </p>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              COPILOT EXPLORER
            </h1>
            <p className="mt-3 text-xl font-semibold text-[#FF7900] sm:text-2xl">
              Welches Copilot-Werkzeug passt zu deiner Aufgabe?
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg">
              Entdecke Microsoft Copilot-Projekte, Notizbücher und Workspaces.
              Vergleiche ihre Möglichkeiten und finde heraus, wie du sie sinnvoll
              einsetzen kannst.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('finder')}
                className="inline-flex items-center gap-2 rounded-xl bg-[#FF7900] px-5 py-3 text-sm font-bold text-[#10243D] shadow-sm transition hover:bg-[#e56d00]"
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>Werkzeug finden</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('compare')}
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-[#183B61] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1f4a78]"
              >
                <GitCompare className="h-4 w-4" aria-hidden="true" />
                <span>Funktionen vergleichen</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('quiz')}
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-transparent px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <HelpCircle className="h-4 w-4" aria-hidden="true" />
                <span>Wissen testen</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('library')}
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-transparent px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <Library className="h-4 w-4" aria-hidden="true" />
                <span>Wissensbibliothek</span>
              </button>
            </div>

            <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-3.5 py-2">
              <img
                src="./markus-klein.jpg"
                alt="Markus Klein"
                className="h-11 w-11 rounded-full border-2 border-[#FF7900] object-cover object-top"
              />
              <div className="text-xs leading-tight">
                <span className="block text-slate-300">Designed by</span>
                <span className="font-semibold text-white">
                  Markus Klein · Digital Fitness Arena
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Drei Produktkarten */}
      <section aria-labelledby="products-heading" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="products-heading" className="text-2xl font-bold text-[#10243D]">
              Die drei Arbeitsbereiche im Überblick
            </h2>
            <p className="mt-1 text-sm text-[#5E6B78]">
              Klicke auf eine Karte, um Stärken, Einschränkungen und Voraussetzungen im Detail zu öffnen.
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {PRODUCTS.map((product) => {
            const Icon = TOOL_ICONS[product.id];
            return (
              <article
                key={product.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-[#183B61]/40 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#10243D] text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-full bg-[#F4F6F8] px-3 py-1 text-xs font-semibold text-[#183B61]">
                      {product.statusBadge}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-bold text-[#10243D]">
                    {product.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5E6B78]">
                    {product.shortDescription}
                  </p>

                  <dl className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-xs">
                    <div>
                      <dt className="font-semibold text-[#10243D]">Hauptzweck</dt>
                      <dd className="mt-0.5 text-[#5E6B78]">{product.primaryPurpose}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[#10243D]">Typische Anwendung</dt>
                      <dd className="mt-0.5 text-[#5E6B78]">{product.typicalUseCase}</dd>
                    </div>
                  </dl>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProduct(product)}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#183B61]/25 bg-[#F4F6F8] px-4 py-2.5 text-sm font-semibold text-[#10243D] transition hover:bg-[#183B61] hover:text-white"
                >
                  <span>Details ansehen</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </article>
            );
          })}
        </div>
      </section>

      {/* KiKA-Wissensbibliothek Vorschau */}
      <section aria-labelledby="kika-heading" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#B85300]">
              KiKA-Wissensbibliothek
            </p>
            <h2 id="kika-heading" className="mt-1 text-2xl font-bold text-[#10243D]">
              Aktuelle KiKA-Lerneinheiten ({KNOWLEDGE_MODULES.length})
            </h2>
            <p className="mt-1 text-sm text-[#5E6B78]">
              Kompakte Nachschlagewerke mit Praxisbeispielen, kopierbaren Prompts, Übungen und Kurz-Checks.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('library')}
            className="inline-flex items-center gap-2 self-start rounded-xl bg-[#10243D] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#183B61]"
          >
            <Library className="h-4 w-4" aria-hidden="true" />
            <span>Alle Module in der Wissensbibliothek öffnen</span>
          </button>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {KNOWLEDGE_MODULES.map((mod) => (
            <button
              key={mod.id}
              type="button"
              onClick={() => onOpenLibraryModule(mod.id)}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-xs transition hover:-translate-y-0.5 hover:border-[#FF7900] hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                  <span className="rounded-full bg-[#10243D] px-2.5 py-0.5 text-white">
                    {mod.id}
                  </span>
                  <span className="text-[#B85300]">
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
                <span>Lerneinheit öffnen</span>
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
                Dein Lernpfad in der Digital Fitness Arena
              </h2>
              <p className="text-sm text-[#5E6B78]">
                Entdecken. Vergleichen. Verstehen. Anwenden.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('labs')}
              className="inline-flex items-center gap-2 self-start rounded-lg bg-[#10243D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#183B61]"
            >
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              <span>Direkt ins Praxislabor</span>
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
      />
    </div>
  );
}
