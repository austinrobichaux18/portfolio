import { HOME_CURRENCIES, YEN_PRICES } from '../../core/data/yen-prices';
import { formatMoney, formatYen, formatYenShort, yenTo } from './yen';

const byCode = (code: string) => HOME_CURRENCIES.find((c) => c.code === code)!;

describe('yen data', () => {
  it('has unique currencies with USD first and positive rates', () => {
    const codes = HOME_CURRENCIES.map((c) => c.code);
    expect(codes[0]).toBe('USD');
    expect(new Set(codes).size).toBe(codes.length);
    expect(HOME_CURRENCIES.every((c) => c.perEuro > 0)).toBe(true);
  });

  it('lists prices cheapest first with unique items', () => {
    const yen = YEN_PRICES.map((p) => p.yen);
    expect(yen).toEqual([...yen].sort((a, b) => a - b));
    expect(new Set(YEN_PRICES.map((p) => p.item)).size).toBe(YEN_PRICES.length);
  });
});

describe('yenTo', () => {
  it('converts through the euro cross rate', () => {
    // ECB 2026-11-27: 174.81 JPY and 1.0957 USD per euro, so about ¥159.5 per dollar.
    expect(yenTo(174.81, byCode('EUR'))).toBeCloseTo(1, 6);
    expect(yenTo(10000, byCode('USD'))).toBeCloseTo(62.68, 2);
  });
});

describe('formatting', () => {
  it('shows cents under 100 and whole units above', () => {
    expect(formatMoney(0.94, byCode('USD'))).toBe('$0.94');
    expect(formatMoney(88.8, byCode('USD'))).toBe('$88.80');
    expect(formatMoney(123.4, byCode('EUR'))).toBe('€123');
  });

  it('formats yen with separators', () => {
    expect(formatYen(14170)).toBe('¥14,170');
  });

  it('shortens round amounts to k', () => {
    expect([500, 1000, 10000].map(formatYenShort)).toEqual(['¥500', '¥1k', '¥10k']);
  });
});
