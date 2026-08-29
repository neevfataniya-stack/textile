export interface TextileCity {
  slug: string;
  name: string;
  country: string;
  countryFlag: string;
  specialization: string;
  description: string;
  heroImage: string;
  factoriesCount: number;
  monthlyCapacity: string;
  keyProducts: string[];
  majorMarkets: string[];
}

export interface TextileCountry {
  slug: string;
  name: string;
  flag: string;
  region: string;
  description: string;
  exportVolume: string;
  topCities: string[];
  keyStrengths: string[];
  heroImage: string;
}

export interface KnowledgeGuide {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  summary: string;
  content: string;
  keyTakeaways: string[];
}

export interface BlogArticle {
  slug: string;
  title: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  coverImage: string;
  summary: string;
  content: string;
}

export const CATEGORIES_DATA = [
  {
    name: 'Fabrics',
    slug: 'fabrics',
    icon: 'Layers',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&auto=format&fit=crop&q=80',
    description: 'Woven, knitted, dyed, and printed raw and finished textiles in pure and blended fibers.',
    subCategories: [
      'Cotton', 'Polyester', 'Rayon', 'Viscose', 'Silk', 'Linen', 'Wool', 'Nylon', 'Acrylic',
      'Georgette', 'Chiffon', 'Velvet', 'Denim', 'Lace', 'Knitted Fabric', 'Printed Fabric', 'Dyed Fabric'
    ],
  },
  {
    name: 'Yarn',
    slug: 'yarn',
    icon: 'Disc',
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&auto=format&fit=crop&q=80',
    description: 'Natural, synthetic, blended, ring spun, open end, and textured filament yarns on paper cones.',
    subCategories: [
      'Cotton Yarn', 'Polyester Yarn', 'Wool Yarn', 'Blended Yarn', 'Spun Yarn', 'Filament Yarn', 'Melange Yarn', 'Viscose Yarn'
    ],
  },
  {
    name: 'Garments',
    slug: 'garments',
    icon: 'Shirt',
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&auto=format&fit=crop&q=80',
    description: 'Ready-to-wear apparel, streetwear blanks, ethnic designer collections, and uniforms.',
    subCategories: [
      'T-Shirts', 'Shirts', 'Dresses', 'Kurtis', 'Sarees', 'Suits', 'Jeans', 'Sportswear', 'Kids Wear', 'Uniforms'
    ],
  },
  {
    name: 'Home Textiles',
    slug: 'home-textiles',
    icon: 'Home',
    image: 'https://images.unsplash.com/photo-1616046229478-9901c5536a45?w=800&auto=format&fit=crop&q=80',
    description: 'Hotel linen, plush terry towels, luxury blankets, upholstery velvet, and designer curtains.',
    subCategories: [
      'Bedsheets', 'Curtains', 'Towels', 'Blankets', 'Carpets', 'Cushion Covers', 'Table Linen', 'Rugs'
    ],
  },
  {
    name: 'Textile Accessories',
    slug: 'textile-accessories',
    icon: 'Tag',
    image: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=800&auto=format&fit=crop&q=80',
    description: 'High-grade buttons, zippers, woven branding labels, embroidery threads, and trims.',
    subCategories: [
      'Buttons', 'Zippers', 'Labels', 'Threads', 'Embroidery Materials', 'Packaging Materials', 'Elastic Tapes', 'Badges'
    ],
  },
  {
    name: 'Textile Machinery',
    slug: 'textile-machinery',
    icon: 'Cpu',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&auto=format&fit=crop&q=80',
    description: 'Heavy industrial knitting machines, digital fabric printers, electronic looms, and dye lines.',
    subCategories: [
      'Weaving Machines', 'Knitting Machines', 'Dyeing Machines', 'Printing Machines', 'Sewing Machines', 'Finishing Machines'
    ],
  },
];

