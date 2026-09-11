import React, { useState } from 'react';
import { 
  X, 
  TrendingUp, 
  AlertTriangle, 
  Calculator, 
  CheckCircle2, 
  HelpCircle, 
  ShieldCheck, 
  ArrowRight, 
  Clock, 
  Footprints, 
  Target, 
  Database, 
  Sparkles, 
  Beaker, 
  Play, 
  BarChart3,
  Layers,
  Check,
  ChevronRight,
  Zap,
  Info
} from 'lucide-react';
import { CompanyProfile, NavigationTab } from '../types';

interface RecoveryPotentialModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentCompany?: CompanyProfile;
  onOpenExperiment?: () => void;
  onNavigate?: (tab: NavigationTab) => void;
}

export const RecoveryPotentialModal: React.FC<RecoveryPotentialModalProps> = ({
  isOpen,
  onClose,
  currentCompany,
  onOpenExperiment,
  onNavigate
}) => {
  const [activeTab, setActiveTab] = useState<'methodology' | 'metrics' | 'breakdown' | 'trust'>('methodology');

  if (!isOpen) return null;

  const companyName = currentCompany?.name || 'Your Storefront';
  const competitors = currentCompany?.primaryCompetitors || ['Ulta Beauty', 'Sephora', 'Amazon'];

  return (
    <div 
      id="recovery-potential-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn overflow-y-auto"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-4xl w-full max-h-[92vh] flex flex-col overflow-hidden text-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-6 py-5 border-b border-slate-200 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-400 shadow-xs">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] uppercase tracking-wider font-bold text-emerald-300 bg-emerald-950/80 border border-emerald-800/80 px-2 py-0.5 rounded flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-emerald-300" />
                  Predictive Economic Model
                </span>
                <span className="text-xs text-slate-400 font-medium">94% Statistical Confidence</span>
              </div>
              <h2 className="text-base font-bold text-white mt-0.5">
                Recovery Potential & Revenue Leakage Methodology
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-slate-200 bg-slate-50 px-6 pt-3 gap-2 text-xs font-bold overflow-x-auto">
          <button
            onClick={() => setActiveTab('methodology')}
            className={`pb-3 px-3 flex items-center gap-1.5 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'methodology'
                ? 'border-indigo-600 text-indigo-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>1. Core Mathematical Formula</span>
          </button>

          <button
            onClick={() => setActiveTab('metrics')}
            className={`pb-3 px-3 flex items-center gap-1.5 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'metrics'
                ? 'border-indigo-600 text-indigo-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            <span>2. Predictive Metrics (What Powers the Model)</span>
          </button>

          <button
            onClick={() => setActiveTab('breakdown')}
            className={`pb-3 px-3 flex items-center gap-1.5 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'breakdown'
                ? 'border-indigo-600 text-indigo-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5" />
            <span>3. Current $920K/yr Opportunity Breakdown</span>
          </button>

          <button
            onClick={() => setActiveTab('trust')}
            className={`pb-3 px-3 flex items-center gap-1.5 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'trust'
                ? 'border-indigo-600 text-indigo-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>4. Why Stakeholders Can Trust This</span>
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6 text-xs text-slate-600">
          
          {/* TAB 1: METHODOLOGY & FORMULA */}
          {activeTab === 'methodology' && (
            <div className="space-y-5 animate-fadeIn">
              {/* Core Concept Banner */}
              <div className="p-4 rounded-xl bg-slate-900 text-white space-y-3">
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <span className="font-bold text-emerald-400 text-xs flex items-center gap-1.5">
                    <TrendingUp className="w-4 h-4" />
                    Gross Leakage vs. Realistic Recovery Potential
                  </span>
                  <span className="text-[11px] font-mono text-slate-300">Empirical Conversion Elasticity</span>
                </div>
                <p className="text-slate-300 text-xs leading-relaxed">
                  Unlike traditional analytics dashboards that report vanity metrics or assume an unrealistic 100% bounce recovery, 
                  SideRun defines <strong className="text-white">Recovery Potential</strong> as the <strong className="text-emerald-300">mathematically addressable revenue</strong> you 
                  can win back by closing specific measured friction deltas relative to your highest-performing competitor (such as {competitors[0]}).
                </p>
                
                {/* Mathematical Equation Display */}
                <div className="p-3 bg-white/5 rounded-lg border border-white/10 font-mono text-[11px] space-y-2">
                  <div className="text-indigo-300 font-bold">
                    Recovery Potential = (Addressable Journey Traffic × AOV) × Baseline Drop-off × CVR Lift Factor
                  </div>
                  <div className="text-[10px] text-slate-400 font-sans grid grid-cols-1 md:grid-cols-3 gap-2 pt-1 border-t border-white/10">
                    <div>
                      <strong className="text-slate-200">Addressable Traffic × AOV:</strong> Measured annual volume of shoppers navigating store pickup or cart flows.
                    </div>
                    <div>
                      <strong className="text-slate-200">Baseline Drop-off:</strong> Percentage of users abandoning during identified interaction hurdles.
                    </div>
                    <div>
                      <strong className="text-slate-200">CVR Lift Factor:</strong> Expected conversion recovery calibrated against benchmark leader parity.
                    </div>
                  </div>
                </div>
              </div>

              {/* Leakage vs Recovery Visual Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-rose-50/70 border border-rose-200 space-y-2">
                  <div className="flex items-center justify-between text-rose-900 font-bold">
                    <span className="flex items-center gap-1.5">
                      <AlertTriangle className="w-4 h-4 text-rose-600" />
                      Est. Annual Leakage: $1.85M
                    </span>
                    <span className="text-[10px] bg-rose-100 text-rose-800 px-2 py-0.5 rounded font-mono">Gross Total</span>
                  </div>
                  <p className="text-[11px] text-rose-800 leading-relaxed">
                    Total estimated gross revenue lost across all 3 major detected journey gaps (Store Pickup Availability, Active Formula Spec Verification, and Postal Code Re-entry friction).
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-2">
                  <div className="flex items-center justify-between text-emerald-900 font-bold">
                    <span className="flex items-center gap-1.5">
                      <TrendingUp className="w-4 h-4 text-emerald-600" />
                      Recovery Potential: +$920K/yr
                    </span>
                    <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-mono">Addressable Sprint Goal</span>
                  </div>
                  <p className="text-[11px] text-emerald-800 leading-relaxed">
                    The projected revenue recaptured in the immediate next sprint by executing the top 2 actionable CRO fixes, without requiring an entire website rebuild.
                  </p>
                </div>
              </div>

              {/* Process Flow */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                <h3 className="font-bold text-slate-900 flex items-center gap-1.5 text-xs">
                  <Zap className="w-4 h-4 text-indigo-600" />
                  How the Pipeline Generates the Recovery Projection
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 text-center text-[11px]">
                  <div className="p-3 bg-white rounded-lg border border-slate-200 shadow-2xs space-y-1">
                    <span className="font-bold text-indigo-600 block">1. Telemetry Capture</span>
                    <p className="text-slate-500">Autonomous shoppers run journeys on {companyName} & {competitors[0]}.</p>
                  </div>
                  <div className="p-3 bg-white rounded-lg border border-slate-200 shadow-2xs space-y-1">
                    <span className="font-bold text-indigo-600 block">2. Friction Gap</span>
                    <p className="text-slate-500">Detect step count deltas, latency gaps, and PDP dead ends.</p>
                  </div>
                  <div className="p-3 bg-white rounded-lg border border-slate-200 shadow-2xs space-y-1">
                    <span className="font-bold text-indigo-600 block">3. Customer Grounding</span>
                    <p className="text-slate-500">Correlate with real complaints (e.g. 142 Google & App Store reviews).</p>
                  </div>
                  <div className="p-3 bg-white rounded-lg border border-slate-200 shadow-2xs space-y-1">
                    <span className="font-bold text-indigo-600 block">4. Dollar Projection</span>
                    <p className="text-slate-500">Apply empirical CVR lift model to calculate projected recovery.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: PREDICTIVE METRICS */}
          {activeTab === 'metrics' && (
            <div className="space-y-4 animate-fadeIn">
              <div className="p-3 bg-indigo-50 border border-indigo-200 rounded-xl text-indigo-900 text-xs">
                <strong>What metrics predict Recovery Potential?</strong> Six quantifiable friction and market indicators feed the machine-learning prediction engine:
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {/* Metric 1 */}
                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 text-xs flex items-center gap-1.5">
                      <Footprints className="w-4 h-4 text-indigo-600" />
                      1. Interaction Step Delta (Step Gap)
                    </span>
                    <span className="text-[10px] font-mono bg-indigo-100 text-indigo-800 px-1.5 py-0.5 rounded font-bold">
                      7 vs 3 steps
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    Measures the extra clicks, page hops, and form fields required on {companyName} compared to category leaders. In digital commerce, each redundant interaction introduces a mathematical <strong>10%–20% abandonment decay</strong>.
                  </p>
                </div>

                {/* Metric 2 */}
                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 text-xs flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-amber-600" />
                      2. Velocity / Latency Gap (Time-to-Cart)
                    </span>
                    <span className="text-[10px] font-mono bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded font-bold">
                      -18s to -35s gap
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    Elapsed cognitive and execution seconds until local store pickup or checkout is confirmed. In urgent or replenishment shopping, intent deteriorates exponentially after 30 seconds of unverified availability.
                  </p>
                </div>

                {/* Metric 3 */}
                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 text-xs flex items-center gap-1.5">
                      <AlertTriangle className="w-4 h-4 text-rose-600" />
                      3. Dead Ends & False Availability Rate
                    </span>
                    <span className="text-[10px] font-mono bg-rose-100 text-rose-800 px-1.5 py-0.5 rounded font-bold">
                      2 dead ends vs 0
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    Instances where an item appears available in search, but reveals an out-of-stock badge only after the customer opens the PDP or inputs a zip code. False availability leads to near-<strong>100% session abandonment</strong>.
                  </p>
                </div>

                {/* Metric 4 */}
                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 text-xs flex items-center gap-1.5">
                      <Database className="w-4 h-4 text-purple-600" />
                      4. Customer Voice Signal Volume & Velocity
                    </span>
                    <span className="text-[10px] font-mono bg-purple-100 text-purple-800 px-1.5 py-0.5 rounded font-bold">
                      142 signals (+28% MoM)
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    Correlates digital simulation results with authentic customer complaints ingested from Google Reviews, Trustpilot, and support tickets. Verifies whether friction is systemic and actively causing customer churn.
                  </p>
                </div>

                {/* Metric 5 */}
                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 text-xs flex items-center gap-1.5">
                      <Layers className="w-4 h-4 text-cyan-600" />
                      5. Information Scent & Disclosure Level
                    </span>
                    <span className="text-[10px] font-mono bg-cyan-100 text-cyan-800 px-1.5 py-0.5 rounded font-bold">
                      PLP vs PDP
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    Evaluates whether decision criteria (e.g. "In Stock at Downtown Store - Ready in 2h" or active ingredients) are disclosed upfront on catalog tiles vs. concealed behind product pages. Upfront disclosure funnels qualified buyers directly to cart.
                  </p>
                </div>

                {/* Metric 6 */}
                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 text-xs flex items-center gap-1.5">
                      <Target className="w-4 h-4 text-emerald-600" />
                      6. Empirical A/B Test Lift Elasticity
                    </span>
                    <span className="text-[10px] font-mono bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded font-bold">
                      +12% to +18% CVR
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    The model does not speculate on impossible conversion increases; it benchmarks lift elasticity against thousands of validated retail CRO A/B experiments for identical friction pattern removals.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: CURRENT $920K BREAKDOWN */}
          {activeTab === 'breakdown' && (
            <div className="space-y-4 animate-fadeIn">
              <div className="p-3 bg-slate-900 text-white rounded-xl flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-white block">Prioritized Sprint Recovery Backlog</span>
                  <span className="text-slate-400 text-[11px]">How the $920K/yr recovery potential is allocated across top sprint actions</span>
                </div>
                <div className="text-right">
                  <span className="text-lg font-black text-emerald-400">+$920,000/yr</span>
                  <span className="text-[10px] text-slate-400 block">Across 2 targeted CRO fixes</span>
                </div>
              </div>

              {/* Action 1 Breakdown */}
              <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-xs space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2">
                  <div>
                    <span className="text-[10px] font-bold text-rose-700 bg-rose-50 border border-rose-200 px-2 py-0.5 rounded">
                      Action 1 · Highest Financial Leverage
                    </span>
                    <h4 className="text-sm font-bold text-slate-900 mt-1">
                      Surface Store-Level Pickup Badges on Search & PLP Cards
                    </h4>
                  </div>
                  <div className="text-right">
                    <span className="text-base font-black text-emerald-600">+$580,000 / yr</span>
                    <span className="text-[10px] text-slate-500 block">Estimated Recovery</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-[11px]">
                  <div className="p-2.5 bg-slate-50 rounded-lg">
                    <span className="text-slate-400 block text-[10px]">Friction Gap</span>
                    <strong className="text-slate-800">-18s Speed Gap · 4 redundant PDP clicks</strong>
                  </div>
                  <div className="p-2.5 bg-slate-50 rounded-lg">
                    <span className="text-slate-400 block text-[10px]">Customer Evidence</span>
                    <strong className="text-slate-800">142 reviews (+28% MoM) across 34 stores</strong>
                  </div>
                  <div className="p-2.5 bg-slate-50 rounded-lg">
                    <span className="text-slate-400 block text-[10px]">Projected CVR Lift</span>
                    <strong className="text-emerald-700">+15% to +18% BOPIS Order Completion</strong>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1 text-[11px] text-slate-500">
                  <span>Experiment Spec: <strong>EXP-2024-PICKUP-01</strong></span>
                  {onOpenExperiment && (
                    <button
                      onClick={() => {
                        onClose();
                        onOpenExperiment();
                      }}
                      className="text-indigo-600 hover:text-indigo-800 font-bold flex items-center gap-1 cursor-pointer"
                    >
                      <span>View A/B Test Blueprint</span>
                      <ChevronRight className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </div>

              {/* Action 2 Breakdown */}
              <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-xs space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2">
                  <div>
                    <span className="text-[10px] font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded">
                      Action 2 · Discovery & Evaluation
                    </span>
                    <h4 className="text-sm font-bold text-slate-900 mt-1">
                      Add Active Formula Comparison Matrix & Ingredient Filter
                    </h4>
                  </div>
                  <div className="text-right">
                    <span className="text-base font-black text-emerald-600">+$340,000 / yr</span>
                    <span className="text-[10px] text-slate-500 block">Estimated Recovery</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-[11px]">
                  <div className="p-2.5 bg-slate-50 rounded-lg">
                    <span className="text-slate-400 block text-[10px]">Friction Gap</span>
                    <strong className="text-slate-800">-12s spec comparison latency vs {competitors[0]}</strong>
                  </div>
                  <div className="p-2.5 bg-slate-50 rounded-lg">
                    <span className="text-slate-400 block text-[10px]">Customer Evidence</span>
                    <strong className="text-slate-800">88 signals of cart abandonment on formula doubt</strong>
                  </div>
                  <div className="p-2.5 bg-slate-50 rounded-lg">
                    <span className="text-slate-400 block text-[10px]">Projected CVR Lift</span>
                    <strong className="text-emerald-700">+6.2% Product Evaluation Conversion</strong>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: WHY TRUST THIS */}
          {activeTab === 'trust' && (
            <div className="space-y-4 animate-fadeIn">
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950 space-y-2">
                <div className="flex items-center gap-2 font-bold text-sm">
                  <ShieldCheck className="w-5 h-5 text-emerald-600" />
                  <span>Four Pillars of Scientific Trust & Verification</span>
                </div>
                <p className="text-xs text-emerald-900 leading-relaxed">
                  SideRun was built specifically to replace guesswork and unsubstantiated ROI promises with deterministic, reproducible behavioral evidence.
                </p>
              </div>

              <div className="space-y-3">
                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 flex gap-3">
                  <div className="w-7 h-7 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold shrink-0">
                    1
                  </div>
                  <div className="space-y-1">
                    <h5 className="font-bold text-slate-900 text-xs">Deterministic Autonomous Mystery Shopping</h5>
                    <p className="text-[11px] text-slate-600 leading-relaxed">
                      Every journey is simulated repeatedly across both mobile and desktop (5 multi-run trials per persona). Steps, elapsed seconds, HTTP redirects, and dead ends are counted mechanically—never estimated.
                    </p>
                  </div>
                </div>

                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 flex gap-3">
                  <div className="w-7 h-7 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold shrink-0">
                    2
                  </div>
                  <div className="space-y-1">
                    <h5 className="font-bold text-slate-900 text-xs">Side-by-Side Competitive Control Group</h5>
                    <p className="text-[11px] text-slate-600 leading-relaxed">
                      Your store's results are not evaluated in a vacuum; they are directly controlled against live market leaders ({competitors.slice(0, 3).join(', ')}) in the Experience Arena using the exact same prompt, constraints, and device persona.
                    </p>
                  </div>
                </div>

                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 flex gap-3">
                  <div className="w-7 h-7 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold shrink-0">
                    3
                  </div>
                  <div className="space-y-1">
                    <h5 className="font-bold text-slate-900 text-xs">Cross-Validation with Real Customer Reviews</h5>
                    <p className="text-[11px] text-slate-600 leading-relaxed">
                      Simulation friction is validated against genuine user complaints ingested via Google Reviews and support tickets. If our autonomous agents struggle with a step that 140+ customers also complained about on Google Maps, the friction is confirmed real.
                    </p>
                  </div>
                </div>

                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 flex gap-3">
                  <div className="w-7 h-7 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold shrink-0">
                    4
                  </div>
                  <div className="space-y-1">
                    <h5 className="font-bold text-slate-900 text-xs">Pre-Built A/B Experiment Blueprints (PRD Section 14)</h5>
                    <p className="text-[11px] text-slate-600 leading-relaxed">
                      Every projection is paired with a copy-pasteable product hypothesis and A/B test specification containing control/variant definitions and guardrail metrics, allowing engineering and CRO teams to test the projection before full deployment.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-slate-500 text-[11px]">
            <Info className="w-4 h-4 text-indigo-600 shrink-0" />
            <span>Calibrated continuously as new autonomous missions and competitor changes are logged.</span>
          </div>

          <div className="flex items-center gap-2">
            {onNavigate && (
              <button
                onClick={() => {
                  onClose();
                  onNavigate('arena');
                }}
                className="px-3.5 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <Play className="w-3.5 h-3.5" />
                <span>Verify in Arena</span>
              </button>
            )}

            {onOpenExperiment && (
              <button
                onClick={() => {
                  onClose();
                  onOpenExperiment();
                }}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold transition-all cursor-pointer flex items-center gap-1.5 shadow-xs"
              >
                <Beaker className="w-3.5 h-3.5" />
                <span>Open A/B Experiment Spec</span>
              </button>
            )}
            
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-bold transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
