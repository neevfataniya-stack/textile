import { Router, Request, Response } from 'express';
import { db } from '../db';
import { currencyService } from '../services/currency';
import { shippingService } from '../services/shipping';
import { paymentService } from '../services/payment';
import { textileAIService } from '../services/ai';
import { Product, RFQItem, QuoteItem, Order, User, Review, Message, Conversation } from '../types';

export const apiRouter = Router();

// ==========================================
// 1. HEALTH CHECK
// ==========================================
apiRouter.get('/health', (_req: Request, res: Response) => {
  res.json({
    status: 'ok',
    service: 'global-textile-marketplace-api',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
  });
});

// ==========================================
// 2. AUTHENTICATION & DEMO ROLES
// ==========================================
let currentUser: User = db.users[1]; // default to buyer Rajesh Malhotra

apiRouter.get('/auth/me', (_req: Request, res: Response) => {
  res.json({
    success: true,
    user: currentUser,
  });
});

apiRouter.post('/auth/demo-switch', (req: Request, res: Response) => {
  const { role } = req.body;
  const found = db.users.find((u) => u.role === role);
  if (found) {
    currentUser = found;
    return res.json({ success: true, user: currentUser });
  }
  return res.status(404).json({ success: false, message: 'Role user not found' });
});

apiRouter.post('/auth/login', (req: Request, res: Response) => {
  const { email } = req.body;
  const user = db.users.find((u) => u.email.toLowerCase() === (email || '').toLowerCase());
  if (user) {
    currentUser = user;
    return res.json({ success: true, user: currentUser, token: 'demo-jwt-token-session' });
  }
  // If not found, create or return demo
  currentUser = {
    id: `usr-${Date.now()}`,
    name: email.split('@')[0],
    email,
    role: 'BUYER',
    country: 'India',
    city: 'Mumbai',
    verificationLevel: 'VERIFIED_SELLER',
    isVerified: true,
    createdAt: new Date().toISOString(),
  };
  db.users.push(currentUser);
  res.json({ success: true, user: currentUser, token: 'demo-jwt-token-session' });
});

apiRouter.post('/auth/register', (req: Request, res: Response) => {
  const { name, email, role, companyName, country, city } = req.body;
  const newUser: User = {
    id: `usr-${Date.now()}`,
    name: name || 'Marketplace Member',
    email,
    role: role || 'BUYER',
    companyName: companyName || '',
    country: country || 'India',
    city: city || 'Surat',
    verificationLevel: 'NEW_SELLER',
    isVerified: false,
    createdAt: new Date().toISOString(),
  };
  db.users.push(newUser);
  currentUser = newUser;
  res.json({ success: true, user: currentUser, token: 'demo-jwt-token-session' });
});

// ==========================================
// 3. PRODUCTS & CATALOG
// ==========================================
apiRouter.get('/products', (req: Request, res: Response) => {
  const {
    q,
    category,
    subCategory,
    fabricType,
    material,
    country,
    city,
    minPrice,
    maxPrice,
    minGsm,
    maxGsm,
    moqMax,
    sort,
    featured,
    trending,
    supplierId,
  } = req.query;

  let list = [...db.products];

  if (q) {
    const query = String(q).toLowerCase();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        p.subCategory.toLowerCase().includes(query) ||
        p.material.toLowerCase().includes(query) ||
        p.fabricType.toLowerCase().includes(query) ||
        p.supplierName.toLowerCase().includes(query) ||
        p.countryOfOrigin.toLowerCase().includes(query) ||
        p.supplierCity.toLowerCase().includes(query)
    );
  }

  if (category) {
    list = list.filter((p) => p.category.toLowerCase() === String(category).toLowerCase());
  }

  if (subCategory) {
    list = list.filter((p) => p.subCategory.toLowerCase() === String(subCategory).toLowerCase());
  }

  if (fabricType) {
    list = list.filter((p) => p.fabricType.toLowerCase() === String(fabricType).toLowerCase());
  }

  if (material) {
    list = list.filter((p) => p.material.toLowerCase() === String(material).toLowerCase());
  }

  if (country) {
    list = list.filter((p) => p.countryOfOrigin.toLowerCase() === String(country).toLowerCase());
  }

  if (city) {
    list = list.filter((p) => p.supplierCity.toLowerCase() === String(city).toLowerCase());
  }

  if (supplierId) {
    list = list.filter((p) => p.supplierId === String(supplierId));
  }

  if (featured === 'true') {
    list = list.filter((p) => p.isFeatured);
  }

  if (trending === 'true') {
    list = list.filter((p) => p.isTrending);
  }

  if (minPrice) {
    list = list.filter((p) => p.wholesalePrice >= Number(minPrice));
  }

  if (maxPrice) {
    list = list.filter((p) => p.wholesalePrice <= Number(maxPrice));
  }

  if (minGsm) {
    list = list.filter((p) => p.gsm >= Number(minGsm));
  }

  if (maxGsm) {
    list = list.filter((p) => p.gsm <= Number(maxGsm));
  }

  if (moqMax) {
    list = list.filter((p) => p.moq <= Number(moqMax));
  }

  // Sorting
  if (sort === 'price-low') {
    list.sort((a, b) => a.wholesalePrice - b.wholesalePrice);
  } else if (sort === 'price-high') {
    list.sort((a, b) => b.wholesalePrice - a.wholesalePrice);
  } else if (sort === 'rating') {
    list.sort((a, b) => b.rating - a.rating);
  } else if (sort === 'sales') {
    list.sort((a, b) => b.salesCount - a.salesCount);
  } else {
    // Default newest
    list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  res.json({
    success: true,
    total: list.length,
    products: list,
  });
});

