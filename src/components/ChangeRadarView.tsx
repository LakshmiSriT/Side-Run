import React, { useState, useMemo } from 'react';
import { 
  Radar, 
  ArrowUpRight, 
  ArrowRight, 
  Filter, 
  Sparkles, 
  Layers, 
  CheckCircle2, 
  AlertCircle,
  ExternalLink,
  Building2
} from 'lucide-react';
import { ChangeRadarItem, CompanyProfile, DateRangeFilter } from '../types';

interface ChangeRadarViewProps {
  items: ChangeRadarItem[];
  onSelectItem: (item: ChangeRadarItem) => void;
  currentCompany?: CompanyProfile;
  dateRange?: DateRangeFilter;
}

export const ChangeRadarView: React.FC<ChangeRadarViewProps> = ({
  items,
  onSelectItem,
  currentCompany,
  dateRange
}) => {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');

  // Compute all radar items, generating dynamic updates for custom competitors if needed
  const displayItems = useMemo(() => {
    const trackedNames = currentCompany?.primaryCompetitors || [];
    
    // Check if any tracked competitor lacks an item in mock radar
    const customItems: ChangeRadarItem[] = [];
    trackedNames.forEach((compName, idx) => {
      const cLower = (compName || '').toLowerCase();
      const exists = items.some(it => (it.competitor || '').toLowerCase() === cLower);
      if (!exists) {
        customItems.push({
          id: `cr-custom-${idx}`,
          competitor: compName,
          logo: cLower.replace(/[^a-z0-9]/g, '') || 'retailer',
          title: `Optimized store pickup and cart velocity`,
          summary: `Surfaced real-time local stock counters and simplified fulfillment steps on search cards for ${compName}.`,
          timeAgo: `${(idx + 1) * 4}h ago`,
          type: 'major_improvement',
          previousMetric: '5 interactions (48s)',
          currentMetric: '3 interactions (29s)',
          pdpImpact: 'Direct search-to-cart conversion path enabled',
          category: 'Availability',
          isCompetitorTracked: true
        });
      }
    });

    const combined = [...customItems, ...items].map(it => {
      const itComp = (it.competitor || '').toLowerCase();
      const isTracked = trackedNames.length === 0 || trackedNames.some(t => (t || '').toLowerCase() === itComp);
      return {
        ...it,
        isCompetitorTracked: isTracked
      };
    });

    return combined;
  }, [items, currentCompany?.primaryCompetitors]);

  const [selectedItem, setSelectedItem] = useState<ChangeRadarItem>(displayItems[0]);

  // Keep selected item valid
  React.useEffect(() => {
    if (displayItems.length > 0 && !displayItems.some(it => it.id === selectedItem?.id)) {
      setSelectedItem(displayItems[0]);
    }
  }, [displayItems, selectedItem]);

  const filtered = displayItems.filter((item) => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'tracked') return item.isCompetitorTracked;
    return item.type === selectedFilter;
  });

  const getBadgeType = (type: ChangeRadarItem['type']) => {
    switch (type) {
      case 'major_improvement':
        return <span className="bg-emerald-50 text-emerald-700 font-bold px-2.5 py-0.5 rounded-full text-[10px]">Major Improvement</span>;
      case 'minor_improvement':
        return <span className="bg-sky-50 text-sky-700 font-bold px-2.5 py-0.5 rounded-full text-[10px]">Minor Improvement</span>;
      case 'new_functionality':
        return <span className="bg-purple-50 text-purple-700 font-bold px-2.5 py-0.5 rounded-full text-[10px]">New Feature</span>;
      case 'ui_change':
        return <span className="bg-slate-100 text-slate-700 font-bold px-2.5 py-0.5 rounded-full text-[10px]">UI Refinement</span>;
      default:
        return <span className="bg-amber-50 text-amber-700 font-bold px-2.5 py-0.5 rounded-full text-[10px]">Experience Change</span>;
    }
  };

  return (
    <div id="change-radar-view-container" className="p-8 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold border border-indigo-200/60">
              PRD Section 15 — Autonomous Change Detection
            </span>
            {dateRange && (
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border flex items-center gap-1 ${
                dateRange.isRealTimeLive ? 'bg-emerald-50 text-emerald-800 border-emerald-200' : 'bg-slate-100 text-slate-700 border-slate-200'
              }`}>
                {dateRange.isRealTimeLive && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>}
                <span>{dateRange.label}</span>
              </span>
            )}
            {currentCompany && (
              <span className="text-xs text-slate-400 font-mono flex items-center gap-1">
                <Building2 className="w-3 h-3 text-indigo-500" />
                <span>Monitoring {currentCompany.primaryCompetitors?.length || 4} Peers for {currentCompany.name}</span>
              </span>
            )}
          </div>
          <h2 className="text-xl font-bold text-slate-900">Competitor Change Radar</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Continuously tests and classifies experience-level modifications across peer retailers in your market.
          </p>
        </div>

        {/* Filter */}
        <div className="flex flex-wrap items-center gap-2 bg-slate-100 p-1 rounded-xl text-xs">
          <button
            onClick={() => setSelectedFilter('all')}
            className={`px-3 py-1.5 rounded-lg font-semibold cursor-pointer transition-colors ${
              selectedFilter === 'all' ? 'bg-white text-indigo-600 shadow-xs' : 'text-slate-600'
            }`}
          >
            All Market Movements
          </button>
          <button
            onClick={() => setSelectedFilter('tracked')}
            className={`px-3 py-1.5 rounded-lg font-semibold cursor-pointer transition-colors flex items-center gap-1.5 ${
              selectedFilter === 'tracked' ? 'bg-white text-indigo-600 shadow-xs' : 'text-slate-600'
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-600"></span>
            <span>Your Monitored Peers ({currentCompany?.primaryCompetitors?.length || 4})</span>
          </button>
          <button
            onClick={() => setSelectedFilter('major_improvement')}
            className={`px-3 py-1.5 rounded-lg font-semibold cursor-pointer transition-colors ${
              selectedFilter === 'major_improvement' ? 'bg-white text-indigo-600 shadow-xs' : 'text-slate-600'
            }`}
          >
            Major Improvements
          </button>
          <button
            onClick={() => setSelectedFilter('new_functionality')}
            className={`px-3 py-1.5 rounded-lg font-semibold cursor-pointer transition-colors ${
              selectedFilter === 'new_functionality' ? 'bg-white text-indigo-600 shadow-xs' : 'text-slate-600'
            }`}
          >
            New Features
          </button>
        </div>
      </div>

      {/* Grid: Feed List + Before/After Diff Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Feed List */}
        <div className="lg:col-span-5 space-y-3">
          {filtered.map((item) => {
            const isSelected = selectedItem.id === item.id;
            return (
              <div
                key={item.id}
                onClick={() => setSelectedItem(item)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col gap-2 ${
                  isSelected
                    ? 'bg-indigo-50/70 border-indigo-300 ring-2 ring-indigo-500/20 shadow-sm'
                    : 'bg-white border-slate-200/80 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-xs text-slate-900">{item.competitor}</span>
                    <span className="text-[11px] text-slate-400 font-mono">• {item.timeAgo}</span>
                  </div>
                  {getBadgeType(item.type)}
                </div>

                <h4 className="text-xs font-semibold text-slate-800 leading-snug">
                  {item.title}
                </h4>

                <p className="text-xs text-slate-500 line-clamp-2">
                  {item.summary}
                </p>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-600 font-medium">
                  <span>Delta: {item.previousMetric} → <strong className="text-emerald-700">{item.currentMetric}</strong></span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Diff Inspector */}
        <div className="lg:col-span-7 space-y-5">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 block">
                  Experience Delta Inspector
                </span>
                <h3 className="text-base font-bold text-slate-900">
                  {selectedItem.competitor}: {selectedItem.title}
                </h3>
              </div>
              <span className="text-xs text-slate-400 font-mono">{selectedItem.timeAgo}</span>
            </div>

            <p className="text-xs text-slate-700 leading-relaxed bg-slate-50 p-3.5 rounded-xl border border-slate-200/70">
              {selectedItem.summary}
            </p>

            {/* Before vs After Impact Metric Comparison */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs">
                <span className="font-bold text-slate-500 block mb-1 uppercase text-[10px]">
                  Previous Journey State
                </span>
                <div className="text-sm font-bold text-slate-800 font-mono">
                  {selectedItem.previousMetric}
                </div>
                <span className="text-[11px] text-slate-500 mt-1 block">
                  Mandatory multi-page progression
                </span>
              </div>

              <div className="p-4 bg-emerald-50/70 rounded-xl border border-emerald-200 text-xs">
                <span className="font-bold text-emerald-700 block mb-1 uppercase text-[10px]">
                  New Measured State
                </span>
                <div className="text-sm font-bold text-emerald-900 font-mono">
                  {selectedItem.currentMetric}
                </div>
                <span className="text-[11px] text-emerald-700 mt-1 block font-medium">
                  {selectedItem.pdpImpact}
                </span>
              </div>
            </div>

            {/* Simulated Visual Diff */}
            <div className="pt-2">
              <span className="text-xs font-bold text-slate-800 block mb-2">
                Simulated Journey Screenshot Trace
              </span>
              <div className="grid grid-cols-2 gap-4">
                {/* Before Screen */}
                <div className="aspect-16/10 bg-slate-100 rounded-xl border border-slate-200 p-3 flex flex-col justify-between text-center">
                  <div className="text-[10px] font-bold text-slate-400 uppercase">Legacy Flow</div>
                  <div className="p-2 bg-white rounded border border-slate-200 text-[10px] text-slate-600">
                    Search Results (No Store Badges)
                  </div>
                  <span className="text-[9px] text-slate-400">User must click into PDP</span>
                </div>

                {/* After Screen */}
                <div className="aspect-16/10 bg-indigo-50/40 rounded-xl border border-indigo-200 p-3 flex flex-col justify-between text-center relative overflow-hidden">
                  <div className="text-[10px] font-bold text-indigo-700 uppercase">Updated Flow</div>
                  <div className="p-2 bg-white rounded border border-indigo-200 text-[10px] text-slate-900 font-semibold shadow-xs">
                    Search Results + <span className="text-emerald-600">✓ In-Stock Badge</span>
                  </div>
                  <span className="text-[9px] text-indigo-600 font-medium">1-Click Direct Carting</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
