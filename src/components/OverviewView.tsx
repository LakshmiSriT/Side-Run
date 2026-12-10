import React, { useState } from 'react';
import { KPICardsRow } from './KPICardsRow';
import { TopExperienceGapsCard } from './TopExperienceGapsCard';
import { ScoreRadarChart } from './ScoreRadarChart';
import { ChangeRadarSidebar } from './ChangeRadarSidebar';
import { ArenaWidget } from './ArenaWidget';
import { AIInsightWidget } from './AIInsightWidget';
import { AskMarketWidget } from './AskMarketWidget';
import { RecoveryPotentialModal } from './RecoveryPotentialModal';
import { 
  DollarSign, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  AlertTriangle, 
  Beaker, 
  Play, 
  FileText,
  TrendingUp,
  Layers,
  HelpCircle,
  Calculator,
  ShieldCheck,
  Info
} from 'lucide-react';
import { 
  ExperienceGap, 
  ChangeRadarItem, 
  CategoryScore, 
  CompetitorLane, 
  AIInsightItem,
  NavigationTab,
  Mission,
  CompanyProfile
} from '../types';

interface OverviewViewProps {
  experienceScore: number;
  scoreDelta?: string;
  scoreDeltaPositive?: boolean;
  industryBenchmark: number;
  missionsRun: number;
  missionsTrend?: string;
  criticalGapsCount: number;
  customerPainSignals?: number;
  customerPainTrend?: string;
  comparisonSubtext?: string;
  sparklineData?: string;
  isRealTimeLive?: boolean;
  gaps: ExperienceGap[];
  categoryScores: CategoryScore[];
  changeRadarItems: ChangeRadarItem[];
  arenaLanes: CompetitorLane[];
  aiInsight: AIInsightItem;
  onNavigate: (tab: NavigationTab) => void;
  onSelectGap: (gap: ExperienceGap) => void;
  onSelectRadarItem: (item: ChangeRadarItem) => void;
  onSelectLane: (lane: CompetitorLane) => void;
  onViewEvidence: () => void;
  onOpenMissionBrief: () => void;
  onOpenExperiment?: () => void;
  onOpenMissionLab?: () => void;
  activeMission?: Mission;
  currentCompany?: CompanyProfile;
}

