/** Exchange rates and typical Japan prices for the yen panel on the Japanese Travel Phrase Cards page. */
import { HomeCurrency, YenPrice } from '../models/YenPrice';

/**
 * ECB euro reference rates (units per 1 EUR). Update all of these and RATES_DATE together from
 * https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml
 */
export const RATES_DATE = '2026-11-27';
export const YEN_PER_EURO = 174.81;

/** USD first (the default), then the five most-traded currencies after USD and JPY. */
export const HOME_CURRENCIES: HomeCurrency[] = [
  { code: 'USD', name: 'US dollar', perEuro: 1.0957 },
  { code: 'EUR', name: 'Euro', perEuro: 1 },
  { code: 'GBP', name: 'British pound', perEuro: 0.83504 },
  { code: 'CNY', name: 'Chinese yuan', perEuro: 7.2912 },
  { code: 'AUD', name: 'Australian dollar', perEuro: 1.6431 },
  { code: 'CAD', name: 'Canadian dollar', perEuro: 1.5608 },
];

/** Round amounts for the quick-reference strip: the common coins and every banknote. */
export const ROUND_YEN = [100, 500, 1000, 5000, 10000];

/**
 * Typical 2026 prices, cheapest first. Sources: kanko-map.com Japan Travel Price Index (2026-11-20),
 * plus 2026 Tokyo budget guides for onigiri, vending drinks, metro fare, izakaya and hotels.
 */
export const YEN_PRICES: YenPrice[] = [
  { item: 'Conveyor sushi plate', yen: 120, note: 'Sushiro; Hama and Kappa from ¥110' },
  { item: 'Vending machine drink', yen: 150, note: 'Tea, water or coffee, ¥120–180' },
  { item: 'Konbini onigiri', yen: 180, note: 'Rice ball, ¥150–230 by filling' },
  { item: 'Tokyo Metro ride', yen: 180, note: 'Shortest trip with an IC card (¥178)' },
  { item: 'Chain coffee', yen: 400, note: 'Doutor ¥300, Starbucks drip ¥394–530' },
  { item: 'Beef bowl (gyudon)', yen: 480, note: 'Sukiya regular; Matsuya ¥460, Yoshinoya ¥498' },
  { item: 'Temple entry', yen: 500, note: 'Kinkaku-ji or Kiyomizu-dera, adult' },
  { item: 'Taxi, first km', yen: 500, note: 'Tokyo; +20% from 22:00 to 5:00' },
  { item: 'Draft beer', yen: 600, note: 'Chain restaurants ¥520–700' },
  { item: 'Bowl of ramen', yen: 1000, note: 'Ichiran from ¥980' },
  { item: 'Izakaya dinner', yen: 5000, note: 'Per person with a few drinks' },
  { item: 'Capsule hotel night', yen: 5000, note: 'Weekdays from ¥3,800; weekends far more' },
  { item: 'Business hotel night', yen: 12000, note: 'Tokyo double, varies a lot by date' },
  { item: 'Shinkansen Tokyo → Kyoto', yen: 14170, note: 'Nozomi reserved seat, one way' },
];
