/** A traveler's home currency, quoted the way the ECB publishes it: units per 1 euro. */
export interface HomeCurrency {
  /** ISO 4217 code, also used by Intl.NumberFormat. */
  code: string;
  name: string;
  perEuro: number;
}

/** A common price in Japan, to show what an amount of yen buys. */
export interface YenPrice {
  item: string;
  /** Typical price in yen, tax included. */
  yen: number;
  /** Where the number comes from, e.g. which chain or route. */
  note: string;
}
