/** Yen conversion for the phrase cards page's money panel: converts and formats yen in a home currency. */
import { YEN_PER_EURO } from '../../core/data/yen-prices';
import { HomeCurrency } from '../../core/models/YenPrice';

/** Yen converted to a home currency via the euro cross rate. */
export function yenTo(yen: number, currency: HomeCurrency): number {
  return (yen / YEN_PER_EURO) * currency.perEuro;
}

/** Home-currency amount for display: cents under 100, whole units above. */
export function formatMoney(amount: number, currency: HomeCurrency): string {
  const digits = amount < 100 ? 2 : 0;
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency.code,
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(amount);
}

export function formatYen(yen: number): string {
  return `¥${Math.round(yen).toLocaleString('en-US')}`;
}

/** Short yen label for round amounts: ¥500, ¥1k, ¥10k. */
export function formatYenShort(yen: number): string {
  return yen >= 1000 ? `¥${yen / 1000}k` : formatYen(yen);
}
