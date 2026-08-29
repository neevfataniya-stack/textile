export interface CurrencyRate {
  code: string;
  name: string;
  symbol: string;
  rateToUSD: number; // 1 USD = rateToUSD
  flag: string;
}

export const CURRENCIES: Record<string, CurrencyRate> = {
  USD: { code: 'USD', name: 'US Dollar', symbol: '$', rateToUSD: 1.0, flag: '🇺🇸' },
  INR: { code: 'INR', name: 'Indian Rupee', symbol: '₹', rateToUSD: 87.50, flag: '🇮🇳' },
  EUR: { code: 'EUR', name: 'Euro', symbol: '€', rateToUSD: 0.92, flag: '🇪🇺' },
  GBP: { code: 'GBP', name: 'British Pound', symbol: '£', rateToUSD: 0.78, flag: '🇬🇧' },
  AED: { code: 'AED', name: 'UAE Dirham', symbol: 'د.إ', rateToUSD: 3.67, flag: '🇦🇪' },
  SAR: { code: 'SAR', name: 'Saudi Riyal', symbol: '﷼', rateToUSD: 3.75, flag: '🇸🇦' },
  CAD: { code: 'CAD', name: 'Canadian Dollar', symbol: 'CA$', rateToUSD: 1.38, flag: '🇨🇦' },
  AUD: { code: 'AUD', name: 'Australian Dollar', symbol: 'A$', rateToUSD: 1.54, flag: '🇦🇺' },
};

export class CurrencyService {
  getRates(): Record<string, CurrencyRate> {
    return CURRENCIES;
  }

  convert(amountInUSD: number, targetCurrency: string): number {
    const currency = CURRENCIES[targetCurrency.toUpperCase()] || CURRENCIES.USD;
    return parseFloat((amountInUSD * currency.rateToUSD).toFixed(2));
  }

  format(amountInUSD: number, targetCurrency: string): string {
    const currency = CURRENCIES[targetCurrency.toUpperCase()] || CURRENCIES.USD;
    const converted = this.convert(amountInUSD, targetCurrency);
    return `${currency.symbol}${converted.toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  }
}

export const currencyService = new CurrencyService();
