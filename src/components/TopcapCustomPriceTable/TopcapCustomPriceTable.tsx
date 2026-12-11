'use client';

import { useTranslation } from "react-i18next";

import { productPrices } from "@/constants/productPrices";
import { topcapCustomPriceTiers } from "@/constants/topcapCustomPriceTiers";
import { i18n } from "@/i18n/settings";
import { useLocale } from "@/providers/I18nProvider";
import type { Locales } from "@/types/locales";
import { formatPrice } from "@/utils/formatPrice";

const formatQuantity = (from: number, to: number | null) => {
    if (to === null) return `${from}+`;
    if (from === to) return `${from}`;

    return `${from}–${to}`;
};

export default function TopcapCustomPriceTable() {
    const locale = (useLocale() || i18n.defaultLocale) as Locales;
    const { t } = useTranslation(`topcaps`);
    const { currency, locale: priceLocale } = productPrices.topcaps.custom[locale];

    return (
        <div className="flex flex-col gap-2">
            <table className="w-full md:w-auto text-left border-collapse">
                <thead>
                    <tr>
                        <th className="border-b-2 py-2 pr-8">{t(`topcaps.custom.price_table.quantity`)}</th>
                        <th className="border-b-2 py-2">{t(`topcaps.custom.price_table.unit_price`)}</th>
                    </tr>
                </thead>
                <tbody>
                    {topcapCustomPriceTiers.map((tier) => (
                        <tr key={tier.from}>
                            <td className="border-b py-2 pr-8 whitespace-nowrap">{formatQuantity(tier.from, tier.to)}</td>
                            <td className="border-b py-2 whitespace-nowrap">
                                {formatPrice({ amount: tier.unitPrice[locale], currency, locale: priceLocale })}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <p className="text-sm">{t(`topcaps.custom.price_table.options_note`)}</p>
        </div>
    );
}
