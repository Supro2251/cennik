export type MenuCategory = 'menu' | 'single';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  priceCents: number;
  category: MenuCategory;
  featured?: boolean;
  badgeLabel?: string;
}

export const COMBO_DISCOUNT_CENTS = 50;

export const SINGLE_ITEMS: MenuItem[] = [
  {
    id: 'linecke',
    name: 'Linecké',
    description: 'Krehké maslové pečivo plnené ovocným džemom',
    priceCents: 250,
    category: 'single',
  },
  {
    id: 'strudla',
    name: 'Štrúdľa',
    description: 'Tradičná domáca štrúdľa posypaná práškovým cukrom',
    priceCents: 100,
    category: 'single',
  },
  {
    id: 'punc',
    name: 'Punč',
    description: 'Horúci vianočný punč s korením a ovocím',
    priceCents: 150,
    category: 'single',
  },
  {
    id: 'zapekacky',
    name: 'Zapekačky',
    description: 'Teplá chrumkavá zapekačka so syrom a oblohou',
    priceCents: 250,
    category: 'single',
  },
  {
    id: 'medovniky',
    name: 'Medovníky',
    description: 'Mäkké voňavé medovníčky s vianočným korením',
    priceCents: 250,
    category: 'single',
  },
];

const priceById = Object.fromEntries(SINGLE_ITEMS.map((item) => [item.id, item.priceCents]));

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'nice-price-kombo',
    name: 'Nice price kombo',
    description: 'Zapekačka + medovníky alebo linecké + punč',
    // 2,50 + 2,50 + 1,50 - 0,50 = 6,00 €
    priceCents: priceById.zapekacky + priceById.medovniky + priceById.punc - COMBO_DISCOUNT_CENTS,
    category: 'menu',
    featured: true,
    badgeLabel: 'TOP VÝBER',
  },
  {
    id: 'zapekacka-strudla-punc',
    name: 'Zapekačka + štrúdľa + punč',
    description: 'Sýte slané aj sladké kombo s horúcim punčom',
    // 2,50 + 1,00 + 1,50 - 0,50 = 4,50 €
    priceCents: priceById.zapekacky + priceById.strudla + priceById.punc - COMBO_DISCOUNT_CENTS,
    category: 'menu',
    badgeLabel: 'VÝHODNÉ',
  },
  {
    id: 'medovniky-punc',
    name: 'Medovníky + punč',
    description: 'Voňavé medovníčky a teplý vianočný punč',
    // 2,50 + 1,50 - 0,50 = 3,50 €
    priceCents: priceById.medovniky + priceById.punc - COMBO_DISCOUNT_CENTS,
    category: 'menu',
  },
  {
    id: 'zapekacka-punc',
    name: 'Zapekačka + punč',
    description: 'Chrumkavá zapečená bagetka a horúci punč',
    // 2,50 + 1,50 - 0,50 = 3,50 €
    priceCents: priceById.zapekacky + priceById.punc - COMBO_DISCOUNT_CENTS,
    category: 'menu',
  },
  {
    id: 'linecke-punc',
    name: 'Linecké + punč',
    description: 'Tradičné linecké koláčiky s džemom a punč',
    // 2,50 + 1,50 - 0,50 = 3,50 €
    priceCents: priceById.linecke + priceById.punc - COMBO_DISCOUNT_CENTS,
    category: 'menu',
  },
  {
    id: 'strudla-punc',
    name: 'Štrúdľa + punč',
    description: 'Domáca ťahaná štrúdľa a voňavý punč',
    // 1,00 + 1,50 - 0,50 = 2,00 €
    priceCents: priceById.strudla + priceById.punc - COMBO_DISCOUNT_CENTS,
    category: 'menu',
  },
];

export const ALL_ITEMS: MenuItem[] = [...MENU_ITEMS, ...SINGLE_ITEMS];

export function formatEuro(cents: number): string {
  return `${(cents / 100).toFixed(2).replace('.', ',')} €`;
}
