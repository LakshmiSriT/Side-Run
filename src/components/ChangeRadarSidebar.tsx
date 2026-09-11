import React, { useState } from 'react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { ChangeRadarItem } from '../types';

interface ChangeRadarSidebarProps {
  items: ChangeRadarItem[];
  onSelectItem: (item: ChangeRadarItem) => void;
  onViewAll: () => void;
}

export const ChangeRadarSidebar: React.FC<ChangeRadarSidebarProps> = ({
  items,
  onSelectItem,
  onViewAll
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'competitors' | 'saved'>('all');

  const filteredItems = items.filter(item => {
    if (activeTab === 'competitors') return item.isCompetitorTracked;
    if (activeTab === 'saved') return item.isSaved;
    return true;
  });

  const getCompetitorLogo = (competitor: string) => {
    switch ((competitor || '').toLowerCase()) {
      case 'amazon':
        return (
          <div className="w-8 h-8 rounded-lg bg-slate-900 text-amber-400 font-bold text-xs flex items-center justify-center shadow-xs">
            a
          </div>
        );
      case 'walmart':
        return (
          <div className="w-8 h-8 rounded-lg bg-amber-500 text-white font-bold text-xs flex items-center justify-center shadow-xs">
            *
          </div>
        );
      case 'target':
        return (
          <div className="w-8 h-8 rounded-lg bg-red-600 text-white font-bold text-xs flex items-center justify-center shadow-xs">
            ◎
          </div>
        );
      case 'best buy':
        return (
          <div className="w-8 h-8 rounded-lg bg-yellow-400 text-black font-extrabold text-[10px] flex items-center justify-center shadow-xs">
            BUY
          </div>
        );
      case 'home depot':
        return (
          <div className="w-8 h-8 rounded-lg bg-orange-600 text-white font-bold text-[9px] text-center leading-tight flex items-center justify-center p-0.5 shadow-xs">
            THD
          </div>
        );
      default:
        return (
          <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white font-bold text-xs flex items-center justify-center shadow-xs">
            {competitor.charAt(0)}
          </div>
        );
    }
  };

  return (
    <div id="change-radar-sidebar-card" className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-xs flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-base font-semibold text-slate-900">Change Radar</h3>
          <button
            id="btn-view-all-radar"
            onClick={onViewAll}
            className="text-xs font-medium text-indigo-600 hover:text-indigo-700 hover:underline cursor-pointer transition-colors"
          >
            View all
          </button>
        </div>

        {/* Filter Pills */}
        <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100/80 rounded-lg mb-4 text-xs font-medium text-slate-600">
          <button
            id="tab-radar-all"
            onClick={() => setActiveTab('all')}
            className={`py-1.5 px-1 rounded-md transition-all text-center cursor-pointer whitespace-nowrap text-[11px] ${
              activeTab === 'all'
                ? 'bg-white text-indigo-600 shadow-xs font-bold'
                : 'hover:text-slate-900 font-medium'
            }`}
          >
            All
          </button>
          <button
            id="tab-radar-competitors"
            onClick={() => setActiveTab('competitors')}
            className={`py-1.5 px-1 rounded-md transition-all text-center cursor-pointer whitespace-nowrap text-[11px] ${
              activeTab === 'competitors'
                ? 'bg-white text-indigo-600 shadow-xs font-bold'
                : 'hover:text-slate-900 font-medium'
            }`}
          >
            Competitors
          </button>
          <button
            id="tab-radar-saved"
            onClick={() => setActiveTab('saved')}
            className={`py-1.5 px-1 rounded-md transition-all text-center cursor-pointer whitespace-nowrap text-[11px] ${
              activeTab === 'saved'
                ? 'bg-white text-indigo-600 shadow-xs font-bold'
                : 'hover:text-slate-900 font-medium'
            }`}
          >
            Saved
          </button>
        </div>

        {/* Change Items List */}
        <div className="space-y-3">
          {filteredItems.slice(0, 5).map((item) => (
            <div
              key={item.id}
              id={`radar-item-${item.id}`}
              onClick={() => onSelectItem(item)}
              className="flex items-start justify-between gap-3 p-2 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer group"
            >
              <div className="flex items-start gap-3 min-w-0">
                {getCompetitorLogo(item.competitor)}
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors">
                      {item.competitor}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mt-0.5">
                    {item.title}
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-end gap-1 shrink-0">
                <div className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
                <span className="text-[11px] text-slate-400 font-medium">
                  {item.timeAgo}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer Link */}
      <button
        id="btn-see-all-competitor-changes"
        onClick={onViewAll}
        className="w-full mt-4 py-2 text-xs font-semibold text-indigo-600 bg-indigo-50/60 hover:bg-indigo-50 rounded-lg flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
      >
        <span>See all competitor changes</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
