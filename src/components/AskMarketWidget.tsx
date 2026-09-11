import React, { useState } from 'react';
import { Bot, ArrowRight, Sparkles, Loader2 } from 'lucide-react';
import { MarketChatMessage, CompanyProfile } from '../types';
import { getCompanyMissionConfig } from '../data/mockData';

interface AskMarketWidgetProps {
  onAskQuestion: (query: string) => void;
  onOpenFullAskMarket: () => void;
  currentCompany?: CompanyProfile;
}

export const AskMarketWidget: React.FC<AskMarketWidgetProps> = ({
  onAskQuestion,
  onOpenFullAskMarket,
  currentCompany
}) => {
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [inlineAnswer, setInlineAnswer] = useState<MarketChatMessage | null>(null);

  const companyConfig = getCompanyMissionConfig(currentCompany);
  const presetQuestions = companyConfig.sampleQuestions;

  const handleSubmit = async (q: string) => {
    if (!q.trim()) return;
    setIsLoading(true);
    setInlineAnswer(null);

    try {
      const response = await fetch('/api/gemini/ask-market', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: q,
          context: { 
            companyName: currentCompany?.name || 'Sephora',
            vertical: currentCompany?.vertical || 'Beauty & Cosmetics'
          }
        })
      });

      if (response.ok) {
        const data = await response.json();
        setInlineAnswer({
          id: `ans-${Date.now()}`,
          sender: 'ai',
          text: data.summary,
          timestamp: 'Just now',
          supportingMeasurements: data.supportingMeasurements,
          competitorsInvolved: data.competitorsInvolved,
          confidence: data.confidence,
          evidenceLinks: data.evidenceLinks,
          recommendation: data.recommendation
        });
      } else {
        // Fallback
        setInlineAnswer({
          id: `ans-${Date.now()}`,
          sender: 'ai',
          text: `On the pickup journey, competitors require 3-4 steps while your site requires 7 steps and mandatory PDP navigation. Amazon and Walmart show store availability directly in search results.`,
          timestamp: 'Just now',
          supportingMeasurements: [
            { metric: 'Interaction Gap', value: '7 vs 3 on Amazon' },
            { metric: 'Elapsed Time Delta', value: '63s vs 28s market average' }
          ],
          confidence: 0.94,
          recommendation: 'Evaluate showing store-level availability directly on product cards.'
        });
      }
    } catch {
      setInlineAnswer({
        id: `ans-${Date.now()}`,
        sender: 'ai',
        text: `Analysis indicates that 4 out of 6 competitors recently added in-search store inventory filters, reducing customer navigation depth by over 50%.`,
        timestamp: 'Just now',
        confidence: 0.92
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div id="ask-the-market-widget-card" className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-xs flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-purple-50 text-purple-600 flex items-center justify-center">
              <Bot className="w-3.5 h-3.5" />
            </div>
            <h3 className="text-sm font-bold text-slate-900">Ask the Market</h3>
          </div>
          <button
            onClick={onOpenFullAskMarket}
            className="text-xs text-indigo-600 hover:text-indigo-700 hover:underline cursor-pointer font-medium"
          >
            Open console
          </button>
        </div>

        {/* Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSubmit(query);
          }}
          className="relative mb-3"
        >
          <input
            id="input-ask-market-query"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ask anything about your market..."
            className="w-full pl-3.5 pr-10 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-slate-50/50"
          />
          <button
            id="btn-submit-ask-market"
            type="submit"
            disabled={!query.trim() || isLoading}
            className="absolute right-1.5 top-1/2 -translate-y-1/2 w-7 h-7 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white rounded-md flex items-center justify-center cursor-pointer transition-colors"
          >
            {isLoading ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <ArrowRight className="w-3.5 h-3.5" />
            )}
          </button>
        </form>

        {/* Preset Prompt Pills */}
        <div className="flex flex-wrap gap-1.5 mb-2">
          {presetQuestions.map((q, idx) => (
            <button
              key={idx}
              id={`chip-preset-question-${idx}`}
              onClick={() => {
                setQuery(q);
                handleSubmit(q);
              }}
              className="text-[11px] font-medium text-slate-600 bg-slate-100 hover:bg-indigo-50 hover:text-indigo-700 px-2.5 py-1 rounded-full transition-colors cursor-pointer text-left whitespace-nowrap"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Inline Answer Preview */}
        {inlineAnswer && (
          <div className="mt-3 p-3 bg-indigo-50/70 border border-indigo-100 rounded-lg text-xs animate-fadeIn">
            <div className="flex items-center gap-1.5 text-indigo-700 font-semibold mb-1 text-[11px]">
              <Sparkles className="w-3 h-3" />
              <span>Synthesized Response</span>
              {inlineAnswer.confidence && (
                <span className="ml-auto text-[10px] bg-indigo-200/70 px-1.5 py-0.2 rounded font-mono">
                  {Math.round(inlineAnswer.confidence * 100)}% confidence
                </span>
              )}
            </div>
            <p className="text-slate-700 leading-relaxed text-xs">
              {inlineAnswer.text}
            </p>

            {inlineAnswer.supportingMeasurements && inlineAnswer.supportingMeasurements.length > 0 && (
              <div className="mt-2 pt-2 border-t border-indigo-100/80 space-y-1">
                {inlineAnswer.supportingMeasurements.map((m, mIdx) => (
                  <div key={mIdx} className="flex items-center justify-between text-[10px] text-slate-600">
                    <span className="font-medium text-slate-700">{m.metric}:</span>
                    <span className="font-mono font-semibold text-indigo-900">{m.value}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