export const TEXTILE_CITIES: TextileCity[] = [
  {
    slug: 'surat',
    name: 'Surat',
    country: 'India',
    countryFlag: '🇮🇳',
    specialization: 'Synthetic Fabrics, Jacquard, Sarees & Digital Print Viscose',
    description: 'Known as the Silk City of India and the synthetic textile hub of Asia, Surat houses over 800,000 power looms and 450 modern processing and digital dyeing houses.',
    heroImage: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&auto=format&fit=crop&q=80',
    factoriesCount: 4200,
    monthlyCapacity: '35,000,000 Meters',
    keyProducts: ['Viscose Georgette', 'Banarasi Silk Brocade', 'Crepe Chiffon', 'Polyester Satin', 'Designer Saree Bases'],
    majorMarkets: ['USA', 'UAE', 'UK', 'Australia', 'Saudi Arabia'],
  },
  {
    slug: 'tiruppur',
    name: 'Tiruppur',
    country: 'India',
    countryFlag: '🇮🇳',
    specialization: 'Cotton Knitwear, Eco-Dyeing & International Apparel Export',
    description: 'Known as the Knit City of India, Tiruppur produces more than 70% of India’s knitwear garment exports with world-leading Zero Liquid Discharge (ZLD) dyeing facilities.',
    heroImage: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&auto=format&fit=crop&q=80',
    factoriesCount: 3100,
    monthlyCapacity: '45,000,000 Pieces',
    keyProducts: ['Organic Cotton T-Shirts', 'Single Jersey Knits', 'French Terry Hoodies', 'Polo Shirts', 'Babywear'],
    majorMarkets: ['USA', 'European Union', 'UK', 'Japan'],
  },
  {
    slug: 'bhilwara',
    name: 'Bhilwara',
    country: 'India',
    countryFlag: '🇮🇳',
    specialization: 'Poly-Viscose Formal Suitings & Heavy Industrial Denim',
    description: 'The Textile City of Rajasthan, Bhilwara is a global center for polyester-viscose blended suitings, corporate uniform textiles, and heavy shuttle-loomed selvage denim rolls.',
    heroImage: 'https://images.unsplash.com/photo-1542272604-780c96856592?w=800&auto=format&fit=crop&q=80',
    factoriesCount: 1200,
    monthlyCapacity: '22,000,000 Meters',
    keyProducts: ['Poly-Viscose Suiting', '14.5oz Raw Selvage Denim', 'Uniform Twill', 'Worsted Wool Blends'],
    majorMarkets: ['USA', 'Vietnam', 'Bangladesh', 'Turkey'],
  },
  {
    slug: 'panipat',
    name: 'Panipat',
    country: 'India',
    countryFlag: '🇮🇳',
    specialization: 'Recycled Shoddy Yarns, Mink Blankets & Home Textiles',
    description: 'Dubbed the Cast-Off Capital of the World, Panipat is the world’s leading hub for recycled cotton and synthetic fiber spinning, jacquard curtains, bathmats, and embossed mink blankets.',
    heroImage: 'https://images.unsplash.com/photo-1616046229478-9901c5536a45?w=800&auto=format&fit=crop&q=80',
    factoriesCount: 1800,
    monthlyCapacity: '15,000,000 Blankets & Units',
    keyProducts: ['Embossed Mink Blankets', 'Recycled Cotton Rugs', 'Jacquard Curtains', 'Hotel Terry Towels'],
    majorMarkets: ['USA', 'Germany', 'Australia', 'Saudi Arabia'],
  },
  {
    slug: 'bursa',
    name: 'Bursa',
    country: 'Turkey',
    countryFlag: '🇹🇷',
    specialization: 'Luxury Velvet, Upholstery & Premium European Wovens',
    description: 'Historical terminal of the ancient Silk Road, modern Bursa is Europe and the Mediterranean’s leading producer of luxury jacquard velvet, curtain fabrics, and high-end apparel wovens.',
    heroImage: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&auto=format&fit=crop&q=80',
    factoriesCount: 950,
    monthlyCapacity: '12,000,000 Meters',
    keyProducts: ['Cotton Velvet', 'Chenille Upholstery', 'Linen Blend Curtains', 'Twill Suitings'],
    majorMarkets: ['Germany', 'France', 'Italy', 'UK', 'USA'],
  },
  {
    slug: 'dhaka',
    name: 'Dhaka',
    country: 'Bangladesh',
    countryFlag: '🇧🇩',
    specialization: 'High Volume Ready-Made Garments & Eco Denim Manufacturing',
    description: 'The epicenter of South Asian ready-made garment manufacturing, boasting hundreds of LEED Platinum certified factories supplying high-street retail brands worldwide.',
    heroImage: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=800&auto=format&fit=crop&q=80',
    factoriesCount: 4500,
    monthlyCapacity: '80,000,000 Garments',
    keyProducts: ['Washed Denim Jeans', 'Casual Woven Shirts', 'Chino Trousers', 'Knit Sweaters'],
    majorMarkets: ['European Union', 'USA', 'Canada', 'Japan'],
  },
  {
    slug: 'ho-chi-minh',
    name: 'Ho Chi Minh City',
    country: 'Vietnam',
    countryFlag: '🇻🇳',
    specialization: 'Technical Performance Activewear & Functional Synthetic Knits',
    description: 'Vietnam’s commercial powerhouse specializing in 4-way stretch nylon-spandex, seam-sealed waterproof fabrics, and high-precision athletic garments.',
    heroImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=80',
    factoriesCount: 1600,
    monthlyCapacity: '28,000,000 Units',
    keyProducts: ['Nylon Spandex Tricot', 'Moisture-Wicking Interlock', 'Bonded Activewear', 'Waterproof Membranes'],
    majorMarkets: ['USA', 'South Korea', 'Japan', 'Germany'],
  },
];

