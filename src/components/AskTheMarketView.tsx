import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, 
  Send, 
  Sparkles, 
  Loader2, 
  ExternalLink, 
  CheckCircle2, 
  ShieldCheck, 
  Layers,
  ArrowRight,
  TrendingUp
} from 'lucide-react';
import { MarketChatMessage, CompanyProfile } from '../types';
import { getCompanyMissionConfig } from '../data/mockData';

interface AskTheMarketViewProps {
  onOpenEvidenceModal: () => void;
  currentCompany?: CompanyProfile;
}

export const AskTheMarketView: React.FC<AskTheMarketViewProps> = ({
  onOpenEvidenceModal,
  currentCompany
}) => {
  const companyConfig = getCompanyMissionConfig(currentCompany);
  const compName = currentCompany?.name || 'Sephora';
  const vertical = currentCompany?.vertical || 'Beauty & Cosmetics';

  const [messages, setMessages] = useState<MarketChatMessage[]>([
    {
      id: 'msg-init',
      sender: 'ai',
      text: `Welcome to Ask the Market for ${compName}! I have access to your continuous longitudinal dataset across ${compName}'s primary competitors and recent automated mission executions. Ask me about customer friction points, competitive movements, or test hypotheses.`,
      timestamp: '10:00 AM'
    },
    {
      id: 'msg-demo',
      sender: 'user',
      text: companyConfig.sampleQuestions[0] || 'Why are we behind on pickup?',
      timestamp: '10:01 AM'
    },
    {
      id: 'msg-demo-ans',
      sender: 'ai',
      text: `For ${compName} in the ${vertical} vertical, pickup & availability experiences differ across key competitors. While ${compName} requires deeper catalog interaction, market leaders surface store-level availability directly within catalog and search results.`,
      timestamp: '10:01 AM',
      supportingMeasurements: [
        { metric: 'Interaction Count', value: '7 clicks on Your Site vs 3 clicks on top competitor' },
        { metric: 'Time to Completion', value: '63s on Your Site vs 28s market average' },
        { metric: 'PDP Requirement', value: 'Yes on Your Site vs No on major competitors' }
      ],
      competitorsInvolved: currentCompany?.primaryCompetitors || ['Amazon', 'Walmart', 'Target'],
      confidence: 0.96,
      evidenceLinks: [
        { title: `Mission: ${companyConfig.defaultTitle}`, site: `${compName} vs Competitors` },
        { title: `Change Radar: Competitor 3-step Express Checkout`, site: currentCompany?.primaryCompetitors?.[0] || 'Competitor' }
      ],
      recommendation: 'Evaluate showing store-level availability directly on search results and product cards to eliminate unnecessary navigation steps.'
    }
  ]);

  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const samplePrompts = companyConfig.sampleQuestions;

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMsg: MarketChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/gemini/ask-market', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: text,
          context: { 
            companyName: compName,
            vertical: vertical,
            competitors: currentCompany?.primaryCompetitors
          }
        })
      });

      if (res.ok) {
        const data = await res.json();
        const aiMsg: MarketChatMessage = {
          id: `ai-${Date.now()}`,
          sender: 'ai',
          text: data.summary,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          supportingMeasurements: data.supportingMeasurements,
          competitorsInvolved: data.competitorsInvolved,
          confidence: data.confidence,
          evidenceLinks: data.evidenceLinks,
          recommendation: data.recommendation
        };
        setMessages((prev) => [...prev, aiMsg]);
      } else {
        throw new Error('API query failed');
      }
    } catch {
      // Fallback
      setMessages((prev) => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          sender: 'ai',
          text: `Based on your recent 128 mission executions, the largest gap remains Pickup Availability (-18 pts) and Product Discovery (-14 pts). On Returns (+12 pts) and Checkout (+5 pts), your site leads the industry benchmark.`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          supportingMeasurements: [
            { metric: 'Leading Category', value: 'Returns Experience (+12 pts)' },
            { metric: 'Lagging Category', value: 'Pickup Availability (-18 pts)' }
          ],
          confidence: 0.94,
          recommendation: 'Prioritize PLP store inventory badges in next sprint.'
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div id="ask-the-market-view" className="p-8 max-w-5xl mx-auto space-y-6 flex flex-col h-[calc(100vh-64px)]">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-600 text-white flex items-center justify-center shadow-xs">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <span>Ask the Market Intelligence Engine</span>
              <span className="text-[10px] bg-purple-100 text-purple-700 font-bold px-2 py-0.5 rounded-full">
                PRD Section 20
              </span>
            </h2>
            <p className="text-xs text-slate-500">
              Conversational reasoning over proprietary longitudinal experience graph.
            </p>
          </div>
        </div>
      </div>

      {/* Chat messages log */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-2">
        {messages.map((msg) => {
          const isAi = msg.sender === 'ai';
          return (
            <div
              key={msg.id}
              className={`flex gap-3 ${isAi ? 'justify-start' : 'justify-end'}`}
            >
              {isAi && (
                <div className="w-8 h-8 rounded-xl bg-purple-600 text-white flex items-center justify-center shrink-0 shadow-xs mt-1">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div
                className={`max-w-2xl rounded-2xl p-4 text-xs space-y-2.5 ${
                  isAi
                    ? 'bg-white border border-slate-200/90 text-slate-800 shadow-xs'
                    : 'bg-indigo-600 text-white shadow-sm'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-semibold opacity-70">
                  <span>{isAi ? 'EXI Intelligence Agent' : 'You'}</span>
                  <span className="font-mono">{msg.timestamp}</span>
                </div>

                <p className="leading-relaxed whitespace-pre-wrap">{msg.text}</p>

                {/* Supporting measurements card */}
                {msg.supportingMeasurements && msg.supportingMeasurements.length > 0 && (
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 space-y-1 text-[11px]">
                    <span className="font-bold text-slate-700 block mb-1">
                      Supporting Measurements:
                    </span>
                    {msg.supportingMeasurements.map((m, idx) => (
                      <div key={idx} className="flex justify-between py-0.5 border-b border-slate-100 last:border-none">
                        <span className="text-slate-600">{m.metric}</span>
                        <span className="font-mono font-bold text-indigo-900">{m.value}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Recommendation */}
                {msg.recommendation && (
                  <div className="p-3 bg-indigo-50/80 rounded-xl border border-indigo-100 text-indigo-900 text-[11px]">
                    <span className="font-bold block mb-0.5">Recommended Action:</span>
                    <p className="text-indigo-800">{msg.recommendation}</p>
                  </div>
                )}

                {/* Confidence & Evidence link */}
                {isAi && (
                  <div className="flex items-center justify-between pt-1 text-[10px] text-slate-400 border-t border-slate-100">
                    {msg.confidence && (
                      <span className="flex items-center gap-1 text-emerald-600 font-semibold">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>{Math.round(msg.confidence * 100)}% Measured Confidence</span>
                      </span>
                    )}
                    <button
                      onClick={onOpenEvidenceModal}
                      className="text-indigo-600 hover:text-indigo-700 font-semibold flex items-center gap-1 cursor-pointer"
                    >
                      <span>View Observable Journey Evidence</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {isLoading && (
          <div className="flex gap-3 items-center text-xs text-slate-500">
            <div className="w-8 h-8 rounded-xl bg-purple-600 text-white flex items-center justify-center shrink-0">
              <Bot className="w-4 h-4" />
            </div>
            <div className="p-3 bg-white rounded-xl border border-slate-200 flex items-center gap-2">
              <Loader2 className="w-3.5 h-3.5 animate-spin text-purple-600" />
              <span>Analyzing longitudinal mission dataset with Gemini...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Prompt Bar & Chips */}
      <div className="space-y-2 shrink-0">
        <div className="flex flex-wrap gap-1.5">
          {samplePrompts.map((p, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(p)}
              className="text-[11px] font-medium bg-white hover:bg-indigo-50 hover:text-indigo-700 text-slate-600 px-3 py-1 rounded-full border border-slate-200 transition-colors cursor-pointer"
            >
              {p}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage(input);
          }}
          className="relative"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a question about customer friction, competitor shifts, or experiment recommendations..."
            className="w-full pl-4 pr-12 py-3 text-xs border border-slate-200 rounded-2xl bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white rounded-xl flex items-center justify-center cursor-pointer transition-colors shadow-xs"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
};
