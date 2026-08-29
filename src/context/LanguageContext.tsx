import React, { createContext, useContext, useState } from 'react';

export interface Language {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
  dir: 'ltr' | 'rtl';
}

export const LANGUAGES: Language[] = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇬🇧', dir: 'ltr' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳', dir: 'ltr' },
  { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી', flag: '🇮🇳', dir: 'ltr' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', flag: '🇦🇪', dir: 'rtl' },
  { code: 'es', name: 'Spanish', nativeName: 'Español', flag: '🇪🇸', dir: 'ltr' },
  { code: 'fr', name: 'French', nativeName: 'Français', flag: '🇫🇷', dir: 'ltr' },
];

const TRANSLATIONS: Record<string, Record<string, string>> = {
  en: {
    tagline: 'Connect. Source. Trade. Grow.',
    heroHeadline: 'Connect With the Global Textile Industry',
    heroSub: 'Discover manufacturers, suppliers, fabrics, garments and textile products from around the world.',
    exploreMarketplace: 'Explore Marketplace',
    findSuppliers: 'Find Suppliers',
    sellMarketplace: 'Sell on Our Marketplace',
    searchPlaceholder: 'Search fabrics, products, manufacturers or suppliers...',
    requestQuote: 'Request a Quote',
    moq: 'MOQ',
    wholesalePrice: 'Wholesale Price',
    retailPrice: 'Retail Price',
    addToCart: 'Add to Cart',
    buyNow: 'Buy Now',
    verifiedSeller: 'Verified Seller',
    manufacturerVerified: 'Manufacturer Verified',
    premiumSupplier: 'Premium Supplier',
    startSourcing: 'Start Sourcing',
    startSelling: 'Start Selling',
  },
  hi: {
    tagline: 'जुड़ें. स्रोत बनाएं. व्यापार करें. आगे बढ़ें.',
    heroHeadline: 'वैश्विक कपड़ा उद्योग से जुड़ें',
    heroSub: 'दुनिया भर से कपड़ा निर्माताओं, आपूर्तिकर्ताओं, कपड़ों और वस्त्र उत्पादों की खोज करें।',
    exploreMarketplace: 'बाज़ार देखें',
    findSuppliers: 'सप्लायर्स खोजें',
    sellMarketplace: 'हमारे बाज़ार में बेचें',
    searchPlaceholder: 'कपड़े, उत्पाद, निर्माता या आपूर्तिकर्ता खोजें...',
    requestQuote: 'कोटेशन का अनुरोध करें',
    moq: 'न्यूनतम ऑर्डर',
    wholesalePrice: 'थोक मूल्य',
    retailPrice: 'खुदरा मूल्य',
    addToCart: 'कार्ट में जोड़ें',
    buyNow: 'अभी खरीदें',
    verifiedSeller: 'सत्यापित विक्रेता',
    manufacturerVerified: 'सत्यापित निर्माता',
    premiumSupplier: 'प्रीमियम आपूर्तिकर्ता',
    startSourcing: 'सोर्सिंग शुरू करें',
    startSelling: 'बेचना शुरू करें',
  },
  gu: {
    tagline: 'જોડાઓ. સોર્સ કરો. વેપાર કરો. આગળ વધો.',
    heroHeadline: 'વૈશ્વિક ટેક્સટાઇલ ઉદ્યોગ સાથે જોડાઓ',
    heroSub: 'વિશ્વભરમાંથી કાપડ ઉત્પાદકો, સપ્લાયર્સ અને ગારમેન્ટ્સ શોધો.',
    exploreMarketplace: 'માર્કેટપ્લેસ જુઓ',
    findSuppliers: 'સપ્લાયર્સ શોધો',
    sellMarketplace: 'અહીં વેચાણ કરો',
    searchPlaceholder: 'કાપડ, પ્રોડક્ટ્સ અથવા મિલ શોધો...',
    requestQuote: 'ક્વોટ માંગો',
    moq: 'લઘુત્તમ ઓર્ડર',
    wholesalePrice: 'જથ્થાબંધ ભાવ',
    retailPrice: 'છૂટક ભાવ',
    addToCart: 'કાર્ટમાં ઉમેરો',
    buyNow: 'હવે ખરીદો',
    verifiedSeller: 'ચકાસાયેલ વિક્રેતા',
    manufacturerVerified: 'ચકાસાયેલ ઉત્પાદક',
    premiumSupplier: 'પ્રીમિયમ સપ્લાયર',
    startSourcing: 'સોર્સિંગ શરૂ કરો',
    startSelling: 'વેચાણ શરૂ કરો',
  },
  ar: {
    tagline: 'تواصل. استورد. تاجر. انمو.',
    heroHeadline: 'تواصل مع صناعة النسيج العالمية',
    heroSub: 'اكتشف الشركات المصنعة والموردين والأقمشة والملابس من جميع أنحاء العالم.',
    exploreMarketplace: 'استكشف السوق',
    findSuppliers: 'ابحث عن الموردين',
    sellMarketplace: 'بيع في سوقنا',
    searchPlaceholder: 'ابحث عن الأقمشة أو الموردين أو المصانع...',
    requestQuote: 'طلب عرض سعر',
    moq: 'الحد الأدنى للطلب',
    wholesalePrice: 'سعر الجملة',
    retailPrice: 'سعر التجزئة',
    addToCart: 'أضف إلى السلة',
    buyNow: 'اشتري الآن',
    verifiedSeller: 'بائع معتمد',
    manufacturerVerified: 'مصنع معتمد',
    premiumSupplier: 'مورد متميز',
    startSourcing: 'ابدأ الاستيراد',
    startSelling: 'ابدأ البيع',
  },
  es: {
    tagline: 'Conecta. Abastece. Comercia. Crece.',
    heroHeadline: 'Conecta con la Industria Textil Global',
    heroSub: 'Descubre fabricantes, proveedores, telas y prendas de vestir de todo el mundo.',
    exploreMarketplace: 'Explorar Mercado',
    findSuppliers: 'Buscar Proveedores',
    sellMarketplace: 'Vender en el Mercado',
    searchPlaceholder: 'Buscar telas, productos, fabricantes o proveedores...',
    requestQuote: 'Solicitar Cotización',
    moq: 'Pedido Mínimo',
    wholesalePrice: 'Precio Mayorista',
    retailPrice: 'Precio Minorista',
    addToCart: 'Añadir al Carrito',
    buyNow: 'Comprar Ahora',
    verifiedSeller: 'Vendedor Verificado',
    manufacturerVerified: 'Fabricante Verificado',
    premiumSupplier: 'Proveedor Premium',
    startSourcing: 'Comenzar a Abastecerse',
    startSelling: 'Comenzar a Vender',
  },
  fr: {
    tagline: 'Connecter. S\'approvisionner. Commercer. Grandir.',
    heroHeadline: 'Connectez-vous à l\'Industrie Textile Mondiale',
    heroSub: 'Découvrez des fabricants, des fournisseurs, des tissus et des vêtements du monde entier.',
    exploreMarketplace: 'Explorer le Marché',
    findSuppliers: 'Trouver des Fournisseurs',
    sellMarketplace: 'Vendre sur notre Marché',
    searchPlaceholder: 'Rechercher des tissus, des produits ou des fabricants...',
    requestQuote: 'Demander un Devis',
    moq: 'Quantité Minimale',
    wholesalePrice: 'Prix de Gros',
    retailPrice: 'Prix de Détail',
    addToCart: 'Ajouter au Panier',
    buyNow: 'Acheter Maintenant',
    verifiedSeller: 'Vendeur Vérifié',
    manufacturerVerified: 'Fabricant Vérifié',
    premiumSupplier: 'Fournisseur Premium',
    startSourcing: 'Commencer l\'Approvisionnement',
    startSelling: 'Commencer à Vendre',
  }
};

interface LanguageContextType {
  currentLanguage: Language;
  setLanguage: (code: string) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentLangCode, setCurrentLangCode] = useState('en');

  const currentLanguage = LANGUAGES.find((l) => l.code === currentLangCode) || LANGUAGES[0];

  const t = (key: string): string => {
    return TRANSLATIONS[currentLangCode]?.[key] || TRANSLATIONS.en[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ currentLanguage, setLanguage: setCurrentLangCode, t }}>
      <div dir={currentLanguage.dir}>{children}</div>
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
