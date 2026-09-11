import React, { useState, useEffect } from 'react';
import { 
  X, 
  Zap, 
  Play, 
  CheckCircle2, 
  AlertTriangle, 
  Layers, 
  RotateCcw, 
  ShieldAlert, 
  Sparkles, 
  FileText, 
  Share2, 
  ArrowRight, 
  Check, 
  Timer, 
  Footprints, 
  TrendingDown, 
  HelpCircle,
  ExternalLink,
  Bot
} from 'lucide-react';
import { CompanyProfile, CustomerPainTheme } from '../types';

interface MissionLabModalProps {
  isOpen: boolean;
  onClose: () => void;
  theme: CustomerPainTheme | null;
  currentCompany: CompanyProfile;
  onLaunchExperimentModal: (theme: CustomerPainTheme) => void;
}

export const MissionLabModal: React.FC<MissionLabModalProps> = ({
  isOpen,
  onClose,
  theme,
  currentCompany,
  onLaunchExperimentModal
}) => {
  const [isRunning, setIsRunning] = useState(false);
  const [runProgress, setRunProgress] = useState(100);
  const [activeTab, setActiveTab] = useState<'results' | 'runs' | 'evidence' | 'hypothesis'>('results');
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setRunProgress(100);
      setIsRunning(false);
    }
  }, [isOpen]);

  if (!isOpen || !theme) return null;

  const handleStartMultiRun = () => {
    setIsRunning(true);
    setRunProgress(0);
    const interval = setInterval(() => {
      setRunProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsRunning(false);
          return 100;
        }
        return prev + 25;
      });
    }, 500);
  };

  const multiRunData = theme.multiRunResults || {
    yourSite: { runs: 5, successRate: '100%', medianSteps: 7, medianTime: '64s', deadEnds: '2', plpAvailability: 'No' },
    competitorA: { name: currentCompany.primaryCompetitors?.[0] || 'Amazon', runs: 5, successRate: '100%', medianSteps: 3, medianTime: '24s', deadEnds: '0', plpAvailability: 'Yes' },
    competitorB: { name: currentCompany.primaryCompetitors?.[1] || 'Walmart', runs: 5, successRate: '100%', medianSteps: 3, medianTime: '28s', deadEnds: '0', plpAvailability: 'Yes' },
    competitorC: { name: currentCompany.primaryCompetitors?.[2] || 'Target', runs: 5, successRate: '80%', medianSteps: 4, medianTime: '34s', deadEnds: '1', plpAvailability: 'Partial' }
  };

  const isReproduced = theme.reproductionStatus === 'reproduced' || (theme.reproductionConfidence || 0) >= 80;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-150">
      <div 
        id="mission-lab-modal"
        className="bg-white w-full max-w-5xl max-h-[92vh] rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden"
      >
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-900 text-white">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-rose-500 to-indigo-600 flex items-center justify-center text-white shadow-md">
              <Zap className="w-4 h-4 text-amber-300 fill-amber-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-rose-400 uppercase tracking-wider">
                  Mission Validation Lab · Autonomous Reproducer
                </span>
                <span className="text-[10px] font-bold px-2 py-0.2 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                  5-Run Multi-Agent Engine
                </span>
              </div>
              <h2 className="text-base font-bold text-white leading-tight">
                {theme.title}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setCopiedLink(true);
                setTimeout(() => setCopiedLink(false), 2000);
              }}
              className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white transition-colors cursor-pointer text-xs flex items-center gap-1"
              title="Share Validation Run"
            >
              {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{copiedLink ? 'Copied' : 'Share'}</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Validation Verdict Ribbon */}
        <div className={`px-6 py-3 border-b flex flex-wrap items-center justify-between gap-3 ${
          isReproduced 
            ? 'bg-rose-50/90 border-rose-200 text-rose-950' 
            : 'bg-emerald-50/90 border-emerald-200 text-emerald-950'
        }`}>
          <div className="flex items-center gap-2.5">
            <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
              isReproduced ? 'bg-rose-600 text-white' : 'bg-emerald-600 text-white'
            }`}>
              {isReproduced ? <AlertTriangle className="w-3.5 h-3.5" /> : <CheckCircle2 className="w-3.5 h-3.5" />}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-black uppercase tracking-wider">
                  {isReproduced ? 'Customer Pain Reproduced' : 'Friction Not Statistically Significant'}
                </span>
                <span className="text-[11px] font-bold px-2 py-0.2 rounded-full bg-white text-slate-800 border border-slate-200">
                  Confidence: {theme.reproductionConfidence || 93}%
                </span>
              </div>
              <p className="text-xs text-slate-700 mt-0.5">
                {theme.observation || `Autonomous testing confirmed ${currentCompany.name} requires ${multiRunData.yourSite.medianSteps} steps vs ${multiRunData.competitorA.medianSteps} steps on ${multiRunData.competitorA.name}.`}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              disabled={isRunning}
              onClick={handleStartMultiRun}
              className="px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-slate-800 hover:bg-slate-50 text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow-2xs"
            >
              <RotateCcw className={`w-3.5 h-3.5 ${isRunning ? 'animate-spin' : ''}`} />
              <span>{isRunning ? `Running Multi-Run (${runProgress}%)` : 'Re-Run 5x Validation'}</span>
            </button>
          </div>
        </div>

        {/* Sub-nav Tabs */}
        <div className="px-6 border-b border-slate-200 bg-slate-50 flex items-center gap-6 text-xs font-semibold">
          {[
            { id: 'results', label: 'Comparative Multi-Run Results' },
            { id: 'evidence', label: 'Structured 4-Part Evidence' },
            { id: 'hypothesis', label: 'Recommended Experiment (A/B Test)' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`py-3 border-b-2 cursor-pointer transition-colors ${
                activeTab === tab.id
                  ? 'border-indigo-600 text-indigo-600 font-bold'
                  : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 bg-white">
          {activeTab === 'results' && (
            <div className="space-y-6">
              {/* Comparative Table */}
              <div className="rounded-xl border border-slate-200 overflow-hidden shadow-xs">
                <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    Autonomous Multi-Run Benchmark (5 runs per site)
                  </h4>
                  <span className="text-[11px] text-slate-500">
                    Location: Brentwood, TN (#4412) · Target: Cordless Drill / In-Stock
                  </span>
                </div>

                <div className="divide-y divide-slate-100 text-xs">
                  <div className="grid grid-cols-12 px-4 py-2.5 bg-slate-50/50 font-bold text-slate-400 uppercase tracking-wider text-[10px]">
                    <div className="col-span-4">Experience Tested</div>
                    <div className="col-span-2 text-center">Median Steps</div>
                    <div className="col-span-2 text-center">Median Time</div>
                    <div className="col-span-2 text-center">Dead Ends</div>
                    <div className="col-span-2 text-center">PLP Visibility</div>
                  </div>

                  {/* Your Site */}
                  <div className="grid grid-cols-12 px-4 py-3.5 items-center bg-rose-50/40 border-l-4 border-rose-600">
                    <div className="col-span-4 flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-600"></span>
                      <div>
                        <span className="font-bold text-slate-900">{currentCompany.name}</span>
                        <span className="text-[10px] text-rose-700 block font-medium">Your site (Target of complaints)</span>
                      </div>
                    </div>
                    <div className="col-span-2 text-center font-extrabold text-rose-600 text-sm">
                      {multiRunData.yourSite.medianSteps} steps
                    </div>
                    <div className="col-span-2 text-center font-medium text-slate-700">
                      {multiRunData.yourSite.medianTime}
                    </div>
                    <div className="col-span-2 text-center font-semibold text-rose-600">
                      {multiRunData.yourSite.deadEnds} runs (40%)
                    </div>
                    <div className="col-span-2 text-center">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 text-rose-700">
                        {multiRunData.yourSite.plpAvailability}
                      </span>
                    </div>
                  </div>

                  {/* Competitor A */}
                  <div className="grid grid-cols-12 px-4 py-3.5 items-center hover:bg-slate-50">
                    <div className="col-span-4 flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-indigo-600"></span>
                      <div>
                        <span className="font-bold text-slate-900">{multiRunData.competitorA.name}</span>
                        <span className="text-[10px] text-slate-400 block">Market Benchmark</span>
                      </div>
                    </div>
                    <div className="col-span-2 text-center font-extrabold text-emerald-600 text-sm">
                      {multiRunData.competitorA.medianSteps} steps
                    </div>
                    <div className="col-span-2 text-center font-medium text-slate-700">
                      {multiRunData.competitorA.medianTime}
                    </div>
                    <div className="col-span-2 text-center font-semibold text-emerald-600">
                      {multiRunData.competitorA.deadEnds}
                    </div>
                    <div className="col-span-2 text-center">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-700">
                        {multiRunData.competitorA.plpAvailability}
                      </span>
                    </div>
                  </div>

                  {/* Competitor B */}
                  {multiRunData.competitorB && (
                    <div className="grid grid-cols-12 px-4 py-3.5 items-center hover:bg-slate-50">
                      <div className="col-span-4 flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-sky-600"></span>
                        <div>
                          <span className="font-bold text-slate-900">{multiRunData.competitorB.name}</span>
                          <span className="text-[10px] text-slate-400 block">Competitor</span>
                        </div>
                      </div>
                      <div className="col-span-2 text-center font-extrabold text-emerald-600 text-sm">
                        {multiRunData.competitorB.medianSteps} steps
                      </div>
                      <div className="col-span-2 text-center font-medium text-slate-700">
                        {multiRunData.competitorB.medianTime}
                      </div>
                      <div className="col-span-2 text-center font-semibold text-emerald-600">
                        {multiRunData.competitorB.deadEnds}
                      </div>
                      <div className="col-span-2 text-center">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-700">
                          {multiRunData.competitorB.plpAvailability}
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Competitor C */}
                  {multiRunData.competitorC && (
                    <div className="grid grid-cols-12 px-4 py-3.5 items-center hover:bg-slate-50">
                      <div className="col-span-4 flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-slate-400"></span>
                        <div>
                          <span className="font-bold text-slate-900">{multiRunData.competitorC.name}</span>
                          <span className="text-[10px] text-slate-400 block">Competitor</span>
                        </div>
                      </div>
                      <div className="col-span-2 text-center font-extrabold text-slate-800 text-sm">
                        {multiRunData.competitorC.medianSteps} steps
                      </div>
                      <div className="col-span-2 text-center font-medium text-slate-700">
                        {multiRunData.competitorC.medianTime}
                      </div>
                      <div className="col-span-2 text-center font-semibold text-slate-600">
                        {multiRunData.competitorC.deadEnds}
                      </div>
                      <div className="col-span-2 text-center">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-700">
                          {multiRunData.competitorC.plpAvailability}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Friction Step Sequence Visualizer */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    Where the friction occurred on {currentCompany.name}
                  </h4>
                  <span className="text-[11px] text-slate-500">Run ID: VR-94821</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-2.5">
                  <div className="p-3 rounded-lg bg-white border border-slate-200">
                    <span className="text-[10px] font-bold text-slate-400 uppercase block">Step 1-2</span>
                    <span className="text-xs font-semibold text-slate-800 mt-1 block">Search Query & PLP</span>
                    <p className="text-[11px] text-slate-500 mt-0.5">Results returned with no store stock badges.</p>
                  </div>

                  <div className="p-3 rounded-lg bg-white border border-slate-200">
                    <span className="text-[10px] font-bold text-slate-400 uppercase block">Step 3-4</span>
                    <span className="text-xs font-semibold text-slate-800 mt-1 block">PDP Entry Required</span>
                    <p className="text-[11px] text-slate-500 mt-0.5">Customer forced to open product page just to check store.</p>
                  </div>

                  <div className="p-3 rounded-lg bg-rose-50 border border-rose-200">
                    <span className="text-[10px] font-bold text-rose-600 uppercase block">Step 5-6 (Friction)</span>
                    <span className="text-xs font-semibold text-rose-900 mt-1 block">Store Selector Modal</span>
                    <p className="text-[11px] text-rose-700 mt-0.5">Item out of stock at selected branch; required re-entering zip code.</p>
                  </div>

                  <div className="p-3 rounded-lg bg-white border border-slate-200">
                    <span className="text-[10px] font-bold text-slate-400 uppercase block">Step 7</span>
                    <span className="text-xs font-semibold text-slate-800 mt-1 block">Final Confirmation</span>
                    <p className="text-[11px] text-slate-500 mt-0.5">Carting completed in 64s vs 24s market benchmark.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'evidence' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* 1. Observation */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-md bg-indigo-600 text-white flex items-center justify-center text-[10px] font-bold">
                      1
                    </div>
                    <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                      Quantified Observation
                    </h4>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    {theme.observation || `Pickup availability became visible only after 7 user interactions on ${currentCompany.name}, compared to 3 interactions on ${multiRunData.competitorA.name}.`}
                  </p>
                </div>

                {/* 2. Customer Evidence */}
                <div className="p-4 rounded-xl bg-rose-50/70 border border-rose-200 space-y-1.5">
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-md bg-rose-600 text-white flex items-center justify-center text-[10px] font-bold">
                      2
                    </div>
                    <h4 className="text-xs font-bold text-rose-900 uppercase tracking-wider">
                      Customer Voice Evidence
                    </h4>
                  </div>
                  <p className="text-xs text-rose-950 leading-relaxed">
                    {theme.customerEvidence || `${theme.signalCount} customer signals related to this pain theme appeared during the selected period (+${theme.trendPercentage}% vs previous 30 days).`}
                  </p>
                </div>

                {/* 3. Competitive Evidence */}
                <div className="p-4 rounded-xl bg-sky-50/70 border border-sky-200 space-y-1.5">
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-md bg-sky-600 text-white flex items-center justify-center text-[10px] font-bold">
                      3
                    </div>
                    <h4 className="text-xs font-bold text-sky-900 uppercase tracking-wider">
                      Competitive Evidence
                    </h4>
                  </div>
                  <p className="text-xs text-sky-950 leading-relaxed">
                    {theme.competitiveEvidence || `3 of 4 benchmark experiences exposed store availability directly on product listing search cards without requiring a PDP navigation.`}
                  </p>
                </div>

                {/* 4. Actionable Hypothesis */}
                <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-1.5">
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-md bg-emerald-600 text-white flex items-center justify-center text-[10px] font-bold">
                      4
                    </div>
                    <h4 className="text-xs font-bold text-emerald-900 uppercase tracking-wider">
                      Actionable Hypothesis
                    </h4>
                  </div>
                  <p className="text-xs text-emerald-950 leading-relaxed">
                    {theme.hypothesis || `Earlier inventory visibility will reduce customer effort and drop-off during urgent purchase journeys.`}
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'hypothesis' && (
            <div className="space-y-4">
              <div className="p-5 rounded-xl bg-gradient-to-br from-indigo-50/80 to-purple-50/40 border border-indigo-200 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-indigo-600" />
                    <h4 className="text-sm font-bold text-indigo-950">
                      Recommended A/B Test Design (EXP-INV-01)
                    </h4>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                    High Expected Impact
                  </span>
                </div>

                <div className="bg-white rounded-lg p-3.5 border border-indigo-100 space-y-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    Proposed Change
                  </span>
                  <p className="text-xs font-semibold text-slate-800">
                    {theme.recommendedExperiment || 'Surface store-level inventory chips and "Pickup Today" badges directly on search-result cards.'}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  <div className="bg-white rounded-lg p-3 border border-indigo-100">
                    <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">
                      Primary Metric
                    </span>
                    <span className="font-bold text-slate-900">Store Pickup Conversion Rate</span>
                    <span className="text-[11px] text-emerald-600 block mt-0.5">+12.5% projected uplift</span>
                  </div>

                  <div className="bg-white rounded-lg p-3 border border-indigo-100">
                    <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">
                      Guardrail Metric
                    </span>
                    <span className="font-bold text-slate-900">Search-to-PDP Click-through</span>
                    <span className="text-[11px] text-slate-500 block mt-0.5">Ensure overall engagement remains stable</span>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    onClick={() => onLaunchExperimentModal(theme)}
                    className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-indigo-900/20 cursor-pointer transition-all"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Launch Experiment Specification</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <Bot className="w-4 h-4 text-indigo-600" />
            <span>Autonomous SideRun Validation Engine · 5 parallel browser agents executed</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 font-semibold cursor-pointer transition-colors"
            >
              Close Lab
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
