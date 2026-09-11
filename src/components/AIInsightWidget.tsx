import React, { useState } from 'react';
import { Sparkles, ThumbsUp, ThumbsDown, ArrowRight, Check, CheckCircle2 } from 'lucide-react';
import { AIInsightItem } from '../types';

interface AIInsightWidgetProps {
  insight: AIInsightItem;
  onViewEvidence: () => void;
}

export const AIInsightWidget: React.FC<AIInsightWidgetProps> = ({
  insight,
  onViewEvidence
}) => {
  const [feedback, setFeedback] = useState<'up' | 'down' | null>(insight.feedback || null);
  const [feedbackToast, setFeedbackToast] = useState(false);

  const handleFeedback = (type: 'up' | 'down') => {
    setFeedback(type);
    setFeedbackToast(true);
    setTimeout(() => setFeedbackToast(false), 2000);
  };

  return (
    <div id="ai-insight-widget-card" className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-xs flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Sparkles className="w-3.5 h-3.5" />
            </div>
            <h3 className="text-sm font-bold text-slate-900">AI Insight</h3>
          </div>
          <span className="text-[10px] font-bold bg-rose-100 text-rose-700 px-2 py-0.5 rounded-full uppercase tracking-wider">
            New
          </span>
        </div>

        {/* Customer Pain Validated Eyebrow & Status */}
        <div className="mb-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-rose-600 tracking-wider uppercase">
              Customer Pain Validated
            </span>
            <div className="flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200/60">
              <CheckCircle2 className="w-3 h-3 text-emerald-600" />
              <span>Pain reproduced</span>
            </div>
          </div>
          <h4 className="text-xs font-bold text-slate-900 mt-0.5">
            Inventory Visibility
          </h4>
        </div>

        <p className="text-xs text-slate-600 leading-relaxed font-normal mb-2.5">
          <strong className="text-slate-800">128 negative customer signals</strong>{' '}
          <span className="text-rose-600 font-semibold">↑ 24%</span> over previous period.
        </p>

        {/* Metric Comparison Strip */}
        <div className="grid grid-cols-3 gap-1.5 p-2 bg-slate-50 border border-slate-200/70 rounded-lg text-center mb-3">
          <div className="border-r border-slate-200/60 pr-1">
            <span className="text-[10px] text-slate-400 block font-medium">Your site</span>
            <span className="text-xs font-bold text-slate-800">7 steps</span>
          </div>
          <div className="border-r border-slate-200/60 pr-1">
            <span className="text-[10px] text-slate-400 block font-medium">Market leader</span>
            <span className="text-xs font-bold text-emerald-600">3 steps</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-400 block font-medium">Gap</span>
            <span className="text-xs font-bold text-rose-600">HIGH</span>
          </div>
        </div>

        <div className="bg-indigo-50/50 border border-indigo-100 rounded-lg p-2.5 mb-2">
          <span className="text-[11px] font-bold text-indigo-950 block mb-0.5">
            Recommended experiment:
          </span>
          <p className="text-xs text-indigo-900 leading-normal">
            Surface store-level inventory badges on search-result cards (EXP-INV-01).
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-slate-100">
        <div className="flex items-center gap-1">
          <button
            id="btn-insight-thumbs-up"
            onClick={() => handleFeedback('up')}
            className={`p-1.5 rounded-md hover:bg-slate-100 cursor-pointer transition-colors ${
              feedback === 'up' ? 'text-indigo-600 bg-indigo-50' : 'text-slate-400'
            }`}
            title="Helpful insight"
          >
            <ThumbsUp className="w-3.5 h-3.5" />
          </button>
          <button
            id="btn-insight-thumbs-down"
            onClick={() => handleFeedback('down')}
            className={`p-1.5 rounded-md hover:bg-slate-100 cursor-pointer transition-colors ${
              feedback === 'down' ? 'text-rose-600 bg-rose-50' : 'text-slate-400'
            }`}
            title="Not relevant"
          >
            <ThumbsDown className="w-3.5 h-3.5" />
          </button>
          {feedbackToast && (
            <span className="text-[10px] text-emerald-600 font-medium flex items-center gap-0.5 ml-1">
              <Check className="w-3 h-3" /> Recorded
            </span>
          )}
        </div>

        <button
          id="btn-view-evidence"
          onClick={onViewEvidence}
          className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 cursor-pointer transition-colors group"
        >
          <span>View evidence</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>
    </div>
  );
};
