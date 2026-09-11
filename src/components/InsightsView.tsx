import React from 'react';
import { Sparkles, ArrowRight, ThumbsUp, ThumbsDown, ShieldCheck, CheckCircle2, TrendingUp, Beaker } from 'lucide-react';
import { AIInsightItem } from '../types';

interface InsightsViewProps {
  insights: AIInsightItem[];
  onViewEvidence: () => void;
  onGenerateExperiment: () => void;
}

export const InsightsView: React.FC<InsightsViewProps> = ({
  insights,
  onViewEvidence,
  onGenerateExperiment
}) => {
  return (
    <div id="insights-view-container" className="p-8 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full bg-purple-50 text-purple-700 text-xs font-bold border border-purple-200/60">
              PRD Section 10 & 30 — Synthesized Opportunities
            </span>
          </div>
          <h2 className="text-xl font-bold text-slate-900">AI Experience Insights</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Ranked product opportunities derived from cross-retailer longitudinal analysis.
          </p>
        </div>
      </div>

      {/* Insights Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {insights.map((insight) => (
          <div
            key={insight.id}
            className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs flex flex-col justify-between space-y-4 hover:shadow-md transition-all"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900">{insight.title}</h3>
                </div>
                {insight.isNew && (
                  <span className="text-[10px] font-bold bg-indigo-100 text-indigo-700 px-2.5 py-0.5 rounded-full uppercase">
                    New
                  </span>
                )}
              </div>

              <p className="text-xs text-slate-700 leading-relaxed mb-4">
                {insight.summary}
              </p>

              <div className="p-3.5 bg-slate-50 border border-slate-200/70 rounded-xl space-y-1">
                <span className="text-[11px] font-bold text-slate-900 block">
                  Recommended Action:
                </span>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {insight.recommendedAction}
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <button
                onClick={onViewEvidence}
                className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 cursor-pointer"
              >
                <span>View Evidence</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={onGenerateExperiment}
                className="px-3.5 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold border border-indigo-200/60 flex items-center gap-1.5 cursor-pointer"
              >
                <Beaker className="w-3.5 h-3.5" />
                <span>Create Test Spec</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