apiRouter.get('/products/:idOrSlug', (req: Request, res: Response) => {
  const { idOrSlug } = req.params;
  const product = db.products.find((p) => p.id === idOrSlug || p.slug === idOrSlug);
  if (!product) {
    return res.status(404).json({ success: false, message: 'Product not found' });
  }

  const supplier = db.suppliers.find((s) => s.id === product.supplierId);
  const reviews = db.reviews.filter((r) => r.targetId === product.id && r.targetType === 'PRODUCT');
  const related = db.products
    .filter((p) => p.id !== product.id && (p.category === product.category || p.material === product.material))
    .slice(0, 4);

  res.json({
    success: true,
    product,
    supplier,
    reviews,
    relatedProducts: related,
  });
});

apiRouter.post('/products', (req: Request, res: Response) => {
  const body = req.body;
  const newProduct: Product = {
    id: `prod-${Date.now()}`,
    name: body.name,
    slug: body.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    category: body.category || 'Fabrics',
    subCategory: body.subCategory || 'Cotton',
    images: body.images && body.images.length ? body.images : ['https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&auto=format&fit=crop&q=80'],
    description: body.description || '',
    retailPrice: Number(body.retailPrice) || 10,
    wholesalePrice: Number(body.wholesalePrice) || 6,
    bulkPrice: Number(body.bulkPrice) || 5,
    currency: 'USD',
    moq: Number(body.moq) || 100,
    unit: body.unit || 'Meters',
    stock: Number(body.stock) || 5000,
    tierPricing: body.tierPricing || [
      { minQty: 1, maxQty: 99, price: Number(body.retailPrice) || 10, label: 'Sample' },
      { minQty: Number(body.moq) || 100, price: Number(body.wholesalePrice) || 6, label: 'Wholesale' },
    ],
    fabricType: body.fabricType || 'Dyed Fabric',
    material: body.material || 'Cotton',
    composition: body.composition || '100% Cotton',
    width: body.width || '58 Inches',
    gsm: Number(body.gsm) || 180,
    weight: `${body.gsm || 180} g/m²`,
    color: Array.isArray(body.color) ? body.color : ['Custom Pantone'],
    pattern: body.pattern || 'Solid',
    finish: body.finish || 'Standard Mill Finish',
    usage: body.usage || ['Apparel', 'Garments'],
    countryOfOrigin: currentUser.country || 'India',
    supplierId: 'sup-1',
    supplierName: currentUser.companyName || currentUser.name,
    supplierCity: currentUser.city || 'Surat',
    supplierCountry: currentUser.country || 'India',
    verificationLevel: currentUser.verificationLevel || 'VERIFIED_SELLER',
    leadTime: body.leadTime || '7-14 Days',
    sampleAvailable: true,
    certifications: ['OEKO-TEX Standard 100'],
    rating: 5.0,
    reviewCount: 0,
    salesCount: 0,
    createdAt: new Date().toISOString(),
  };

  db.products.unshift(newProduct);
  res.json({ success: true, product: newProduct });
});

