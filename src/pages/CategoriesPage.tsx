import React from 'react';
import { CATEGORIES_DATA } from '../data/staticContent';
import { ActivePage } from '../types';
import { ArrowRight, Layers, Tag } from 'lucide-react';

interface CategoriesPageProps {
  onNavigate: (page: ActivePage, payload?: any) => void;
  onSearchSubmit: (query: string, category?: string) => void;
}

export const CategoriesPage: React.FC<CategoriesPageProps> = ({ onNavigate, onSearchSubmit }) => {
  return (
    <div id="categories-page" className="min-h-screen bg-slate-50 dark:bg-slate-950 py-10">
      <div className="max-w-7xl mx-auto px-4 space-y-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            Global Textile Taxonomy
          </span>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
            Browse All Textile Categories & Subcategories
          </h1>
          <p className="text-sm text-slate-500 max-w-2xl mt-1">
            Discover thousands of fabrics, natural & synthetic yarns, finished garments, luxury home textiles, trims and spinning/weaving machinery.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIES_DATA.map((cat) => (
            <div
              key={cat.slug}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-sm flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="relative h-44 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 shadow-inner">
                  <img src={cat.image} alt={cat.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute bottom-3 left-3 text-white">
                    <h2 className="text-xl font-bold">{cat.name}</h2>
                    <p className="text-[11px] text-slate-300 line-clamp-1">{cat.description}</p>
                  </div>
                </div>

                {/* Subcategories pills */}
                <div>
                  <div className="text-[11px] font-semibold uppercase text-slate-400 mb-2">Subcategories:</div>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.subCategories.map((sub, i) => (
                      <button
                        key={i}
                        onClick={() => {
                          onSearchSubmit('', cat.name);
                          onNavigate('marketplace');
                        }}
                        className="text-xs bg-slate-100 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-950 text-slate-700 dark:text-slate-300 hover:text-blue-600 px-2.5 py-1 rounded-lg transition-colors"
                      >
                        {sub}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <button
                onClick={() => {
                  onSearchSubmit('', cat.name);
                  onNavigate('marketplace');
                }}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>Explore {cat.name} Marketplace</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
