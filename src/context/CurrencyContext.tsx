import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../services/api';

export interface CurrencyRate {
  code: string;
  name: string;
  symbol: string;
  rateToUSD: number;
  flag: string;
}

const DEFAULT_RATES: Record<string, CurrencyRate> = {
  USD: { code: 'USD', name: 'US Dollar', symbol: '$', rateToUSD: 1.0, flag: '🇺🇸' },
  INR: { code: 'INR', name: 'Indian Rupee', symbol: '₹', rateToUSD: 87.5, flag: '🇮🇳' },
  EUR: { code: 'EUR', name: 'Euro', symbol: '€', rateToUSD: 0.92, flag: '🇪🇺' },
  GBP: { code: 'GBP', name: 'British Pound', symbol: '£', rateToUSD: 0.78, flag: '🇬🇧' },
  AED: { code: 'AED', name: 'UAE Dirham', symbol: 'د.إ', rateToUSD: 3.67, flag: '🇦🇪' },
  SAR: { code: 'SAR', name: 'Saudi Riyal', symbol: '﷼', rateToUSD: 3.75, flag: '🇸🇦' },
  CAD: { code: 'CAD', name: 'Canadian Dollar', symbol: 'CA$', rateToUSD: 1.38, flag: '🇨🇦' },
  AUD: { code: 'AUD', name: 'Australian Dollar', symbol: 'A$', rateToUSD: 1.54, flag: '🇦🇺' },
};

interface CurrencyContextType {
  currentCurrency: string;
  rates: Record<string, CurrencyRate>;
  setCurrency: (code: string) => void;
  formatPrice: (amountInUSD: number) => string;
  convertPrice: (amountInUSD: number) => number;
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

export const CurrencyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentCurrency, setCurrentCurrency] = useState<string>('USD');
  const [rates, setRates] = useState<Record<string, CurrencyRate>>(DEFAULT_RATES);

  useEffect(() => {
    api.getCurrencyRates()
      .then((res) => {
        if (res.success && res.rates) {
          setRates(res.rates);
        }
      })
      .catch((err) => console.log('Using default currency rates:', err));
  }, []);

  const convertPrice = (amountInUSD: number): number => {
    const rateObj = rates[currentCurrency] || rates.USD;
    return parseFloat((amountInUSD * rateObj.rateToUSD).toFixed(2));
  };

  const formatPrice = (amountInUSD: number): string => {
    const rateObj = rates[currentCurrency] || rates.USD;
    const converted = convertPrice(amountInUSD);
    return `${rateObj.symbol}${converted.toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  return (
    <CurrencyContext.Provider value={{ currentCurrency, rates, setCurrency: setCurrentCurrency, formatPrice, convertPrice }}>
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = () => {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return context;
};
