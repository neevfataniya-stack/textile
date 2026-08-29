import React, { useState } from 'react';
import { api } from '../../services/api';
import { Sparkles, Calculator, MessageSquare, Send, X, Copy, Check, ArrowRight, Layers } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface AITextileAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenRFQ?: () => void;
}

export const AITextileAssistantModal: React.FC<AITextileAssistantModalProps> = ({
  isOpen,
  onClose,
  onOpenRFQ,
}) => {
  const [activeTab, setActiveTab] = useState<'advisor' | 'gsm-calc'>('advisor');

  // AI Advisor state
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // GSM Calculator state
  const [weightGrams, setWeightGrams] = useState<number>(18);
  const [lengthCm, setLengthCm] = useState<number>(100);
  const [widthCm, setWidthCm] = useState<number>(100);
  const [calcResult, setCalcResult] = useState<{ gsm: number; category: string; description: string } | null>(null);
  const [calcLoading, setCalcLoading] = useState(false);

  if (!isOpen) return null;

  const handleAskAdvisor = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);

    try {
      const res = await api.askTextileAdvisor(query);
      if (res.success) {
        setResponse(res.reply);
      }
    } catch (err: any) {
      setResponse('Failed to connect to AI Advisor. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCalculateGSM = async (e: React.FormEvent) => {
    e.preventDefault();
    setCalcLoading(true);

    try {
      const res = await api.calculateGSM({
        weightGrams: Number(weightGrams),
        lengthCm: Number(lengthCm),
        widthCm: Number(widthCm),
      });

      if (res.success) {
        setCalcResult({
          gsm: res.gsm,
          category: res.category,
          description: res.description,
        });
      }
    } catch (err: any) {
      alert('Error calculating GSM');
    } finally {
      setCalcLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (response) {
      navigator.clipboard.writeText(response);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const quickPrompts = [
    'Recommend best fabric and GSM for heavy oversized streetwear hoodies.',
    'Compare Surat Jacquard silk with Banarasi traditional brocade for ethnic wear.',
    'What yarn count is ideal for luxury 400-thread-count Egyptian cotton bedsheets?',
    'What are the OEKO-TEX and GOTS requirements for exporting babywear to the European Union?',
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in overflow-y-auto">
      <div
        id="ai-assistant-modal"
        className="relative w-full max-w-3xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden my-8 flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-100 dark:border-slate-800 bg-gradient-to-r from-blue-900 to-indigo-900 text-white">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center text-blue-300">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <span>AI Textile Engineer & Sourcing Advisor</span>
                <span className="bg-blue-500/30 text-blue-200 text-[10px] font-mono px-2 py-0.5 rounded border border-blue-400/30">
                  Gemini Flash 2.5
                </span>
              </h2>
              <p className="text-xs text-blue-200">
                Technical fabric matching, GSM optimization, and global mill sourcing intelligence
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-blue-200 hover:text-white rounded-lg hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="flex border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 px-6 pt-2">
          <button
            onClick={() => setActiveTab('advisor')}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold border-b-2 transition-colors ${
              activeTab === 'advisor'
                ? 'border-blue-600 text-blue-600 dark:text-blue-400'
                : 'border-transparent text-slate-500 hover:text-slate-700'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>Sourcing Consultant</span>
          </button>

          <button
            onClick={() => setActiveTab('gsm-calc')}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold border-b-2 transition-colors ${
              activeTab === 'gsm-calc'
                ? 'border-blue-600 text-blue-600 dark:text-blue-400'
                : 'border-transparent text-slate-500 hover:text-slate-700'
            }`}
          >
            <Calculator className="w-4 h-4" />
            <span>GSM Swatch Calculator</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-5">
          {activeTab === 'advisor' ? (
            <div className="space-y-4">
              {/* Quick Prompts */}
              <div>
                <span className="text-[11px] font-semibold uppercase text-slate-400 block mb-2">
                  Popular Textile Queries:
                </span>
                <div className="flex flex-wrap gap-2">
                  {quickPrompts.map((p, i) => (
                    <button
                      key={i}
                      onClick={() => setQuery(p)}
                      className="text-xs bg-slate-100 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-950/50 text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-1.5 text-left transition-colors"
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              {/* Input Form */}
              <form onSubmit={handleAskAdvisor} className="flex gap-2">
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Ask about yarn count, GSM, Surat vs Tiruppur sourcing, shrinkage..."
                  className="flex-1 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-900 dark:text-white outline-none focus:border-blue-500"
                />
                <button
                  type="submit"
                  disabled={loading || !query.trim()}
                  className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-semibold px-5 py-2.5 rounded-xl text-xs flex items-center gap-1.5 transition-colors shrink-0"
                >
                  {loading ? (
                    <span>Analyzing...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Analyze</span>
                    </>
                  )}
                </button>
              </form>

              {/* AI Response Block */}
              {response && (
                <div className="mt-4 p-5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 relative">
                  <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-200 dark:border-slate-700">
                    <span className="text-xs font-bold text-blue-600 dark:text-blue-400 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      Expert Recommendation
                    </span>
                    <button
                      onClick={copyToClipboard}
                      className="text-xs text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 flex items-center gap-1"
                    >
                      {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copied ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>

                  <div className="text-xs leading-relaxed text-slate-700 dark:text-slate-200 space-y-2 prose prose-sm dark:prose-invert max-w-none">
                    <ReactMarkdown>{response}</ReactMarkdown>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-700 flex justify-end">
                    <button
                      onClick={() => {
                        onClose();
                        onOpenRFQ?.();
                      }}
                      className="text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-1.5"
                    >
                      <span>Post RFQ Based on These Specs</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* GSM Calculator Tab */
            <div className="space-y-5">
              <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 text-xs text-blue-900 dark:text-blue-200 leading-relaxed">
                <strong>How GSM Testing Works:</strong> Weigh a cut swatch of your fabric sample in grams, enter the length and width in centimeters, and our calculator derives the precise $g/m^2$ specification and standard industry categorization.
              </div>

              <form onSubmit={handleCalculateGSM} className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Sample Weight (Grams) *
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    value={weightGrams}
                    onChange={(e) => setWeightGrams(Number(e.target.value))}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Sample Length (cm) *
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    value={lengthCm}
                    onChange={(e) => setLengthCm(Number(e.target.value))}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Sample Width (cm) *
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    value={widthCm}
                    onChange={(e) => setWidthCm(Number(e.target.value))}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white font-mono"
                  />
                </div>

                <div className="md:col-span-3 flex justify-end">
                  <button
                    type="submit"
                    disabled={calcLoading}
                    className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-6 py-2.5 rounded-lg flex items-center gap-1.5"
                  >
                    <Calculator className="w-4 h-4" />
                    <span>Calculate Exact GSM</span>
                  </button>
                </div>
              </form>

              {calcResult && (
                <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex flex-col md:flex-row items-center gap-6">
                  <div className="text-center md:text-left">
                    <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">Derived GSM</div>
                    <div className="text-4xl font-extrabold text-blue-600 dark:text-blue-400 font-mono">
                      {calcResult.gsm} <span className="text-lg">g/m²</span>
                    </div>
                  </div>

                  <div className="flex-1 space-y-1 text-xs">
                    <div className="font-bold text-slate-900 dark:text-white text-sm">
                      {calcResult.category}
                    </div>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                      {calcResult.description}
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
