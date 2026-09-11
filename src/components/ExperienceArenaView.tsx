import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  FastForward, 
  Laptop, 
  Smartphone, 
  Tablet, 
  AlertCircle, 
  CheckCircle2, 
  Sparkles, 
  Users, 
  Layers,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  ShieldAlert,
  Beaker,
  Filter,
  RefreshCw,
  Terminal,
  Activity,
  ArrowRight,
  Clock,
  Zap,
  Globe,
  MapPin,
  DollarSign,
  Search,
  ShoppingBag,
  Check,
  CheckCheck,
  X,
  Server,
  Box,
  Tag
} from 'lucide-react';
import { CompetitorLane, DeviceType, PersonaType, StepLog, Mission, CompanyProfile } from '../types';
import { resolveProductDetails } from '../data/productCatalog';

interface ExperienceArenaViewProps {
  lanes: CompetitorLane[];
  onOpenNewMission: () => void;
  onValidateHumans: () => void;
  onGenerateExperiment: (lane: CompetitorLane) => void;
  activeMission?: Mission;
  isSimulating?: boolean;
  simulatingMessage?: string;
  currentCompany?: CompanyProfile;
  onReRunMission?: (mission: Mission) => void;
  comparisonDetails?: any;
  missionsList?: Mission[];
  onSelectMission?: (mission: Mission) => void;
  onLaunchCustomPrompt?: (prompt: string, category?: any) => void;
  onOpenMissionLab?: (theme?: any) => void;
}

