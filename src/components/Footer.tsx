import { ShieldCheck } from 'lucide-react';
import { VERSION_METADATA } from '../data/version';
import { useLanguage } from '../i18n/LanguageContext';
import { formatGermanDate } from '../logic/freshnessEngine';
import type { AppSection } from '../types/domain';

interface FooterProps {
  onNavigate: (section: AppSection) => void;
  onOpenEditorial?: () => void;
}

export function Footer({ onNavigate, onOpenEditorial }: FooterProps) {
  const { t } = useLanguage();
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white text-[#5E6B78]">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="space-y-1 text-sm">
          <p className="font-semibold text-[#172B45]">
            COPILOT EXPLORER · Entdecken. Vergleichen. Verstehen. Anwenden. · Designed by Markus Klein
          </p>
          <p>
            {t.footer.versionLabel} {VERSION_METADATA.version} · {t.footer.baselineLabel}:{' '}
            {formatGermanDate(VERSION_METADATA.baselineDate)} · {t.footer.nextReviewLabel}:{' '}
            {formatGermanDate(VERSION_METADATA.nextReviewDate)}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F6F8] px-3 py-1.5 text-[#172B45]">
            <ShieldCheck className="h-4 w-4 text-[#183B61]" aria-hidden="true" />
            {t.footer.privacyBadge}
          </span>
          <button
            type="button"
            onClick={() => onNavigate('governance')}
            className="font-semibold text-[#183B61] underline decoration-[#FF7900] decoration-2 underline-offset-4 hover:text-[#10243D]"
          >
            {t.footer.sourcesLink}
          </button>
          {onOpenEditorial && (
            <button
              type="button"
              onClick={onOpenEditorial}
              className="rounded-lg border border-[#183B61]/25 bg-[#F4F6F8] px-3 py-1.5 font-semibold text-[#10243D] transition hover:border-[#FF7900] hover:bg-white"
            >
              Pflegebereich (Demo)
            </button>
          )}
        </div>
      </div>
    </footer>
  );
}
