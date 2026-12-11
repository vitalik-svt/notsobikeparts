import { productPrices } from "@/constants/productPrices";
import { topcapCustomPriceTiers } from "@/constants/topcapCustomPriceTiers";

describe(`topcapCustomPriceTiers`, () => {
    test(`tiers match approved prices`, () => {
        expect(topcapCustomPriceTiers.map(({ from, to, unitPrice }) => [from, to, unitPrice.ru, unitPrice.en])).toEqual([
            [1, 1, 4000, 35],
            [2, 4, 3350, 30],
            [5, 9, 2950, 27],
            [10, 14, 2700, 25],
            [15, 19, 2550, 24],
            [20, 24, 2400, 23],
            [25, 29, 2250, 22],
            [30, null, 2000, 20],
        ]);
    });

    test(`tiers are contiguous and start at 1`, () => {
        expect(topcapCustomPriceTiers[0].from).toBe(1);
        topcapCustomPriceTiers.slice(1).forEach((tier, i) => {
            expect(tier.from).toBe((topcapCustomPriceTiers[i].to ?? NaN) + 1);
        });
    });

    for (const locale of [`ru`, `en`] as const) {
        test(`single piece price equals custom topcap base price (${locale})`, () => {
            expect(topcapCustomPriceTiers[0].unitPrice[locale]).toBe(productPrices.topcaps.custom[locale].amount);
        });
    }
});