export const OverviewView: React.FC<OverviewViewProps> = ({
  experienceScore,
  scoreDelta,
  scoreDeltaPositive,
  industryBenchmark,
  missionsRun,
  missionsTrend,
  criticalGapsCount,
  customerPainSignals,
  customerPainTrend,
  comparisonSubtext,
  sparklineData,
  isRealTimeLive,
  gaps,
  categoryScores,
  changeRadarItems,
  arenaLanes,
  aiInsight,
  onNavigate,
  onSelectGap,
  onSelectRadarItem,
  onSelectLane,
  onViewEvidence,
  onOpenMissionBrief,
  onOpenExperiment,
  onOpenMissionLab,
  activeMission,
  currentCompany
}) => {
  const [showRecoveryModal, setShowRecoveryModal] = useState(false);

  return (
    <div id="overview-view-container" className="p-8 max-w-7xl mx-auto space-y-6">
      
      {/* 0. Executive Revenue at Risk & Top Sprint Priorities (PRD Executive Summary) */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-2xl p-6 text-white shadow-md border border-indigo-900/50 space-y-5">
        <div className="flex flex-wrap lg:flex-nowrap items-center justify-between gap-6 pb-4 border-b border-white/10">
          <div className="space-y-1 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-bold border border-indigo-400/30 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-indigo-300" />
                Executive Impact & Opportunity
              </span>
              <span className="text-xs text-slate-400 font-medium">
                Prototype · Illustrative Data
              </span>
            </div>
            <h2 className="text-lg font-bold text-white tracking-tight mt-1">
              Executive Brief: Prototype Experience Review for {currentCompany?.name || 'Your Storefront'}
            </h2>
            <p className="text-xs text-slate-300 leading-relaxed">
              Illustrative dashboard data shows {missionsRun.toLocaleString()} simulated customer journeys for prototype review against ({currentCompany?.primaryCompetitors?.join(', ') || 'Market Leaders'}).
            </p>
          </div>

          {/* Revenue at Risk Cards */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 shrink-0">
            {/* Illustrative Revenue Model Card */}
            <div 
              onClick={() => setShowRecoveryModal(true)}
              className="bg-white/5 hover:bg-white/10 border border-white/10 hover:border-rose-500/40 rounded-xl p-3.5 min-w-[170px] backdrop-blur-xs transition-all cursor-pointer group"
              title="Click to view economic methodology & revenue leakage model"
            >
              <div className="flex items-center justify-between text-xs text-rose-300 mb-1">
                <span className="font-semibold flex items-center gap-1">
                  <AlertTriangle className="w-3 h-3 text-rose-400" />
                  Est. Annual Leakage
                </span>
                <HelpCircle className="w-3.5 h-3.5 text-rose-400/70 group-hover:text-rose-300 transition-colors" />
              </div>
              <div className="text-2xl font-black text-rose-400">Demo</div>
              <div className="text-[10px] text-slate-400 mt-0.5 flex items-center justify-between">
                <span>Example only · not measured</span>
                <span className="text-[9px] text-rose-300 group-hover:underline">Methodology</span>
              </div>
            </div>

            {/* Recovery Potential Card with Interactive Trust Badge */}
            <div 
              onClick={() => setShowRecoveryModal(true)}
              className="bg-emerald-950/40 hover:bg-emerald-950/60 border border-emerald-500/30 hover:border-emerald-400 rounded-xl p-3.5 min-w-[190px] backdrop-blur-xs transition-all cursor-pointer group relative overflow-hidden shadow-xs"
              title="Click to inspect the predictive metrics and trust methodology"
            >
              <div className="flex items-center justify-between text-xs text-emerald-300 mb-1">
                <span className="font-semibold flex items-center gap-1">
                  <TrendingUp className="w-3 h-3 text-emerald-400" />
                  Recovery Potential
                </span>
                <span className="text-[9px] font-bold text-emerald-300 bg-emerald-900/80 border border-emerald-700/60 px-1.5 py-0.2 rounded flex items-center gap-0.5">
                  <ShieldCheck className="w-2.5 h-2.5 text-emerald-400" />
                  94% Confidence
                </span>
              </div>
              <div className="text-2xl font-black text-emerald-400">+$920K/yr</div>
              <div className="text-[10px] text-slate-300 mt-0.5 flex items-center justify-between">
                <span>By closing top 2 speed gaps</span>
                <span className="text-[10px] text-emerald-300 font-bold group-hover:underline flex items-center gap-0.5">
                  Why trust this?
                  <ArrowRight className="w-2.5 h-2.5" />
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Top 3 High-Impact Sprint Actions */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400" />
              Top 3 High-Priority Actions for Next Sprint
            </span>
            <button
              onClick={() => onNavigate('benchmarks')}
              className="text-indigo-300 hover:text-white transition-colors flex items-center gap-1 cursor-pointer font-medium"
            >
              <span>View All Benchmarks</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {/* Action 1 */}
            <div className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl p-3.5 transition-all flex flex-col justify-between space-y-3">
              <div>
                <div className="flex items-center justify-between text-[11px] mb-1">
                  <span className="font-bold text-rose-300 bg-rose-950/60 px-2 py-0.5 rounded border border-rose-800/40">
                    High Friction · -18s Speed Gap
                  </span>
                  <span className="text-slate-400">Store Pickup</span>
                </div>
                <h4 className="text-xs font-bold text-white">
                  Surface In-Store Pickup Badges on Search/PLP
                </h4>
                <p className="text-[11px] text-slate-300 mt-1 leading-relaxed">
                  Competitors allow 1-click store stock filtering; your flow requires 4 PDP clicks and zip lookup.
                </p>
              </div>

              <div className="flex items-center gap-2 pt-1 border-t border-white/10">
                <button
                  onClick={() => onNavigate('arena')}
                  className="flex-1 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer transition-colors"
                >
                  <Play className="w-3 h-3 fill-white" />
                  <span>Inspect Arena</span>
                </button>
                {onOpenExperiment && (
                  <button
                    onClick={onOpenExperiment}
                    className="py-1.5 px-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[11px] font-bold flex items-center gap-1 cursor-pointer transition-colors"
                    title="Launch A/B Test Blueprint"
                  >
                    <Beaker className="w-3 h-3 text-indigo-300" />
                    <span>A/B Spec</span>
                  </button>
                )}
              </div>
            </div>

            {/* Action 2 */}
            <div className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl p-3.5 transition-all flex flex-col justify-between space-y-3">
              <div>
                <div className="flex items-center justify-between text-[11px] mb-1">
                  <span className="font-bold text-amber-300 bg-amber-950/60 px-2 py-0.5 rounded border border-amber-800/40">
                    Medium Friction · Discovery
                  </span>
                  <span className="text-slate-400">Spec Comparison</span>
                </div>
                <h4 className="text-xs font-bold text-white">
                  Add Active Formula Comparison Matrix
                </h4>
                <p className="text-[11px] text-slate-300 mt-1 leading-relaxed">
                  Shoppers drop off when active ingredient concentrations (e.g. 10% Azelaic, 2% BHA) aren't listed on card.
                </p>
              </div>

              <div className="flex items-center gap-2 pt-1 border-t border-white/10">
                <button
                  onClick={() => onNavigate('customer_signals')}
                  className="flex-1 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer transition-colors"
                >
                  <FileText className="w-3 h-3 text-indigo-300" />
                  <span>Review Signals</span>
                </button>
                {onOpenExperiment && (
                  <button
                    onClick={onOpenExperiment}
                    className="py-1.5 px-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[11px] font-bold flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <Beaker className="w-3 h-3 text-indigo-300" />
                    <span>A/B Spec</span>
                  </button>
                )}
              </div>
            </div>

            {/* Action 3 */}
            <div className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl p-3.5 transition-all flex flex-col justify-between space-y-3">
              <div>
                <div className="flex items-center justify-between text-[11px] mb-1">
                  <span className="font-bold text-sky-300 bg-sky-950/60 px-2 py-0.5 rounded border border-sky-800/40">
                    Checkout Velocity
                  </span>
                  <span className="text-slate-400">Guest Checkout</span>
                </div>
                <h4 className="text-xs font-bold text-white">
                  Streamline 1-Touch Express Digital Wallet
                </h4>
                <p className="text-[11px] text-slate-300 mt-1 leading-relaxed">
                  Target and Amazon lead in 1-click Express Pay; reducing form fields can recapture +$340k/yr.
                </p>
              </div>

              <div className="flex items-center gap-2 pt-1 border-t border-white/10">
                <button
                  onClick={onViewEvidence}
                  className="flex-1 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer transition-colors"
                >
                  <Layers className="w-3 h-3 text-indigo-300" />
                  <span>View Telemetry</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 1. Top KPI Row */}
      <KPICardsRow
        experienceScore={experienceScore}
        scoreDelta={scoreDelta}
        scoreDeltaPositive={scoreDeltaPositive}
        industryBenchmark={industryBenchmark}
        missionsRun={missionsRun}
        missionsTrend={missionsTrend}
        criticalGaps={criticalGapsCount}
        customerPainSignals={customerPainSignals}
        customerPainTrend={customerPainTrend}
        criticalThemesCount={criticalGapsCount}
        comparisonSubtext={comparisonSubtext}
        sparklineData={sparklineData}
        isRealTimeLive={isRealTimeLive}
        onNavigateToSignals={() => onNavigate('customer_signals')}
      />

      {/* 2. Middle Row: Top Gaps + Score by Category Radar + Change Radar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-12 xl:col-span-5 h-full">
          <TopExperienceGapsCard
            gaps={gaps}
            onSelectGap={onSelectGap}
            onViewAll={() => onNavigate('benchmarks')}
          />
        </div>

        <div className="lg:col-span-6 xl:col-span-4 h-full">
          <ScoreRadarChart
            categories={categoryScores}
            onViewDetails={() => onNavigate('benchmarks')}
          />
        </div>

        <div className="lg:col-span-6 xl:col-span-3 h-full">
          <ChangeRadarSidebar
            items={changeRadarItems}
            onSelectItem={onSelectRadarItem}
            onViewAll={() => onNavigate('change_radar')}
          />
        </div>
      </div>

      {/* 3. Bottom Row: Experience Arena + AI Insight & Ask the Market */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left: Experience Arena widget (approx 8 cols) */}
        <div className="lg:col-span-8">
          <ArenaWidget
            lanes={arenaLanes}
            onOpenFullArena={() => onNavigate('arena')}
            onOpenMissionBrief={onOpenMissionBrief}
            onSelectLane={onSelectLane}
            activeMission={activeMission}
          />
        </div>

        {/* Right: AI Insight & Ask the Market (approx 4 cols) */}
        <div className="lg:col-span-4 flex flex-col gap-5">
          <AIInsightWidget
            insight={aiInsight}
            onViewEvidence={onViewEvidence}
          />

          <AskMarketWidget
            onAskQuestion={(q) => {}}
            onOpenFullAskMarket={() => onNavigate('ask_market')}
            currentCompany={currentCompany}
          />
        </div>
      </div>

      {/* Recovery Potential & Leakage Methodology Modal */}
      <RecoveryPotentialModal
        isOpen={showRecoveryModal}
        onClose={() => setShowRecoveryModal(false)}
        currentCompany={currentCompany}
        onOpenExperiment={onOpenExperiment}
        onNavigate={onNavigate}
      />
    </div>
  );
};

