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
  Search,
  ShieldCheck,
  Wand2,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { trackEvent } from './ClarityAnalytics';
import { useLanguage } from '../i18n/LanguageContext';
import type { AppLanguage } from '../i18n/translations';
import type { AppSection, FreshnessEvaluation } from '../types/domain';

interface NavbarProps {
  activeSection: AppSection;
  onNavigate: (section: AppSection) => void;
  freshness: FreshnessEvaluation;
  onOpenToolLookup?: () => void;
}

const LANG_OPTIONS: { id: AppLanguage; label: string }[] = [
  { id: 'de', label: 'DE' },
  { id: 'en', label: 'EN' },
  { id: 'fr', label: 'FR' },
];

export function Navbar({
  activeSection,
  onNavigate,
  freshness,
  onOpenToolLookup,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  const navItems: {
    id: AppSection;
    label: string;
    icon: typeof Home;
    title?: string;
  }[] = [
    { id: 'home', label: t.nav.home, icon: Home },
    { id: 'finder', label: t.nav.finder, icon: Compass },
    { id: 'compare', label: t.nav.compare, icon: GitCompare },
    {
      id: 'library',
      label: t.nav.library,
      icon: Library,
      title: 'KiKA-Lernmodule mit Übungen und Wissenschecks',
    },
    {
      id: 'workbench',
      label: t.nav.workbench,
      icon: Wand2,
      title: 'Kopierbare Profi-Prompts für Chat & Agenten',
    },
    { id: 'labs', label: t.nav.labs, icon: GraduationCap },
    { id: 'quiz', label: t.nav.quiz, icon: HelpCircle },
    { id: 'governance', label: t.nav.governance, icon: BookOpen },
  ];

  const badgeStyle =
    freshness.level === 'GREEN'
      ? 'bg-emerald-900/60 text-emerald-100 border-emerald-400/50'
      : freshness.level === 'YELLOW'
        ? 'bg-amber-900/60 text-amber-100 border-amber-400/50'
        : freshness.level === 'RED'
          ? 'bg-red-900/60 text-red-100 border-red-400/50'
          : 'bg-[#183B61] text-slate-100 border-slate-400/40';

  const handleSelect = (section: AppSection) => {
    if (section === 'workbench' || section === 'library') {
      trackEvent('nav_label_click', {
        label: section === 'workbench' ? t.nav.workbench : t.nav.library,
      });
    }
    onNavigate(section);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#10243D] text-white shadow-sm">
      <div className="mx-auto flex w-full max-w-[1600px] items-center justify-between gap-2 px-4 py-3 sm:px-6 lg:px-8 xl:gap-4">
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="flex shrink-0 items-center gap-2.5 rounded-lg text-left transition hover:opacity-90 xl:gap-3"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FF7900] text-[#10243D] font-extrabold tracking-tight">
            CE
          </span>
          <span>
            <span className="block whitespace-nowrap text-sm font-bold tracking-wider uppercase text-white">
              Copilot Explorer
            </span>
            <span className="hidden whitespace-nowrap text-xs text-slate-300 sm:block">
              Digital Fitness Arena
            </span>
          </span>
        </button>

        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          {onOpenToolLookup && (
            <button
              type="button"
              onClick={onOpenToolLookup}
              aria-label="Globale Suche öffnen"
              title="In allen Inhalten suchen (Strg+K)"
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-white/20 bg-white/10 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition hover:border-[#FF7900]/70 hover:bg-white/15 hover:text-white sm:min-w-[175px] sm:justify-between"
            >
              <span className="inline-flex items-center gap-1.5">
                <Search className="h-3.5 w-3.5 shrink-0 text-[#FF7900]" aria-hidden="true" />
                <span className="hidden sm:inline">Suchen…</span>
              </span>
              <kbd className="hidden rounded border border-white/20 bg-white/10 px-1.5 py-0.5 font-sans text-[10px] font-semibold text-slate-200 sm:inline">
                Strg+K
              </kbd>
            </button>
          )}

          <div
            className="inline-flex items-center rounded-lg border border-white/15 bg-white/5 p-0.5"
            role="group"
            aria-label="Sprache wählen"
          >
            {LANG_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setLanguage(opt.id)}
                aria-pressed={language === opt.id}
                className={`rounded-md px-2 py-1 text-xs font-bold transition ${
                  language === opt.id
                    ? 'bg-[#FF7900] text-[#10243D]'
                    : 'text-slate-200 hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => handleSelect('governance')}
            className={`hidden lg:inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1 text-xs font-medium transition hover:opacity-90 ${badgeStyle}`}
            title={t.nav.governance}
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
            aria-controls="main-nav-drawer"
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="inline-flex shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 p-2 text-slate-200 transition hover:bg-white/15 hover:text-white"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="main-nav-drawer"
          aria-label="Hauptnavigation"
          className="border-t border-white/10 bg-[#10243D] px-4 py-3 shadow-lg sm:px-6 lg:px-8"
        >
          <div className="mx-auto grid w-full max-w-[1600px] gap-1 sm:grid-cols-2 lg:grid-cols-4">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  title={item.title}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition ${
                    isActive
                      ? 'bg-[#FF7900] text-[#10243D] font-semibold'
                      : 'text-slate-200 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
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
