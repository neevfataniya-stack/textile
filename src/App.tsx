import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CurrencyProvider } from './context/CurrencyContext';
import { LanguageProvider } from './context/LanguageContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';

import { ActivePage, Product, SupplierProfile } from './types';
import { api } from './services/api';

// Layout
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';

// Pages
import { HomePage } from './pages/HomePage';
import { MarketplacePage } from './pages/MarketplacePage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CategoriesPage } from './pages/CategoriesPage';
import { SuppliersPage } from './pages/SuppliersPage';
import { SupplierDetailPage } from './pages/SupplierDetailPage';
import { ManufacturersPage } from './pages/ManufacturersPage';
import { WholesalePage } from './pages/WholesalePage';
import { RFQPage } from './pages/RFQPage';
import { TextileCitiesPage } from './pages/TextileCitiesPage';
import { GlobalSourcingPage } from './pages/GlobalSourcingPage';
import { KnowledgeCenterPage } from './pages/KnowledgeCenterPage';
import { BlogPage } from './pages/BlogPage';
import { HelpCenterPage } from './pages/HelpCenterPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { BuyerDashboard } from './pages/BuyerDashboard';
import { SellerDashboard } from './pages/SellerDashboard';
import { AdminDashboard } from './pages/AdminDashboard';

// Modals
import { QuickViewModal } from './components/modals/QuickViewModal';
import { RFQModal } from './components/modals/RFQModal';
import { ChatModal } from './components/modals/ChatModal';
import { AuthModal } from './components/modals/AuthModal';
import { AITextileAssistantModal } from './components/modals/AITextileAssistantModal';
import { CompareModal } from './components/modals/CompareModal';