apiRouter.delete('/products/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  db.products = db.products.filter((p) => p.id !== id);
  res.json({ success: true, message: 'Product deleted' });
});

// ==========================================
// 4. SUPPLIERS & MANUFACTURERS
// ==========================================
apiRouter.get('/suppliers', (req: Request, res: Response) => {
  const { country, city, type, verifiedOnly, q } = req.query;
  let list = [...db.suppliers];

  if (q) {
    const query = String(q).toLowerCase();
    list = list.filter(
      (s) =>
        s.companyName.toLowerCase().includes(query) ||
        s.city.toLowerCase().includes(query) ||
        s.country.toLowerCase().includes(query) ||
        s.mainProducts.some((p) => p.toLowerCase().includes(query))
    );
  }

  if (country) {
    list = list.filter((s) => s.country.toLowerCase() === String(country).toLowerCase());
  }

  if (city) {
    list = list.filter((s) => s.city.toLowerCase() === String(city).toLowerCase());
  }

  if (type) {
    list = list.filter((s) => s.businessType.toLowerCase() === String(type).toLowerCase());
  }

  if (verifiedOnly === 'true') {
    list = list.filter((s) => s.verificationLevel === 'PREMIUM_SUPPLIER' || s.verificationLevel === 'MANUFACTURER_VERIFIED');
  }

  res.json({ success: true, suppliers: list });
});

apiRouter.get('/suppliers/:idOrSlug', (req: Request, res: Response) => {
  const { idOrSlug } = req.params;
  const supplier = db.suppliers.find((s) => s.id === idOrSlug || s.slug === idOrSlug);
  if (!supplier) {
    return res.status(404).json({ success: false, message: 'Supplier not found' });
  }

  const products = db.products.filter((p) => p.supplierId === supplier.id);
  const reviews = db.reviews.filter((r) => r.targetId === supplier.id && r.targetType === 'SUPPLIER');

  res.json({
    success: true,
    supplier,
    products,
    reviews,
  });
});

// ==========================================
// 5. RFQ & QUOTES
// ==========================================
apiRouter.get('/rfqs', (req: Request, res: Response) => {
  const { status, category, myOnly } = req.query;
  let list = [...db.rfqs];

  if (myOnly === 'true') {
    list = list.filter((r) => r.buyerId === currentUser.id);
  }

  if (status) {
    list = list.filter((r) => r.status.toLowerCase() === String(status).toLowerCase());
  }

  if (category) {
    list = list.filter((r) => r.category.toLowerCase() === String(category).toLowerCase());
  }

  // Populate quotes count & list
  list = list.map((r) => {
    const quotes = db.quotes.filter((q) => q.rfqId === r.id);
    return { ...r, quotesCount: quotes.length, quotes };
  });

  res.json({ success: true, rfqs: list });
});

apiRouter.post('/rfqs', (req: Request, res: Response) => {
  const body = req.body;
  const newRfq: RFQItem = {
    id: `rfq-${Date.now()}`,
    rfqNumber: `RFQ-2026-${Math.floor(Math.random() * 8999 + 1000)}`,
    buyerId: currentUser.id,
    buyerName: currentUser.name,
    buyerCompany: currentUser.companyName || 'Verified Global Buyer',
    buyerCountry: currentUser.country,
    productName: body.productName || 'Custom Textile Requirement',
    category: body.category || 'Fabrics',
    quantity: Number(body.quantity) || 1000,
    unit: body.unit || 'Meters',
    targetPrice: Number(body.targetPrice) || 3.50,
    destinationCountry: body.destinationCountry || currentUser.country,
    destinationCity: body.destinationCity || currentUser.city,
    deliveryDate: body.deliveryDate || '2026-10-31',
    specifications: body.specifications || {},
    additionalRequirements: body.additionalRequirements || 'Looking for high quality mill direct pricing.',
    referenceImages: body.referenceImages && body.referenceImages.length ? body.referenceImages : ['https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&auto=format&fit=crop&q=80'],
    status: 'PUBLISHED',
    quotesCount: 0,
    createdAt: new Date().toISOString(),
  };

  db.rfqs.unshift(newRfq);

  // Send notification to sellers
  db.notifications.unshift({
    id: `notif-${Date.now()}`,
    userId: 'usr-seller-1',
    type: 'RFQ',
    title: `New RFQ Published: ${newRfq.productName}`,
    message: `${newRfq.quantity} ${newRfq.unit} requested for destination ${newRfq.destinationCity}, ${newRfq.destinationCountry}`,
    link: '/rfq',
    read: false,
    createdAt: new Date().toISOString(),
  });

  res.json({ success: true, rfq: newRfq });
});

