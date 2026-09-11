import React, { useState } from 'react';
import {
  Sparkles,
  Bot,
  Radio,
  BarChart3,
  Radar,
  BookOpen,
  MessageSquareWarning,
  ArrowRight,
  CheckCircle2,
  Zap,
  Layers,
  Search,
  Eye,
  Sliders,
  TrendingUp,
  Cpu,
  Target,
  ShieldCheck,
  Play,
  HelpCircle,
  ExternalLink,
  ChevronRight,
  Flame,
  FileText
} from 'lucide-react';
import { NavigationTab, CompanyProfile, Mission } from '../types';

interface HowItWorksViewProps {
  currentCompany: CompanyProfile;
  onNavigate: (tab: NavigationTab) => void;
  onOpenMissionBuilder: () => void;
  onRunMission: (mission: Mission) => void;
}

export const HowItWorksView: React.FC<HowItWorksViewProps> = ({
  currentCompany,
  onNavigate,
  onOpenMissionBuilder,
  onRunMission
}) => {
  const [activeStep, setActiveStep] = useState<number>(1);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const steps = [
    {
      step: 1,
      title: 'Define or Auto-Ingest Customer Missions',
      subtitle: 'Simulate real shopper intent across mobile & desktop',
      description: `SideRun ingests customer feedback signals, reviews, and NPS tickets—or allows you to define custom mission prompts (e.g. "Find Paula's Choice 10% Azelaic Acid for in-store pickup today under $45").`,
      icon: Target,
      color: 'from-blue-600 to-cyan-500',
      badge: 'Step 1: Input & Intent',
      highlights: [
        'Ingests real customer complaints from NPS, reviews, and chat tickets',
        'Configures multi-device agents (Desktop, iOS Safari, Android)',
        'Supports diverse customer personas (Urgent Need, Price Sensitive, First-Time)'
      ],
      actionLabel: 'Explore Customer Signals',
      tabTarget: 'customer_signals' as NavigationTab
    },
    {
      step: 2,
      title: 'Autonomous Multi-Retailer Simulation',
      subtitle: 'Headless AI agents execute full purchase paths concurrently',
      description: `SideRun deploys autonomous agents across ${currentCompany.name} and your primary competitors (like ${(currentCompany.primaryCompetitors || ['Amazon', 'Ulta', 'Target', 'Walmart']).slice(0, 3).join(', ')}) in parallel.`,
      icon: Bot,
      color: 'from-indigo-600 to-purple-600',
      badge: 'Step 2: Concurrent Execution',
      highlights: [
        'Navigates search auto-suggest, grid filters, and product detail pages',
        'Checks live stock counters, ZIP-code pickup availability, and cart delivery promises',
        'Records step-by-step wireframe screenshots, DOM latency, and click depth'
      ],
      actionLabel: 'Launch Experience Arena',
      tabTarget: 'arena' as NavigationTab
    },
    {
      step: 3,
      title: 'EXI Scoring & Friction Gap Detection',
      subtitle: 'Deterministic benchmarking against industry leaders',
      description: `Every journey is scored along 4 pillars: Availability Visibility, Checkout Friction, Site Speed, and Search Relevancy. The system isolates the exact interaction steps where customer drop-off occurs.`,
      icon: BarChart3,
      color: 'from-purple-600 to-pink-600',
      badge: 'Step 3: Intelligence & Scoring',
      highlights: [
        'Calculates 0–100 Experience Index (EXI) relative to category peers',
        'Quantifies the "Experience Gap" (e.g. 7 steps on your site vs 3 on Amazon)',
        'Pinpoints revenue at risk and estimated conversion impact'
      ],
      actionLabel: 'View Benchmarks & Gaps',
      tabTarget: 'benchmarks' as NavigationTab
    },
    {
      step: 4,
      title: 'AI Synthesis & A/B Experiment Hypotheses',
      subtitle: 'From diagnostic insight to ready-to-test CRO solutions',
      description: `Gemini-powered intelligence translates friction telemetry into structured optimization proposals, wireframe prototypes, and experiment hypotheses ready for your engineering and product teams.`,
      icon: Sparkles,
      color: 'from-amber-500 to-rose-500',
      badge: 'Step 4: Action & Growth',
      highlights: [
        'Generates ready-to-deploy A/B test variations with expected lift (+3.8% CVR)',
        'Tracks continuous competitor UX updates with Change Radar',
        'Enables conversational competitive queries via Ask the Market'
      ],
      actionLabel: 'See Executive Overview',
      tabTarget: 'overview' as NavigationTab
    }
  ];

  const dashboardModules = [
    {
      id: 'overview',
      name: 'Overview',
      icon: Layers,
      color: 'text-indigo-600 bg-indigo-50 border-indigo-200',
      tag: 'Executive Dashboard',
      description: 'High-level command center displaying your composite EXI score, historical trends, critical experience gaps, and active friction alerts.',
      linkText: 'Go to Overview'
    },
    {
      id: 'arena',
      name: 'Experience Arena',
      icon: Radio,
      color: 'text-emerald-600 bg-emerald-50 border-emerald-200',
      tag: 'Live Execution',
      description: 'Side-by-side live simulator comparing your customer path against Amazon, Ulta, Target, and Walmart step-by-step with real wireframes.',
      linkText: 'Open Arena'
    },
    {
      id: 'customer_signals',
      name: 'Customer Signals',
      icon: MessageSquareWarning,
      color: 'text-rose-600 bg-rose-50 border-rose-200',
      tag: 'Pain-to-Mission',
      description: 'Ingests voice-of-customer feedback from reviews and support tickets, automatically categorizing complaints into testable simulation missions.',
      linkText: 'View Customer Signals'
    },
    {
      id: 'benchmarks',
      name: 'Benchmarks',
      icon: BarChart3,
      color: 'text-purple-600 bg-purple-50 border-purple-200',
      tag: 'Category Analysis',
      description: 'Deep-dive into 4 core pillars (Availability, Checkout, Speed, Search) across shopper personas and longitudinal date ranges.',
      linkText: 'Explore Benchmarks'
    },
    {
      id: 'change_radar',
      name: 'Change Radar',
      icon: Radar,
      color: 'text-amber-600 bg-amber-50 border-amber-200',
      tag: 'Competitor Tracking',
      description: 'Proactive intelligence stream flagging competitor checkout redesigns, 1-click cart tweaks, fulfillment updates, and UI changes.',
      linkText: 'Open Change Radar'
    },
    {
      id: 'journey_library',
      name: 'Journey Library',
      icon: BookOpen,
      color: 'text-blue-600 bg-blue-50 border-blue-200',
      tag: 'Mission Library',
      description: 'Curated repository of standard and custom customer journeys with pre-configured filters across intent, devices, and verticals.',
      linkText: 'Browse Journeys'
    },
    {
      id: 'ask_market',
      name: 'Ask the Market',
      icon: Bot,
      color: 'text-cyan-600 bg-cyan-50 border-cyan-200',
      tag: 'AI Intelligence',
      description: 'Conversational assistant backed by live Google Search grounding to answer competitive pricing, UX flow, and market share questions.',
      linkText: 'Ask a Question'
    },
    {
      id: 'reports',
      name: 'Reports & Export',
      icon: FileText,
      color: 'text-slate-700 bg-slate-100 border-slate-200',
      tag: 'Stakeholder Decks',
      description: 'Generate PDF/CSV audit reports, executive briefing summaries, and friction gap documentation for executive reviews.',
      linkText: 'View Reports'
    }
  ];

  const faqs = [
    {
      q: "How is 'Recovery Potential' calculated, and why can stakeholders trust it?",
      a: "Recovery Potential predicts the addressable revenue recaptured by closing measured experience gaps relative to category leaders. It is calculated using the formula: (Addressable Journey Traffic × AOV) × Baseline Drop-off × CVR Lift Factor. Rather than using arbitrary guesses, the prediction is grounded in 6 empirical metrics: 1) Interaction Step Deltas (measuring redundant clicks), 2) Velocity/Latency Gaps (time-to-cart in seconds), 3) Dead-End/Stockout rates, 4) Real Customer Pain Signals (from Google Reviews and support tickets), 5) Upfront PLP vs. buried PDP inventory disclosure, and 6) Historical A/B test lift elasticity from thousands of real retail CRO experiments."
    },
    {
      q: 'How does SideRun obtain real competitor journey data?',
      a: 'SideRun combines autonomous browser agents with real-time Google Search Grounding to evaluate live retailer websites. The system records real SKU prices, fulfillment methods (BOPIS, Curbside, Same-Day delivery), DOM latency, and exact click depths without requiring API access to competitor systems.'
    },
    {
      q: 'What is the EXI (Experience Index) score?',
      a: 'EXI is a normalized 0–100 benchmark metric calibrated against top-performing digital commerce experiences. It evaluates 4 key dimensions: Availability Friction (30%), Checkout Path Complexity (25%), Page Load & Interaction Speed (20%), and Search Discovery Relevancy (25%).'
    },
    {
      q: 'How does Customer Signals convert complaints into tests?',
      a: 'SideRun ingests customer feedback from reviews, CS tickets, and NPS surveys. It applies NLP clustering to detect recurring friction themes (e.g. "out of stock after checkout", "slow store selector") and autonomously formats them into executable test prompts for the Experience Arena.'
    },
    {
      q: 'What is the difference between Experience Arena and Journey Library?',
      a: 'Journey Library is your catalog of saved, standard, and automated testing templates. The Experience Arena is the live execution room where you watch AI agents navigate and compare your site against competitors side-by-side in real-time.'
    }
  ];

  // Quick launch sample missions
  const sampleMissions: Partial<Mission>[] = [
    {
      id: 'quick-sample-1',
      title: "Paula's Choice 10% Azelaic Acid In-Store Pickup",
      category: 'Availability',
      prompt: "Find Paula's Choice 10% Azelaic Acid Booster for in-store pickup today near 90210 under $45",
      device: 'desktop',
      persona: 'urgent_need',
      targetSites: [currentCompany.name + ' (Your Site)', 'Ulta Beauty', 'Amazon', 'Target']
    },
    {
      id: 'quick-sample-2',
      title: "Dr. Jart+ Ceramidin Cream Quick Reorder",
      category: 'Cart',
      prompt: "Buy Dr. Jart+ Ceramidin Skin Barrier Moisturizing Cream with standard express checkout",
      device: 'mobile',
      persona: 'price_sensitive',
      targetSites: [currentCompany.name + ' (Your Site)', 'Sephora', 'Amazon', 'Ulta Beauty']
    },
    {
      id: 'quick-sample-3',
      title: "Hair Density Serum with Same-Day Delivery",
      category: 'Fulfillment',
      prompt: "Search for The Ordinary Multi-Peptide Hair Density Serum with fastest delivery to ZIP 94105",
      device: 'desktop',
      persona: 'general',
      targetSites: [currentCompany.name + ' (Your Site)', 'Amazon', 'Ulta Beauty', 'Nordstrom']
    }
  ];

  return (
    <div id="how-it-works-view" className="p-8 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-300">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0f1225] via-[#1a1b3a] to-[#2b1f4a] p-8 text-white shadow-xl border border-indigo-500/20">
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 -mb-12 w-80 h-80 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-indigo-300" />
            Platform Architecture & Guide
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            How SideRun Autonomous Experience Intelligence Works
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            SideRun continuously monitors digital commerce journeys by deploying autonomous AI customer agents across{' '}
            <span className="font-semibold text-white">{currentCompany.name}</span> and your competitors in real-time. Understand customer friction, measure experience gaps, and prioritize high-ROI conversion fixes.
          </p>

          <div className="pt-2 flex flex-wrap gap-3">
            <button
              id="btn-how-launch-arena"
              onClick={() => onNavigate('arena')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-medium text-xs shadow-lg shadow-indigo-900/40 transition-all cursor-pointer"
            >
              <Radio className="w-4 h-4" />
              Open Live Arena
            </button>
            <button
              id="btn-how-build-mission"
              onClick={onOpenMissionBuilder}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-medium text-xs transition-all cursor-pointer backdrop-blur-sm"
            >
              <Play className="w-4 h-4" />
              Build a Custom Mission
            </button>
          </div>
        </div>
      </div>

      {/* 4-Step Interactive Pipeline */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900 tracking-tight">The Autonomous Intelligence Loop</h2>
            <p className="text-xs text-slate-500">How data flows from customer feedback into live competitive benchmarks and optimization experiments</p>
          </div>
          <span className="text-xs font-medium text-indigo-600 bg-indigo-50 border border-indigo-200 px-2.5 py-1 rounded-lg">
            4-Stage Pipeline
          </span>
        </div>

        {/* Step Selector Tabs */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          {steps.map((s) => {
            const Icon = s.icon;
            const isSelected = activeStep === s.step;
            return (
              <button
                key={s.step}
                id={`step-card-${s.step}`}
                onClick={() => setActiveStep(s.step)}
                className={`p-4 rounded-xl border text-left transition-all cursor-pointer relative ${
                  isSelected
                    ? 'bg-white border-indigo-500 shadow-md ring-2 ring-indigo-500/20'
                    : 'bg-slate-50/70 hover:bg-white border-slate-200 text-slate-600'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-white bg-gradient-to-br ${s.color} shadow-xs text-xs font-bold`}>
                    0{s.step}
                  </div>
                  <Icon className={`w-4 h-4 ${isSelected ? 'text-indigo-600' : 'text-slate-400'}`} />
                </div>
                <div className="font-semibold text-xs text-slate-900 truncate">{s.title}</div>
                <div className="text-[11px] text-slate-500 truncate mt-0.5">{s.subtitle}</div>
              </button>
            );
          })}
        </div>

        {/* Active Step Details Panel */}
        {(() => {
          const s = steps[activeStep - 1];
          const Icon = s.icon;
          return (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
              <div className="lg:col-span-2 space-y-4">
                <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-md bg-indigo-50 border border-indigo-200 text-indigo-700 text-[11px] font-semibold">
                  <Icon className="w-3.5 h-3.5" />
                  {s.badge}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">{s.title}</h3>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{s.description}</p>
                </div>

                <div className="space-y-2 pt-2">
                  <div className="text-xs font-semibold text-slate-800">Key Capabilities:</div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {s.highlights.map((h, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-slate-600 bg-slate-50 rounded-lg p-2.5 border border-slate-100">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    id={`btn-step-action-${s.step}`}
                    onClick={() => onNavigate(s.tabTarget)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium transition-all cursor-pointer shadow-xs"
                  >
                    <span>{s.actionLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Visual Mini Diagram */}
              <div className="bg-slate-900 rounded-xl p-5 text-white font-mono text-[11px] space-y-3 border border-slate-800 shadow-inner">
                <div className="flex items-center justify-between pb-2 border-b border-slate-800 text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                    SideRun Telemetry
                  </span>
                  <span>v3.4.0</span>
                </div>
                <div className="space-y-1.5 text-slate-300">
                  <div className="text-indigo-400 font-semibold">// Live Evaluation Pipeline</div>
                  <div>→ Target: <span className="text-amber-300">{currentCompany.name}</span></div>
                  <div>→ Competitors: <span className="text-emerald-300">{(currentCompany.primaryCompetitors || ['Amazon', 'Ulta', 'Target']).slice(0, 3).join(', ')}</span></div>
                  <div>→ Persona: <span className="text-cyan-300">Urgent Store Pickup Shopper</span></div>
                  <div>→ Metric: <span className="text-rose-300">DOM Latency + Step Count</span></div>
                </div>
                <div className="pt-2 border-t border-slate-800 text-emerald-400 flex items-center justify-between text-[10px]">
                  <span>Status: READY</span>
                  <span>Accuracy: Live Grounded</span>
                </div>
              </div>
            </div>
          );
        })()}
      </div>

      {/* Interactive Feature Directory */}
      <div className="space-y-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 tracking-tight">Dashboard Navigation & Core Modules</h2>
          <p className="text-xs text-slate-500">Everything you need to benchmark, monitor, and optimize your customer journey</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {dashboardModules.map((mod) => {
            const Icon = mod.icon;
            return (
              <div
                key={mod.id}
                id={`module-card-${mod.id}`}
                className="bg-white rounded-xl border border-slate-200 p-5 hover:border-indigo-300 hover:shadow-md transition-all flex flex-col justify-between group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center border ${mod.color}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 border border-slate-200">
                      {mod.tag}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-slate-900 group-hover:text-indigo-600 transition-colors">
                      {mod.name}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed line-clamp-3">
                      {mod.description}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 mt-4">
                  <button
                    id={`btn-nav-module-${mod.id}`}
                    onClick={() => onNavigate(mod.id as NavigationTab)}
                    className="w-full flex items-center justify-between text-xs font-semibold text-indigo-600 hover:text-indigo-800 transition-colors cursor-pointer"
                  >
                    <span>{mod.linkText}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Try an Example Mission Right Now */}
      <div className="bg-gradient-to-r from-slate-900 to-indigo-950 rounded-2xl p-6 text-white border border-slate-800 shadow-md space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              <span className="text-xs font-bold text-indigo-300 uppercase tracking-wider">Quick Start Simulation</span>
            </div>
            <h3 className="text-base font-bold text-white mt-1">Run an Example Benchmark in the Arena</h3>
            <p className="text-xs text-slate-300">Click any preset prompt below to launch autonomous agents and observe the live side-by-side experience.</p>
          </div>
          <button
            onClick={onOpenMissionBuilder}
            className="px-3.5 py-2 rounded-xl bg-white text-slate-900 hover:bg-slate-100 font-semibold text-xs transition-all cursor-pointer shrink-0 shadow-xs"
          >
            Custom Mission Builder
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
          {sampleMissions.map((sample, idx) => (
            <div
              key={idx}
              className="bg-white/10 hover:bg-white/15 border border-white/10 rounded-xl p-3.5 flex flex-col justify-between transition-all"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-500/30 text-indigo-200 border border-indigo-400/20">
                    {sample.category}
                  </span>
                  <span className="text-[10px] text-slate-400 capitalize">{sample.persona}</span>
                </div>
                <div className="font-semibold text-xs text-white">{sample.title}</div>
                <div className="text-[11px] text-slate-300 italic line-clamp-2">"{sample.prompt}"</div>
              </div>

              <div className="pt-3 mt-3 border-t border-white/10 flex items-center justify-between">
                <span className="text-[10px] text-slate-400">{sample.targetSites?.length || 4} Retailers</span>
                <button
                  id={`btn-run-sample-${idx}`}
                  onClick={() => onRunMission(sample as Mission)}
                  className="flex items-center gap-1.5 text-xs font-bold text-amber-300 hover:text-amber-200 transition-colors cursor-pointer"
                >
                  <Play className="w-3 h-3 fill-amber-300" />
                  Run Live
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Frequently Asked Questions */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 shadow-xs">
        <div>
          <h2 className="text-lg font-bold text-slate-900 tracking-tight">Frequently Asked Questions</h2>
          <p className="text-xs text-slate-500">Common questions about SideRun autonomous benchmarking and data methodology</p>
        </div>

        <div className="divide-y divide-slate-100">
          {faqs.map((faq, i) => {
            const isOpen = activeFaq === i;
            return (
              <div key={i} className="py-3.5 first:pt-0 last:pb-0">
                <button
                  id={`faq-toggle-${i}`}
                  onClick={() => setActiveFaq(isOpen ? null : i)}
                  className="w-full flex items-center justify-between text-left text-xs font-semibold text-slate-900 hover:text-indigo-600 transition-colors cursor-pointer py-1"
                >
                  <span>{faq.q}</span>
                  <ChevronRight className={`w-4 h-4 text-slate-400 transition-transform ${isOpen ? 'rotate-90 text-indigo-600' : ''}`} />
                </button>
                {isOpen && (
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed pl-2 border-l-2 border-indigo-500">
                    {faq.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
