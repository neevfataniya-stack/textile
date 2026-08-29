export type UserRole = 'ADMIN' | 'BUYER' | 'SELLER' | 'SUPPLIER' | 'MANUFACTURER' | 'MODERATOR' | 'SUPPORT';

export type VerificationLevel = 'NEW_SELLER' | 'VERIFIED_SELLER' | 'BUSINESS_VERIFIED' | 'MANUFACTURER_VERIFIED' | 'PREMIUM_SUPPLIER';

export type RFQStatus = 'DRAFT' | 'PUBLISHED' | 'MATCHED' | 'QUOTED' | 'NEGOTIATING' | 'ACCEPTED' | 'REJECTED' | 'EXPIRED' | 'COMPLETED';

export type OrderStatus = 'PENDING' | 'CONFIRMED' | 'PROCESSING' | 'PACKED' | 'SHIPPED' | 'IN_TRANSIT' | 'DELIVERED' | 'CANCELLED' | 'REFUND_REQUESTED' | 'REFUNDED';

export type PaymentStatus = 'PENDING' | 'AUTHORIZED' | 'PAID' | 'FAILED' | 'REFUNDED';

export type DisputeStatus = 'OPEN' | 'UNDER_REVIEW' | 'RESOLVED' | 'CLOSED';

export type TicketStatus = 'OPEN' | 'IN_PROGRESS' | 'WAITING_FOR_USER' | 'RESOLVED' | 'CLOSED';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  phone?: string;
  companyName?: string;
  country: string;
  city: string;
  address?: string;
  verificationLevel: VerificationLevel;
  isVerified: boolean;
  createdAt: string;
}

export interface SupplierProfile {
  id: string;
  userId: string;
  companyName: string;
  slug: string;
  logo: string;
  coverImage: string;
  tagline: string;
  description: string;
  country: string;
  city: string;
  address: string;
  businessType: 'Manufacturer' | 'Wholesaler' | 'Trader' | 'Exporter' | 'Mill';
  yearEstablished: number;
  employees: string;
  productionCapacity: string;
  minMOQ: string;
  verificationLevel: VerificationLevel;
  rating: number;
  reviewCount: number;
  responseRate: string;
  responseTime: string;
  exportMarkets: string[];
  certifications: string[];
  mainProducts: string[];
  machinery?: string[];
  oemOdmAvailable: boolean;
  privateLabelAvailable: boolean;
  contactEmail: string;
  contactPhone: string;
  website?: string;
  factoryImages?: string[];
}

export interface ProductTierPrice {
  minQty: number;
  maxQty?: number;
  price: number;
  label: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: string;
  subCategory: string;
  images: string[];
  video?: string;
  description: string;
  retailPrice: number;
  wholesalePrice: number;
  bulkPrice?: number;
  currency: string;
  moq: number;
  unit: string;
  stock: number;
  tierPricing: ProductTierPrice[];
  
  // Textile Specifications
  fabricType: string;
  material: string;
  composition: string;
  width: string;
  gsm: number;
  weight: string;
  color: string[];
  pattern: string;
  finish: string;
  usage: string[];
  
  // Origin & Supply
  countryOfOrigin: string;
  supplierId: string;
  supplierName: string;
  supplierCity: string;
  supplierCountry: string;
  verificationLevel: VerificationLevel;
  leadTime: string;
  sampleAvailable: boolean;
  samplePrice?: number;
  certifications: string[];
  
  rating: number;
  reviewCount: number;
  salesCount: number;
  isFeatured?: boolean;
  isTrending?: boolean;
  isNewArrival?: boolean;
  createdAt: string;
}

export interface CartItem {
  id: string;
  productId: string;
  product: Product;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  selectedColor?: string;
}

export interface RFQItem {
  id: string;
  rfqNumber: string;
  buyerId: string;
  buyerName: string;
  buyerCompany: string;
  buyerCountry: string;
  productName: string;
  category: string;
  quantity: number;
  unit: string;
  targetPrice: number;
  destinationCountry: string;
  destinationCity: string;
  deliveryDate: string;
  specifications: {
    fabric?: string;
    composition?: string;
    gsm?: string;
    width?: string;
    color?: string;
  };
  additionalRequirements: string;
  referenceImages: string[];
  status: RFQStatus;
  quotesCount: number;
  quotes?: QuoteItem[];
  createdAt: string;
}

export interface QuoteItem {
  id: string;
  rfqId: string;
  supplierId: string;
  supplierName: string;
  supplierLogo: string;
  supplierCountry: string;
  unitPrice: number;
  moq: number;
  totalAmount: number;
  shippingCost: number;
  leadTimeDays: number;
  paymentTerms: string;
  validUntil: string;
  notes: string;
  status: 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'EXPIRED';
  createdAt: string;
}

export interface OrderItem {
  id: string;
  orderId: string;
  productId: string;
  productName: string;
  productImage: string;
  supplierId: string;
  supplierName: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  totalPrice: number;
  selectedColor?: string;
  status: OrderStatus;
}

export interface Order {
  id: string;
  orderNumber: string;
  buyerId: string;
  buyerName: string;
  buyerEmail: string;
  buyerPhone: string;
  shippingAddress: {
    fullName: string;
    address: string;
    city: string;
    state: string;
    country: string;
    postalCode: string;
  };
  items: OrderItem[];
  subtotal: number;
  tax: number;
  shippingCost: number;
  discount: number;
  totalAmount: number;
  currency: string;
  paymentMethod: string;
  paymentStatus: PaymentStatus;
  orderStatus: OrderStatus;
  trackingNumber?: string;
  shippingCarrier?: string;
  estimatedDelivery?: string;
  createdAt: string;
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  senderName: string;
  senderRole: UserRole;
  text: string;
  attachedProductId?: string;
  attachedQuoteId?: string;
  imageUrl?: string;
  createdAt: string;
  read: boolean;
}

export interface Conversation {
  id: string;
  participantIds: string[];
  participants: {
    id: string;
    name: string;
    role: UserRole;
    avatar?: string;
    companyName?: string;
  }[];
  lastMessage?: string;
  lastMessageAt: string;
  unreadCount: number;
  relatedProductId?: string;
}

export interface Review {
  id: string;
  targetType: 'PRODUCT' | 'SUPPLIER';
  targetId: string;
  userId: string;
  userName: string;
  userCountry: string;
  rating: number;
  title: string;
  comment: string;
  verifiedPurchase: boolean;
  images?: string[];
  createdAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'ORDER' | 'RFQ' | 'QUOTE' | 'MESSAGE' | 'PAYMENT' | 'SHIPPING' | 'SYSTEM';
  title: string;
  message: string;
  link?: string;
  read: boolean;
  createdAt: string;
}

export interface Coupon {
  id: string;
  code: string;
  discountPercent: number;
  discountAmount?: number;
  minOrderAmount: number;
  maxDiscount?: number;
  expiresAt: string;
  isActive: boolean;
}

export interface Dispute {
  id: string;
  orderId: string;
  userId: string;
  userName: string;
  reason: string;
  description: string;
  status: DisputeStatus;
  resolution?: string;
  createdAt: string;
}

export interface SupportTicket {
  id: string;
  ticketNumber: string;
  userId: string;
  userName: string;
  userEmail: string;
  subject: string;
  category: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
  status: TicketStatus;
  messages: { sender: string; text: string; time: string }[];
  createdAt: string;
}

export interface AuditLog {
  id: string;
  userId: string;
  userName: string;
  action: string;
  entity: string;
  entityId: string;
  ip: string;
  timestamp: string;
}