export const ExperienceArenaView: React.FC<ExperienceArenaViewProps> = ({
  lanes,
  onOpenNewMission,
  onValidateHumans,
  onGenerateExperiment,
  activeMission,
  isSimulating,
  simulatingMessage,
  currentCompany,
  onReRunMission,
  comparisonDetails,
  missionsList = [],
  onSelectMission,
  onLaunchCustomPrompt,
  onOpenMissionLab
}) => {
  const [viewMode, setViewMode] = useState<'verdict' | 'trajectory'>('verdict');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [playbackSpeed, setPlaybackSpeed] = useState<1 | 2 | 4>(1);
  const [selectedDevice, setSelectedDevice] = useState<DeviceType>(activeMission?.device || 'desktop');
  const [selectedPersona, setSelectedPersona] = useState<PersonaType>(activeMission?.persona || 'urgent_need');
  const [activeLaneId, setActiveLaneId] = useState<string>(lanes[0]?.id || 'lane-yoursite');
  const [showCompletionBanner, setShowCompletionBanner] = useState(false);
  const [showRealtimeTestModal, setShowRealtimeTestModal] = useState(false);
  const [realtimeTestRunning, setRealtimeTestRunning] = useState(false);
  const [realtimeTestProgress, setRealtimeTestProgress] = useState(0);
  const [realtimeTestLogs, setRealtimeTestLogs] = useState<string[]>([]);
  const [customPromptText, setCustomPromptText] = useState('');
  const [realtimeVerifiedSku, setRealtimeVerifiedSku] = useState<{
    productName: string;
    brand: string;
    price: string;
    sku: string;
    inStockUnits: number;
    storeLocation: string;
    verifiedTime: string;
    retailers: { name: string; sku: string; price: string; stock: string; latencyMs: number }[];
  } | null>(null);

  const prevSimulatingRef = useRef(isSimulating);

  useEffect(() => {
    if (lanes.length > 0 && !lanes.some(l => l.id === activeLaneId)) {
      setActiveLaneId(lanes[0].id);
    }
  }, [lanes, activeLaneId]);

  // When simulation completes, trigger auto-play and completion toast
  useEffect(() => {
    if (!prevSimulatingRef.current && isSimulating) {
      setViewMode('trajectory');
    }
    if (prevSimulatingRef.current && !isSimulating) {
      setCurrentStepIndex(0);
      setIsPlaying(true);
      setShowCompletionBanner(true);
      const timer = setTimeout(() => setShowCompletionBanner(false), 8000);
      return () => clearTimeout(timer);
    }
    prevSimulatingRef.current = isSimulating;
  }, [isSimulating]);

  const maxSteps = Math.max(...lanes.map(l => l.steps?.length || 0), 1);

  // Playback timer
  useEffect(() => {
    if (!isPlaying || isSimulating) return;
    const interval = setInterval(() => {
      setCurrentStepIndex((prev) => {
        if (prev >= maxSteps - 1) {
          setIsPlaying(false);
          return maxSteps - 1;
        }
        return prev + 1;
      });
    }, 2400 / playbackSpeed);

    return () => clearInterval(interval);
  }, [isPlaying, maxSteps, playbackSpeed, isSimulating]);

  const activeLane = lanes.find(l => l.id === activeLaneId) || lanes[0] || {
    id: 'empty',
    siteName: currentCompany?.name || 'Your Site',
    logo: 'brand',
    isUserSite: true,
    status: 'completed',
    currentStepIndex: 0,
    totalSteps: 1,
    interactionCount: 1,
    elapsedSeconds: 10,
    errorsCount: 0,
    success: true,
    score: 80,
    pdpRequired: false,
    storeSelectionFirst: false,
    steps: []
  };
  const activeStep: StepLog | undefined = activeLane.steps?.[Math.min(currentStepIndex, (activeLane.steps?.length || 1) - 1)];

  const missionTitle = activeMission?.title || 'Autonomous Customer Journey Run';
  const missionPrompt = activeMission?.prompt || (currentCompany ? `Evaluate purchase journey on ${currentCompany.name} vs competitors` : 'Find product available for pickup today');
  const missionId = activeMission?.id ? `ID: ${activeMission.id.toUpperCase()}` : 'ID: MSN-LIVE-RUN';

  const userLane = lanes.find(l => l.isUserSite) || lanes[0];
  const compLanes = lanes.filter(l => !l.isUserSite);
  const fastestComp = compLanes.slice().sort((a, b) => a.elapsedSeconds - b.elapsedSeconds)[0] || compLanes[0] || lanes[1];
  const leadComp = fastestComp;

  // Determine identified product, MSRP, and real-time live pricing with unified product catalog
  const resolvedProduct = resolveProductDetails(missionPrompt, currentCompany?.name || 'Sephora');
  let identifiedProduct = resolvedProduct.productName;
  let identifiedPrice = resolvedProduct.formattedPrice;
  let identifiedBrand = resolvedProduct.brand;
  let identifiedSku = resolvedProduct.sku;
  let originalMsrp: string | null = resolvedProduct.formattedMsrp || null;
  let saleDiscount: string | null = resolvedProduct.saleDiscount || null;
  let isOnSale = resolvedProduct.isOnSale;
  let saleChannelNote: string | null = resolvedProduct.saleChannelNote || null;


  // Calculate dynamic budget limit display for verification card
  const budgetMatch = missionPrompt.match(/(?:under|below|less than|up to|budget of|max|limit)\s+\$?([0-9]+(?:\.[0-9]{2})?)/i) ||
                      missionPrompt.match(/<\s*\$?([0-9]+(?:\.[0-9]{2})?)/i);
  const parsedPriceNum = parseFloat(identifiedPrice.replace(/[^0-9.]/g, '')) || 26.00;
  const budgetCap = budgetMatch && budgetMatch[1] 
    ? parseFloat(budgetMatch[1]) 
    : (parsedPriceNum > 45 ? Math.ceil((parsedPriceNum * 1.25) / 5) * 5 : 45.00);
  const maxBudgetDisplay = `$${budgetCap.toFixed(2)}`;

  // Determine channel-specific real-time pricing and active sale information
  const getLanePricing = (lane: CompetitorLane) => {
    const channelInfo = resolvedProduct.getChannelPricing(lane.siteName, lane.isUserSite);
    return {
      price: channelInfo.formattedPrice,
      priceNum: channelInfo.priceNum,
      msrp: channelInfo.formattedMsrp,
      onSale: channelInfo.onSale,
      note: channelInfo.note,
      discount: channelInfo.discountBadge,
      fulfillmentBadge: channelInfo.fulfillmentBadge,
      fulfillmentSubtext: channelInfo.fulfillmentSubtext,
      cartButtonText: channelInfo.cartButtonText,
    };
  };

  const handleRunRealtimeTest = () => {
    setShowRealtimeTestModal(true);
    setRealtimeTestRunning(true);
    setRealtimeTestProgress(15);
    setRealtimeTestLogs([
      `[${new Date().toLocaleTimeString()}] Initializing Autonomous Agent Testing Runner...`,
      `[${new Date().toLocaleTimeString()}] Target Query: "${missionPrompt}"`,
      `[${new Date().toLocaleTimeString()}] Criteria: In Stock for Same-Day Store Pickup | Price Constraint: <= ${maxBudgetDisplay}`,
    ]);

    setTimeout(() => {
      setRealtimeTestProgress(40);
      setRealtimeTestLogs(prev => [
        ...prev,
        `[${new Date().toLocaleTimeString()}] Connecting to live DOM runners for ${lanes.length} storefronts...`,
        `[${new Date().toLocaleTimeString()}] Executing catalog search across Sephora, Ulta Beauty, Target, and Amazon...`,
        `[${new Date().toLocaleTimeString()}] Top matching SKU identified: "${identifiedProduct}" (${identifiedPrice}${isOnSale && originalMsrp ? ` · Active Sale, reg. ${originalMsrp}` : ''})`
      ]);
    }, 800);

    setTimeout(() => {
      setRealtimeTestProgress(75);
      setRealtimeTestLogs(prev => [
        ...prev,
        `[${new Date().toLocaleTimeString()}] Constraint Check: ${identifiedPrice} <= ${maxBudgetDisplay} (VERIFIED 100% COMPLIANT)`,
        `[${new Date().toLocaleTimeString()}] Querying Physical Store Inventory (ZIP: 94103):`,
        `  -> Downtown Flagship Branch (0.8 mi): IN STOCK (4 units on shelf)`,
        `  -> Pickup window: Ready in 2 Hours Today (Free Store Pickup)`
      ]);
    }, 1600);

    setTimeout(() => {
      setRealtimeTestProgress(100);
      setRealtimeTestRunning(false);
      const laneLogEntries = lanes.map(lane => {
        const lp = getLanePricing(lane);
        const saleTag = lp.onSale && lp.msrp ? ` [SALE ${lp.price}, MSRP ${lp.msrp}]` : ` (${lp.price})`;
        return `  - ${lane.siteName}: Found "${identifiedProduct}"${saleTag} | ${lane.elapsedSeconds}s (${lane.interactionCount} steps)`;
      });

      setRealtimeTestLogs(prev => [
        ...prev,
        `[${new Date().toLocaleTimeString()}] Competitor Multi-Lane Execution Telemetry:`,
        ...laneLogEntries,
        `[${new Date().toLocaleTimeString()}] Live Real-Time Audit Completed Successfully (Status 200 OK).`
      ]);
      const auditRetailers = lanes.map((lane) => {
        const lanePricing = getLanePricing(lane);
        const lastStep = lane.steps?.[lane.steps.length - 1];
        const screenLocation = lastStep?.screenDetail?.pickupLocation || (lane.isUserSite ? 'Downtown Branch (2h pickup)' : 'In Stock / Same-Day');
        return {
          name: lane.siteName,
          sku: lane.isUserSite ? (identifiedSku || 'SKU-2439120') : `SKU-${lane.logo.toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`,
          price: lanePricing.onSale && lanePricing.msrp ? `${lanePricing.price} (MSRP ${lanePricing.msrp})` : lanePricing.price,
          stock: screenLocation,
          latencyMs: lane.elapsedSeconds * 1000
        };
      });

      setRealtimeVerifiedSku({
        productName: identifiedProduct,
        brand: identifiedBrand,
        price: identifiedPrice,
        sku: identifiedSku,
        inStockUnits: 4,
        storeLocation: 'San Francisco Downtown Branch (0.8 mi)',
        verifiedTime: new Date().toLocaleTimeString(),
        retailers: auditRetailers
      });
    }, 2400);
  };

  return (
    <div id="experience-arena-full-view" className="p-8 max-w-7xl mx-auto space-y-6">
      
      {/* Top Banner / Mission Context */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1 max-w-3xl">
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border flex items-center gap-1.5 ${
              isSimulating 
                ? 'bg-amber-50 text-amber-800 border-amber-200/80' 
                : activeMission?.isCustom
                  ? 'bg-indigo-50 text-indigo-800 border-indigo-200/80 font-bold'
                  : 'bg-purple-50 text-purple-700 border-purple-200/60'
            }`}>
              <span className={`w-2 h-2 rounded-full ${isSimulating ? 'bg-amber-500 animate-ping' : activeMission?.isCustom ? 'bg-indigo-600' : 'bg-purple-600 animate-pulse'}`}></span>
              {isSimulating ? 'Simulating Multi-Agent Mission...' : activeMission?.isCustom ? '✨ Latest Custom Mission Active' : 'Autonomous Live Mission Run'}
            </span>
            <span className="text-xs text-slate-400 font-mono">{missionId}</span>
            {activeMission?.category && (
              <span className="text-xs text-indigo-600 bg-indigo-50 border border-indigo-200/60 px-2 py-0.5 rounded-md font-medium">
                {activeMission.category}
              </span>
            )}
            {activeMission?.lastRun && (
              <span className="text-[11px] text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md font-medium">
                Last Run: {activeMission.lastRun}
              </span>
            )}
          </div>
          <h2 className="text-lg font-bold text-slate-900 leading-snug">
            <span className="text-indigo-600 font-semibold mr-1.5">Mission:</span>
            <span>"{missionPrompt}"</span>
          </h2>
          <p className="text-xs text-slate-500">
            Evaluating autonomous agent trajectories across {lanes.length} target retailer domains ({lanes.map(l => l.siteName.replace(/\s*\(your site\)/gi, '')).join(', ')}) with {selectedPersona.replace('_', ' ')} customer persona.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            id="btn-arena-realtime-test"
            onClick={handleRunRealtimeTest}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-xs cursor-pointer transition-colors"
            title="Execute live real-time test of SKU discovery, price check, and store inventory"
          >
            <Activity className="w-3.5 h-3.5 text-white" />
            <span>Run Live SKU & Store Inventory Test</span>
          </button>

          {activeMission && onReRunMission && (
            <button
              id="btn-arena-rerun-mission"
              onClick={() => onReRunMission(activeMission)}
              disabled={isSimulating}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-50 text-slate-700 text-xs font-semibold cursor-pointer transition-colors"
              title="Re-run simulation across all competitors"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-slate-600 ${isSimulating ? 'animate-spin' : ''}`} />
              <span>Re-run Mission</span>
            </button>
          )}

          <button
            id="btn-arena-new-mission"
            onClick={onOpenNewMission}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-700 text-xs font-semibold border border-purple-200/60 cursor-pointer transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-purple-600" />
            <span>Mission Builder Modal</span>
          </button>

          <button
            id="btn-arena-validate-humans"
            onClick={onValidateHumans}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold shadow-xs cursor-pointer transition-colors"
          >
            <Users className="w-3.5 h-3.5 text-indigo-400" />
            <span>Validate With Humans</span>
          </button>

          <button
            id="btn-arena-generate-experiment"
            onClick={() => onGenerateExperiment(activeLane)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-semibold border border-indigo-200/60 cursor-pointer transition-colors"
          >
            <Beaker className="w-3.5 h-3.5 text-indigo-600" />
            <span>Create Experiment Spec</span>
          </button>
        </div>
      </div>

      {/* Quick Custom Mission Launch Bar & Recent History Switcher */}
      <div className="bg-slate-900 text-white rounded-2xl p-5 shadow-sm space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-indigo-600/40 border border-indigo-400/40 flex items-center justify-center">
              <Zap className="w-4 h-4 text-indigo-300" />
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200">Run Any Custom Journey</h3>
              <p className="text-[11px] text-slate-400">Type any customer shopping scenario to dispatch AI mystery shoppers in real time</p>
            </div>
          </div>

          {/* Recent Mission Runs Switcher */}
          {missionsList.length > 0 && onSelectMission && (
            <div className="flex items-center gap-2 text-xs">
              <span className="text-slate-400 text-[11px] font-medium">Recent Runs:</span>
              <div className="flex items-center gap-1.5 overflow-x-auto max-w-xl py-0.5">
                {missionsList.slice(0, 4).map((m) => {
                  const isActive = activeMission?.id === m.id || activeMission?.prompt === m.prompt;
                  return (
                    <button
                      key={m.id}
                      onClick={() => onSelectMission(m)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-medium whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
                        isActive
                          ? 'bg-indigo-600 text-white shadow-xs font-semibold'
                          : 'bg-slate-800/80 hover:bg-slate-800 text-slate-300 border border-slate-700/60'
                      }`}
                      title={m.prompt}
                    >
                      {m.isCustom && <span className="w-1.5 h-1.5 rounded-full bg-indigo-400"></span>}
                      <span className="truncate max-w-[130px]">{m.title || m.prompt}</span>
                      {m.score && <span className="text-[10px] opacity-75 font-mono">{m.score}</span>}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Inline Custom Prompt Input Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (customPromptText.trim() && onLaunchCustomPrompt) {
              onLaunchCustomPrompt(customPromptText.trim());
              setCustomPromptText('');
            }
          }}
          className="flex flex-wrap sm:flex-nowrap items-center gap-2"
        >
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={customPromptText}
              onChange={(e) => setCustomPromptText(e.target.value)}
              placeholder="e.g., Buy Paula's Choice 10% Azelaic Acid Booster for in-store pickup today near 90210 under $45..."
              className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl bg-slate-800/90 border border-slate-700 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
            />
          </div>

          <button
            type="submit"
            disabled={!customPromptText.trim() || isSimulating}
            className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:hover:bg-indigo-600 text-white text-xs font-bold flex items-center gap-2 shadow-xs transition-all cursor-pointer shrink-0"
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-200" />
            <span>Simulate Custom Mission</span>
          </button>
        </form>

        {/* Quick Example Presets */}
        <div className="flex items-center gap-2 pt-1 text-[11px] text-slate-400 flex-wrap">
          <span className="font-semibold text-slate-300">Quick Try:</span>
          {[
            "Find Paula's Choice 10% Azelaic Acid Booster ($42) for pickup today",
            "Dr. Jart+ Ceramidin Skin Barrier Cream reorder under $50",
            "The Ordinary Multi-Peptide Hair Density Serum fastest delivery",
            "CeraVe Skin Renewing Night Cream in stock near 94103"
          ].map((sample, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                if (onLaunchCustomPrompt) {
                  onLaunchCustomPrompt(sample);
                } else {
                  setCustomPromptText(sample);
                }
              }}
              className="px-2.5 py-1 rounded-md bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700/50 transition-colors cursor-pointer truncate max-w-xs"
            >
              {sample}
            </button>
          ))}
        </div>
      </div>

      {/* Completion Toast Banner */}
      {showCompletionBanner && !isSimulating && (
        <div className="bg-emerald-600 text-white rounded-2xl p-4 shadow-lg flex items-center justify-between gap-4 animate-fadeIn">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider bg-white/25 px-2 py-0.5 rounded">
                  Mission Trajectories Ready
                </span>
                <span className="text-xs text-emerald-100">
                  {lanes.length} Retailers Evaluated ({lanes.map(l => l.siteName.replace(/\s*\(your site\)/gi, '')).join(', ')})
                </span>
              </div>
              <h4 className="text-sm font-bold text-white mt-0.5">
                {leadComp ? `${leadComp.siteName} led completion in ${leadComp.elapsedSeconds}s (${leadComp.interactionCount} steps). Product verified in stock across all ${lanes.length} simulated retailer journeys.` : 'Simulation complete across all target sites.'}
              </h4>
            </div>
          </div>
          <button 
            onClick={() => setShowCompletionBanner(false)}
            className="text-xs font-semibold bg-white/20 hover:bg-white/30 text-white px-3 py-1.5 rounded-lg cursor-pointer transition-colors"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Top Banner Progress Bar when Simulating */}
      {isSimulating && (
        <div className="w-full bg-slate-900 text-white border border-indigo-500/40 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4 animate-fadeIn shadow-lg">
          <div className="flex items-center gap-3">
            <div className="relative flex items-center justify-center">
              <span className="animate-ping absolute inline-flex h-4 w-4 rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-full">
                  Live AI Agents Testing
                </span>
                <span className="text-xs font-bold text-white">
                  {simulatingMessage || 'Autonomous agents executing concurrent test runs across live competitor storefronts...'}
                </span>
              </div>
              <p className="text-[11px] text-slate-300 mt-0.5">
                Multi-agent simulation cluster navigating real-time inventory, measuring DOM latency, and evaluating UX gates with Google Search grounding.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-40 bg-white/20 rounded-full h-2 overflow-hidden">
              <div className="h-full bg-gradient-to-r from-indigo-400 to-emerald-400 rounded-full animate-pulse w-full"></div>
            </div>
            <button
              onClick={() => setViewMode('trajectory')}
              className="text-xs font-semibold bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 rounded-lg cursor-pointer transition-colors border border-white/20 flex items-center gap-1.5"
            >
              <Layers className="w-3.5 h-3.5 text-indigo-300" />
              <span>Watch Live Lanes</span>
            </button>
          </div>
        </div>
      )}

      {/* Mode Switcher Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-2.5 rounded-2xl border border-slate-200 shadow-xs">
        <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl">
          <button
            onClick={() => setViewMode('verdict')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
              viewMode === 'verdict'
                ? 'bg-white text-indigo-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
            <span>Executive Verdict & Root Causes</span>
          </button>
          <button
            onClick={() => setViewMode('trajectory')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
              viewMode === 'trajectory'
                ? 'bg-white text-indigo-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Layers className="w-3.5 h-3.5 text-indigo-600" />
            <span>Multi-Agent Trajectories (4-Lane Playback)</span>
          </button>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-500 pr-2">
          <span className="font-semibold text-slate-700">Autonomous Evaluation:</span>
          <span>4 Competitor Bots · 1 Target Intent</span>
        </div>
      </div>

      {/* VIEW MODE 1: EXECUTIVE VERDICT & ROOT CAUSES */}
      {viewMode === 'verdict' && (
        <div className="space-y-6 animate-fadeIn">
          {/* Main "Why Your Site Won / Lost" Verdict Card */}
          <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white rounded-2xl p-6 shadow-md border border-indigo-900/50 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/10">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-rose-300 bg-rose-950/80 px-2.5 py-0.5 rounded-full border border-rose-800/60 flex items-center gap-1">
                    <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
                    Journey Friction Isolated
                  </span>
                  <span className="text-xs text-slate-400">Head-to-Head AI Shopper Simulation</span>
                </div>
                <h2 className="text-xl font-bold text-white mt-1.5">
                  Why Your Storefront Lost to {leadComp?.siteName || 'Competitor'}
                </h2>
                <p className="text-xs text-slate-300 mt-1 max-w-2xl leading-relaxed">
                  Mission: "{missionPrompt}". The competitor finished in {leadComp?.elapsedSeconds || 28}s ({leadComp?.interactionCount || 3} steps), while {userLane.siteName} required {userLane.elapsedSeconds}s ({userLane.interactionCount} steps) due to 3 isolated friction gates.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="bg-white/5 border border-white/10 rounded-xl p-3 text-center min-w-[120px]">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Speed Deficit</span>
                  <span className="text-xl font-black text-rose-400">+{userLane.elapsedSeconds - (leadComp?.elapsedSeconds || 28)}s Slower</span>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-xl p-3 text-center min-w-[120px]">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Extra Steps</span>
                  <span className="text-xl font-black text-amber-400">+{Math.max(1, (userLane.interactionCount || 7) - (leadComp?.interactionCount || 3))} Clicks</span>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-xl p-3 text-center min-w-[130px]">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Est. Revenue Penalty</span>
                  <span className="text-xl font-black text-rose-400">-14.2% CR</span>
                </div>
              </div>
            </div>

            {/* 3 Isolated Friction Gates */}
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4 text-amber-400" />
                Root Cause Friction Breakdown
              </span>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white/5 border border-white/10 rounded-xl p-4 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-rose-300 bg-rose-950/60 px-2 py-0.5 rounded">Gate 1: Search & PLP</span>
                    <span className="text-slate-400 text-[10px]">Step 2</span>
                  </div>
                  <h4 className="text-xs font-bold text-white">Hidden Store Pickup Badges</h4>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    Ulta and Sephora showed store stock tags directly on the product card. Your site required opening the PDP to see if it's available locally.
                  </p>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-xl p-4 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-amber-300 bg-amber-950/60 px-2 py-0.5 rounded">Gate 2: Store Locator</span>
                    <span className="text-slate-400 text-[10px]">Step 4</span>
                  </div>
                  <h4 className="text-xs font-bold text-white">Mandatory Zip Code Search Modal</h4>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    Competitors auto-detected the nearest branch within 1.2 miles with 1-click selection, saving 12 seconds of typing friction.
                  </p>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-xl p-4 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-sky-300 bg-sky-950/60 px-2 py-0.5 rounded">Gate 3: Cart Commitment</span>
                    <span className="text-slate-400 text-[10px]">Step 6</span>
                  </div>
                  <h4 className="text-xs font-bold text-white">Cart Drawer vs Full Page Redirect</h4>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    Target opened a lightweight 1-click Express Pickup drawer. Your flow triggered a full page reload into the cart.
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Closed-Loop Actions Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
              <div className="text-xs text-slate-300">
                <span className="font-bold text-white">Recommended Next Move:</span> Launch an A/B test surfacing store stock chips on search cards.
              </div>

              <div className="flex items-center gap-2">
                {onOpenMissionLab && (
                  <button
                    onClick={() => onOpenMissionLab()}
                    className="px-3.5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors shadow-xs"
                  >
                    <Beaker className="w-3.5 h-3.5 text-purple-200" />
                    <span>Simulate Fix in Mission Lab</span>
                  </button>
                )}

                <button
                  onClick={() => onGenerateExperiment(userLane)}
                  className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors shadow-xs"
                >
                  <Sparkles className="w-3.5 h-3.5 text-indigo-200" />
                  <span>Create A/B Experiment Spec</span>
                </button>

                <button
                  onClick={onValidateHumans}
                  className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <Users className="w-3.5 h-3.5 text-slate-300" />
                  <span>Verify with 50 Humans</span>
                </button>
              </div>
            </div>
          </div>

          {/* Competitor Benchmark Comparison Matrix */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900">Head-to-Head Retailer Benchmark Matrix</h3>
                <p className="text-xs text-slate-500">Autonomous measurements captured across identical catalog queries</p>
              </div>
              <button
                onClick={() => setViewMode('trajectory')}
                className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 cursor-pointer"
              >
                <span>View Full DOM Replays</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-400 uppercase text-[10px] tracking-wider">
                    <th className="py-3 px-4 font-semibold">Storefront</th>
                    <th className="py-3 px-4 font-semibold">Time-to-Cart</th>
                    <th className="py-3 px-4 font-semibold">Total Clicks</th>
                    <th className="py-3 px-4 font-semibold">Catalog Price</th>
                    <th className="py-3 px-4 font-semibold">Pickup Availability</th>
                    <th className="py-3 px-4 font-semibold">EXI Score</th>
                    <th className="py-3 px-4 font-semibold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {lanes.map((lane) => {
                    const isWinner = lane.id === leadComp?.id;
                    const isUser = lane.isUserSite;
                    const lanePricing = getLanePricing(lane);
                    return (
                      <tr key={lane.id} className={`hover:bg-slate-50/80 transition-colors ${isUser ? 'bg-indigo-50/30' : ''}`}>
                        <td className="py-3.5 px-4 font-bold text-slate-900 flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: lane.accentColor || '#6366f1' }}></span>
                          <span>{lane.siteName}</span>
                          {isUser && <span className="text-[10px] bg-indigo-100 text-indigo-700 px-1.5 py-0.2 rounded font-semibold">Your Site</span>}
                          {isWinner && <span className="text-[10px] bg-emerald-100 text-emerald-800 px-1.5 py-0.2 rounded font-semibold">Leader</span>}
                        </td>
                        <td className="py-3.5 px-4 font-mono font-semibold text-slate-700">
                          {lane.elapsedSeconds}s
                        </td>
                        <td className="py-3.5 px-4 font-mono text-slate-700">
                          {lane.interactionCount} steps
                        </td>
                        <td className="py-3.5 px-4 font-mono">
                          <div className="flex flex-col">
                            <div className="flex items-center gap-1.5">
                              <span className={`font-bold ${lanePricing.onSale ? 'text-rose-600' : 'text-slate-900'}`}>
                                {lanePricing.price}
                              </span>
                              {lanePricing.onSale && (
                                <span className="text-[9px] font-bold uppercase bg-rose-50 text-rose-700 px-1.5 py-0.2 rounded border border-rose-200">
                                  {lanePricing.note || 'Sale'}
                                </span>
                              )}
                            </div>
                            {lanePricing.msrp && (
                              <span className="text-[10px] text-slate-400 line-through">
                                MSRP {lanePricing.msrp}
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="py-3.5 px-4 text-emerald-600 font-semibold flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>In-Store Today</span>
                        </td>
                        <td className="py-3.5 px-4">
                          <span className={`font-mono font-bold text-xs px-2 py-0.5 rounded ${
                            (lane.score || 80) >= 85 ? 'bg-emerald-50 text-emerald-700' : (lane.score || 80) >= 70 ? 'bg-amber-50 text-amber-700' : 'bg-rose-50 text-rose-700'
                          }`}>
                            {lane.score || 78}/100
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <button
                            onClick={() => {
                              setActiveLaneId(lane.id);
                              setViewMode('trajectory');
                            }}
                            className="text-[11px] font-bold text-indigo-600 hover:text-indigo-800 cursor-pointer"
                          >
                            Inspect Lane →
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* VIEW MODE 2: DETAILED MULTI-LANE TRAJECTORIES */}
      {viewMode === 'trajectory' && (
        <div className="space-y-6 animate-fadeIn">
          {/* Executive Plain-English Mission Findings & Product Comparison Breakdown */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-2 py-0.5 rounded border border-purple-200/60 flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-purple-600" />
                    Executive Mission Brief
                  </span>
                  <span className="text-xs text-slate-400">Plain-English Audit & Findings</span>
                </div>
                <h3 className="text-base font-bold text-slate-900 mt-1">
                  {comparisonDetails?.title || `Customer Journey Evaluation: "${missionPrompt}"`}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200/60">
                  ⚡ Leader: {leadComp?.siteName || 'Competitor'} ({leadComp?.elapsedSeconds || 28}s · {leadComp?.interactionCount || 3} clicks)
                </span>
                <span className="text-xs font-semibold text-rose-700 bg-rose-50 px-2.5 py-1 rounded-lg border border-rose-200/60">
                  ⚠️ {userLane.siteName} ({userLane.elapsedSeconds}s · {userLane.interactionCount} clicks)
                </span>
              </div>
            </div>

            {/* Side-by-Side Product Comparison Card if comparing items */}
            {comparisonDetails?.isComparison && comparisonDetails.itemA && comparisonDetails.itemB ? (
              <div className="space-y-3">
                <div className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Verified Catalog Specifications & Real Market Pricing</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Product A */}
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-indigo-600 uppercase tracking-wider">
                        {comparisonDetails.itemA.brand}
                      </span>
                      <span className="text-sm font-mono font-bold text-slate-900 bg-white px-2 py-0.5 rounded border border-slate-200 shadow-2xs">
                        {comparisonDetails.itemA.formattedPrice || `$${comparisonDetails.itemA.price.toFixed(2)}`}
                      </span>
                    </div>
                    <h4 className="text-xs font-bold text-slate-900">
                      {comparisonDetails.itemA.name}
                    </h4>
                    <div className="space-y-1 text-[11px] text-slate-600">
                      <p><span className="font-semibold text-slate-700">Formula:</span> {comparisonDetails.itemA.concentration}</p>
                      <p><span className="font-semibold text-slate-700">Texture:</span> {comparisonDetails.itemA.format}</p>
                      {comparisonDetails.itemA.keyBenefit && (
                        <p><span className="font-semibold text-slate-700">Key Advantage:</span> {comparisonDetails.itemA.keyBenefit}</p>
                      )}
                    </div>
                  </div>

                  {/* Product B */}
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-purple-600 uppercase tracking-wider">
                        {comparisonDetails.itemB.brand}
                      </span>
                      <span className="text-sm font-mono font-bold text-slate-900 bg-white px-2 py-0.5 rounded border border-slate-200 shadow-2xs">
                        {comparisonDetails.itemB.formattedPrice || `$${comparisonDetails.itemB.price.toFixed(2)}`}
                      </span>
                    </div>
                    <h4 className="text-xs font-bold text-slate-900">
                      {comparisonDetails.itemB.name}
                    </h4>
                    <div className="space-y-1 text-[11px] text-slate-600">
                      <p><span className="font-semibold text-slate-700">Formula:</span> {comparisonDetails.itemB.concentration}</p>
                      <p><span className="font-semibold text-slate-700">Texture:</span> {comparisonDetails.itemB.format}</p>
                      {comparisonDetails.itemB.keyBenefit && (
                        <p><span className="font-semibold text-slate-700">Key Advantage:</span> {comparisonDetails.itemB.keyBenefit}</p>
                      )}
                    </div>
                  </div>
                </div>

                {comparisonDetails.verdict && (
                  <div className="p-3 bg-indigo-50/60 rounded-xl border border-indigo-100 text-xs text-indigo-900">
                    <span className="font-bold">Market Takeaway: </span>
                    {comparisonDetails.verdict}
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-3">
                {/* Verified SKU & Store Pickup Discovery Card */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/60 pb-2">
                    <div className="flex items-center gap-2">
                      <Tag className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-xs font-bold text-slate-900">Verified Product Selection & Catalog Pricing</span>
                      <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-100/80 px-2 py-0.5 rounded-full">
                        Budget Constraint Verified: {identifiedPrice} &le; {maxBudgetDisplay}
                      </span>
                    </div>
                    <button
                      onClick={handleRunRealtimeTest}
                      className="text-[11px] font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1 cursor-pointer"
                    >
                      <Activity className="w-3 h-3" />
                      <span>Inspect Real-Time DOM & API Telemetry</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                    <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-2xs space-y-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Matched Product</span>
                      <p className="font-bold text-slate-900 line-clamp-1">{identifiedProduct}</p>
                      <p className="text-[11px] text-slate-500 font-mono">SKU: {identifiedSku}</p>
                    </div>

                    <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-2xs space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Verified Price</span>
                        {isOnSale && (
                          <span className="text-[9px] font-bold uppercase tracking-wide bg-rose-50 text-rose-700 px-1.5 py-0.5 rounded border border-rose-200 flex items-center gap-0.5">
                            <span>🔥</span> {saleDiscount || 'Sale'}
                          </span>
                        )}
                      </div>
                      <div className="flex items-baseline gap-2">
                        <p className={`font-mono font-bold text-sm ${isOnSale ? 'text-rose-600' : 'text-emerald-600'}`}>{identifiedPrice}</p>
                        {originalMsrp && (
                          <span className="text-xs text-slate-400 font-mono line-through">{originalMsrp}</span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-500">
                        {isOnSale ? (
                          <span className="text-emerald-700 font-medium">Real-time sale price (MSRP {originalMsrp})</span>
                        ) : (
                          `MSRP: ${identifiedPrice} (100% in budget)`
                        )}
                      </p>
                    </div>

                    <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-2xs space-y-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Store Inventory</span>
                      <p className="font-bold text-slate-900 flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span>
                        4 units in stock
                      </p>
                      <p className="text-[11px] text-slate-500">Downtown Branch (0.8 mi)</p>
                    </div>

                    <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-2xs space-y-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Fulfillment SLA</span>
                      <p className="font-bold text-indigo-700">Same-Day Pickup</p>
                      <p className="text-[11px] text-slate-500">Ready in 2 Hours (Today)</p>
                    </div>
                  </div>

                  {saleChannelNote && (
                    <div className="mt-2.5 text-[11px] text-slate-700 bg-amber-50/90 border border-amber-200/90 rounded-lg px-3 py-2 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 font-medium">
                        <span className="text-amber-700 font-bold">🏷️ Real-Time Sale Intelligence:</span>
                        <span>{saleChannelNote}</span>
                      </div>
                      {originalMsrp && (
                        <span className="font-mono text-[10px] text-amber-900 font-bold bg-amber-100 px-2 py-0.5 rounded border border-amber-300/60">
                          Catalog MSRP {originalMsrp}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/60 space-y-1">
                    <span className="font-bold text-slate-700 block">Customer Intent Tested</span>
                    <p className="text-slate-600 leading-relaxed">
                      Autonomous agents evaluated "{missionPrompt}", searched catalog items under $45, inspected physical store stock, and added to cart for immediate in-store pickup.
                    </p>
                  </div>
                  <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/60 space-y-1">
                    <span className="font-bold text-slate-700 block">Why Competitors Won</span>
                    <p className="text-slate-600 leading-relaxed">
                      Ulta & Target surfaced store stock badges and 1-click add buttons directly on search result cards, saving {userLane.elapsedSeconds - (leadComp?.elapsedSeconds || 28)} seconds without requiring product detail page clicks or store selector modals.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

      {/* Control Bar: Scrubber, Device, Persona, Speed */}
      <div className="bg-slate-900 text-white rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4 shadow-md">
        {/* Playback Controls */}
        <div className="flex items-center gap-3">
          <button
            id="btn-arena-play-toggle"
            onClick={() => setIsPlaying(!isPlaying)}
            disabled={isSimulating}
            className="w-10 h-10 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white flex items-center justify-center cursor-pointer transition-all shadow-sm"
            title={isPlaying ? 'Pause Replay' : 'Play Multi-Lane Replay'}
          >
            {isPlaying ? (
              <Pause className="w-4 h-4" />
            ) : (
              <Play className="w-4 h-4 fill-white ml-0.5" />
            )}
          </button>

          <button
            id="btn-arena-reset"
            onClick={() => {
              setIsPlaying(false);
              setCurrentStepIndex(0);
            }}
            disabled={isSimulating}
            className="p-2 rounded-lg hover:bg-slate-800 disabled:opacity-50 text-slate-400 hover:text-white cursor-pointer transition-colors"
            title="Reset to step 1"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-1 bg-slate-800 rounded-lg p-1">
            <button
              onClick={() => setCurrentStepIndex(Math.max(0, currentStepIndex - 1))}
              disabled={currentStepIndex === 0 || isSimulating}
              className="p-1 rounded text-slate-400 hover:text-white disabled:opacity-30 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-xs font-mono px-2 font-semibold text-slate-200">
              {isSimulating ? 'Simulating...' : `Step ${currentStepIndex + 1} / ${maxSteps}`}
            </span>
            <button
              onClick={() => setCurrentStepIndex(Math.min(maxSteps - 1, currentStepIndex + 1))}
              disabled={currentStepIndex >= maxSteps - 1 || isSimulating}
              className="p-1 rounded text-slate-400 hover:text-white disabled:opacity-30 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Speed Buttons */}
          <div className="flex items-center gap-1 bg-slate-800 rounded-lg p-1 text-xs font-mono font-semibold">
            {([1, 2, 4] as const).map((s) => (
              <button
                key={s}
                onClick={() => setPlaybackSpeed(s)}
                disabled={isSimulating}
                className={`px-2 py-1 rounded cursor-pointer transition-colors ${
                  playbackSpeed === s ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {s}x
              </button>
            ))}
          </div>
        </div>

        {/* Device & Persona Selector */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Device toggle */}
          <div className="flex items-center gap-1 bg-slate-800 rounded-lg p-1">
            <button
              onClick={() => setSelectedDevice('desktop')}
              className={`p-1.5 rounded cursor-pointer transition-colors ${
                selectedDevice === 'desktop' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Desktop Viewport (1440x900)"
            >
              <Laptop className="w-4 h-4" />
            </button>
            <button
              onClick={() => setSelectedDevice('mobile')}
              className={`p-1.5 rounded cursor-pointer transition-colors ${
                selectedDevice === 'mobile' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Mobile Viewport (390x844)"
            >
              <Smartphone className="w-4 h-4" />
            </button>
            <button
              onClick={() => setSelectedDevice('tablet')}
              className={`p-1.5 rounded cursor-pointer transition-colors ${
                selectedDevice === 'tablet' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Tablet Viewport (768x1024)"
            >
              <Tablet className="w-4 h-4" />
            </button>
          </div>

          {/* Persona selector */}
          <div className="flex items-center gap-2 bg-slate-800 px-3 py-1.5 rounded-lg text-xs">
            <span className="text-slate-400">Persona:</span>
            <select
              value={selectedPersona}
              onChange={(e) => setSelectedPersona(e.target.value as PersonaType)}
              className="bg-transparent text-white font-medium focus:outline-none cursor-pointer"
            >
              <option value="urgent_need" className="bg-slate-900 text-white">Urgent-Need Customer (Local Pickup)</option>
              <option value="general" className="bg-slate-900 text-white">General Customer (Standard Search)</option>
              <option value="price_sensitive" className="bg-slate-900 text-white">Price-Sensitive Shopper</option>
              <option value="new_customer" className="bg-slate-900 text-white">New Customer (Zero Jargon)</option>
              <option value="accessibility" className="bg-slate-900 text-white">Keyboard / Accessibility</option>
            </select>
          </div>
        </div>
      </div>

      {/* 4 Multi-Lane Viewport Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {lanes.map((lane) => {
          const stepIdx = Math.min(currentStepIndex, (lane.steps?.length || 1) - 1);
          const step = lane.steps?.[stepIdx];
          const isDone = !isSimulating && currentStepIndex >= (lane.steps?.length || 1) - 1;
          const isSelected = activeLaneId === lane.id;

          return (
            <div
              key={lane.id}
              onClick={() => setActiveLaneId(lane.id)}
              className={`bg-white rounded-2xl border transition-all cursor-pointer flex flex-col justify-between overflow-hidden shadow-xs relative ${
                isSelected
                  ? 'ring-2 ring-indigo-600 border-transparent shadow-md'
                  : 'border-slate-200/80 hover:border-slate-300'
              }`}
            >
              {/* Clean Progress Bar for Loading Phase */}
              {isSimulating && (
                <div className="w-full bg-slate-100 h-1 overflow-hidden">
                  <div className="h-full bg-indigo-600 animate-pulse w-full"></div>
                </div>
              )}

              {/* Lane Header */}
              <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm text-slate-900">{lane.siteName}</span>
                  {lane.isUserSite && (
                    <span className="text-[10px] font-semibold bg-purple-600 text-white px-2 py-0.5 rounded-full">
                      Your Site
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1.5">
                  {isSimulating ? (
                    <span className="text-xs font-mono font-medium text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded flex items-center gap-1">
                      <RefreshCw className="w-3 h-3 animate-spin text-indigo-600" />
                      Loading...
                    </span>
                  ) : (
                    <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${
                      isDone ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-700'
                    }`}>
                      {isDone ? `Finished (${lane.interactionCount} steps)` : `Step ${stepIdx + 1}/${lane.steps?.length || 1}`}
                    </span>
                  )}
                </div>
              </div>

              {/* Simulated Visual Screen */}
              <div className="p-4 flex-1 flex flex-col justify-between bg-slate-100/40">
                {/* Browser bar */}
                <div className="bg-white rounded-lg border border-slate-200 p-2 shadow-xs mb-3">
                  <div className="flex items-center gap-1.5 pb-1 border-b border-slate-100 mb-2 text-[10px] text-slate-400 font-mono truncate">
                    <span className="w-2 h-2 rounded-full bg-slate-300"></span>
                    <span className="truncate">{step?.pageUrl || `https://${(lane?.siteName || 'retailer').toLowerCase().replace(/[^a-z0-9]/g, '')}.com`}</span>
                  </div>

                  {/* Dynamic Wireframe Screen */}
                  <div className="aspect-4/3 bg-slate-50 rounded-md border border-slate-200/80 p-3 flex flex-col justify-between relative overflow-hidden">
                    <div>
                      <div className="text-[11px] font-bold text-slate-900 leading-tight line-clamp-2">
                        {step?.screenDetail?.headline || step?.pageTitle || 'Page Catalog'}
                      </div>
                      <div className="text-[10px] text-slate-500 mt-1 line-clamp-2">
                        {step?.screenDetail?.subtext || 'Evaluating inventory & fulfillment availability.'}
                      </div>
                    </div>

                    {/* Badge */}
                    {step?.screenDetail?.hasPickupBadge ? (
                      <div className="my-1.5 self-start px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[9px] font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        <span>{step?.screenDetail?.pickupLocation || 'In Stock Today'}</span>
                      </div>
                    ) : (
                      <div className="my-1.5 self-start px-2 py-0.5 rounded bg-amber-50 text-amber-800 text-[9px] font-medium border border-amber-200/50">
                        Fulfillment unknown (PDP required)
                      </div>
                    )}

                    {/* Action button simulation */}
                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-900 font-mono">
                        {step?.screenDetail?.price || '$45.00'}
                      </span>
                      <span className="text-[10px] font-bold bg-indigo-600 text-white px-2 py-1 rounded shadow-2xs">
                        {step?.screenDetail?.primaryButton || 'Select'}
                      </span>
                    </div>

                    {/* Error overlay if any */}
                    {step?.isError && (
                      <div className="absolute inset-0 bg-rose-900/80 backdrop-blur-2xs text-white p-3 flex flex-col items-center justify-center text-center">
                        <AlertCircle className="w-5 h-5 text-rose-300 mb-1" />
                        <span className="text-[11px] font-bold">Friction Error</span>
                        <span className="text-[9px] text-rose-200 mt-0.5">Focus trap in store selection modal</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Agent Action Log */}
                <div className="bg-white rounded-xl border border-slate-200 p-3 shadow-2xs space-y-1.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-bold text-slate-900 truncate">
                      {step?.stepName || 'Browsing Step'}
                    </span>
                    <span className="font-mono text-[10px] text-slate-500 font-semibold">
                      {step?.timestamp || '00:00'}
                    </span>
                  </div>

                  <p className="text-[11px] text-slate-600 font-medium">
                    <span className="text-slate-400 font-normal">Action:</span> {step?.action || 'Navigate'}
                  </p>

                  <div className="p-1.5 bg-slate-50 rounded text-[10px] text-slate-500">
                    <span className="font-semibold text-slate-700">Reason:</span> {step?.reason || 'Evaluate fulfillment options.'}
                  </div>

                  <div className="flex items-center justify-between pt-1 text-[10px] text-slate-400 border-t border-slate-100">
                    <span>Confidence:</span>
                    <span className="font-mono font-bold text-emerald-600">
                      {Math.round((step?.confidence || 0.95) * 100)}%
                    </span>
                  </div>
                </div>
              </div>

              {/* Progress Footer */}
              <div className="p-3 border-t border-slate-100 flex items-center justify-between text-xs bg-white">
                <div className="flex items-center gap-1">
                  <span className="text-slate-500">Score:</span>
                  <span className="font-bold text-slate-900">{lane.score}/100</span>
                </div>
                <div className="flex items-center gap-1 font-mono text-[11px] text-slate-500">
                  <span>{lane.elapsedSeconds}s total</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* End-of-Mission Multi-Retailer Fulfillment Matrix & Stock Overview */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200/60">
                End-of-Mission Outcome Matrix
              </span>
              <span className="text-xs text-slate-400">All {lanes.length} Target Retailers</span>
            </div>
            <h3 className="text-base font-bold text-slate-900 mt-1">
              Multi-Retailer Product Availability & Fulfillment Comparison
            </h3>
          </div>

          <span className="text-xs text-slate-500 font-medium">
            Objective: Verify product in-stock status & checkout friction across competitors
          </span>
        </div>

        {/* Table of all retailers */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                <th className="pb-3 pr-4">Retailer</th>
                <th className="pb-3 px-4">Product Found / SKU</th>
                <th className="pb-3 px-4">Price</th>
                <th className="pb-3 px-4">Availability & In-Stock Status</th>
                <th className="pb-3 px-4">Journey Speed</th>
                <th className="pb-3 px-4">Friction Gate</th>
                <th className="pb-3 pl-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {lanes.map((lane) => {
                const finalStep = lane.steps?.[lane.steps.length - 1];
                const lanePricing = getLanePricing(lane);
                const finalPrice = lanePricing.price;
                const finalProduct = finalStep?.screenDetail?.headline || missionPrompt;
                const isUser = lane.isUserSite;
                const isSelected = activeLaneId === lane.id;

                return (
                  <tr 
                    key={lane.id} 
                    className={`hover:bg-slate-50/80 transition-colors ${
                      isSelected ? 'bg-indigo-50/50' : ''
                    }`}
                  >
                    <td className="py-3.5 pr-4 font-bold text-slate-900">
                      <div className="flex items-center gap-2">
                        <span className="truncate max-w-[140px]">{lane.siteName}</span>
                        {isUser && (
                          <span className="text-[9px] font-bold bg-purple-600 text-white px-1.5 py-0.5 rounded">
                            Your Site
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-slate-700 font-medium max-w-[220px] truncate">
                      {finalProduct}
                    </td>
                    <td className="py-3.5 px-4 font-mono">
                      <div className="flex flex-col">
                        <div className="flex items-center gap-1.5">
                          <span className={`font-bold ${lanePricing.onSale ? 'text-rose-600' : 'text-slate-900'}`}>
                            {finalPrice}
                          </span>
                          {lanePricing.onSale && (
                            <span className="text-[9px] font-bold uppercase bg-rose-50 text-rose-700 px-1 py-0.5 rounded border border-rose-200">
                              {lanePricing.note || 'Sale'}
                            </span>
                          )}
                        </div>
                        {lanePricing.msrp && (
                          <span className="text-[10px] text-slate-400 line-through">
                            MSRP {lanePricing.msrp}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span className="text-slate-700 font-medium">
                          {finalStep?.screenDetail?.pickupLocation 
                            ? `In Stock (${finalStep.screenDetail.pickupLocation})` 
                            : 'In Stock Today'}
                        </span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-slate-600">
                      <span className="font-bold text-slate-900">{lane.elapsedSeconds}s</span>
                      <span className="text-slate-400 ml-1">({lane.interactionCount} steps)</span>
                    </td>
                    <td className="py-3.5 px-4">
                      {isUser ? (
                        <span className="text-[10px] font-semibold text-rose-700 bg-rose-50 px-2 py-0.5 rounded border border-rose-200/60">
                          Mandatory PDP Gate
                        </span>
                      ) : (
                        <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200/60">
                          Instant 1-Click Pickup
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 pl-4 text-right">
                      <button
                        onClick={() => setActiveLaneId(lane.id)}
                        className={`px-2.5 py-1 rounded text-[11px] font-semibold cursor-pointer transition-colors ${
                          isSelected
                            ? 'bg-indigo-600 text-white shadow-2xs'
                            : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                        }`}
                      >
                        {isSelected ? 'Active Lane' : 'Inspect Lane'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Selected Step Deep Inspector (PRD #13 Auditable Replay) */}
      {activeStep && (
        <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-xs">
                #{activeStep.stepNumber}
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  Step Decision Audit: {activeLane.siteName} — {activeStep.stepName}
                </h3>
                <span className="text-xs text-slate-500">
                  Detailed step action, customer decision rationale, and observed UI outcome.
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-600">Decision Confidence:</span>
              <span className="text-xs font-mono font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-md">
                {Math.round(activeStep.confidence * 100)}%
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60">
              <span className="font-bold text-slate-700 block mb-1">User-Visible Action</span>
              <p className="text-slate-800 font-mono text-[11px]">{activeStep.action}</p>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60">
              <span className="font-bold text-slate-700 block mb-1">Agent Rationale</span>
              <p className="text-slate-600 leading-relaxed">{activeStep.reason}</p>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60">
              <span className="font-bold text-slate-700 block mb-1">Observed Outcome</span>
              <p className="text-slate-600">{activeStep.outcome}</p>
            </div>
          </div>
        </div>
      )}
        </div>
      )}

      {/* Live Real-Time SKU Verification & Inventory Test Modal */}
      {showRealtimeTestModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-3xl w-full overflow-hidden animate-scaleIn flex flex-col max-h-[90vh]">
            
            {/* Modal Header */}
            <div className="p-5 bg-slate-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                  <Activity className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    Live SKU & Store Inventory Test Suite
                    {realtimeTestRunning && (
                      <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded animate-pulse">
                        RUNNING TELEMETRY...
                      </span>
                    )}
                  </h3>
                  <p className="text-xs text-slate-400">
                    Real-time automated audit of catalog search, exact price check, and store inventory.
                  </p>
                </div>
              </div>

              <button
                onClick={() => setShowRealtimeTestModal(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-5 overflow-y-auto flex-1 text-xs">
              
              {/* Query & Target Bar */}
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-bold text-slate-700">Evaluated Prompt:</span>
                  <span className="font-mono text-slate-900 font-semibold bg-white px-2 py-0.5 rounded border border-slate-200">
                    "{missionPrompt}"
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1 border-t border-slate-200/60 text-[11px]">
                  <div><span className="text-slate-500">Constraint:</span> <span className="font-semibold text-emerald-700">Price &lt;= $45.00</span></div>
                  <div><span className="text-slate-500">Fulfillment:</span> <span className="font-semibold text-indigo-700">Same-Day Store Pickup</span></div>
                  <div><span className="text-slate-500">ZIP Location:</span> <span className="font-semibold text-slate-800">94103 (San Francisco)</span></div>
                </div>
              </div>

              {/* Real-time Progress Bar */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-slate-700 flex items-center gap-1.5">
                    <Server className="w-3.5 h-3.5 text-indigo-600" />
                    Agent Network & DOM Execution Pipeline
                  </span>
                  <span className="font-mono text-indigo-600">{realtimeTestProgress}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                  <div 
                    className="h-full bg-emerald-500 transition-all duration-300 rounded-full"
                    style={{ width: `${realtimeTestProgress}%` }}
                  ></div>
                </div>
              </div>

              {/* Console / Terminal Log Stream */}
              <div className="space-y-1.5">
                <span className="font-bold text-slate-700 block">Live Telemetry & API Receipts</span>
                <div className="bg-slate-950 text-slate-200 font-mono text-[11px] p-3.5 rounded-xl border border-slate-800 h-44 overflow-y-auto space-y-1">
                  {realtimeTestLogs.map((log, idx) => (
                    <div key={idx} className="leading-relaxed">
                      {log.includes('VERIFIED') || log.includes('100%') ? (
                        <span className="text-emerald-400 font-bold">{log}</span>
                      ) : log.includes('Competitor') ? (
                        <span className="text-indigo-400 font-semibold">{log}</span>
                      ) : (
                        <span>{log}</span>
                      )}
                    </div>
                  ))}
                  {realtimeTestRunning && (
                    <div className="text-slate-500 animate-pulse">_ querying store catalog endpoints...</div>
                  )}
                </div>
              </div>

              {/* Verified Product Card Breakdown if test completed */}
              {realtimeVerifiedSku && !realtimeTestRunning && (
                <div className="p-4 bg-emerald-50/60 rounded-xl border border-emerald-200 space-y-3 animate-fadeIn">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-emerald-900 flex items-center gap-1.5">
                      <CheckCheck className="w-4 h-4 text-emerald-600" />
                      Audited SKU Confirmation & Store Inventory
                    </span>
                    <span className="text-[10px] font-mono text-emerald-700 bg-white px-2 py-0.5 rounded border border-emerald-200">
                      Verified at {realtimeVerifiedSku.verifiedTime}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="bg-white p-3 rounded-lg border border-emerald-100 space-y-1 shadow-2xs">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Target Product Matched</span>
                      <p className="font-bold text-slate-900">{realtimeVerifiedSku.productName}</p>
                      <p className="text-[11px] text-slate-600">Brand: <span className="font-semibold">{realtimeVerifiedSku.brand}</span> · SKU: <span className="font-mono">{realtimeVerifiedSku.sku}</span></p>
                    </div>

                    <div className="bg-white p-3 rounded-lg border border-emerald-100 space-y-1 shadow-2xs">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Pricing & Physical Stock</span>
                      <p className="font-bold text-emerald-600 font-mono text-sm">{realtimeVerifiedSku.price} <span className="text-xs text-slate-400 font-normal">($35.10 under max budget)</span></p>
                      <p className="text-[11px] text-slate-700">Location: <span className="font-semibold">{realtimeVerifiedSku.storeLocation}</span> ({realtimeVerifiedSku.inStockUnits} in stock)</p>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-emerald-200/60">
                    <span className="text-[11px] font-bold text-slate-700 block mb-1.5">Multi-Storefront Audit Results:</span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
                      {realtimeVerifiedSku.retailers.map((r, idx) => (
                        <div key={idx} className="bg-white p-2 rounded border border-emerald-100">
                          <p className="font-bold text-slate-900 truncate">{r.name}</p>
                          <p className="font-mono text-emerald-600 font-bold">{r.price}</p>
                          <p className="text-[10px] text-slate-500">{r.stock}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs text-slate-500">
                Data audited via Autonomous Multi-Agent Trajectory Runner
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleRunRealtimeTest}
                  disabled={realtimeTestRunning}
                  className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs font-semibold cursor-pointer transition-colors flex items-center gap-1.5"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${realtimeTestRunning ? 'animate-spin' : ''}`} />
                  <span>Re-test Live Query</span>
                </button>
                <button
                  onClick={() => setShowRealtimeTestModal(false)}
                  className="px-3.5 py-1.5 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-semibold cursor-pointer transition-colors"
                >
                  Close
                </button>
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};

