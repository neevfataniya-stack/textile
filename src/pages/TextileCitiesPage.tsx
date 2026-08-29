import React from 'react';
import { TEXTILE_CITIES } from '../data/staticContent';
import { ActivePage } from '../types';
import { MapPin, Building2, Package, ArrowRight, ShieldCheck } from 'lucide-react';

interface TextileCitiesPageProps {
  onNavigate: (page: ActivePage, payload?: any) => void;
  onSearchSubmit: (query: string) => void;
}

export const TextileCitiesPage: React.FC<TextileCitiesPageProps> = ({
  onNavigate,
  onSearchSubmit,
}) => {
  return (
    <div id="textile-cities-page" className="min-h-screen bg-slate-50 dark:bg-slate-950 py-10">
      <div className="max-w-7xl mx-auto px-4 space-y-10">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            Regional Textile Capitals
          </span>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
            Global Textile Cities & Production Clusters
          </h1>
          <p className="text-sm text-slate-500 max-w-2xl mt-1">
            Discover the world's leading textile manufacturing hubs. Source synthetic brocades from Surat, organic cotton knits from Tiruppur, high-end velvets from Bursa, and denim garments from Dhaka.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TEXTILE_CITIES.map((city) => (
            <div
              key={city.slug}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm hover:border-blue-500/50 hover:shadow-xl transition-all flex flex-col justify-between"
            >
              <div>
                <div className="relative h-48 w-full overflow-hidden bg-slate-800">
                  <img
                    src={city.heroImage}
                    alt={city.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />
                  <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md text-white text-xs px-3 py-1 rounded-lg flex items-center gap-1.5 font-semibold">
                    <span>{city.countryFlag}</span>
                    <span>{city.name}, {city.country}</span>
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <div className="text-xs font-mono text-blue-300 font-semibold">{city.monthlyCapacity}</div>
                    <div className="text-sm font-bold leading-tight line-clamp-1">{city.specialization}</div>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {city.description}
                  </p>

                  <div className="space-y-2">
                    <div className="text-[11px] font-semibold uppercase text-slate-400">
                      Core Export Specializations:
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {city.keyProducts.map((p, i) => (
                        <span
                          key={i}
                          className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2.5 py-1 rounded-lg"
                        >
                          {p}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0">
                <button
                  onClick={() => {
                    onSearchSubmit(city.name);
                    onNavigate('marketplace');
                  }}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>Browse Mills in {city.name}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
