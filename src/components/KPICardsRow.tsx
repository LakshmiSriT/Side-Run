import React from 'react';
import { 
  TrendingUp, 
  TrendingDown,
  Rocket, 
  MessageSquareWarning, 
  HelpCircle,
  ArrowUpRight,
  Radio
} from 'lucide-react';

interface KPICardsRowProps {
  experienceScore: number;
  scoreDelta?: string;
  scoreDeltaPositive?: boolean;
  industryBenchmark: number;
  missionsRun: number;
  missionsTrend?: string;
  criticalGaps?: number;
  customerPainSignals?: number;
  customerPainTrend?: string;
  criticalThemesCount?: number;
  comparisonSubtext?: string;
  sparklineData?: string;
  isRealTimeLive?: boolean;
  onNavigateToSignals?: () => void;
}

export const KPICardsRow: React.FC<KPICardsRowProps> = ({
  experienceScore,
  scoreDelta = '+3 pts',
  scoreDeltaPositive = true,
  industryBenchmark,
  missionsRun,
  missionsTrend = '↑ 12%',
  customerPainSignals = 742,
  customerPainTrend = '↑ 14%',
  criticalThemesCount = 3,
  comparisonSubtext = 'vs previous period',
  sparklineData = 'M0,15 Q25,8 50,14 T100,5',
  isRealTimeLive = false,
  onNavigateToSignals
}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
      {/* 1. Experience Score */}
      <div
        id="kpi-card-experience-score"
        className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-xs flex flex-col justify-between"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs font-medium text-slate-600">
            <span>Experience Score</span>
            <HelpCircle className="w-3.5 h-3.5 text-slate-400 cursor-help" />
          </div>
          <div className={`flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-semibold ${
            scoreDeltaPositive ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
          }`}>
            {scoreDeltaPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
            <span>{scoreDelta}</span>
          </div>
        </div>

        <div className="flex items-baseline gap-1 my-2">
          <span className="text-3xl font-extrabold text-slate-900 tracking-tight">
            {experienceScore}
          </span>
          <span className="text-sm font-semibold text-slate-400">/ 100</span>
          {isRealTimeLive && (
            <span className="ml-auto flex items-center gap-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200/60">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              Live
            </span>
          )}
        </div>

        {/* Sparkline */}
        <div className="h-6 flex items-center">
          <svg className="w-full h-5 overflow-visible" viewBox="0 0 100 20">
            <path
              d={sparklineData}
              fill="none"
              stroke="#7c3aed"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      {/* 2. Industry Benchmark */}
      <div
        id="kpi-card-industry-benchmark"
        className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-xs flex flex-col justify-between"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs font-medium text-slate-600">
            <span>Industry Benchmark</span>
            <HelpCircle className="w-3.5 h-3.5 text-slate-400 cursor-help" />
          </div>
          <span className="text-[10px] font-semibold text-slate-400">Standardized</span>
        </div>

        <div className="flex items-baseline gap-1 my-2">
          <span className="text-3xl font-extrabold text-slate-900 tracking-tight">
            {industryBenchmark}
          </span>
          <span className="text-sm font-semibold text-slate-400">/ 100</span>
        </div>

        {/* Sparkline */}
        <div className="h-6 flex items-center">
          <svg className="w-full h-5 overflow-visible" viewBox="0 0 100 20">
            <path
              d="M0,18 Q30,12 60,15 T100,6"
              fill="none"
              stroke="#0284c7"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      {/* 3. Missions Run */}
      <div
        id="kpi-card-missions-run"
        className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-xs flex flex-col justify-between"
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-slate-600">Missions Run</span>
          <div className="w-8 h-8 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center">
            <Rocket className="w-4 h-4" />
          </div>
        </div>

        <div className="flex items-baseline gap-2 my-2">
          <span className="text-3xl font-extrabold text-slate-900 tracking-tight">
            {missionsRun.toLocaleString()}
          </span>
          <div className="flex items-center gap-0.5 text-xs font-semibold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
            <span>{missionsTrend}</span>
          </div>
        </div>

        <span className="text-[11px] text-slate-400 font-medium">
          {comparisonSubtext}
        </span>
      </div>

      {/* 4. Customer Pain [PRD Component] */}
      <div
        id="kpi-card-customer-pain"
        onClick={onNavigateToSignals}
        className="bg-white rounded-xl border border-rose-200/90 hover:border-rose-300 p-5 shadow-xs flex flex-col justify-between cursor-pointer transition-all hover:shadow-sm group relative"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-medium text-slate-700">Customer Pain</span>
            <span className="px-1.5 py-0.5 text-[10px] font-bold rounded-sm bg-rose-100 text-rose-700 uppercase tracking-wider">
              Signals
            </span>
          </div>
          <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center group-hover:scale-105 transition-transform">
            <MessageSquareWarning className="w-4 h-4" />
          </div>
        </div>

        <div className="flex items-baseline gap-2 my-2">
          <span className="text-3xl font-extrabold text-slate-900 tracking-tight">
            {customerPainSignals.toLocaleString()}
          </span>
          <span className="text-sm font-semibold text-slate-500">signals</span>
          <div className="flex items-center gap-0.5 text-xs font-semibold text-rose-600 bg-rose-50 px-1.5 py-0.5 rounded ml-auto">
            <span>{customerPainTrend}</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-1 border-t border-slate-100">
          <span className="text-[11px] text-slate-400 font-medium">
            {comparisonSubtext}
          </span>
          <div className="flex items-center gap-1 text-[11px] font-semibold text-rose-600 group-hover:text-rose-700">
            <span>{criticalThemesCount} critical themes</span>
            <ArrowUpRight className="w-3 h-3 opacity-70 group-hover:opacity-100" />
          </div>
        </div>
      </div>
    </div>
  );
};

