import {
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  Info,
  ShieldAlert,
} from 'lucide-react';
import { useState } from 'react';
import { ContentGovernanceSection } from './ContentGovernanceSection';
import { EditorialStudio } from './EditorialStudio';
import { useLiveSources } from '../logic/useLiveContent';
import { VERSION_METADATA } from '../data/version';
import { useLanguage } from '../i18n/LanguageContext';
import { formatGermanDate } from '../logic/freshnessEngine';
import type { FreshnessEvaluation, SourceCategory } from '../types/domain';

interface GovernanceViewProps {
  freshness: FreshnessEvaluation;
  openEditorialInitially?: boolean;
  initialEditorialArea?: 'recipes' | 'labs' | 'tools' | 'quiz' | 'sources';
}

export function GovernanceView({
  freshness,
  openEditorialInitially = false,
  initialEditorialArea = 'recipes',
}: GovernanceViewProps) {
  const { t } = useLanguage();
  const SOURCES = useLiveSources();
  const [categoryFilter, setCategoryFilter] = useState<SourceCategory | 'alle'>('alle');

  const filteredSources =
    categoryFilter === 'alle'
      ? SOURCES
      : SOURCES.filter((s) => s.category === categoryFilter);

  const freshnessCardStyle =
    freshness.level === 'GREEN'
      ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
      : freshness.level === 'YELLOW'
        ? 'border-amber-300 bg-amber-50 text-amber-950'
        : freshness.level === 'RED'
          ? 'border-red-300 bg-red-50 text-red-950'
          : 'border-slate-300 bg-white text-[#172B45]';

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6 lg:px-8">
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-[#B85300]">
          {t.governance.eyebrow}
        </p>
        <h1 className="mt-1 text-3xl font-extrabold text-[#10243D]">
          {t.governance.heading}
        </h1>
      </div>

      {/* Pflegebereich (Demo ohne Login) – sofort oben sichtbar */}
      <EditorialStudio
        defaultOpen={openEditorialInitially}
        defaultArea={initialEditorialArea}
      />

      {/* Aktualitäts- & Versionskarte */}
      <section className={`rounded-2xl border p-6 shadow-xs ${freshnessCardStyle}`}>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            {freshness.level === 'GREEN' ? (
              <CheckCircle2 className="mt-1 h-6 w-6 text-emerald-700" aria-hidden="true" />
            ) : freshness.level === 'UNVERIFIED' ? (
              <ShieldAlert className="mt-1 h-6 w-6 text-[#183B61]" aria-hidden="true" />
            ) : (
              <AlertTriangle className="mt-1 h-6 w-6 text-[#B85300]" aria-hidden="true" />
            )}
            <div>
              <h2 className="text-xl font-bold text-[#10243D]">
                Aktualitätsstatus: {freshness.headline}
              </h2>
              <p className="mt-1 text-sm text-[#5E6B78]">{freshness.description}</p>
            </div>
          </div>
          <span className="rounded-full bg-[#10243D] px-3.5 py-1 text-xs font-bold text-white">
            Version {VERSION_METADATA.version}
          </span>
        </div>

        <dl className="mt-6 grid gap-4 border-t border-slate-200 pt-5 text-sm sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <dt className="text-xs font-semibold uppercase text-[#5E6B78]">
              Fachlicher Ausgangsstand
            </dt>
            <dd className="mt-1 font-bold text-[#10243D]">
              {formatGermanDate(VERSION_METADATA.baselineDate)}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase text-[#5E6B78]">
              Status
            </dt>
            <dd className="mt-1 font-bold text-[#10243D]">
              {VERSION_METADATA.statusLabel}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase text-[#5E6B78]">
              Letzte fachliche Prüfung
            </dt>
            <dd className="mt-1 font-bold text-[#10243D]">
              {formatGermanDate(VERSION_METADATA.lastReviewedDate)}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase text-[#5E6B78]">
              Nächste geplante Prüfung
            </dt>
            <dd className="mt-1 font-bold text-[#10243D]">
              {formatGermanDate(VERSION_METADATA.nextReviewDate)}
            </dd>
          </div>
        </dl>
      </section>

      {/* Content-Betrieb */}
      <ContentGovernanceSection />

      {/* Produktstand-Einordnung */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="flex items-center gap-2 text-lg font-bold text-[#10243D]">
          <Info className="h-5 w-5 text-[#183B61]" aria-hidden="true" />
          Einordnung aktueller Produktentwicklungen
        </h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl bg-[#F4F6F8] p-4 text-sm">
            <h3 className="font-bold text-[#10243D]">
              Übergang von Notizbüchern zu Workspaces
            </h3>
            <p className="mt-1 text-[#5E6B78]">
              Microsoft entwickelt Copilot-Notizbücher zu Copilot Workspaces weiter. Bestehende Inhalte und Freigaben bleiben laut Microsoft-Dokumentation erhalten; der genaue Zeitpunkt hängt vom Tenant-Rollout ab.
            </p>
          </div>
          <div className="rounded-xl bg-[#F4F6F8] p-4 text-sm">
            <h3 className="font-bold text-[#10243D]">
              Umgang mit unbestätigten Nutzerberichten
            </h3>
            <p className="mt-1 text-[#5E6B78]">
              Einzelne Berichte aus Dezember 2026 zu Einschränkungen beim Start neuer Chats in Copilot-Projekten sind als „Nicht verifiziert“ markiert und werden ohne offizielle Bestätigung nicht als allgemeiner Softwarefehler dargestellt.
            </p>
          </div>
        </div>
      </section>

      {/* Quellenverzeichnis */}
      <section>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold text-[#10243D]">Quellenverzeichnis</h2>
          <div className="flex flex-wrap gap-2">
            {(
              [
                ['alle', 'Alle'],
                ['offiziell', 'Offiziell'],
                ['rollout', 'Rollout'],
                ['nutzerbericht', 'Nutzerberichte'],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() => setCategoryFilter(value)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                  categoryFilter === value
                    ? 'bg-[#FF7900] text-[#10243D]'
                    : 'bg-white text-[#5E6B78] border border-slate-200'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {filteredSources.map((source) => (
            <article
              key={source.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-[#183B61]">{source.publisher}</span>
                  <span className="rounded-full bg-[#F4F6F8] px-2.5 py-0.5 font-semibold text-[#10243D]">
                    {source.status}
                  </span>
                </div>
                <h3 className="mt-2 font-bold text-[#10243D]">{source.title}</h3>
                <p className="mt-1 text-sm text-[#5E6B78]">{source.summary}</p>
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-[#5E6B78]">
                <span>Stand: {formatGermanDate(source.sourceDate)}</span>
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#183B61] underline decoration-[#FF7900] underline-offset-4 hover:text-[#10243D]"
                >
                  <span>Quelle öffnen</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