export const COUNTRIES_DATA: TextileCountry[] = [
  {
    slug: 'india',
    name: 'India',
    flag: '🇮🇳',
    region: 'South Asia',
    description: 'The world’s 2nd largest textile & apparel producer, boasting complete farm-to-fashion integrated supply chains from raw cotton farming to advanced silk and synthetic weaving.',
    exportVolume: '$44.5 Billion / Year',
    topCities: ['Surat', 'Tiruppur', 'Ahmedabad', 'Bhilwara', 'Ludhiana', 'Panipat', 'Mumbai'],
    keyStrengths: ['Raw Organic Cotton Supply', 'Jacquard & Silk Brocades', 'Knitwear Zero-Discharge Export', 'Traditional Handcrafts & Embroidery'],
    heroImage: 'https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?w=800&auto=format&fit=crop&q=80',
  },
  {
    slug: 'united-states',
    name: 'United States',
    flag: '🇺🇸',
    region: 'North America',
    description: 'Leading global importer of finished textiles, high-tech industrial non-wovens, premium Pima cotton, and advanced medical and ballistic protective fabrics.',
    exportVolume: '$23.2 Billion / Year',
    topCities: ['Los Angeles', 'New York', 'Greensboro', 'Atlanta', 'Charlotte'],
    keyStrengths: ['Supima Long-Staple Cotton', 'Technical Protective Textiles', 'Massive Retail Consumer Market', 'Fast Fashion Design HQ'],
    heroImage: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&auto=format&fit=crop&q=80',
  },
  {
    slug: 'united-arab-emirates',
    name: 'United Arab Emirates',
    flag: '🇦🇪',
    region: 'Middle East',
    description: 'The premier global re-export and trading hub connecting Asian yarn and fabric mills with European, GCC, and African consumer apparel manufacturing markets.',
    exportVolume: '$18.4 Billion / Year',
    topCities: ['Dubai (JAFZA)', 'Sharjah', 'Abu Dhabi'],
    keyStrengths: ['Duty-Free Re-Export Logistics', 'Massive Yarn Stock Warehousing', 'Abaya & Modest Fashion Hub', 'Fast Multi-Modal Sea-Air Transit'],
    heroImage: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=800&auto=format&fit=crop&q=80',
  },
  {
    slug: 'turkey',
    name: 'Turkey',
    flag: '🇹🇷',
    region: 'Europe / Middle East',
    description: 'Europe’s primary nearshore textile powerhouse, known for Aegean long-staple cotton, luxury home upholstery, and high-speed turnaround to European fashion capitals.',
    exportVolume: '$32.8 Billion / Year',
    topCities: ['Bursa', 'Istanbul', 'Gaziantep', 'Denizli', 'Izmir'],
    keyStrengths: ['Luxury Velvet & Upholstery', 'Rapid European Trucking Logistics', 'High-End Finished Denim', 'OEKO-TEX & BCI Sustainability Standards'],
    heroImage: 'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?w=800&auto=format&fit=crop&q=80',
  },
  {
    slug: 'bangladesh',
    name: 'Bangladesh',
    flag: '🇧🇩',
    region: 'South Asia',
    description: 'The world’s 2nd largest exporter of ready-made garments (RMG), excelling in high-volume woven shirts, competitive denim production, and LEED-certified green factories.',
    exportVolume: '$47.2 Billion / Year',
    topCities: ['Dhaka', 'Chittagong', 'Gazipur', 'Narayanganj'],
    keyStrengths: ['High Volume Garment Export', 'Global Competitive Pricing', 'Modern Green Industrial Infrastructure', 'Tariff-Free Access to EU Markets'],
    heroImage: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=800&auto=format&fit=crop&q=80',
  },
  {
    slug: 'vietnam',
    name: 'Vietnam',
    flag: '🇻🇳',
    region: 'Southeast Asia',
    description: 'Specialized manufacturing powerhouse in high-performance athletic footwear uppers, seamless sportswear, and technical outerwear.',
    exportVolume: '$40.1 Billion / Year',
    topCities: ['Ho Chi Minh City', 'Hanoi', 'Da Nang', 'Binh Duong'],
    keyStrengths: ['4-Way Stretch Performance Fabrics', 'Comprehensive Free Trade Agreements (CPTPP/EVFTA)', 'High Precision Activewear Lines'],
    heroImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=80',
  },
];

