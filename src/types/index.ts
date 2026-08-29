export * from '../server/types';
import { RFQItem } from '../server/types';

export type RFQ = RFQItem;

export type ActivePage =
  | 'home'
  | 'marketplace'
  | 'product-detail'
  | 'categories'
  | 'suppliers'
  | 'supplier-detail'
  | 'manufacturers'
  | 'wholesale'
  | 'rfq'
  | 'global-sourcing'
  | 'textile-cities'
  | 'compare'
  | 'knowledge'
  | 'knowledge-center'
  | 'blog'
  | 'cart'
  | 'checkout'
  | 'order-success'
  | 'buyer-dashboard'
  | 'seller-dashboard'
  | 'admin-dashboard'
  | 'help'
  | 'help-center'
  | 'about'
  | 'how-it-works';

export interface FilterState {
  searchQuery: string;
  category: string;
  subCategory: string;
  fabricType: string;
  material: string;
  country: string;
  city: string;
  minPrice?: number;
  maxPrice?: number;
  minGsm?: number;
  maxGsm?: number;
  moqMax?: number;
  verifiedOnly: boolean;
  sortBy: string;
}
