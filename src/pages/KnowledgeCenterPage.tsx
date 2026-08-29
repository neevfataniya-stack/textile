import React, { useState } from 'react';
import { KNOWLEDGE_GUIDES, KnowledgeGuide } from '../data/staticContent';
import { BookOpen, Search, Sparkles, Layers, ArrowRight, X } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface KnowledgeCenterPageProps {
  onOpenAIModal: () => void;
}

export const KnowledgeCenterPage: React.FC<KnowledgeCenterPageProps> = ({ onOpenAIModal }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [activeArticle, setActiveArticle] = useState<KnowledgeGuide | null>(null);

  const categories = ['All', 'Fabric Quality Guide', 'Textile Manufacturing', 'Certifications & Compliance'];

  const filtered = KNOWLEDGE_GUIDES.filter((a) => {
    const matchCat = selectedCategory === 'All' || a.category === selectedCategory;
    const matchSearch =
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.summary.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div id="knowledge-center-page" className="min-h-screen bg-slate-50 dark:bg-slate-950 py-10">
      <div className="max-w-7xl mx-auto px-4 space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              Textile Engineering & Sourcing Academy
            </span>
            <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
              Textile Knowledge Center & Standard Guides
            </h1>
            <p className="text-sm text-slate-500 max-w-2xl mt-1">
              Master GSM calculations, yarn count conversions, weaving methods, and international trade compliance certifications.
            </p>
          </div>

          <button
            onClick={onOpenAIModal}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-5 py-2.5 rounded-xl text-xs flex items-center gap-2 shadow-sm shrink-0"
          >
            <Sparkles className="w-4 h-4" />
            <span>Open AI Fabric Advisor</span>
          </button>
        </div>

        {/* Search & Category Tabs */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 shadow-sm space-y-4">
          <div className="relative">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search textile topics (e.g. GSM calculation, Banarasi Jacquard, GOTS cert)..."
              className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl pl-9 pr-4 py-2.5 text-xs text-slate-900 dark:text-white outline-none"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setSelectedCategory(c)}
                className={`text-xs px-3.5 py-1.5 rounded-lg font-medium transition-colors ${
                  selectedCategory === c
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((art) => (
            <div
              key={art.slug}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-sm flex flex-col justify-between hover:border-blue-500/50 transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950 px-2.5 py-0.5 rounded-md">
                    {art.category}
                  </span>
                  <span className="text-slate-400">{art.readTime}</span>
                </div>

                <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                  {art.title}
                </h3>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                  {art.summary}
                </p>

                {art.keyTakeaways && (
                  <div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg text-[11px] text-slate-500 space-y-1">
                    <div className="font-semibold text-slate-700 dark:text-slate-300">Key Takeaways:</div>
                    <ul className="list-disc list-inside space-y-0.5">
                      {art.keyTakeaways.slice(0, 2).map((t, i) => (
                        <li key={i} className="line-clamp-1">{t}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <button
                onClick={() => setActiveArticle(art)}
                className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1 pt-2 border-t border-slate-100 dark:border-slate-800"
              >
                <span>Read Full Technical Guide</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>

        {/* Article Viewer Modal */}
        {activeArticle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in overflow-y-auto">
            <div className="relative w-full max-w-3xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden my-8 max-h-[90vh] flex flex-col">
              <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-950">
                <div>
                  <span className="text-xs text-blue-600 font-bold uppercase">{activeArticle.category}</span>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white mt-0.5">{activeArticle.title}</h2>
                </div>
                <button
                  onClick={() => setActiveArticle(null)}
                  className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 overflow-y-auto flex-1 space-y-4 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed max-w-none">
                <div className="markdown-body whitespace-pre-line">
                  <ReactMarkdown>{activeArticle.content}</ReactMarkdown>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
