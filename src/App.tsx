import { useEffect, useMemo, useState } from 'react';
import { Coffee, Gift, MapPin, Snowflake } from 'lucide-react';
import { ALL_ITEMS, MENU_ITEMS, MenuItem, SINGLE_ITEMS, formatEuro } from './data/menu';
import { MenuCard } from './components/MenuCard';
import { OrderCalculator, OrderLine } from './components/OrderCalculator';

const STORAGE_KEY = 'stanok19_order_v1';

export default function App() {
  const [quantities, setQuantities] = useState<Record<string, number>>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw) as Record<string, number>;
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(quantities));
    } catch {
      // Ignore storage errors in private browsing modes
    }
  }, [quantities]);

  const handleAdd = (item: MenuItem) => {
    setQuantities((prev) => ({
      ...prev,
      [item.id]: (prev[item.id] ?? 0) + 1,
    }));
  };

  const handleIncrement = (id: string) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: (prev[id] ?? 0) + 1,
    }));
  };

  const handleDecrement = (id: string) => {
    setQuantities((prev) => {
      const current = prev[id] ?? 0;
      if (current <= 1) {
        const next = { ...prev };
        delete next[id];
        return next;
      }
      return { ...prev, [id]: current - 1 };
    });
  };

  const handleRemove = (id: string) => {
    setQuantities((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  const handleReset = () => {
    setQuantities({});
  };

  const orderLines: OrderLine[] = useMemo(() => {
    return ALL_ITEMS.filter((item) => (quantities[item.id] ?? 0) > 0).map((item) => ({
      item,
      quantity: quantities[item.id],
    }));
  }, [quantities]);

  const totalCount = useMemo(
    () => orderLines.reduce((sum, line) => sum + line.quantity, 0),
    [orderLines]
  );

  const totalCents = useMemo(
    () => orderLines.reduce((sum, line) => sum + line.item.priceCents * line.quantity, 0),
    [orderLines]
  );

  const scrollToCalculator = () => {
    const el = document.getElementById('kalkulacka');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-dvh w-full overflow-x-hidden text-[#4a081a] pb-24 lg:pb-16">
      {/* Hero Header */}
      <header className="pt-6 sm:pt-10 pb-6 sm:pb-8 px-3.5 sm:px-6 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-full bg-[#f3e7d8] border border-[#e6d1b8] px-3 sm:px-4 py-1.5 text-[10px] sm:text-[11px] font-bold tracking-[0.08em] sm:tracking-[0.12em] uppercase text-[#7a4b14] max-w-full">
          <Snowflake className="w-3.5 h-3.5 text-[#c77424] shrink-0" aria-hidden="true" />
          <span className="truncate">ZIMNÝ JARMOK &amp; VIANOČNÝ STÁNOK</span>
          <Snowflake className="w-3.5 h-3.5 text-[#c77424] shrink-0" aria-hidden="true" />
        </div>

        <h1 className="mt-3.5 sm:mt-4 font-serif text-[30px] sm:text-[42px] md:text-[46px] font-extrabold tracking-tight text-[#4f081b] leading-[1.12] text-balance">
          Sviatočné Dobroty &amp; Punč
        </h1>

        <p className="mt-3 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#58091f]/8 border border-[#58091f]/15 px-3.5 sm:px-4 py-1 text-xs sm:text-sm font-semibold text-[#58091f] max-w-full">
          <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#c96d14] shrink-0" aria-hidden="true" />
          <span>Nájdete nás v stánku č. 19 na kruhu</span>
        </p>

        <p className="mt-3 text-[14px] sm:text-[15px] text-[#6e5c55] leading-relaxed max-w-xl mx-auto">
          Zahrejte sa voňavým punčom a doprajte si domáce pečivo či chrumkavú
          zapekačku. Kliknutím na položku si môžete rýchlo spočítať objednávku.
        </p>
      </header>

      {/* Main Content Grid */}
      <main className="w-full max-w-[1060px] mx-auto px-3.5 sm:px-6">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-start gap-7 lg:gap-8">
          {/* Left Column: Menu & Items */}
          <div className="w-full lg:flex-1 min-w-0 space-y-8 sm:space-y-10">
            {/* Section 1: Zvýhodnené Menu */}
            <section aria-labelledby="section-menu">
              <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3 pb-3.5 border-b border-[#e8dac6]">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#58091f] text-[#eab338] shadow-sm">
                    <Gift className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h2
                      id="section-menu"
                      className="font-serif text-[20px] sm:text-[22px] font-bold text-[#4f081b] leading-tight"
                    >
                      Zvýhodnené Menu
                    </h2>
                    <p className="text-xs text-[#7d6b63] mt-0.5">
                      Výhodné kombinácie pre maximálnu pohodu
                    </p>
                  </div>
                </div>

                <span className="rounded-full bg-[#f7e8d0] border border-[#e7cba0] px-3 py-1 text-[11px] font-bold text-[#7a4b14] whitespace-nowrap shrink-0">
                  Ušetrite s kombom
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                {MENU_ITEMS.map((item) => (
                  <MenuCard
                    key={item.id}
                    item={item}
                    quantity={quantities[item.id] ?? 0}
                    onAdd={handleAdd}
                  />
                ))}
              </div>
            </section>

            {/* Section 2: Jednotlivé položky */}
            <section aria-labelledby="section-single">
              <div className="flex items-center gap-3 pb-3.5 border-b border-[#e8dac6]">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#d97706] text-white shadow-sm">
                  <Coffee className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h2
                    id="section-single"
                    className="font-serif text-[20px] sm:text-[22px] font-bold text-[#4f081b] leading-tight"
                  >
                    Jednotlivé položky
                  </h2>
                  <p className="text-xs text-[#7d6b63] mt-0.5">
                    Čerstvo pripravené sladké aj slané dobroty
                  </p>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                {SINGLE_ITEMS.map((item) => (
                  <MenuCard
                    key={item.id}
                    item={item}
                    quantity={quantities[item.id] ?? 0}
                    onAdd={handleAdd}
                  />
                ))}
              </div>
            </section>
          </div>

          {/* Right Column: Order Calculator */}
          <div className="w-full lg:w-[336px] shrink-0">
            <OrderCalculator
              lines={orderLines}
              totalCount={totalCount}
              totalCents={totalCents}
              onIncrement={handleIncrement}
              onDecrement={handleDecrement}
              onRemove={handleRemove}
              onReset={handleReset}
            />
          </div>
        </div>
      </main>

      {/* Mobile Quick Summary Bar (compact, touch-friendly, safe-area aware) */}
      {totalCount > 0 && (
        <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-[#4b071a]/95 backdrop-blur-sm border-t border-[#7a2138] px-4 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] text-white shadow-[0_-6px_20px_rgba(0,0,0,0.18)]">
          <div className="max-w-lg mx-auto flex items-center justify-between gap-3">
            <div className="flex items-baseline gap-2.5">
              <span className="text-xs font-medium text-[#f3dfe3] tabular-nums">
                {totalCount} ks
              </span>
              <span className="font-serif text-lg font-extrabold text-[#eab338] tabular-nums">
                {formatEuro(totalCents)}
              </span>
            </div>
            <button
              type="button"
              onClick={scrollToCalculator}
              className="rounded-lg bg-[#eab338] min-h-[40px] px-4 py-1.5 text-xs font-bold text-[#4a081a] whitespace-nowrap shrink-0 active:scale-95 transition-transform cursor-pointer"
            >
              Kalkulačka
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