apiRouter.post('/rfqs/:id/quotes', (req: Request, res: Response) => {
  const { id } = req.params;
  const rfq = db.rfqs.find((r) => r.id === id);
  if (!rfq) {
    return res.status(404).json({ success: false, message: 'RFQ not found' });
  }

  const body = req.body;
  const supplier = db.suppliers[0]; // Active supplier
  const newQuote: QuoteItem = {
    id: `qt-${Date.now()}`,
    rfqId: rfq.id,
    supplierId: supplier.id,
    supplierName: supplier.companyName,
    supplierLogo: supplier.logo,
    supplierCountry: supplier.country,
    unitPrice: Number(body.unitPrice) || 2.80,
    moq: Number(body.moq) || rfq.quantity,
    totalAmount: (Number(body.unitPrice) || 2.80) * (Number(body.quantity) || rfq.quantity),
    shippingCost: Number(body.shippingCost) || 300,
    leadTimeDays: Number(body.leadTimeDays) || 7,
    paymentTerms: body.paymentTerms || '30% Advance, 70% Dispatch',
    validUntil: body.validUntil || '2026-10-15',
    notes: body.notes || 'Ready stock available in mill warehouse with test certificates.',
    status: 'PENDING',
    createdAt: new Date().toISOString(),
  };

  db.quotes.push(newQuote);
  rfq.status = 'QUOTED';
  rfq.quotesCount = (rfq.quotesCount || 0) + 1;

  // Notify buyer
  db.notifications.unshift({
    id: `notif-${Date.now()}`,
    userId: rfq.buyerId,
    type: 'QUOTE',
    title: `Quote Received for ${rfq.productName}`,
    message: `${supplier.companyName} submitted a quote of $${newQuote.unitPrice}/${rfq.unit}.`,
    link: '/rfq',
    read: false,
    createdAt: new Date().toISOString(),
  });

  res.json({ success: true, quote: newQuote });
});

apiRouter.post('/quotes/:id/accept', (req: Request, res: Response) => {
  const { id } = req.params;
  const quote = db.quotes.find((q) => q.id === id);
  if (!quote) {
    return res.status(404).json({ success: false, message: 'Quote not found' });
  }
  quote.status = 'ACCEPTED';
  const rfq = db.rfqs.find((r) => r.id === quote.rfqId);
  if (rfq) {
    rfq.status = 'ACCEPTED';
  }
  res.json({ success: true, quote });
});

// ==========================================
// 6. ORDERS & CHECKOUT
// ==========================================
apiRouter.get('/orders', (_req: Request, res: Response) => {
  res.json({ success: true, orders: db.orders });
});

apiRouter.get('/orders/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  const order = db.orders.find((o) => o.id === id || o.orderNumber === id);
  if (!order) {
    return res.status(404).json({ success: false, message: 'Order not found' });
  }
  res.json({ success: true, order });
});