export const KNOWLEDGE_GUIDES: KnowledgeGuide[] = [
  {
    slug: 'what-is-gsm-in-fabric',
    title: 'Understanding GSM (Grams Per Square Meter) in Fabric Selection',
    category: 'Fabric Quality Guide',
    readTime: '4 min read',
    summary: 'Master how GSM determines fabric thickness, weight, durability, and suitable apparel applications.',
    content: `GSM stands for Grams per Square Meter ($g/m^2$). It is the fundamental metric used internationally by textile engineers, designers, and sourcing managers to evaluate fabric density and weight.

### GSM Benchmark Categories:
1. **Ultra-Lightweight (<100 GSM)**: Chiffon (45–60 GSM), Georgette (60–80 GSM), Silk Habotai (40 GSM), Organza (30–45 GSM). Ideal for sheer overlays, scarves, saree dupattas, and delicate summer dresses.
2. **Lightweight (100–160 GSM)**: Cotton Voile (90–110 GSM), Dress Shirting (110–135 GSM), Rayon Viscose (120–140 GSM), Standard Summer T-Shirts (140–160 GSM).
3. **Medium Weight (160–260 GSM)**: Premium Heavy Streetwear T-Shirts (180–240 GSM), Cotton Twill Chinos (220–260 GSM), Performance Spandex Activewear (220–250 GSM), Oxford Shirting (160–180 GSM).
4. **Heavyweight (>260 GSM)**: French Terry Hoodies (320–420 GSM), Woven Suiting Fabric (280–350 GSM), Raw Denim (380–500 GSM / 12–15 oz), Upholstery Velvet & Curtains (350–450 GSM).

*Pro Tip: Always request a GSM test report verified according to ASTM D3776 or ISO 3801 standards before signing production contracts.*`,
    keyTakeaways: [
      'Higher GSM indicates heavier, denser fabric but does not always mean higher yarn quality.',
      'Streetwear brands standardly source 220–240 GSM cotton blanks for vintage oversized silhouettes.',
      'Always test GSM after final enzyme or silicon wash, as fabric shrinks and GSM increases 5–10% post-wash.'
    ]
  },
  {
    slug: 'weaving-vs-knitting',
    title: 'Weaving vs Knitting: Construction, Looms & Performance Differences',
    category: 'Textile Manufacturing',
    readTime: '6 min read',
    summary: 'A deep dive into how interlacing warp/weft yarns on looms contrasts with interlocking yarn loops on circular knitting machines.',
    content: `All fabrics broadly fall into two fundamental manufacturing methodologies: **Woven** or **Knitted**.

### 1. Woven Textiles (Interlacing)
Woven fabrics are produced by interlacing two perpendicular yarn sets: the vertical **warp** and the horizontal **weft** on high-speed projectile, rapier, or air-jet looms.
- **Characteristics**: Dimensional stability, low natural stretch, crisp drape, high tensile tear resistance.
- **Common Weaves**: Plain Weave (poplin, chiffon), Twill Weave (denim, chinos), Satin/Sateen Weave (bridal satin, bedsheets), Jacquard Weave (brocades, damask).

### 2. Knitted Textiles (Interlooping)
Knitted fabrics are constructed by interlocking continuous loops of yarn using needles on circular, flat-bed, or warp knitting machines.
- **Characteristics**: Superior stretch, body contouring, breathability, resistance to wrinkling.
- **Common Knits**: Single Jersey (t-shirts), Rib Knit (cuffs and collars), Interlock (activewear), French Terry (sweatshirts), Warp Knit Tricot (swimwear).`,
    keyTakeaways: [
      'Woven fabrics offer structural shape (suits, jeans, curtains) while knits provide comfort and stretch (tees, hoodies, sportswear).',
      'Airjet and rapier looms represent the modern standard for high-output woven fabrics.',
      'Circular knitting machines (28G/32G gauge) produce ultra-fine, smooth jersey knits.'
    ]
  },
  {
    slug: 'textile-certifications-guide',
    title: 'Global Textile Certifications: GOTS, OEKO-TEX, GRS & BCI Explained',
    category: 'Certifications & Compliance',
    readTime: '5 min read',
    summary: 'Understand which certification logos your brand needs for European, US, and Australian retail compliance.',
    content: `Modern international textile buyers require third-party environmental and social compliance certificates before placing container orders.

### The Essential Big 4 Certifications:
1. **OEKO-TEX Standard 100**: Tests raw and finished fabrics for harmful chemicals (pesticides, heavy metals, formaldehyde). Mandatory for infant wear and major EU retailers.
2. **GOTS (Global Organic Textile Standard)**: The gold standard for organic fibers. Requires at least 70% certified organic natural fibers and strict environmental chemical processing standards.
3. **GRS (Global Recycled Standard)**: Verifies recycled material content (minimum 20% recycled polyester, nylon, or cotton) and tracks chain of custody from recycler to garment factory.
4. **BCI (Better Cotton Initiative)**: Promotes sustainable farming practices, water efficiency, and soil health among cotton growers worldwide.`,
    keyTakeaways: [
      'OEKO-TEX verifies chemical safety for human skin.',
      'GOTS guarantees organic agricultural origin and zero hazardous toxic processing.',
      'GRS is mandatory when marketing eco-friendly recycled PET fabrics.'
    ]
  }
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'global-textile-sourcing-trends-2026',
    title: 'Global Textile Sourcing Outlook 2026: Nearshoring, AI Automation & Direct Mill Trading',
    category: 'Industry Trends',
    author: 'Global Textile Research Institute',
    date: 'August 24, 2026',
    readTime: '5 min read',
    coverImage: 'https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?w=800&auto=format&fit=crop&q=80',
    summary: 'How digital B2B marketplaces and automated RFQ systems are cutting international supply chain lead times by 40%.',
    content: `The global textile and apparel trade is undergoing its most profound transformation in decades. As traditional physical trade shows give way to real-time digital ecosystems, international fashion brands and bulk wholesalers are sourcing directly from primary spinning and weaving mills in hubs like Surat, Tiruppur, Bursa, and Dhaka.

Key developments shaping 2026:
- **Instant Digital RFQ Matching**: Automated quote engines calculate freight and customs duties in real-time.
- **Traceable Circular Supply Chains**: Recycled fibers and digital product passports (DPPs) are becoming regulatory standards in Europe and North America.
- **Micro-MOQs for Rapid Fashion Testing**: Mills are offering 100-meter production batches on digital printers, enabling designers to test viral designs without holding massive inventory.`
  },
  {
    slug: 'sustainable-eco-dyeing-innovations',
    title: 'Zero Liquid Discharge (ZLD): How Modern Mills Are Revolutionizing Sustainable Dyeing',
    category: 'Sustainability',
    author: 'Elena Rostova',
    date: 'August 18, 2026',
    readTime: '4 min read',
    coverImage: 'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?w=800&auto=format&fit=crop&q=80',
    summary: 'Tiruppur and Bursa lead the world with closed-loop water recovery systems recovering over 95% of industrial dyeing effluent.',
    content: `Water scarcity and environmental regulations have driven textile manufacturing hubs to adopt Zero Liquid Discharge (ZLD) technologies. Through multi-stage reverse osmosis and thermal evaporation, modern dyeing mills recover up to 98% of clean water for repeated dyeing cycles.`
  }
];
