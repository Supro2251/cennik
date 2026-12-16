import { Crown, Plus, Star } from 'lucide-react';
import { MenuItem, formatEuro } from '../data/menu';

interface MenuCardProps {
  item: MenuItem;
  quantity: number;
  onAdd: (item: MenuItem) => void;
}

export function MenuCard({ item, quantity, onAdd }: MenuCardProps) {
  if (item.featured) {
    return (
      <article
        onClick={() => onAdd(item)}
        className="col-span-full relative rounded-2xl bg-[#58091f] border border-[#d99e26] p-4 sm:p-6 text-white shadow-[0_6px_22px_rgba(88,9,31,0.16)] cursor-pointer transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(88,9,31,0.24)] active:scale-[0.99] select-none"
      >
        <div className="flex items-start justify-between gap-3 sm:gap-4">
          <div className="min-w-0">
            {item.badgeLabel && (
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#eab338] px-2.5 py-0.5 text-[10px] font-extrabold tracking-wider uppercase text-[#4a081a] mb-2">
                <Crown className="w-3 h-3 fill-[#4a081a] text-[#4a081a]" aria-hidden="true" />
                <span>{item.badgeLabel}</span>
              </div>
            )}
            <h3 className="font-serif text-lg sm:text-[22px] font-bold text-white leading-snug">
              {item.name}
            </h3>
            <p className="mt-1.5 text-[13px] sm:text-sm text-[#f3dfe3] leading-relaxed">
              {item.description}
            </p>
          </div>

          <div className="shrink-0 rounded-lg bg-[#eab338] px-3 py-1.5 font-serif text-lg sm:text-xl font-extrabold text-[#4a081a] tabular-nums shadow-sm">
            {formatEuro(item.priceCents)}
          </div>
        </div>

        <div className="mt-4 sm:mt-5 pt-3.5 border-t border-[#7a2138] flex items-center justify-between gap-3">
          <span className="text-xs font-medium text-[#e9c8cf]">
            {quantity > 0 ? (
              <span className="text-[#f7cf6d] font-semibold">Vo výbere: {quantity} ks</span>
            ) : (
              'Pridať do výberu'
            )}
          </span>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onAdd(item);
            }}
            aria-label={`Pridať ${item.name} do objednávky`}
            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#eab338] min-h-[42px] sm:min-h-[36px] px-4 py-2 sm:py-1.5 text-xs font-bold text-[#4a081a] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#f4c24d] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#eab338] cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 stroke-[2.75]" aria-hidden="true" />
            <span>Pridať</span>
          </button>
        </div>
      </article>
    );
  }

  return (
    <article
      onClick={() => onAdd(item)}
      className="flex flex-col justify-between rounded-2xl bg-white border border-[#ede2d1] p-4 sm:p-5 shadow-[0_2px_10px_rgba(88,9,31,0.04)] cursor-pointer transition-all duration-150 hover:-translate-y-0.5 hover:border-[#d9bfa0] hover:shadow-[0_8px_20px_rgba(88,9,31,0.08)] active:scale-[0.985] select-none"
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            {item.badgeLabel && (
              <div className="inline-flex items-center gap-1 rounded-full bg-[#f3e6d3] px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase text-[#7a4b14] mb-1.5">
                <Star className="w-2.5 h-2.5 fill-[#7a4b14] text-[#7a4b14]" aria-hidden="true" />
                <span>{item.badgeLabel}</span>
              </div>
            )}
            <h3 className="font-serif text-[16.5px] sm:text-[17px] font-bold text-[#4f081b] leading-snug">
              {item.name}
            </h3>
          </div>

          <div className="shrink-0 rounded-lg bg-[#faf2e7] px-2.5 py-1 font-serif text-[15px] font-extrabold text-[#4f081b] tabular-nums">
            {formatEuro(item.priceCents)}
          </div>
        </div>

        <p className="mt-2 text-[12.5px] text-[#6e5c55] leading-relaxed">
          {item.description}
        </p>
      </div>

      <div className="mt-4 sm:mt-5 pt-3 border-t border-[#f2e8da] flex items-center justify-between gap-3">
        <span className="text-[11.5px] font-medium text-[#8a7870]">
          {quantity > 0 ? (
            <span className="text-[#58091f] font-semibold">Vo výbere: {quantity} ks</span>
          ) : (
            'Pridať do výberu'
          )}
        </span>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onAdd(item);
          }}
          aria-label={`Pridať ${item.name} do objednávky`}
          className="inline-flex items-center justify-center gap-1 rounded-full bg-[#58091f] min-h-[42px] sm:min-h-[34px] px-4 sm:px-3.5 py-2 sm:py-1.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#420616] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#58091f] cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
          <span>Pridať</span>
        </button>
      </div>
    </article>
  );
}