apiRouter.post('/orders', async (req: Request, res: Response) => {
  const body = req.body;
  const orderItems = (body.items || []).map((item: any) => {
    const prod = db.products.find((p) => p.id === item.productId);
    const qty = Number(item.quantity) || 1;
    // Server-side price calculation based on MOQ tier
    let unitPrice = prod ? prod.retailPrice : 10;
    if (prod) {
      if (qty >= 5000 && prod.bulkPrice) {
        unitPrice = prod.bulkPrice;
      } else if (qty >= prod.moq) {
        unitPrice = prod.wholesalePrice;
      }
    }

    return {
      id: `item-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      orderId: '',
      productId: item.productId,
      productName: prod ? prod.name : item.productName || 'Textile Item',
      productImage: prod && prod.images[0] ? prod.images[0] : item.productImage,
      supplierId: prod ? prod.supplierId : 'sup-1',
      supplierName: prod ? prod.supplierName : 'Verified Mill',
      quantity: qty,
      unit: prod ? prod.unit : 'Meters',
      unitPrice,
      totalPrice: unitPrice * qty,
      selectedColor: item.selectedColor || 'Standard',
      status: 'PROCESSING' as const,
    };
  });

  const subtotal = orderItems.reduce((acc: number, item: any) => acc + item.totalPrice, 0);
  const tax = Number((subtotal * 0.05).toFixed(2));
  const shippingCost = Number(body.shippingCost) || 45;
  const discount = Number(body.discount) || 0;
  const totalAmount = Number((subtotal + tax + shippingCost - discount).toFixed(2));

  const newOrder: Order = {
    id: `ord-${Date.now()}`,
    orderNumber: `GTM-ORD-${Math.floor(Math.random() * 89999 + 10000)}`,
    buyerId: currentUser.id,
    buyerName: body.shippingAddress?.fullName || currentUser.name,
    buyerEmail: currentUser.email,
    buyerPhone: body.shippingAddress?.phone || '+91 98201 44556',
    shippingAddress: body.shippingAddress || {
      fullName: currentUser.name,
      address: 'Plot 104, Industrial Textile Park',
      city: currentUser.city,
      state: 'State',
      country: currentUser.country,
      postalCode: '394230',
    },
    items: orderItems,
    subtotal,
    tax,
    shippingCost,
    discount,
    totalAmount,
    currency: 'USD',
    paymentMethod: body.paymentMethod || 'UPI / Online Card',
    paymentStatus: 'PAID',
    orderStatus: 'PROCESSING',
    trackingNumber: `TRK-${Date.now().toString().slice(-6)}`,
    shippingCarrier: 'Global Express Freight Network',
    estimatedDelivery: '2026-09-08',
    createdAt: new Date().toISOString(),
  };

  db.orders.unshift(newOrder);

  // Add notification
  db.notifications.unshift({
    id: `notif-${Date.now()}`,
    userId: currentUser.id,
    type: 'ORDER',
    title: `Order Placed Successfully: #${newOrder.orderNumber}`,
    message: `Payment of $${newOrder.totalAmount} confirmed. Your order is being prepared by verified mills.`,
    link: `/orders/${newOrder.id}`,
    read: false,
    createdAt: new Date().toISOString(),
  });

  res.json({ success: true, order: newOrder });
});

// ==========================================
// 7. SERVICES (CURRENCY, SHIPPING, PAYMENTS, AI)
// ==========================================
apiRouter.get('/currency/rates', (_req: Request, res: Response) => {
  res.json({ success: true, rates: currencyService.getRates() });
});

apiRouter.post('/shipping/calculate', (req: Request, res: Response) => {
  const { originCountry, destinationCountry, weightKg, isBulk } = req.body;
  const rates = shippingService.calculateRates(
    originCountry || 'India',
    destinationCountry || 'United States',
    Number(weightKg) || 25,
    Boolean(isBulk)
  );
  res.json({ success: true, rates });
});

apiRouter.get('/shipping/track/:trackingNumber', (req: Request, res: Response) => {
  const { trackingNumber } = req.params;
  const info = shippingService.getTrackingInfo(trackingNumber);
  res.json({ success: true, tracking: info });
});

apiRouter.post('/payments/create-intent', async (req: Request, res: Response) => {
  const { orderId, amount, currency, method } = req.body;
  const intent = await paymentService.createPaymentIntent(orderId, amount, currency, method);
  res.json({ success: true, paymentIntent: intent });
});

apiRouter.post('/ai/advisor', async (req: Request, res: Response) => {
  const { query, context } = req.body;
  const response = await textileAIService.askTextileAdvisor(query, context);
  res.json({ success: true, reply: response });
});

apiRouter.post('/ai/gsm-calculator', async (req: Request, res: Response) => {
  const { weightGrams, lengthCm, widthCm } = req.body;
  const result = await textileAIService.calculateGSM(Number(weightGrams) || 18, Number(lengthCm) || 100, Number(widthCm) || 100);
  res.json({ success: true, ...result });
});

// ==========================================
// 8. MESSAGES & CONVERSATIONS
// ==========================================
apiRouter.get('/conversations', (_req: Request, res: Response) => {
  res.json({ success: true, conversations: db.conversations });
});

apiRouter.get('/conversations/:id/messages', (req: Request, res: Response) => {
  const { id } = req.params;
  const messages = db.messages.filter((m) => m.conversationId === id);
  res.json({ success: true, messages });
});

apiRouter.post('/conversations/:id/messages', (req: Request, res: Response) => {
  const { id } = req.params;
  const { text, attachedProductId, attachedQuoteId } = req.body;

  const newMsg: Message = {
    id: `msg-${Date.now()}`,
    conversationId: id,
    senderId: currentUser.id,
    senderName: currentUser.name,
    senderRole: currentUser.role,
    text,
    attachedProductId,
    attachedQuoteId,
    createdAt: new Date().toISOString(),
    read: true,
  };

  db.messages.push(newMsg);

  const conv = db.conversations.find((c) => c.id === id);
  if (conv) {
    conv.lastMessage = text;
    conv.lastMessageAt = newMsg.createdAt;
  }

  res.json({ success: true, message: newMsg });
});

// ==========================================
// 9. REVIEWS & NOTIFICATIONS
// ==========================================
apiRouter.get('/notifications', (_req: Request, res: Response) => {
  res.json({ success: true, notifications: db.notifications });
});

apiRouter.patch('/notifications/read-all', (_req: Request, res: Response) => {
  db.notifications.forEach((n) => (n.read = true));
  res.json({ success: true, message: 'All notifications marked as read' });
});

apiRouter.post('/reviews', (req: Request, res: Response) => {
  const { targetType, targetId, rating, title, comment } = req.body;
  const newRev: Review = {
    id: `rev-${Date.now()}`,
    targetType: targetType || 'PRODUCT',
    targetId,
    userId: currentUser.id,
    userName: currentUser.name,
    userCountry: currentUser.country,
    rating: Number(rating) || 5,
    title: title || 'Verified Quality Feedback',
    comment: comment || '',
    verifiedPurchase: true,
    createdAt: new Date().toISOString(),
  };
  db.reviews.unshift(newRev);
  res.json({ success: true, review: newRev });
});

// ==========================================
// 10. ADMIN & ANALYTICS
// ==========================================
apiRouter.get('/admin/analytics', (_req: Request, res: Response) => {
  const totalRevenue = db.orders.reduce((acc, o) => acc + o.totalAmount, 0);
  res.json({
    success: true,
    stats: {
      totalUsers: db.users.length + 1420,
      totalSellers: db.suppliers.length + 840,
      totalBuyers: 1250,
      totalProducts: db.products.length + 4200,
      totalOrders: db.orders.length + 860,
      totalRevenue: totalRevenue + 3482000,
      totalRFQs: db.rfqs.length + 650,
      totalQuotes: db.quotes.length + 1480,
      conversionRate: '4.8%',
      topCountries: [
        { name: 'India', flag: '🇮🇳', orders: 420, revenue: 1450000 },
        { name: 'United States', flag: '🇺🇸', orders: 280, revenue: 1120000 },
        { name: 'United Arab Emirates', flag: '🇦🇪', orders: 190, revenue: 680000 },
        { name: 'Turkey', flag: '🇹🇷', orders: 140, revenue: 490000 },
        { name: 'Vietnam', flag: '🇻🇳', orders: 110, revenue: 380000 },
      ],
      topCategories: [
        { name: 'Fabrics', share: 42, count: 2400 },
        { name: 'Garments', share: 26, count: 1500 },
        { name: 'Yarn', share: 18, count: 980 },
        { name: 'Home Textiles', share: 9, count: 520 },
        { name: 'Textile Machinery', share: 5, count: 180 },
      ],
    },
  });
});

apiRouter.get('/admin/users', (_req: Request, res: Response) => {
  res.json({ success: true, users: db.users });
});

apiRouter.get('/admin/coupons', (_req: Request, res: Response) => {
  res.json({ success: true, coupons: db.coupons });
});

apiRouter.post('/admin/coupons', (req: Request, res: Response) => {
  const { code, discountPercent, minOrderAmount } = req.body;
  const newCoupon = {
    id: `cpn-${Date.now()}`,
    code: code.toUpperCase(),
    discountPercent: Number(discountPercent) || 10,
    minOrderAmount: Number(minOrderAmount) || 100,
    expiresAt: '2026-12-31',
    isActive: true,
  };
  db.coupons.push(newCoupon);
  res.json({ success: true, coupon: newCoupon });
});

apiRouter.get('/admin/tickets', (_req: Request, res: Response) => {
  res.json({ success: true, tickets: db.tickets });
});
