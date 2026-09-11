import React, { useState } from 'react';
import { 
  BookOpen, 
  Search, 
  Play, 
  Plus, 
  Check, 
  Filter, 
  Sparkles,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { Mission } from '../types';

interface JourneyLibraryViewProps {
  missions: Mission[];
  onRunMission: (mission: Mission) => void;
  onOpenMissionBuilder: () => void;
}

export const JourneyLibraryView: React.FC<JourneyLibraryViewProps> = ({
  missions,
  onRunMission,
  onOpenMissionBuilder
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    'All',
    'Custom & Recent',
    'Search & Discovery',
    'Availability',
    'Fulfillment',
    'Product Evaluation',
    'Pricing',
    'Cart',
    'Returns',
    'Support'
  ];

  const latestCustomMission = missions.find(m => m.isCustom || m.lastRun === 'Just now' || m.id.startsWith('msn-'));

  const filteredMissions = missions.filter((m) => {
    let matchesCat = selectedCategory === 'All' || m.category === selectedCategory;
    if (selectedCategory === 'Custom & Recent') {
      matchesCat = !!m.isCustom || m.lastRun === 'Just now' || m.status === 'completed';
    }
    const matchesSearch = m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          m.prompt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div id="journey-library-view" className="p-8 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200/60">
              PRD Section 8 — Standardized Mission Library
            </span>
          </div>
          <h2 className="text-xl font-bold text-slate-900">Standardized & Custom Customer Missions</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Objective-based test templates calibrated for outside-in competitor benchmarking across digital touchpoints.
          </p>
        </div>

        <button
          id="btn-create-custom-mission"
          onClick={onOpenMissionBuilder}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs cursor-pointer transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>New Custom Mission</span>
        </button>
      </div>

      {/* Latest Custom Mission Banner if available */}
      {latestCustomMission && (
        <div className="bg-gradient-to-r from-indigo-900 via-indigo-950 to-slate-900 rounded-2xl p-6 text-white shadow-md border border-indigo-500/30 flex flex-wrap lg:flex-nowrap items-center justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/30 text-indigo-200 text-xs font-bold border border-indigo-400/30 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-indigo-300" />
                Latest Custom Mission Executed
              </span>
              <span className="text-xs text-indigo-300 font-mono">
                {latestCustomMission.id.toUpperCase()}
              </span>
              <span className="text-xs text-slate-300 bg-white/10 px-2 py-0.5 rounded">
                Last Run: {latestCustomMission.lastRun || 'Just now'}
              </span>
            </div>
            <h3 className="text-base font-bold text-white leading-snug">
              {latestCustomMission.title}
            </h3>
            <p className="text-xs text-indigo-100 bg-white/5 p-3 rounded-xl border border-white/10 font-mono leading-relaxed">
              "{latestCustomMission.prompt}"
            </p>
            <div className="flex items-center gap-4 text-xs text-indigo-200 pt-1">
              <span>Category: <strong className="text-white">{latestCustomMission.category}</strong></span>
              <span>Device: <strong className="text-white">{latestCustomMission.device}</strong></span>
              <span>Target Retailers: <strong className="text-white">{latestCustomMission.targetSites?.length || 4} Stores</strong></span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-center gap-3 shrink-0">
            {latestCustomMission.score && (
              <div className="text-center bg-white/10 px-5 py-3 rounded-xl border border-white/10 w-full">
                <div className="text-2xl font-black text-white">{latestCustomMission.score}/100</div>
                <div className="text-[10px] uppercase tracking-wider text-indigo-200 font-semibold">EXI Benchmark</div>
              </div>
            )}
            <button
              id="btn-re-run-latest-custom"
              onClick={() => onRunMission(latestCustomMission)}
              className="w-full px-5 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-white" />
              <span>Re-run in Experience Arena</span>
            </button>
          </div>
        </div>
      )}

      {/* Filters & Search */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200/80">
        <div className="flex flex-wrap items-center gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                selectedCategory === cat
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70 hover:text-slate-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-72">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search missions..."
            className="w-full pl-9 pr-3 py-1.5 text-xs border border-slate-200 rounded-xl bg-slate-50/50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      </div>

      {/* Mission Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredMissions.map((mission) => (
          <div
            key={mission.id}
            id={`library-mission-card-${mission.id}`}
            className={`bg-white rounded-2xl border p-5 shadow-xs flex flex-col justify-between hover:shadow-md transition-all group ${
              mission.isCustom 
                ? 'border-indigo-300 ring-1 ring-indigo-200/60 bg-indigo-50/10' 
                : 'border-slate-200/80 hover:border-indigo-200'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md">
                    {mission.category}
                  </span>
                  {mission.isCustom && (
                    <span className="text-[10px] font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-2 py-0.5 rounded-md border border-purple-200/60">
                      Custom
                    </span>
                  )}
                </div>
                <span className="text-[11px] text-slate-400 font-mono">
                  {mission.device}
                </span>
              </div>

              <h3 className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors mb-2">
                {mission.title}
              </h3>

              <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-200/60 mb-4">
                "{mission.prompt}"
              </p>
            </div>

            <div>
              <div className="flex items-center justify-between text-[11px] text-slate-400 pb-3 border-b border-slate-100 mb-3">
                <span>Last run: <strong className="text-slate-700 font-semibold">{mission.lastRun || 'Recent'}</strong></span>
                {mission.score && (
                  <span>Score: <strong className="text-indigo-600 font-bold">{mission.score}/100</strong></span>
                )}
              </div>

              <button
                id={`btn-run-mission-${mission.id}`}
                onClick={() => onRunMission(mission)}
                className={`w-full py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                  mission.isCustom
                    ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
                    : 'bg-slate-900 hover:bg-indigo-600 text-white'
                }`}
              >
                <Play className="w-3.5 h-3.5 fill-white" />
                <span>Run Live in Arena</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
