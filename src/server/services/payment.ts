export type PaymentGatewayType = 'UPI_RAZORPAY' | 'STRIPE_INTERNATIONAL_CARDS' | 'BANK_WIRE_ESCROW' | 'NETBANKING';

export interface PaymentIntentResponse {
  paymentId: string;
  orderId: string;
  amount: number;
  currency: string;
  provider: string;
  clientSecret?: string;
  qrCodeMock?: string;
  status: 'REQUIRES_ACTION' | 'SUCCESS';
  message: string;
}

export class PaymentService {
  async createPaymentIntent(
    orderId: string,
    amount: number,
    currency: string,
    method: PaymentGatewayType
  ): Promise<PaymentIntentResponse> {
    const paymentId = `PAY-${Date.now()}-${Math.floor(Math.random() * 9000 + 1000)}`;

    if (method === 'UPI_RAZORPAY') {
      return {
        paymentId,
        orderId,
        amount,
        currency,
        provider: 'UPI / Razorpay India Gateway',
        qrCodeMock: 'upi://pay?pa=globaltextile@icici&pn=GlobalTextileMarketplace&am=' + amount + '&cu=' + currency,
        status: 'REQUIRES_ACTION',
        message: 'Scan QR code using GPay, PhonePe, Paytm or approve in UPI app.',
      };
    }

    if (method === 'BANK_WIRE_ESCROW') {
      return {
        paymentId,
        orderId,
        amount,
        currency,
        provider: 'Global B2B Trade Escrow (Swift / RTGS)',
        status: 'REQUIRES_ACTION',
        message: 'Funds will be securely held in Global Textile Marketplace verified escrow until goods inspection.',
      };
    }

    return {
      paymentId,
      orderId,
      amount,
      currency,
      provider: 'Stripe International Card & 3D Secure',
      clientSecret: `pi_test_${paymentId}_secret_key`,
      status: 'REQUIRES_ACTION',
      message: 'Card authenticated via 3D Secure verification.',
    };
  }

  async verifyPayment(paymentId: string, _verificationData?: any): Promise<{ success: boolean; transactionId: string }> {
    return {
      success: true,
      transactionId: `TXN-OK-${paymentId}-${Math.floor(Math.random() * 89999 + 10000)}`,
    };
  }
}

export const paymentService = new PaymentService();
