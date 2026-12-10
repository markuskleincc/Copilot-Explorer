import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Compass,
  GitCompare,
  GraduationCap,
  HelpCircle,
  Home,
  Library,
  Menu,
  ShieldCheck,
  Wand2,
  X,
} from 'lucide-react';
import { useState } from 'react';
import type { AppSection, FreshnessEvaluation } from '../types/domain';

interface NavbarProps {
  activeSection: AppSection;
  onNavigate: (section: AppSection) => void;
  freshness: FreshnessEvaluation;
}

const NAV_ITEMS: { id: AppSection; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Start', icon: Home },
  { id: 'finder', label: 'Werkzeugfinder', icon: Compass },
  { id: 'compare', label: 'Vergleich', icon: GitCompare },
  { id: 'library', label: 'Wissensbibliothek', icon: Library },
  { id: 'workbench', label: 'Prompt-Baukasten', icon: Wand2 },
  { id: 'labs', label: 'Praxislabor', icon: GraduationCap },
  { id: 'quiz', label: 'Wissenscheck', icon: HelpCircle },
  { id: 'governance', label: 'Quellen & Stand', icon: BookOpen },
];

export function Navbar({ activeSection, onNavigate, freshness }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const badgeStyle =
    freshness.level === 'GREEN'
      ? 'bg-emerald-900/60 text-emerald-100 border-emerald-400/50'
      : freshness.level === 'YELLOW'
        ? 'bg-amber-900/60 text-amber-100 border-amber-400/50'
        : freshness.level === 'RED'
          ? 'bg-red-900/60 text-red-100 border-red-400/50'
          : 'bg-[#183B61] text-slate-100 border-slate-400/40';

  const handleSelect = (section: AppSection) => {
    onNavigate(section);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#10243D] text-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="flex items-center gap-3 rounded-lg text-left transition hover:opacity-90"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FF7900] text-[#10243D] font-extrabold tracking-tight">
            CE
          </span>
          <span>
            <span className="block text-sm font-bold tracking-wider uppercase text-white">
              Copilot Explorer
            </span>
            <span className="block text-xs text-slate-300">Digital Fitness Arena</span>
          </span>
        </button>

        <nav aria-label="Hauptnavigation" className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition ${
                  isActive
                    ? 'bg-[#FF7900] text-[#10243D] font-semibold'
                    : 'text-slate-200 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleSelect('governance')}
            className={`hidden sm:inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition hover:opacity-90 ${badgeStyle}`}
            title="Zur Aktualitäts- und Quellenübersicht"
          >
            {freshness.level === 'GREEN' ? (
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            ) : freshness.level === 'UNVERIFIED' ? (
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{freshness.headline}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'Menü schließen' : 'Menü öffnen'}
            className="inline-flex items-center justify-center rounded-lg p-2 text-slate-200 hover:bg-white/10 hover:text-white lg:hidden"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile Navigation"
          className="border-t border-white/10 bg-[#10243D] px-4 py-3 lg:hidden"
        >
          <div className="grid gap-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition ${
                    isActive
                      ? 'bg-[#FF7900] text-[#10243D] font-semibold'
                      : 'text-slate-200 hover:bg-white/10'
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
