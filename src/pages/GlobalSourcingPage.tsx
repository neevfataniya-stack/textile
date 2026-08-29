import React from 'react';
import { COUNTRIES_DATA } from '../data/staticContent';
import { ActivePage } from '../types';
import { Globe, ArrowRight, ShieldCheck, Award } from 'lucide-react';

interface GlobalSourcingPageProps {
  onNavigate: (page: ActivePage, payload?: any) => void;
  onSearchSubmit: (query: string) => void;
}

export const GlobalSourcingPage: React.FC<GlobalSourcingPageProps> = ({
  onNavigate,
  onSearchSubmit,
}) => {
  return (
    <div id="global-sourcing-page" className="min-h-screen bg-slate-50 dark:bg-slate-950 py-10">
      <div className="max-w-7xl mx-auto px-4 space-y-10">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            Country-by-Country Trade Intelligence
          </span>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
            Global Textile Sourcing & Export Directory
          </h1>
          <p className="text-sm text-slate-500 max-w-2xl mt-1">
            Explore national textile industries, major fiber strengths, production capacities and certified export trade corridors.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {COUNTRIES_DATA.map((c) => (
            <div
              key={c.slug}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-sm flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{c.flag}</span>
                  <div>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">{c.name}</h2>
                    <span className="text-xs text-blue-600 dark:text-blue-400 font-semibold">{c.exportVolume}</span>
                  </div>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {c.description}
                </p>

                <div className="space-y-2 text-xs">
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-semibold">Key Strengths:</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {c.keyStrengths.map((s, i) => (
                        <span key={i} className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded text-[11px]">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-semibold">Major Textile Cities:</span>
                    <p className="text-slate-600 dark:text-slate-300">{c.topCities.join(', ')}</p>
                  </div>
                </div>
              </div>

              <button
                onClick={() => {
                  onSearchSubmit(c.name);
                  onNavigate('marketplace');
                }}
                className="w-full bg-slate-100 hover:bg-blue-600 hover:text-white text-slate-800 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-blue-600 dark:hover:text-white font-semibold py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>View {c.name} Catalog</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
