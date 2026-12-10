import React, { useEffect } from 'react';
import { X, Clock, ShieldCheck, ArrowUpRight, Check } from 'lucide-react';
import { CHECKOUT_URL, type CategoryCard } from '../data/ebookData';
import { trackInitiateCheckout } from '../utils/metaPixel';

interface RecipePreviewModalProps {
  category: CategoryCard | null;
  onClose: () => void;
}

export const RecipePreviewModal: React.FC<RecipePreviewModalProps> = ({
  category,
  onClose,
}) => {
  useEffect(() => {
    if (!category) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [category, onClose]);

  if (!category) return null;

  const { sample } = category;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="recipe-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-outline-variant/30 bg-surface p-7 shadow-2xl md:p-9"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-outline-variant/25 pb-5">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-tertiary uppercase">
              Amostra · {category.name} ({category.count})
            </p>
            <h3
              id="recipe-modal-title"
              className="mt-1.5 font-display text-3xl leading-tight text-primary"
            >
              {sample.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar prévia da receita"
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-outline-variant/30 text-on-surface-variant transition-colors hover:bg-surface-container hover:text-primary focus-visible:outline-2 focus-visible:outline-primary"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-on-surface-variant">
          <span className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            <span className="tabular-nums">Preparo: {sample.prepTime}</span>
          </span>
          <span aria-hidden="true">·</span>
          <span>Indicado para: {sample.skinType}</span>
        </div>

        <div className="mt-6 space-y-6">
          <div>
            <h4 className="font-display text-xl text-primary">Ingredientes</h4>
            <ul className="mt-3 space-y-2 text-sm text-on-surface-variant">
              {sample.ingredients.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-secondary"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-xl text-primary">Modo de preparo</h4>
            <ol className="mt-3 space-y-2.5 text-sm text-on-surface-variant">
              {sample.steps.map((step, idx) => (
                <li key={step} className="flex gap-3">
                  <span className="font-display text-base font-semibold text-primary tabular-nums">
                    0{idx + 1}.
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-2xl bg-surface-container p-4 text-xs leading-relaxed text-on-surface-variant">
            <p className="flex items-center gap-2 font-semibold text-primary">
              <ShieldCheck className="h-4 w-4 shrink-0 text-tertiary" aria-hidden="true" />
              Nota de Segurança
            </p>
            <p className="mt-1.5">{sample.safetyTip}</p>
          </div>
        </div>

        <div className="mt-7 flex flex-col gap-3 border-t border-outline-variant/25 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-on-surface-variant">
            Veja esta e mais 49 receitas completas no guia.
          </p>
          <a
            href={CHECKOUT_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={trackInitiateCheckout}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-tertiary px-6 py-3 text-xs font-semibold tracking-[0.12em] text-on-tertiary shadow-md shadow-tertiary/20 transition-transform duration-150 hover:scale-[1.02] active:scale-95 whitespace-nowrap shrink-0"
          >
            <span>ACESSAR AS 50 RECEITAS</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
};
