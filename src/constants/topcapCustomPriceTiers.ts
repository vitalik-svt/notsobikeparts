import type { Locales } from '@/types/locales';

export interface TopcapCustomPriceTier {
    from: number;
    /** Последнее количество ступени включительно, `null` — без верхней границы */
    to: number | null;
    /** Цена за одну штуку без опций */
    unitPrice: Record<Locales, number>;
}

export const topcapCustomPriceTiers: TopcapCustomPriceTier[] = [
    { from: 1, to: 1, unitPrice: { ru: 4000, en: 35 } },
    { from: 2, to: 4, unitPrice: { ru: 3350, en: 30 } },
    { from: 5, to: 9, unitPrice: { ru: 2950, en: 27 } },
    { from: 10, to: 14, unitPrice: { ru: 2700, en: 25 } },
    { from: 15, to: 19, unitPrice: { ru: 2550, en: 24 } },
    { from: 20, to: 24, unitPrice: { ru: 2400, en: 23 } },
    { from: 25, to: 29, unitPrice: { ru: 2250, en: 22 } },
    { from: 30, to: null, unitPrice: { ru: 2000, en: 20 } },
];
