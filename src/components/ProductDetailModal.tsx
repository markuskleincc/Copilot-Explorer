import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  Info,
  X,
} from 'lucide-react';
import { useEffect } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import type { AppSection, CatalogToolId, ProductInfo } from '../types/domain';

interface ProductDetailModalProps {
  product: ProductInfo | null;
  onClose: () => void;
  onNavigate: (section: AppSection) => void;
  onCompareTools?: (tools: CatalogToolId[]) => void;
  onOpenLibraryModule?: (moduleId: string) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onNavigate,
  onCompareTools,
  onOpenLibraryModule,
}: ProductDetailModalProps) {
  const { t } = useLanguage();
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

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#10243D]/70 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <span className="inline-block rounded-full bg-[#183B61]/10 px-3 py-1 text-xs font-semibold text-[#183B61]">
              {product.statusBadge}
            </span>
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

        <div className="mt-6 space-y-6 text-sm text-[#172B45]">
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
                Lizenz & Kosten-Einordnung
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
                Passendes KiKA-Modul ({product.relatedLibraryId})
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
