import { Product, SupplierProfile, RFQItem, QuoteItem, Order, User, Notification, Coupon, Dispute, SupportTicket } from '../types';

const API_BASE = '/api/v1';

async function fetchJson<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
    ...options,
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || `Request failed with status ${res.status}`);
  }

  return res.json();
}

export const api = {
  // Auth
  getMe: () => fetchJson<{ success: boolean; user: User }>(`${API_BASE}/auth/me`),
  login: (email: string) => fetchJson<{ success: boolean; user: User; token: string }>(`${API_BASE}/auth/login`, { method: 'POST', body: JSON.stringify({ email }) }),
  register: (data: Partial<User>) => fetchJson<{ success: boolean; user: User; token: string }>(`${API_BASE}/auth/register`, { method: 'POST', body: JSON.stringify(data) }),
  switchDemoRole: (role: string) => fetchJson<{ success: boolean; user: User }>(`${API_BASE}/auth/demo-switch`, { method: 'POST', body: JSON.stringify({ role }) }),

  // Products
  getProducts: (params?: Record<string, any>) => {
    const searchParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([k, v]) => {
        if (v !== undefined && v !== '' && v !== null) {
          searchParams.append(k, String(v));
        }
      });
    }
    const queryStr = searchParams.toString();
    return fetchJson<{ success: boolean; total: number; products: Product[] }>(`${API_BASE}/products${queryStr ? `?${queryStr}` : ''}`);
  },

  getProduct: (idOrSlug: string) => fetchJson<{ success: boolean; product: Product; supplier: SupplierProfile; reviews: any[]; relatedProducts: Product[] }>(`${API_BASE}/products/${idOrSlug}`),
  createProduct: (data: Partial<Product>) => fetchJson<{ success: boolean; product: Product }>(`${API_BASE}/products`, { method: 'POST', body: JSON.stringify(data) }),
  deleteProduct: (id: string) => fetchJson<{ success: boolean; message: string }>(`${API_BASE}/products/${id}`, { method: 'DELETE' }),

  // Suppliers
  getSuppliers: (params?: Record<string, any>) => {
    const searchParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([k, v]) => {
        if (v !== undefined && v !== '') searchParams.append(k, String(v));
      });
    }
    return fetchJson<{ success: boolean; suppliers: SupplierProfile[] }>(`${API_BASE}/suppliers?${searchParams.toString()}`);
  },
  getSupplier: (idOrSlug: string) => fetchJson<{ success: boolean; supplier: SupplierProfile; products: Product[]; reviews: any[] }>(`${API_BASE}/suppliers/${idOrSlug}`),

  // RFQs
  getRFQs: (params?: Record<string, any>) => {
    const searchParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([k, v]) => {
        if (v !== undefined && v !== '') searchParams.append(k, String(v));
      });
    }
    return fetchJson<{ success: boolean; rfqs: RFQItem[] }>(`${API_BASE}/rfqs?${searchParams.toString()}`);
  },
  createRFQ: (data: Partial<RFQItem>) => fetchJson<{ success: boolean; rfq: RFQItem }>(`${API_BASE}/rfqs`, { method: 'POST', body: JSON.stringify(data) }),
  submitQuote: (rfqId: string, data: Partial<QuoteItem>) => fetchJson<{ success: boolean; quote: QuoteItem }>(`${API_BASE}/rfqs/${rfqId}/quotes`, { method: 'POST', body: JSON.stringify(data) }),
  acceptQuote: (quoteId: string) => fetchJson<{ success: boolean; quote: QuoteItem }>(`${API_BASE}/quotes/${quoteId}/accept`, { method: 'POST' }),

  // Orders
  getOrders: () => fetchJson<{ success: boolean; orders: Order[] }>(`${API_BASE}/orders`),
  getOrder: (id: string) => fetchJson<{ success: boolean; order: Order }>(`${API_BASE}/orders/${id}`),
  createOrder: (data: any) => fetchJson<{ success: boolean; order: Order }>(`${API_BASE}/orders`, { method: 'POST', body: JSON.stringify(data) }),

  // Currency & Shipping & Payment
  getCurrencyRates: () => fetchJson<{ success: boolean; rates: Record<string, any> }>(`${API_BASE}/currency/rates`),
  calculateShipping: (data: any) => fetchJson<{ success: boolean; rates: any[] }>(`${API_BASE}/shipping/calculate`, { method: 'POST', body: JSON.stringify(data) }),
  trackShipment: (trackingNumber: string) => fetchJson<{ success: boolean; tracking: any }>(`${API_BASE}/shipping/track/${trackingNumber}`),
  createPaymentIntent: (data: any) => fetchJson<{ success: boolean; paymentIntent: any }>(`${API_BASE}/payments/create-intent`, { method: 'POST', body: JSON.stringify(data) }),

  // AI Assistant
  askTextileAdvisor: (query: string, context?: any) => fetchJson<{ success: boolean; reply: string }>(`${API_BASE}/ai/advisor`, { method: 'POST', body: JSON.stringify({ query, context }) }),
  calculateGSM: (data: { weightGrams: number; lengthCm: number; widthCm: number }) => fetchJson<{ success: boolean; gsm: number; category: string; description: string }>(`${API_BASE}/ai/gsm-calculator`, { method: 'POST', body: JSON.stringify(data) }),

  // Messages & Notifications
  getConversations: () => fetchJson<{ success: boolean; conversations: any[] }>(`${API_BASE}/conversations`),
  getMessages: (conversationId: string) => fetchJson<{ success: boolean; messages: any[] }>(`${API_BASE}/conversations/${conversationId}/messages`),
  sendMessage: (conversationId: string, data: any) => fetchJson<{ success: boolean; message: any }>(`${API_BASE}/conversations/${conversationId}/messages`, { method: 'POST', body: JSON.stringify(data) }),
  getNotifications: () => fetchJson<{ success: boolean; notifications: Notification[] }>(`${API_BASE}/notifications`),
  markNotificationsRead: () => fetchJson<{ success: boolean; message: string }>(`${API_BASE}/notifications/read-all`, { method: 'PATCH' }),
  submitReview: (data: any) => fetchJson<{ success: boolean; review: any }>(`${API_BASE}/reviews`, { method: 'POST', body: JSON.stringify(data) }),

  // Admin
  getAdminAnalytics: () => fetchJson<{ success: boolean; stats: any }>(`${API_BASE}/admin/analytics`),
  getAdminUsers: () => fetchJson<{ success: boolean; users: User[] }>(`${API_BASE}/admin/users`),
  getAdminCoupons: () => fetchJson<{ success: boolean; coupons: Coupon[] }>(`${API_BASE}/admin/coupons`),
  createCoupon: (data: any) => fetchJson<{ success: boolean; coupon: Coupon }>(`${API_BASE}/admin/coupons`, { method: 'POST', body: JSON.stringify(data) }),
  getAdminTickets: () => fetchJson<{ success: boolean; tickets: SupportTicket[] }>(`${API_BASE}/admin/tickets`),
};
