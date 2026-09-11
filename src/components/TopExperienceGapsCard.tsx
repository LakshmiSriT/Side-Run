import React from 'react';
import { 
  MapPin, 
  Search, 
  Layers, 
  RotateCcw, 
  CreditCard 
} from 'lucide-react';
import { ExperienceGap } from '../types';

interface TopExperienceGapsCardProps {
  gaps: ExperienceGap[];
  onSelectGap: (gap: ExperienceGap) => void;
  onViewAll: () => void;
}

export const TopExperienceGapsCard: React.FC<TopExperienceGapsCardProps> = ({
  gaps,
  onSelectGap,
  onViewAll
}) => {
  const getIcon = (title: string) => {
    if (title.includes('Pickup')) {
      return (
        <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0">
          <MapPin className="w-4 h-4" />
        </div>
      );
    }
    if (title.includes('Discovery')) {
      return (
        <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
          <Search className="w-4 h-4" />
        </div>
      );
    }
    if (title.includes('Comparison')) {
      return (
        <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center text-amber-600 shrink-0">
          <Layers className="w-4 h-4" />
        </div>
      );
    }
    if (title.includes('Returns')) {
      return (
        <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
          <RotateCcw className="w-4 h-4" />
        </div>
      );
    }
    return (
      <div className="w-8 h-8 rounded-lg bg-teal-50 flex items-center justify-center text-teal-600 shrink-0">
        <CreditCard className="w-4 h-4" />
      </div>
    );
  };

  const getScoreBarColor = (score: number, gap: number) => {
    if (gap <= -10) return 'bg-rose-500';
    if (gap < 0) return 'bg-amber-500';
    return 'bg-emerald-500';
  };

  const getGapBadge = (gap: number) => {
    if (gap < 0) {
      return (
        <span className="font-semibold text-xs text-rose-600 bg-rose-50 px-2 py-0.5 rounded-md">
          {gap}
        </span>
      );
    }
    return (
      <span className="font-semibold text-xs text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">
        +{gap}
      </span>
    );
  };

  return (
    <div id="top-experience-gaps-card" className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-xs flex flex-col justify-between h-full">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-semibold text-slate-900">Top Experience Gaps</h3>
        <button
          id="btn-view-all-gaps"
          onClick={onViewAll}
          className="text-xs font-medium text-indigo-600 hover:text-indigo-700 hover:underline cursor-pointer transition-colors"
        >
          View all
        </button>
      </div>

      {/* Table Header */}
      <div className="grid grid-cols-12 text-[11px] font-semibold text-slate-400 pb-2 border-b border-slate-100 uppercase tracking-wider">
        <div className="col-span-4">Area</div>
        <div className="col-span-2 text-left">Signals</div>
        <div className="col-span-2 text-left">You</div>
        <div className="col-span-2 text-left">Industry</div>
        <div className="col-span-2 text-right">Gap</div>
      </div>

      {/* List */}
      <div className="divide-y divide-slate-100 flex-1">
        {gaps.slice(0, 5).map((gap) => (
          <div
            key={gap.id}
            id={`gap-row-${gap.id}`}
            onClick={() => onSelectGap(gap)}
            className="grid grid-cols-12 items-center py-3 hover:bg-slate-50/80 rounded-lg px-1 transition-colors cursor-pointer group"
          >
            {/* Area & Icon */}
            <div className="col-span-4 flex items-center gap-2 pr-1.5 min-w-0">
              {getIcon(gap.title)}
              <div className="min-w-0 flex-1">
                <div className="text-xs font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors truncate" title={gap.title}>
                  {gap.title}
                </div>
                <div className="text-[11px] text-slate-500 truncate" title={gap.description}>
                  {gap.description}
                </div>
              </div>
            </div>

            {/* Customer Signals */}
            <div className="col-span-2 flex items-center gap-1 pr-1">
              <span className="text-xs font-bold text-slate-800">
                {gap.customerSignalsCount ?? 64}
              </span>
              <span className={`text-[10px] font-semibold px-1 py-0.5 rounded whitespace-nowrap ${
                (gap.customerSignalsTrend || '').includes('↑')
                  ? 'bg-rose-50 text-rose-600'
                  : (gap.customerSignalsTrend || '').includes('↓')
                  ? 'bg-emerald-50 text-emerald-600'
                  : 'bg-slate-100 text-slate-600'
              }`}>
                {gap.customerSignalsTrend ?? '→ 0%'}
              </span>
            </div>

            {/* Your Score */}
            <div className="col-span-2 flex flex-col gap-1 pr-1.5">
              <span className="text-xs font-semibold text-slate-800">{gap.yourScore}</span>
              <div className="w-full max-w-[44px] h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full ${getScoreBarColor(gap.yourScore, gap.gap)}`}
                  style={{ width: `${gap.yourScore}%` }}
                />
              </div>
            </div>

            {/* Industry Score */}
            <div className="col-span-2 flex flex-col gap-1 pr-1.5">
              <span className="text-xs font-semibold text-slate-600">{gap.industryScore}</span>
              <div className="w-full max-w-[44px] h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full bg-slate-400"
                  style={{ width: `${gap.industryScore}%` }}
                />
              </div>
            </div>

            {/* Gap Delta */}
            <div className="col-span-2 text-right">
              {getGapBadge(gap.gap)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
