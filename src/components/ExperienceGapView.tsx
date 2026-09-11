import React, { useState } from 'react';
import { 
  AlertTriangle, 
  Beaker, 
  Users, 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck, 
  TrendingDown, 
  Sparkles,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { ExperienceGap } from '../types';

interface ExperienceGapViewProps {
  gaps: ExperienceGap[];
  selectedGapId?: string;
  onValidateHumans: (gap: ExperienceGap) => void;
  onGenerateExperiment: (gap: ExperienceGap) => void;
}

export const ExperienceGapView: React.FC<ExperienceGapViewProps> = ({
  gaps,
  selectedGapId,
  onValidateHumans,
  onGenerateExperiment
}) => {
  const [activeGapId, setActiveGapId] = useState<string>(selectedGapId || gaps[0].id);

  const activeGap = gaps.find(g => g.id === activeGapId) || gaps[0];

  return (
    <div id="experience-gaps-view" className="p-8 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 text-xs font-bold border border-rose-200/60">
              PRD Section 14 — Gap Analysis
            </span>
            <span className="text-xs text-slate-400">Objective Measurement vs AI Hypothesis</span>
          </div>
          <h2 className="text-xl font-bold text-slate-900">Experience Gaps & Opportunities</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Converts autonomous journey measurements into auditable facts and testable product experiments.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => onValidateHumans(activeGap)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer transition-colors shadow-xs"
          >
            <Users className="w-3.5 h-3.5 text-indigo-400" />
            <span>Validate Gap With Humans</span>
          </button>
          <button
            onClick={() => onGenerateExperiment(activeGap)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer transition-colors shadow-xs"
          >
            <Beaker className="w-3.5 h-3.5" />
            <span>Create Experiment Spec</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Left Gap List + Right Deep Audit Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: Gap selector cards */}
        <div className="lg:col-span-4 space-y-3">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block px-1">
            Identified Friction Gaps ({gaps.length})
          </span>

          {gaps.map((gap) => {
            const isSelected = gap.id === activeGapId;
            return (
              <div
                key={gap.id}
                onClick={() => setActiveGapId(gap.id)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col gap-2 ${
                  isSelected
                    ? 'bg-indigo-50/70 border-indigo-300 ring-2 ring-indigo-500/20 shadow-sm'
                    : 'bg-white border-slate-200/80 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900">{gap.title}</span>
                  <span
                    className={`text-xs font-mono font-bold px-2 py-0.5 rounded-md ${
                      gap.gap < 0 ? 'bg-rose-100 text-rose-700' : 'bg-emerald-100 text-emerald-700'
                    }`}
                  >
                    {gap.gap > 0 ? `+${gap.gap}` : gap.gap} pts
                  </span>
                </div>

                <p className="text-xs text-slate-500 line-clamp-2">
                  {gap.observation}
                </p>

                <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1 border-t border-slate-100">
                  <span>Category: {gap.category}</span>
                  <span className="font-semibold text-slate-700">Score: {gap.yourScore}/100</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Side: Deep Experience Gap Details */}
        <div className="lg:col-span-8 space-y-5">
          {/* 1. Observation Box (Measured Objective Fact) */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 block">
                    Empirical Ground Truth
                  </span>
                  <h3 className="text-base font-bold text-slate-900">
                    Observation: What Objectively Differs?
                  </h3>
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-700 leading-relaxed font-medium bg-slate-50 p-3.5 rounded-xl border border-slate-200/60">
              {activeGap.observation}
            </p>

            {/* Measurement Comparative Matrix (PRD Table) */}
            <div>
              <span className="text-xs font-bold text-slate-800 block mb-2">
                Side-by-Side Measurement Signals
              </span>

              <div className="overflow-hidden rounded-xl border border-slate-200">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-100 text-slate-600 font-semibold uppercase text-[10px] tracking-wider">
                    <tr>
                      <th className="p-3">Measurement Metric</th>
                      <th className="p-3 bg-purple-50 text-purple-900">Your Site</th>
                      <th className="p-3 bg-sky-50 text-sky-900">
                        Market Leader ({activeGap.measurements.marketLeader.name})
                      </th>
                      <th className="p-3">Variance</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 bg-white">
                    <tr>
                      <td className="p-3 font-medium text-slate-700">Total Interactions</td>
                      <td className="p-3 font-mono font-bold text-purple-700 bg-purple-50/30">
                        {activeGap.measurements.yourSite.interactions} clicks / inputs
                      </td>
                      <td className="p-3 font-mono font-bold text-sky-700 bg-sky-50/30">
                        {activeGap.measurements.marketLeader.interactions} clicks / inputs
                      </td>
                      <td className="p-3 font-mono text-rose-600 font-semibold">
                        +{activeGap.measurements.yourSite.interactions - activeGap.measurements.marketLeader.interactions} extra steps
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 font-medium text-slate-700">Time to Complete Goal</td>
                      <td className="p-3 font-mono font-bold text-purple-700 bg-purple-50/30">
                        {activeGap.measurements.yourSite.time}
                      </td>
                      <td className="p-3 font-mono font-bold text-sky-700 bg-sky-50/30">
                        {activeGap.measurements.marketLeader.time}
                      </td>
                      <td className="p-3 font-mono text-rose-600 font-semibold">
                        Slower
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 font-medium text-slate-700">PDP Navigation Required</td>
                      <td className="p-3 font-semibold text-rose-700 bg-purple-50/30">
                        {activeGap.measurements.yourSite.pdpRequired}
                      </td>
                      <td className="p-3 font-semibold text-emerald-700 bg-sky-50/30">
                        {activeGap.measurements.marketLeader.pdpRequired}
                      </td>
                      <td className="p-3 text-slate-500">
                        Search-level vs PDP gate
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 font-medium text-slate-700">Store Selection Before Stock</td>
                      <td className="p-3 font-semibold text-rose-700 bg-purple-50/30">
                        {activeGap.measurements.yourSite.storeSelectionFirst}
                      </td>
                      <td className="p-3 font-semibold text-emerald-700 bg-sky-50/30">
                        {activeGap.measurements.marketLeader.storeSelectionFirst}
                      </td>
                      <td className="p-3 text-slate-500">
                        Automatic geolocated stock
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* 2. Hypothesis Box (AI Generated) */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600 block">
                  AI Rationale
                </span>
                <h3 className="text-base font-bold text-slate-900">
                  Hypothesis: Why Does This Gap Matter?
                </h3>
              </div>
            </div>

            <p className="text-xs text-slate-700 leading-relaxed bg-amber-50/50 border border-amber-200/60 p-3.5 rounded-xl font-normal">
              {activeGap.hypothesis}
            </p>
          </div>

          {/* 3. Recommendation & Experiment Blueprint */}
          <div className="bg-gradient-to-br from-indigo-900 to-slate-900 text-white rounded-2xl p-6 shadow-md space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-white/10 text-indigo-300 flex items-center justify-center">
                  <Beaker className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-300 block">
                    Actionable Roadmap
                  </span>
                  <h3 className="text-base font-bold text-white">
                    Recommended Experiment
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs">
                <span className="text-slate-400">Evidence Confidence:</span>
                <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">
                  {activeGap.evidenceConfidence}
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-200 leading-relaxed bg-white/5 border border-white/10 p-3.5 rounded-xl">
              {activeGap.recommendation}
            </p>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => onGenerateExperiment(activeGap)}
                className="px-4 py-2 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white text-xs font-bold cursor-pointer transition-colors shadow-xs flex items-center gap-1.5"
              >
                <span>Export Experiment Spec to Linear / Jira</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
