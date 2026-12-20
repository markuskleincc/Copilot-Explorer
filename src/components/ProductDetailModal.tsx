import {
  AlertCircle,
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  Info,
  Layers,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  buildMicrosoftLearnSearchUrl,
  getLearnEntriesForTool,
} from '../data/microsoftLearnCatalog';
import { PRODUCT_MAP } from '../data/products';
import { useLanguage } from '../i18n/LanguageContext';
import type { AppSection, CatalogToolId, ProductInfo } from '../types/domain';

type ModalTab = 'overview' | 'usage' | 'permissions' | 'synergies';

interface ProductDetailModalProps {
  product: ProductInfo | null;
  onClose: () => void;
  onNavigate: (section: AppSection) => void;
  onCompareTools?: (tools: CatalogToolId[]) => void;
  onOpenLibraryModule?: (moduleId: string) => void;
  onSelectProduct?: (product: ProductInfo) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onNavigate,
  onCompareTools,
  onOpenLibraryModule,
  onSelectProduct,
}: ProductDetailModalProps) {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<ModalTab>('overview');

  useEffect(() => {
    setActiveTab('overview');
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) {
    return null;
  }

  const deepDive = product.deepDive;
  const learnEntries = getLearnEntriesForTool(product.id);
  const tabs: { id: ModalTab; label: string; icon: typeof Info }[] = [
    { id: 'overview', label: 'Überblick', icon: Info },
    { id: 'usage', label: 'Nutzung & Start', icon: CalendarClock },
    { id: 'permissions', label: 'Rollen & Rechte', icon: Users },
    { id: 'synergies', label: 'Zusammenspiel', icon: Layers },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#10243D]/70 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-block rounded-full bg-[#183B61]/10 px-3 py-1 text-xs font-semibold text-[#183B61]">
                {product.statusBadge}
              </span>
              {deepDive && (
                <span className="inline-block rounded-full border border-[#FF7900]/40 bg-[#FF7900]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#10243D]">
                  Praxis-Leitfaden verfügbar
                </span>
              )}
            </div>
            <h2
              id="product-modal-title"
              className="mt-2 text-2xl font-bold text-[#10243D]"
            >
              {product.name}
            </h2>
            <p className="text-sm text-[#5E6B78]">{product.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Detailansicht schließen"
            className="rounded-lg p-2 text-[#5E6B78] hover:bg-slate-100 hover:text-[#10243D]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {deepDive && (
          <div
            role="tablist"
            aria-label="Detailansicht-Bereiche"
            className="mt-5 flex flex-wrap gap-1.5 border-b border-slate-200 pb-3"
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition ${
                    isSelected
                      ? 'bg-[#10243D] text-white'
                      : 'bg-[#F4F6F8] text-[#5E6B78] hover:bg-slate-200 hover:text-[#10243D]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        )}

        <div className="mt-6 space-y-6 text-sm text-[#172B45]">
          {(!deepDive || activeTab === 'overview') && (
            <>
              <div>
                <h3 className="font-semibold text-[#10243D]">Hauptzweck</h3>
                <p className="mt-1 leading-relaxed text-[#5E6B78]">
                  {product.primaryPurpose}
                </p>
              </div>

              <div className="rounded-xl border border-[#FF7900]/30 bg-[#FF7900]/[0.06] p-4">
                <h3 className="font-semibold text-[#10243D]">Was kann dieses Werkzeug besser?</h3>
                <p className="mt-1 leading-relaxed text-[#172B45]">
                  {product.whatItDoesBetter}
                </p>
              </div>

              {product.transitionNote && (
                <div className="flex gap-3 rounded-xl border border-[#183B61]/20 bg-[#F4F6F8] p-4">
                  <Info className="h-5 w-5 shrink-0 text-[#183B61]" aria-hidden="true" />
                  <p className="text-[#172B45]">{product.transitionNote}</p>
                </div>
              )}

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <h3 className="font-semibold text-[#10243D]">Wichtigste Stärken</h3>
                  <ul className="mt-2 space-y-2">
                    {product.keyStrengths.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold text-[#10243D]">Bekannte Einschränkungen</h3>
                  <ul className="mt-2 space-y-2">
                    {product.knownLimitations.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <AlertCircle
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#B85300]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-[#10243D]">Voraussetzungen</h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-[#5E6B78]">
                  {product.prerequisites.map((req) => (
                    <li key={req}>{req}</li>
                  ))}
                </ul>
              </div>

              {product.licenseSummary && (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
                  <h3 className="font-semibold text-emerald-950">
                    Lizenz &amp; Kosten-Einordnung
                  </h3>
                  <p className="mt-1 leading-relaxed text-emerald-900">
                    {product.licenseSummary}
                  </p>
                </div>
              )}

              {product.whenNotToUse && (
                <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-4">
                  <h3 className="font-semibold text-amber-950">
                    Wann ausdrücklich NICHT einsetzen?
                  </h3>
                  <p className="mt-1 leading-relaxed text-amber-900">
                    {product.whenNotToUse}
                  </p>
                </div>
              )}

              {learnEntries.length > 0 && (
                <div className="rounded-xl border border-teal-200 bg-teal-50/60 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="flex items-center gap-1.5 font-semibold text-teal-950">
                      <GraduationCap className="h-4 w-4 text-teal-800" aria-hidden="true" />
                      Direkte Microsoft Learn &amp; Support-Treffer ({learnEntries.length})
                    </h3>
                    <a
                      href={buildMicrosoftLearnSearchUrl(product.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-teal-900 underline decoration-teal-500 underline-offset-4 hover:text-teal-950"
                    >
                      <span>Mehr auf Learn suchen</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                  <ul className="mt-3 space-y-2">
                    {learnEntries.map((entry) => (
                      <li key={entry.id}>
                        <a
                          href={entry.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-start justify-between gap-3 rounded-lg border border-teal-200/70 bg-white px-3 py-2 text-xs transition hover:border-teal-400"
                        >
                          <div>
                            <span className="block font-bold text-[#10243D]">
                              {entry.title}
                            </span>
                            <span className="mt-0.5 block text-[11px] text-[#5E6B78]">
                              {entry.summary}
                            </span>
                          </div>
                          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-teal-50 px-2 py-0.5 text-[10px] font-bold text-teal-900">
                            {entry.kind}
                            <ExternalLink className="h-2.5 w-2.5" aria-hidden="true" />
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {deepDive && (
                <button
                  type="button"
                  onClick={() => setActiveTab('usage')}
                  className="inline-flex w-full items-center justify-between rounded-xl border border-[#183B61]/25 bg-[#F4F6F8] px-4 py-3 text-left text-xs font-semibold text-[#10243D] transition hover:border-[#FF7900] hover:bg-white"
                >
                  <span>Weiter zu Klickpfad, Vorbereitung &amp; Schritt-für-Schritt-Anleitung</span>
                  <ArrowRight className="h-4 w-4 text-[#B85300]" aria-hidden="true" />
                </button>
              )}
            </>
          )}

          {deepDive && activeTab === 'usage' && (
            <>
              <div className="rounded-xl border border-[#183B61]/20 bg-[#F4F6F8] p-4">
                <h3 className="font-semibold text-[#10243D]">Wo finde ich es? (Klickpfad)</h3>
                <p className="mt-1 leading-relaxed text-[#172B45]">
                  {deepDive.accessPath}
                </p>
              </div>

              <div
                className={`rounded-xl border p-4 ${
                  deepDive.canStartLive.allowed
                    ? 'border-emerald-200 bg-emerald-50/70'
                    : 'border-amber-200 bg-amber-50/70'
                }`}
              >
                <h3 className="font-semibold text-[#10243D]">
                  Live im laufenden Termin starten?
                </h3>
                <p className="mt-1 leading-relaxed text-[#172B45]">
                  {deepDive.canStartLive.summary}
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-[#10243D]">Was solltest du vorher vorbereiten?</h3>
                <ul className="mt-2 space-y-2">
                  {deepDive.beforeYouStart.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#183B61]"
                        aria-hidden="true"
                      />
                      <span className="text-[#5E6B78]">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-[#10243D]">So benutzt du es Schritt für Schritt</h3>
                <ol className="mt-3 space-y-3">
                  {deepDive.howToUseSteps.map((step) => (
                    <li
                      key={step.title}
                      className="rounded-xl border border-slate-200 bg-white p-4"
                    >
                      <span className="block font-bold text-[#10243D]">{step.title}</span>
                      <p className="mt-1 leading-relaxed text-[#5E6B78]">{step.detail}</p>
                    </li>
                  ))}
                </ol>
              </div>

              {deepDive.supportedScenariosNote && (
                <div className="flex gap-3 rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-xs text-amber-950">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#B85300]" aria-hidden="true" />
                  <p className="leading-relaxed">{deepDive.supportedScenariosNote}</p>
                </div>
              )}
            </>
          )}

          {deepDive && activeTab === 'permissions' && (
            <>
              <div className="rounded-xl border border-[#183B61]/20 bg-[#F4F6F8] p-4">
                <h3 className="font-semibold text-[#10243D]">Wer darf es einschalten &amp; nutzen?</h3>
                <p className="mt-1 leading-relaxed text-[#172B45]">{deepDive.whoCanUse}</p>
              </div>

              <div className="space-y-3">
                <h3 className="font-semibold text-[#10243D]">Rollen im Überblick</h3>
                {deepDive.roleBreakdown.map((item) => (
                  <div
                    key={item.role}
                    className="rounded-xl border border-slate-200 bg-white p-4"
                  >
                    <span className="block font-bold text-[#10243D]">{item.role}</span>
                    <p className="mt-1 leading-relaxed text-[#5E6B78]">{item.canDo}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-slate-200 bg-[#F4F6F8] p-4">
                <h3 className="flex items-center gap-1.5 font-semibold text-[#10243D]">
                  <ShieldCheck className="h-4 w-4 text-[#183B61]" aria-hidden="true" />
                  Was muss die IT / Admin freigeben?
                </h3>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[#5E6B78]">
                  {deepDive.adminRequirements.map((req) => (
                    <li key={req}>{req}</li>
                  ))}
                </ul>
              </div>
            </>
          )}

          {deepDive && activeTab === 'synergies' && (
            <>
              <div className="rounded-xl border border-[#183B61]/20 bg-[#F4F6F8] p-4">
                <h3 className="font-semibold text-[#10243D]">Unabhängig nutzbar?</h3>
                <p className="mt-1 leading-relaxed text-[#172B45]">
                  {deepDive.worksStandalone}
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-[#10243D]">Starke Kombinationen &amp; Synergien</h3>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {deepDive.synergies.map((syn) => {
                    const targetProduct = PRODUCT_MAP[syn.toolId];
                    const canOpen = Boolean(onSelectProduct && targetProduct);
                    return (
                      <div
                        key={syn.toolId}
                        className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4"
                      >
                        <div>
                          <span className="block font-bold text-[#10243D]">{syn.name}</span>
                          <p className="mt-1 text-xs leading-relaxed text-[#5E6B78]">
                            {syn.howTheyConnect}
                          </p>
                        </div>
                        {canOpen && (
                          <button
                            type="button"
                            onClick={() => onSelectProduct!(targetProduct)}
                            className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#183B61] underline decoration-[#FF7900] underline-offset-4 hover:text-[#10243D]"
                          >
                            <span>Zu {syn.name}</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-xl border border-[#FF7900]/30 bg-[#FF7900]/[0.06] p-4">
                <h3 className="font-semibold text-[#10243D]">Klare Abgrenzung</h3>
                <p className="mt-1 leading-relaxed text-[#172B45]">
                  {deepDive.boundaryNote}
                </p>
              </div>

              {deepDive.deepDiveNote && (
                <p className="text-[11px] text-[#5E6B78]">{deepDive.deepDiveNote}</p>
              )}
            </>
          )}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={product.officialDocUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#183B61] underline decoration-[#FF7900] decoration-2 underline-offset-4 hover:text-[#10243D]"
            >
              <span>Offizielle Microsoft-Dokumentation</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>

            {product.freeTrainingUrl && (
              <a
                href={product.freeTrainingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-900 border border-emerald-200 hover:bg-emerald-100"
              >
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                <span>{product.freeTrainingTitle ?? 'Kostenlose Microsoft Learn Schulung'}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {product.relatedLibraryId && onOpenLibraryModule && (
              <button
                type="button"
                onClick={() => {
                  const modId = product.relatedLibraryId!;
                  onClose();
                  onOpenLibraryModule(modId);
                }}
                className="rounded-lg border border-[#183B61]/30 bg-[#F4F6F8] px-4 py-2 text-sm font-semibold text-[#183B61] hover:bg-slate-200"
              >
                Passendes KiKA-Modul öffnen
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                if (onCompareTools) {
                  onClose();
                  onCompareTools([
                    product.id,
                    product.id === 'projects' ? 'workspaces' : 'projects',
                  ]);
                } else {
                  onClose();
                  onNavigate('compare');
                }
              }}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-[#10243D] hover:bg-slate-50"
            >
              {t.finder.compareBtn}
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onNavigate('finder');
              }}
              className="rounded-lg bg-[#FF7900] px-4 py-2 text-sm font-bold text-[#10243D] hover:bg-[#e56d00]"
            >
              {t.hero.ctaFinder}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
