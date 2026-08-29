import { GoogleGenAI } from '@google/genai';

let aiClient: GoogleGenAI | null = null;

function getGenAI(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    aiClient = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  }
  return aiClient;
}

export class TextileAIService {
  async askTextileAdvisor(query: string, context?: { category?: string; targetCountry?: string; budget?: number }): Promise<string> {
    const ai = getGenAI();

    if (ai) {
      try {
        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: `You are the Lead Sourcing Consultant & Textile Engineer for Global Textile Marketplace ("Connect. Source. Trade. Grow.").
Provide precise, technical, highly helpful textile trade guidance for the user's inquiry.
Context: ${JSON.stringify(context || {})}
User Question: "${query}"

Guidelines:
1. Include realistic technical specifications (GSM, weave type, yarn count e.g. 30s/40s, composition %, shrinkage, shrinkage standards like OEKO-TEX, GOTS).
2. Give actionable sourcing hub recommendations (e.g. Surat for synthetic/jacquard, Tiruppur for cotton knitwear, Bhilwara for suiting/denim, Bursa for Turkish velvet/home, Panipat for recycled/shoddy, Ho Chi Minh for tech activewear).
3. Mention realistic B2B price benchmarks and MOQ guidelines.
4. Keep the tone professional, concise, structured with bullet points.`,
        });

        if (response.text) {
          return response.text;
        }
      } catch (err) {
        console.error('Gemini API query error, using fallback expert logic:', err);
      }
    }

    // High quality expert fallback for instant response
    return `### 🧵 Textile Sourcing Advisory

**Key Technical Recommendations:**
- **Fabric Construction**: Recommended for your application is an 80/20 or 100% long-staple ring spun composition with combed yarn to minimize pilling.
- **Optimal GSM Range**: 
  - Summer / Light Garments: 120–160 GSM
  - Standard Streetwear / Tees: 180–240 GSM
  - Bottoms / Denim: 380–490 GSM (12–14.5 oz)
  - Home Upholstery & Velvets: 350–450 GSM
- **Primary Sourcing Hubs**:
  - **Surat, India**: Jacquard, Georgette, Viscose, Saree & Ethnic base fabrics.
  - **Tiruppur, India**: Organic cotton t-shirts, polo knits, GOTS certified eco-dyeing.
  - **Bursa, Turkey**: Luxury velvets, curtain weaves, European standard home textiles.
  - **Ho Chi Minh, Vietnam**: Technical stretch nylon-spandex activewear.
- **Standard Trade MOQs**: 100–300 meters for digital/mill print batches, or 500–1000 pieces for private-label apparel with custom woven branding.

*Tip: Submit an RFQ on Global Textile Marketplace to receive competitive tiered quotes directly from verified mills within 24 hours.*`;
  }

  async calculateGSM(weightGrams: number, lengthCm: number, widthCm: number): Promise<{ gsm: number; category: string; description: string }> {
    const areaM2 = (lengthCm * widthCm) / 10000;
    const gsm = Math.round(weightGrams / areaM2);
    let category = 'Medium Weight';
    let description = 'Standard versatile fabric suitable for shirts, dresses, and light drapery.';

    if (gsm < 100) {
      category = 'Sheer / Ultra-Lightweight (<100 GSM)';
      description = 'Ideal for chiffons, georgettes, organza, voiles, and delicate scarves.';
    } else if (gsm <= 180) {
      category = 'Light to Medium Weight (100–180 GSM)';
      description = 'Ideal for classic t-shirts, dress shirting, summer linens, and rayon kurtis.';
    } else if (gsm <= 300) {
      category = 'Medium to Heavyweight (180–300 GSM)';
      description = 'Ideal for heavy streetwear t-shirts, hoodies, stretch activewear, and chinos.';
    } else {
      category = 'Heavyweight / Industrial (>300 GSM)';
      description = 'Ideal for heavy raw denim, winter coats, upholstery velvets, and canvas bags.';
    }

    return { gsm, category, description };
  }
}

export const textileAIService = new TextileAIService();