function MainAppContent() {
  const { user } = useAuth();

  // Navigation State
  const [currentPage, setCurrentPage] = useState<ActivePage>('home');
  const [pagePayload, setPagePayload] = useState<any>({});

  // Global Data
  const [products, setProducts] = useState<Product[]>([]);
  const [suppliers, setSuppliers] = useState<SupplierProfile[]>([]);
  const [loading, setLoading] = useState(true);

  // Search Filter propagation
  const [searchQuery, setSearchQuery] = useState('');
  const [searchCategory, setSearchCategory] = useState('');

  // Modals state
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [rfqModalOpen, setRfqModalOpen] = useState(false);
  const [rfqTargetProduct, setRfqTargetProduct] = useState<Product | undefined>(undefined);
  const [chatModalOpen, setChatModalOpen] = useState(false);
  const [chatSupplier, setChatSupplier] = useState<SupplierProfile | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [aiModalOpen, setAiModalOpen] = useState(false);
  const [compareModalOpen, setCompareModalOpen] = useState(false);

  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    setLoading(true);
    try {
      const [prodRes, supRes] = await Promise.all([
        api.getProducts({}),
        api.getSuppliers({}),
      ]);

      if (prodRes.success) setProducts(prodRes.products);
      if (supRes.success) setSuppliers(supRes.suppliers);
    } catch (err) {
      console.error('Failed to load initial marketplace data', err);
    } finally {
      setLoading(false);
    }
  };

  const handleNavigate = (page: ActivePage, payload?: any) => {
    setCurrentPage(page);
    if (payload) {
      setPagePayload(payload);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchSubmit = (query: string, category?: string) => {
    setSearchQuery(query);
    setSearchCategory(category || '');
    handleNavigate('marketplace');
  };

  const handleOpenRFQ = (product?: Product) => {
    setRfqTargetProduct(product);
    setRfqModalOpen(true);
  };

  const handleContactSupplier = (supplier: SupplierProfile) => {
    setChatSupplier(supplier);
    setChatModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans antialiased selection:bg-blue-600 selection:text-white">
      {/* Global Header */}
      <Header
        activePage={currentPage}
        onNavigate={handleNavigate}
        onOpenAuthModal={() => setAuthModalOpen(true)}
        onOpenRFQModal={() => handleOpenRFQ()}
        onOpenCompareModal={() => setCompareModalOpen(true)}
        onOpenAIModal={() => setAiModalOpen(true)}
        onSearchSubmit={handleSearchSubmit}
      />

      {/* Main Routed Page Content */}
      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            products={products}
            suppliers={suppliers}
            onNavigate={handleNavigate}
            onQuickView={(p) => setQuickViewProduct(p)}
            onOpenRFQ={handleOpenRFQ}
            onContactSupplier={handleContactSupplier}
            onOpenAIModal={() => setAiModalOpen(true)}
            onSearchSubmit={handleSearchSubmit}
          />
        )}

        {currentPage === 'marketplace' && (
          <MarketplacePage
            initialSearch={searchQuery}
            initialCategory={searchCategory}
            onNavigate={handleNavigate}
            onQuickView={(p) => setQuickViewProduct(p)}
            onOpenRFQ={handleOpenRFQ}
          />
        )}

        {currentPage === 'product-detail' && (
          <ProductDetailPage
            productId={pagePayload.productId || (products[0]?.id ?? 'prod-1')}
            onNavigate={handleNavigate}
            onOpenRFQ={handleOpenRFQ}
            onContactSupplier={handleContactSupplier}
            onQuickView={(p) => setQuickViewProduct(p)}
          />
        )}

        {currentPage === 'categories' && (
          <CategoriesPage
            onNavigate={handleNavigate}
            onSearchSubmit={handleSearchSubmit}
          />
        )}

        {currentPage === 'suppliers' && (
          <SuppliersPage
            suppliers={suppliers}
            onNavigate={handleNavigate}
            onContactSupplier={handleContactSupplier}
          />
        )}

        {currentPage === 'supplier-detail' && (
          <SupplierDetailPage
            supplierId={pagePayload.supplierId || (suppliers[0]?.id ?? 'sup-1')}
            onNavigate={handleNavigate}
            onQuickView={(p) => setQuickViewProduct(p)}
            onOpenRFQ={handleOpenRFQ}
            onContactSupplier={handleContactSupplier}
          />
        )}

        {currentPage === 'manufacturers' && (
          <ManufacturersPage
            suppliers={suppliers}
            onNavigate={handleNavigate}
            onContactSupplier={handleContactSupplier}
          />
        )}

        {currentPage === 'wholesale' && (
          <WholesalePage
            products={products}
            onNavigate={handleNavigate}
            onQuickView={(p) => setQuickViewProduct(p)}
            onOpenRFQ={handleOpenRFQ}
          />
        )}

        {currentPage === 'rfq' && (
          <RFQPage
            onNavigate={handleNavigate}
            onOpenRFQ={() => handleOpenRFQ()}
          />
        )}

        {currentPage === 'textile-cities' && (
          <TextileCitiesPage
            onNavigate={handleNavigate}
            onSearchSubmit={handleSearchSubmit}
          />
        )}

        {currentPage === 'global-sourcing' && (
          <GlobalSourcingPage
            onNavigate={handleNavigate}
            onSearchSubmit={handleSearchSubmit}
          />
        )}

        {currentPage === 'knowledge-center' && (
          <KnowledgeCenterPage
            onOpenAIModal={() => setAiModalOpen(true)}
          />
        )}

        {currentPage === 'blog' && <BlogPage />}

        {currentPage === 'help-center' && <HelpCenterPage />}

        {currentPage === 'cart' && <CartPage onNavigate={handleNavigate} />}

        {currentPage === 'checkout' && <CheckoutPage onNavigate={handleNavigate} />}

        {currentPage === 'buyer-dashboard' && (
          <BuyerDashboard
            onNavigate={handleNavigate}
            onOpenRFQ={() => handleOpenRFQ()}
          />
        )}

        {currentPage === 'seller-dashboard' && (
          <SellerDashboard onNavigate={handleNavigate} />
        )}

        {currentPage === 'admin-dashboard' && (
          <AdminDashboard onNavigate={handleNavigate} />
        )}
      </main>

      {/* Global Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenRFQModal={() => handleOpenRFQ()}
        onOpenAIModal={() => setAiModalOpen(true)}
      />

      {/* Global Modals */}
      <QuickViewModal
        isOpen={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        product={quickViewProduct}
        onOpenRFQ={(p) => handleOpenRFQ(p)}
        onViewFullDetail={(p) => handleNavigate('product-detail', { productId: p.id })}
      />

      <RFQModal
        isOpen={rfqModalOpen}
        onClose={() => setRfqModalOpen(false)}
        initialProduct={rfqTargetProduct}
      />

      <ChatModal
        isOpen={chatModalOpen}
        onClose={() => setChatModalOpen(false)}
        supplier={chatSupplier}
      />

      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
      />

      <AITextileAssistantModal
        isOpen={aiModalOpen}
        onClose={() => setAiModalOpen(false)}
        onOpenRFQ={() => handleOpenRFQ()}
      />

      <CompareModal
        isOpen={compareModalOpen}
        onClose={() => setCompareModalOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <CurrencyProvider>
        <AuthProvider>
          <WishlistProvider>
            <CartProvider>
              <MainAppContent />
            </CartProvider>
          </WishlistProvider>
        </AuthProvider>
      </CurrencyProvider>
    </LanguageProvider>
  );
}
