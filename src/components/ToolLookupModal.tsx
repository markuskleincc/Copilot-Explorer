import { ArrowRight, Search, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { PRODUCTS } from '../data/products';
import type { ProductInfo } from '../types/domain';

interface ToolLookupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: ProductInfo) => void;
}

export function ToolLookupModal({
  isOpen,
  onClose,
  onSelectProduct,
}: ToolLookupModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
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

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS;
    return PRODUCTS.filter((p) => {
      const haystack = [
        p.name,
        p.subtitle,
        p.shortDescription,
        p.primaryPurpose,
        p.whatItDoesBetter,
        p.typicalUseCase,
        p.licenseSummary ?? '',
        p.whenNotToUse ?? '',
        ...p.keyStrengths,
        ...p.knownLimitations,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#10243D]/70 p-4 pt-16 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tool-lookup-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[80vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-200 bg-[#10243D] px-5 py-4 text-white">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#FF7900]">
              Werkzeug-Lexikon ({PRODUCTS.length} Werkzeuge)
            </p>
            <h2 id="tool-lookup-title" className="text-base font-extrabold">
              Copilot-Werkzeug direkt nachschlagen
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Werkzeug-Suche schließen"
            className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="border-b border-slate-200 bg-[#F4F6F8] p-4">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#5E6B78]"
              aria-hidden="true"
            />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="z. B. Copilot Pages, Agent Builder, Loop, Researcher, Credits..."
              aria-label="Copilot-Werkzeug suchen"
              className="w-full rounded-xl border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-[#172B45] placeholder:text-[#5E6B78]"
            />
          </div>
        </div>

        <div className="flex-1 space-y-2 overflow-y-auto p-4">
          {matches.length === 0 ? (
            <p className="rounded-xl border border-dashed border-slate-300 p-6 text-center text-sm text-[#5E6B78]">
              Kein passendes Copilot-Werkzeug gefunden.
            </p>
          ) : (
            matches.map((product) => (
              <button
                key={product.id}
                type="button"
                onClick={() => {
                  onClose();
                  onSelectProduct(product);
                }}
                className="flex w-full items-start justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 text-left transition hover:border-[#FF7900] hover:bg-[#F4F6F8]"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-bold text-[#10243D]">
                      {product.name}
                    </span>
                    <span className="rounded-full bg-[#183B61]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#183B61]">
                      {product.statusBadge}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#5E6B78]">
                    {product.shortDescription}
                  </p>
                </div>
                <ArrowRight
                  className="mt-1 h-4 w-4 shrink-0 text-[#B85300]"
                  aria-hidden="true"
                />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
