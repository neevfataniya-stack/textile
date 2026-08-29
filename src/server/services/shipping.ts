export type ShippingMethod = 'DOMESTIC_EXPRESS' | 'INTERNATIONAL_COURIER' | 'AIR_FREIGHT' | 'SEA_CONTAINER_LCL' | 'SEA_CONTAINER_FCL';

export interface ShippingRateCalculation {
  method: ShippingMethod;
  carrierName: string;
  name: string;
  costUSD: number;
  estimatedDays: string;
  trackingAvailable: boolean;
  notes: string;
}

export class ShippingService {
  calculateRates(
    originCountry: string,
    destinationCountry: string,
    weightKg: number,
    isBulk: boolean
  ): ShippingRateCalculation[] {
    const isDomestic = originCountry.toLowerCase() === destinationCountry.toLowerCase();

    if (isDomestic) {
      return [
        {
          method: 'DOMESTIC_EXPRESS',
          carrierName: 'Surface Express Logistics',
          name: 'Standard Surface Road Cargo',
          costUSD: Math.max(15, Math.round(weightKg * 0.45)),
          estimatedDays: '3-5 Business Days',
          trackingAvailable: true,
          notes: 'Door-to-door delivery with live GPS container tracking.',
        },
        {
          method: 'DOMESTIC_EXPRESS',
          carrierName: 'Priority Air Cargo',
          name: 'Next-Day Express Air Freight',
          costUSD: Math.max(30, Math.round(weightKg * 1.2)),
          estimatedDays: '1-2 Business Days',
          trackingAvailable: true,
          notes: 'High priority dispatch directly to city distribution warehouse.',
        },
      ];
    }

    // International options
    const rates: ShippingRateCalculation[] = [
      {
        method: 'INTERNATIONAL_COURIER',
        carrierName: 'DHL Express / FedEx WorldWide',
        name: 'Express International Courier',
        costUSD: Math.max(45, Math.round(weightKg * 5.8)),
        estimatedDays: '3-6 Business Days',
        trackingAvailable: true,
        notes: 'Best for fabric samples, small roll cuts, and high-value designer swatches.',
      },
      {
        method: 'AIR_FREIGHT',
        carrierName: 'Emirates SkyCargo / Qatar Cargo',
        name: 'Commercial Air Cargo (Airport-to-Airport / Door)',
        costUSD: Math.max(120, Math.round(weightKg * 2.8)),
        estimatedDays: '5-9 Business Days',
        trackingAvailable: true,
        notes: 'Suitable for urgent seasonal production batches and fashion sample runs.',
      },
    ];

    if (isBulk || weightKg >= 200) {
      rates.push({
        method: 'SEA_CONTAINER_LCL',
        carrierName: 'Maersk / MSC Line Ocean Freight',
        name: 'Ocean Sea Freight (LCL / FCL Container)',
        costUSD: Math.max(250, Math.round(weightKg * 0.65)),
        estimatedDays: '18-28 Business Days',
        trackingAvailable: true,
        notes: 'Most economical for multi-roll fabric orders, yarn containers, and bulk apparel crates.',
      });
    }

    return rates;
  }

  getTrackingInfo(trackingNumber: string) {
    return {
      trackingNumber,
      status: 'IN_TRANSIT',
      carrier: 'Global Logistics Express',
      origin: 'Surat Port Hub, India',
      destination: 'Mumbai Distribution Centre, India',
      currentLocation: 'Vapi Hub Depot, Transit Route 4',
      checkpoints: [
        { time: '2026-08-27 10:30', status: 'Package Processed at Sachin Industrial Mill Facility' },
        { time: '2026-08-27 18:45', status: 'Departed Surat Hub Warehouse' },
        { time: '2026-08-28 06:15', status: 'Arrived at Regional Consolidation Hub (Vapi)' },
        { time: '2026-08-28 14:00', status: 'Customs / E-Way Bill Verified. Out for Inter-City Transit' },
      ],
      estimatedDelivery: '2026-09-02',
    };
  }
}

export const shippingService = new ShippingService();
