
import React, { useState } from 'react';
import { Sparkles, Loader2, Copy, Check } from 'lucide-react';
import { generateMarketingContent } from '../services/geminiService.ts';
import { MarketingToolType } from '../types.ts';
import ReactMarkdown from 'react-markdown';

const MarkdownRenderer = ({ content }: { content: string }) => (
  <div className="prose prose-brand max-w-none text-slate-700 text-sm leading-relaxed">
    <ReactMarkdown>{content}</ReactMarkdown>
  </div>
);

const AiMarketer: React.FC = () => {
  const [businessName, setBusinessName] = useState('');
  const [description, setDescription] = useState('');
  const [tool, setTool] = useState<MarketingToolType>(MarketingToolType.STRATEGY);
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    // Only proceed if at least one field is filled, as per the new requirement
    if (!businessName.trim() && !description.trim()) return;
    
    setLoading(true);
    setResult(null);
    try {
      const response = await generateMarketingContent(tool, businessName, description);
      setResult(response);
    } catch (error) {
      setResult("Failed to generate content. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (result) {
      navigator.clipboard.writeText(result);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section id="ai-tools" className="py-20 bg-slate-900 text-white relative overflow-hidden scroll-mt-28">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
         <div className="absolute top-20 left-10 w-64 h-64 bg-brand-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
         <div className="absolute top-20 right-10 w-64 h-64 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-brand-900 border border-brand-700 text-brand-300 text-xs font-bold tracking-wider uppercase mb-4">
            <Sparkles className="w-3 h-3 mr-2" />
            Powered by Gemini 3 Flash
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Free AI Marketing Consultant</h2>
          <p className="text-slate-300 max-w-2xl mx-auto">Generate instant strategies, ad copy, or SEO keywords for your business.</p>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
          <div className="w-full md:w-1/2 p-8 border-r border-slate-100">
            <div className="space-y-6 text-slate-900">
              <div className="relative">
                <label className="block text-sm font-semibold text-slate-700 mb-2">Business Name</label>
                <div className="relative">
                  <input 
                    type="text" 
                    value={businessName} 
                    onChange={(e) => setBusinessName(e.target.value)} 
                    placeholder="e.g. KPM Coffee" 
                    disabled={loading}
                    className={`w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 outline-none transition-all ${loading ? 'bg-slate-50 opacity-70 cursor-not-allowed' : 'bg-white'}`} 
                  />
                  {loading && <div className="absolute right-3 top-1/2 -translate-y-1/2"><Loader2 className="w-4 h-4 animate-spin text-brand-500" /></div>}
                </div>
              </div>
              <div className="relative">
                <label className="block text-sm font-semibold text-slate-700 mb-2">Description</label>
                <div className="relative">
                  <textarea 
                    value={description} 
                    onChange={(e) => setDescription(e.target.value)} 
                    placeholder="What do you do?" 
                    disabled={loading}
                    className={`w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 h-32 resize-none outline-none transition-all ${loading ? 'bg-slate-50 opacity-70 cursor-not-allowed' : 'bg-white'}`} 
                  />
                  {loading && <div className="absolute right-3 bottom-3"><Loader2 className="w-4 h-4 animate-spin text-brand-500" /></div>}
                </div>
              </div>
              <div className="grid grid-cols-1 gap-2">
                {[
                  { id: MarketingToolType.STRATEGY, label: 'Strategy' },
                  { id: MarketingToolType.AD_COPY, label: 'Ad Copy' },
                  { id: MarketingToolType.SEO_KEYWORDS, label: 'Keywords' },
                ].map((t) => (
                  <button 
                    key={t.id} 
                    onClick={() => !loading && setTool(t.id)} 
                    className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all ${tool === t.id ? 'bg-brand-50 border-brand-500 text-brand-700' : 'bg-slate-50 border-transparent text-slate-600'} ${loading ? 'cursor-not-allowed opacity-50' : 'hover:border-brand-200'}`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              <button 
                onClick={handleGenerate} 
                disabled={loading || (!businessName.trim() && !description.trim())} 
                className={`w-full py-4 rounded-lg text-white font-bold flex items-center justify-center transition-all ${loading || (!businessName.trim() && !description.trim()) ? 'bg-slate-400 cursor-not-allowed' : 'bg-brand-600 hover:bg-brand-700 active:scale-[0.98]'}`}
              >
                {loading ? <Loader2 className="animate-spin mr-2" /> : <Sparkles className="mr-2" />}
                {loading ? 'Analyzing...' : 'Generate'}
              </button>
            </div>
          </div>
          <div className="w-full md:w-1/2 bg-slate-50 p-8 flex flex-col">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-sm font-bold text-slate-500 uppercase">Output</h3>
              {result && <button onClick={copyToClipboard} className="text-brand-600 text-xs font-medium hover:text-brand-700 transition-colors">{copied ? 'Copied!' : 'Copy'}</button>}
            </div>
            <div className="flex-grow bg-white rounded-xl border border-slate-200 p-6 shadow-inner overflow-y-auto max-h-[400px]">
              {result ? <MarkdownRenderer content={result} /> : <div className="h-full flex items-center justify-center text-slate-400 text-center px-4">Fill business name or description to start generating ideas</div>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AiMarketer;
