import { useState } from 'react';
import {
  Calculator,
  Check,
  ClipboardList,
  Coffee,
  Minus,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { MenuItem, formatEuro } from '../data/menu';

export interface OrderLine {
  item: MenuItem;
  quantity: number;
}

interface OrderCalculatorProps {
  lines: OrderLine[];
  totalCount: number;
  totalCents: number;
  onIncrement: (id: string) => void;
  onDecrement: (id: string) => void;
  onRemove: (id: string) => void;
  onReset: () => void;
}

export function OrderCalculator({
  lines,
  totalCount,
  totalCents,
  onIncrement,
  onDecrement,
  onRemove,
  onReset,
}: OrderCalculatorProps) {
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'empty'>('idle');

  const handleCopySummary = async () => {
    if (lines.length === 0) {
      setCopyState('empty');
      window.setTimeout(() => setCopyState('idle'), 2200);
      return;
    }

    const formattedLines = lines
      .map(
        ({ item, quantity }) =>
          `• ${quantity}× ${item.name} (${formatEuro(item.priceCents * quantity)})`
      )
      .join('\n');

    const summaryText = [
      'Objednávka – Sviatočné Dobroty & Punč (Stánok č. 19 na kruhu)',
      '--------------------------------------------------',
      formattedLines,
      '--------------------------------------------------',
      `Počet položiek: ${totalCount} ks`,
      `Spolu na úhradu: ${formatEuro(totalCents)}`,
    ].join('\n');

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(summaryText);
      } else {
        throw new Error('Clipboard API unavailable');
      }
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = summaryText;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    setCopyState('copied');
    window.setTimeout(() => setCopyState('idle'), 2500);
  };

  return (
    <aside
      id="kalkulacka"
      aria-label="Kalkulačka objednávky"
      className="rounded-2xl bg-white border border-[#eadcc8] shadow-[0_12px_32px_rgba(74,8,26,0.09)] overflow-hidden lg:sticky lg:top-6"
    >
      {/* Header */}
      <div className="bg-[#4b071a] px-4 sm:px-5 py-3.5 sm:py-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="shrink-0 text-[#eab338]">
            <Calculator className="w-5 h-5" aria-hidden="true" />
          </div>
          <h2 className="font-serif text-[17px] font-bold text-white leading-tight">
            Kalkulačka
            <br />
            objednávky
          </h2>
        </div>

        <button
          type="button"
          onClick={() => {
            onReset();
            setCopyState('idle');
          }}
          aria-label="Vynulovať objednávku"
          className="inline-flex flex-col items-center justify-center rounded-xl bg-[#61152a] border border-[#7c273e] min-h-[44px] px-3.5 py-1.5 text-[11px] font-semibold text-[#f8e7ea] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#751b34] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#eab338] cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5 mb-0.5" aria-hidden="true" />
          <span>Vynulovať</span>
        </button>
      </div>

      {/* Body */}
      <div className="p-4 sm:p-5">
        {lines.length === 0 ? (
          <div className="py-6 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#f5ede1] text-[#8d6166]">
              <Coffee className="w-5 h-5" aria-hidden="true" />
            </div>
            <p className="text-[13.5px] font-medium text-[#705e57]">
              Zatiaľ ste nevybrali žiadne položky.
            </p>
            <p className="mt-1 text-[11.5px] leading-relaxed text-[#9e8e86] max-w-[220px] mx-auto">
              Kliknite na tlačidlo <strong className="font-semibold text-[#705e57]">+ Pridať</strong> pri ľubovoľnej dobrote.
            </p>
          </div>
        ) : (
          <ul className="max-h-[48dvh] lg:max-h-[340px] overflow-y-auto divide-y divide-[#f2e8da] -mx-1 px-1">
            {lines.map(({ item, quantity }) => (
              <li key={item.id} className="py-3 first:pt-1 last:pb-2 flex items-start justify-between gap-2.5">
                <div className="min-w-0 flex-1">
                  <p className="text-[13.5px] font-semibold text-[#4a081a] leading-snug">
                    {item.name}
                  </p>
                  <p className="text-[11.5px] text-[#8a7870] tabular-nums mt-0.5">
                    {formatEuro(item.priceCents)} / ks
                  </p>
                </div>

                <div className="flex flex-col items-end gap-1.5 shrink-0">
                  <span className="font-serif text-sm font-bold text-[#4f081b] tabular-nums">
                    {formatEuro(item.priceCents * quantity)}
                  </span>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onDecrement(item.id)}
                      aria-label={`Znížiť počet ${item.name}`}
                      className="flex h-10 w-10 sm:h-8 sm:w-8 items-center justify-center rounded-lg border border-[#e5d6c3] bg-[#fbf7ef] text-[#4a081a] transition-colors hover:bg-[#f2e6d5] active:scale-95 cursor-pointer"
                    >
                      <Minus className="w-4 h-4 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
                    </button>
                    <span className="w-6 text-center text-xs font-bold text-[#4a081a] tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => onIncrement(item.id)}
                      aria-label={`Zvýšiť počet ${item.name}`}
                      className="flex h-10 w-10 sm:h-8 sm:w-8 items-center justify-center rounded-lg border border-[#e5d6c3] bg-[#fbf7ef] text-[#4a081a] transition-colors hover:bg-[#f2e6d5] active:scale-95 cursor-pointer"
                    >
                      <Plus className="w-4 h-4 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemove(item.id)}
                      aria-label={`Odstrániť ${item.name}`}
                      className="ml-0.5 flex h-10 w-10 sm:h-8 sm:w-8 items-center justify-center rounded-lg text-[#9e837a] transition-colors hover:bg-[#f9ecee] hover:text-[#7d142b] active:scale-95 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}

        {/* Totals */}
        <div className="mt-4 pt-4 border-t border-dashed border-[#e3d5c1] space-y-2.5">
          <div className="flex items-center justify-between text-[13px]">
            <span className="text-[#6e5c55] font-medium">Počet položiek:</span>
            <span className="font-bold text-[#4a081a] tabular-nums">{totalCount} ks</span>
          </div>

          <div className="flex items-baseline justify-between gap-2">
            <span className="text-[15px] font-bold text-[#4a081a]">Spolu na úhradu:</span>
            <span className="font-serif text-[26px] sm:text-[28px] font-extrabold text-[#4f081b] leading-none tabular-nums">
              {formatEuro(totalCents)}
            </span>
          </div>
        </div>

        {/* Copy Summary CTA */}
        <button
          type="button"
          onClick={handleCopySummary}
          className="mt-5 w-full min-h-[48px] flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-b from-[#e48610] to-[#cc6d06] px-4 py-3 text-[13.5px] font-bold text-white shadow-[0_4px_12px_rgba(204,109,6,0.28)] transition-all duration-150 hover:from-[#eb8f18] hover:to-[#d67408] active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#cc6d06] cursor-pointer"
        >
          {copyState === 'copied' ? (
            <>
              <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Prehľad skopírovaný!</span>
            </>
          ) : (
            <>
              <ClipboardList className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="leading-tight text-center">Skopírovať prehľad objednávky</span>
            </>
          )}
        </button>

        {copyState === 'empty' && (
          <p className="mt-2 text-center text-xs font-medium text-[#9e3022]" role="status">
            Najprv vyberte aspoň jednu položku.
          </p>
        )}
      </div>
    </aside>
  );
}
