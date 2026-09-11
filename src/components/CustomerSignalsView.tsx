import React, { useState, useMemo } from 'react';
import { 
  MessageSquareWarning, 
  Sparkles, 
  ArrowRight, 
  Filter, 
  Search, 
  MapPin, 
  TrendingUp, 
  TrendingDown, 
  Minus, 
  CheckCircle2, 
  AlertTriangle, 
  Flame, 
  Compass, 
  Layers, 
  HelpCircle, 
  ChevronRight, 
  ShieldCheck, 
  SlidersHorizontal,
  FileSpreadsheet,
  Download,
  Share2,
  ExternalLink,
  MessageCircle,
  Smartphone,
  Star,
  Quote,
  Zap,
  Info,
  Beaker,
  Play,
  FlaskConical,
  Globe,
  RefreshCw
} from 'lucide-react';
import { 
  CompanyProfile, 
  CustomerPainTheme, 
  CustomerFeedbackItem, 
  TestabilityClassification, 
  FeedbackSourceType,
  DateRangeFilter,
  NavigationTab
} from '../types';
import { generateCustomerSignalsForCompany } from '../data/mockData';
import { GoogleReviewsSyncModal } from './GoogleReviewsSyncModal';

interface CustomerSignalsViewProps {
  currentCompany: CompanyProfile;
  dateRange?: DateRangeFilter;
  dataset?: ReturnType<typeof generateCustomerSignalsForCompany>;
  onOpenMissionLab: (theme: CustomerPainTheme) => void;
  onLaunchMissionWithPrompt: (prompt: string, title: string, category: any) => void;
  onOpenExperiment?: () => void;
  onNavigate?: (tab: NavigationTab) => void;
}

export const CustomerSignalsView: React.FC<CustomerSignalsViewProps> = ({
  currentCompany,
  dateRange,
  dataset: propDataset,
  onOpenMissionLab,
  onLaunchMissionWithPrompt,
  onOpenExperiment,
  onNavigate
}) => {
  const [selectedSource, setSelectedSource] = useState<string>('all');
  const [selectedClassification, setSelectedClassification] = useState<string>('all');
  const [selectedLocation, setSelectedLocation] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedThemeId, setSelectedThemeId] = useState<string | null>(null);
  
  // Google Reviews Live Ingestion State
  const [showGoogleModal, setShowGoogleModal] = useState(false);
  const [injectedGoogleReviews, setInjectedGoogleReviews] = useState<CustomerFeedbackItem[]>([]);
  const [injectedGoogleThemes, setInjectedGoogleThemes] = useState<CustomerPainTheme[]>([]);
  const [googleSyncMeta, setGoogleSyncMeta] = useState<{
    summary: string;
    groundingSources: { title: string; url: string }[];
    averageRating: number;
    totalReviewsScanned: number;
    syncedAt: string;
  } | null>(null);

  // Base dataset for current company
  const baseDataset = useMemo(() => {
    return propDataset || generateCustomerSignalsForCompany(currentCompany);
  }, [currentCompany, propDataset]);

  // Combined dataset incorporating newly ingested Google Grounded signals
  const dataset = useMemo(() => {
    if (injectedGoogleThemes.length === 0 && injectedGoogleReviews.length === 0) {
      return baseDataset;
    }
    return {
      ...baseDataset,
      summary: {
        ...baseDataset.summary,
        totalFeedbackItems: baseDataset.summary.totalFeedbackItems + (googleSyncMeta?.totalReviewsScanned || injectedGoogleReviews.length),
        majorThemesCount: baseDataset.summary.majorThemesCount + injectedGoogleThemes.length,
        digitallyTestablePercentage: 94
      },
      themes: [...injectedGoogleThemes, ...baseDataset.themes]
    };
  }, [baseDataset, injectedGoogleThemes, injectedGoogleReviews, googleSyncMeta]);

  const { summary, locations, themes } = dataset;

  // Filtered themes
  const filteredThemes = useMemo(() => {
    return themes.filter((theme) => {
      if (selectedClassification !== 'all' && theme.classification !== selectedClassification) {
        return false;
      }
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const matchTitle = theme.title.toLowerCase().includes(q);
        const matchSummary = theme.aiSummary.toLowerCase().includes(q);
        const matchQuotes = theme.representativeFeedback.some(f => f.text.toLowerCase().includes(q));
        if (!matchTitle && !matchSummary && !matchQuotes) return false;
      }
      return true;
    });
  }, [themes, selectedClassification, searchQuery]);

  const activeTheme = useMemo(() => {
    if (selectedThemeId) {
      return themes.find(t => t.id === selectedThemeId) || filteredThemes[0] || themes[0];
    }
    return filteredThemes[0] || themes[0];
  }, [themes, filteredThemes, selectedThemeId]);

  const handleGoogleIngestComplete = (
    newReviews: CustomerFeedbackItem[],
    newThemes: CustomerPainTheme[],
    meta?: any
  ) => {
    setInjectedGoogleReviews(prev => [...newReviews, ...prev]);
    setInjectedGoogleThemes(prev => [...newThemes, ...prev]);
    if (meta) {
      setGoogleSyncMeta({
        ...meta,
        syncedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });
    }
    if (newThemes.length > 0) {
      setSelectedThemeId(newThemes[0].id);
    }
  };

  const getSourceIcon = (src: FeedbackSourceType) => {
    switch (src) {
      case 'google_reviews':
        return <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />;
      case 'app_store':
        return <Smartphone className="w-3.5 h-3.5 text-sky-500" />;
      case 'support_tickets':
        return <MessageCircle className="w-3.5 h-3.5 text-rose-500" />;
      case 'nps_surveys':
        return <Flame className="w-3.5 h-3.5 text-purple-500" />;
      default:
        return <Quote className="w-3.5 h-3.5 text-indigo-500" />;
    }
  };

  const getSourceLabel = (src: FeedbackSourceType) => {
    switch (src) {
      case 'google_reviews': return 'Google Reviews';
      case 'app_store': return 'App Store';
      case 'support_tickets': return 'Support Tickets';
      case 'nps_surveys': return 'NPS / CSAT';
      case 'social': return 'Social / Reddit';
      default: return 'Feedback Ingestion';
    }
  };

  const getTestabilityBadge = (testability: string, classification: TestabilityClassification) => {
    switch (classification) {
      case 'digitally_testable':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
            Digitally Testable (High)
          </span>
        );
      case 'partially_testable':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
            <AlertTriangle className="w-3 h-3 text-amber-600" />
            Partially Testable
          </span>
        );
      case 'operational':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
            <MapPin className="w-3 h-3 text-slate-500" />
            Operational / In-Store
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
            Non-Digital / Physical
          </span>
        );
    }
  };

  return (
    <div id="customer-signals-view" className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-6 shadow-xs relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-rose-500/5 via-indigo-500/5 to-purple-500/5 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center">
                <MessageSquareWarning className="w-4 h-4" />
              </div>
              <span className="text-xs font-bold text-rose-600 tracking-wider uppercase">
                Customer Signals · Voice-to-Mission
              </span>
              {dateRange && (
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 ${
                  dateRange.isRealTimeLive || dateRange.preset === 'today'
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-slate-100 text-slate-700'
                }`}>
                  {dateRange.isRealTimeLive && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>}
                  <span>{dateRange.label}</span>
                </span>
              )}
            </div>

            <h1 className="text-2xl font-black text-slate-900 tracking-tight">
              Customer Pain & Voice-to-Mission Intelligence
            </h1>
            <p className="text-sm text-slate-600 mt-1 max-w-3xl leading-relaxed">
              SideRun ingests customer reviews, chat tickets, and survey feedback for <strong className="text-slate-900">{currentCompany.name}</strong> during <strong className="text-slate-900">{dateRange?.label || 'the selected period'}</strong>, synthesizes recurring pain themes, classifies digital testability, and autonomously converts complaints into competitive test missions.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {/* Connect Google Reviews Button */}
            <button
              onClick={() => setShowGoogleModal(true)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-900 border border-slate-300 text-xs font-bold shadow-xs transition-all cursor-pointer hover:border-indigo-400"
            >
              <Globe className="w-4 h-4 text-indigo-600" />
              <span>Connect Google Results & Reviews</span>
              {googleSyncMeta && (
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
              )}
            </button>

            <button
              onClick={() => onOpenMissionLab(activeTheme || themes[0])}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-indigo-600 hover:from-rose-500 hover:to-indigo-500 text-white text-xs font-bold shadow-md shadow-rose-900/20 transition-all cursor-pointer hover:scale-[1.02]"
            >
              <Zap className="w-4 h-4 text-amber-300" />
              <span>Validate Top Pain in Mission Lab</span>
            </button>
          </div>
        </div>

        {/* Live Google Search Grounded Connection Banner */}
        {googleSyncMeta && (
          <div className="mt-5 p-3.5 bg-indigo-950 text-white rounded-xl border border-indigo-800/80 flex flex-wrap items-center justify-between gap-3 text-xs animate-fadeIn">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-white">Live Google Search Grounding Active</span>
                  <span className="text-[10px] bg-indigo-800 text-indigo-200 px-2 py-0.2 rounded font-mono">
                    Synced {googleSyncMeta.syncedAt}
                  </span>
                </div>
                <p className="text-[11px] text-slate-300 mt-0.5 line-clamp-1">
                  {googleSyncMeta.summary}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowGoogleModal(true)}
                className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[11px] font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <RefreshCw className="w-3 h-3 text-indigo-300" />
                <span>Re-scan Grounded Reviews</span>
              </button>
            </div>
          </div>
        )}

        {/* Signals-to-Action Closed-Loop Pipeline Stepper */}
        <div className="mt-5 pt-5 border-t border-slate-100 bg-slate-50/80 -mx-6 -mb-6 p-6 rounded-b-2xl">
          <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-3">
            <span className="uppercase tracking-wider text-[11px] text-slate-500 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
              Autonomous Closed-Loop Pipeline
            </span>
            <span className="text-[11px] text-indigo-600 font-semibold">Signal → Arena Mission → Gap Analysis → A/B Experiment</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-2xs space-y-1">
              <div className="flex items-center gap-2 text-indigo-600 font-bold">
                <span className="w-5 h-5 rounded-full bg-indigo-50 text-[11px] flex items-center justify-center border border-indigo-200">1</span>
                <span>1. Signal Ingested</span>
              </div>
              <p className="text-[11px] text-slate-500">{summary.totalFeedbackItems.toLocaleString()} reviews & support tickets analyzed with NLP</p>
            </div>

            <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-2xs space-y-1">
              <div className="flex items-center gap-2 text-purple-600 font-bold">
                <span className="w-5 h-5 rounded-full bg-purple-50 text-[11px] flex items-center justify-center border border-purple-200">2</span>
                <span>2. Arena Benchmark</span>
              </div>
              <p className="text-[11px] text-slate-500">Autonomous shoppers simulate the exact user friction</p>
            </div>

            <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-2xs space-y-1">
              <div className="flex items-center gap-2 text-rose-600 font-bold">
                <span className="w-5 h-5 rounded-full bg-rose-50 text-[11px] flex items-center justify-center border border-rose-200">3</span>
                <span>3. Gap Measured</span>
              </div>
              <p className="text-[11px] text-slate-500">Speed deficit & step-level drop-off isolated</p>
            </div>

            <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-2xs space-y-1">
              <div className="flex items-center gap-2 text-emerald-600 font-bold">
                <span className="w-5 h-5 rounded-full bg-emerald-50 text-[11px] flex items-center justify-center border border-emerald-200">4</span>
                <span>4. A/B Spec Deployed</span>
              </div>
              <p className="text-[11px] text-slate-500">Ready-to-deploy code spec generated for engineering</p>
            </div>
          </div>
        </div>

        {/* 4 Ingestion KPI Highlights */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6 pt-6 border-t border-slate-100">
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/60">
            <span className="text-[11px] font-medium text-slate-500 block">Feedback Ingested</span>
            <div className="flex items-baseline gap-1.5 mt-1">
              <span className="text-2xl font-extrabold text-slate-900">{summary.totalFeedbackItems.toLocaleString()}</span>
              <span className="text-xs font-semibold text-slate-400">signals</span>
            </div>
            <span className="text-[10px] text-slate-400 mt-0.5 block">Across 6 real-time channels</span>
          </div>

          <div className="p-3.5 rounded-xl bg-rose-50/70 border border-rose-200/70">
            <span className="text-[11px] font-medium text-rose-700 block">Negative Pain Signals</span>
            <div className="flex items-baseline gap-1.5 mt-1">
              <span className="text-2xl font-extrabold text-rose-900">{summary.negativeSignalsCount}</span>
              <span className="text-xs font-bold text-rose-600">↑ {summary.negativeTrendPercentage}%</span>
            </div>
            <span className="text-[10px] text-rose-600 mt-0.5 block">vs previous 30-day window</span>
          </div>

          <div className="p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-200/70">
            <span className="text-[11px] font-medium text-indigo-700 block">Identified Themes</span>
            <div className="flex items-baseline gap-1.5 mt-1">
              <span className="text-2xl font-extrabold text-indigo-900">{summary.majorThemesCount}</span>
              <span className="text-xs font-semibold text-indigo-600">clusters</span>
            </div>
            <span className="text-[10px] text-indigo-600 mt-0.5 block">{summary.missionsGeneratedCount} missions generated</span>
          </div>

          <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200/70">
            <span className="text-[11px] font-medium text-emerald-700 block">Digitally Testable</span>
            <div className="flex items-baseline gap-1.5 mt-1">
              <span className="text-2xl font-extrabold text-emerald-900">{summary.digitallyTestablePercentage}%</span>
              <span className="text-xs font-bold text-emerald-700">Autonomous</span>
            </div>
            <span className="text-[10px] text-emerald-600 mt-0.5 block">Direct UI / journey reproduction</span>
          </div>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-white rounded-xl border border-slate-200/80 p-4 shadow-xs flex flex-wrap items-center justify-between gap-3">
        {/* Search */}
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search customer complaints, items (e.g. night cream, drill), or locations..."
            className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
          />
        </div>

        {/* Classification Filter */}
        <div className="flex items-center gap-1.5 overflow-x-auto">
          {[
            { id: 'all', label: 'All Themes' },
            { id: 'digitally_testable', label: 'Digitally Testable' },
            { id: 'partially_testable', label: 'Partially Testable' },
            { id: 'operational', label: 'Operational / In-Store' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedClassification(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                selectedClassification === tab.id
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Location Dropdown */}
        <div className="flex items-center gap-2">
          <MapPin className="w-3.5 h-3.5 text-slate-400" />
          <select
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            className="text-xs bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-700 font-medium focus:outline-none"
          >
            <option value="all">All Locations (142 stores)</option>
            {locations.map(loc => (
              <option key={loc.id} value={loc.id}>{loc.name} ({loc.signalsCount} signals)</option>
            ))}
          </select>
        </div>
      </div>

      {/* Main 2-Column Layout: Left Themes List | Right Active Theme Deep Dive */}
      <div className="grid grid-cols-12 gap-6">
        {/* Left Column: Theme Cards */}
        <div className="col-span-12 lg:col-span-5 space-y-3">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Customer Pain Themes ({filteredThemes.length})
            </h3>
            <span className="text-[11px] text-slate-400 font-medium">Sorted by Pain Opportunity Score</span>
          </div>

          {filteredThemes.map((theme) => {
            const isSelected = activeTheme?.id === theme.id;
            return (
              <div
                key={theme.id}
                id={`theme-card-${theme.id}`}
                onClick={() => setSelectedThemeId(theme.id)}
                className={`p-4 rounded-xl border transition-all cursor-pointer relative ${
                  isSelected
                    ? 'bg-white border-indigo-600 shadow-md ring-2 ring-indigo-500/20'
                    : 'bg-white border-slate-200/80 hover:border-slate-300 hover:shadow-xs'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-black px-2 py-0.5 rounded-md ${
                      theme.painOpportunityScore >= 80
                        ? 'bg-rose-100 text-rose-800'
                        : theme.painOpportunityScore >= 50
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-slate-100 text-slate-700'
                    }`}>
                      Score: {theme.painOpportunityScore}/100
                    </span>
                    {getTestabilityBadge(theme.testability, theme.classification)}
                  </div>

                  <div className="flex items-center gap-1 text-xs font-bold text-slate-800">
                    <span>{theme.signalCount}</span>
                    <span className={`text-[10px] ${
                      theme.trendDirection === 'up' ? 'text-rose-600' : theme.trendDirection === 'down' ? 'text-emerald-600' : 'text-slate-400'
                    }`}>
                      {theme.trendDirection === 'up' ? '↑' : theme.trendDirection === 'down' ? '↓' : '→'} {theme.trendPercentage}%
                    </span>
                  </div>
                </div>

                <h4 className="text-sm font-bold text-slate-900 leading-snug">
                  {theme.title}
                </h4>

                <p className="text-xs text-slate-600 mt-1.5 line-clamp-2 leading-relaxed">
                  {theme.aiSummary}
                </p>

                <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100 text-[11px] text-slate-500">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-slate-400" />
                    {theme.locationsAffected} locations affected
                  </span>
                  <span className="font-semibold text-indigo-600 flex items-center gap-0.5">
                    {theme.representativeFeedback.length} quotes <ChevronRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Column: Selected Theme Detail + Voice-to-Mission Generation */}
        <div className="col-span-12 lg:col-span-7">
          {activeTheme ? (
            <div className="bg-white rounded-2xl border border-slate-200/90 p-6 shadow-xs space-y-6">
              {/* Header */}
              <div>
                <div className="flex items-center justify-between gap-3 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 text-xs font-extrabold rounded-md bg-rose-50 text-rose-700 border border-rose-200">
                      Pain Score: {activeTheme.painOpportunityScore} / 100
                    </span>
                    {getTestabilityBadge(activeTheme.testability, activeTheme.classification)}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onOpenMissionLab(activeTheme)}
                      className="px-3.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold flex items-center gap-1.5 transition-all shadow-xs cursor-pointer"
                    >
                      <Zap className="w-3.5 h-3.5 text-amber-300" />
                      <span>Validate in Mission Lab</span>
                    </button>
                  </div>
                </div>

                <h2 className="text-xl font-black text-slate-900 leading-tight">
                  {activeTheme.title}
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Primary Customer Journey: <strong className="text-slate-800">{activeTheme.primaryJourney}</strong> · Impacting <strong className="text-slate-800">{activeTheme.locationsAffected} stores</strong>
                </p>
              </div>

              {/* AI Summary Card */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70">
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 mb-1">
                  <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                  <span>AI Theme Synthesis</span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  {activeTheme.aiSummary}
                </p>
              </div>

              {/* Generated Mission Draft (Voice-to-Mission) */}
              {activeTheme.generatedMissionDraft && (
                <div className="p-4 rounded-xl bg-gradient-to-br from-indigo-50/80 to-purple-50/50 border border-indigo-200/80 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-md bg-indigo-600 text-white flex items-center justify-center text-xs">
                        <Compass className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-xs font-extrabold text-indigo-950">
                        Voice-to-Mission Auto-Conversion
                      </span>
                    </div>
                    <span className="text-[10px] font-semibold text-indigo-700 bg-indigo-100/80 px-2 py-0.5 rounded-md">
                      Objective-First Protocol
                    </span>
                  </div>

                  <div className="bg-white rounded-lg p-3 border border-indigo-100">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                      Target Mission Prompt
                    </span>
                    <p className="text-xs font-semibold text-slate-900 mt-0.5">
                      "{activeTheme.generatedMissionDraft.prompt}"
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="bg-white/80 rounded-lg p-2.5 border border-indigo-100">
                      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
                        Success Criteria
                      </span>
                      <ul className="text-[11px] text-slate-700 space-y-1">
                        {activeTheme.generatedMissionDraft.successCriteria.map((c, i) => (
                          <li key={i} className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                            <span>{c}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-white/80 rounded-lg p-2.5 border border-indigo-100">
                      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
                        Measurements Evaluated
                      </span>
                      <ul className="text-[11px] text-slate-700 space-y-1">
                        {activeTheme.generatedMissionDraft.suggestedMeasurements.map((m, i) => (
                          <li key={i} className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
                            <span>{m}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-indigo-100/80">
                    <span className="text-[11px] text-slate-500 font-medium">
                      Immediate Action Triggers:
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onOpenMissionLab(activeTheme)}
                        className="px-3 py-1.5 rounded-lg bg-white hover:bg-slate-50 text-indigo-700 border border-indigo-200 text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors shadow-2xs"
                        title="Simulate interactive fix in Mission Lab"
                      >
                        <FlaskConical className="w-3.5 h-3.5 text-purple-600" />
                        <span>Simulate Fix in Lab</span>
                      </button>

                      {onOpenExperiment && (
                        <button
                          onClick={onOpenExperiment}
                          className="px-3 py-1.5 rounded-lg bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors shadow-2xs"
                          title="Generate code-ready A/B test"
                        >
                          <Beaker className="w-3.5 h-3.5 text-indigo-600" />
                          <span>Generate A/B Spec</span>
                        </button>
                      )}

                      <button
                        onClick={() => onLaunchMissionWithPrompt(
                          activeTheme.generatedMissionDraft!.prompt,
                          activeTheme.title,
                          'Availability'
                        )}
                        className="px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors shadow-xs"
                      >
                        <Play className="w-3.5 h-3.5 fill-white" />
                        <span>Investigate in Arena</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Representative Customer Feedback Items */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                    <Quote className="w-3.5 h-3.5 text-slate-400" />
                    Representative Customer Voices ({activeTheme.representativeFeedback.length})
                  </h3>
                  <span className="text-[11px] text-slate-400">Verbatim feedback ingested</span>
                </div>

                <div className="space-y-2.5">
                  {activeTheme.representativeFeedback.map((item) => (
                    <div
                      key={item.id}
                      className="p-3.5 rounded-xl bg-slate-50/90 border border-slate-200/80 hover:border-slate-300 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <div className="flex items-center gap-2">
                          <span className="flex items-center gap-1 text-[11px] font-semibold text-slate-700 bg-white px-2 py-0.5 rounded-md border border-slate-200">
                            {getSourceIcon(item.source)}
                            {getSourceLabel(item.source)}
                          </span>
                          <span className="text-[11px] text-slate-500 flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-slate-400" />
                            {item.location}
                          </span>
                        </div>
                        <span className="text-[10px] font-medium text-slate-400">
                          {item.timestamp}
                        </span>
                      </div>

                      <p className="text-xs text-slate-800 leading-relaxed italic font-normal">
                        "{item.text}"
                      </p>

                      {item.author && (
                        <div className="mt-2 text-[10px] font-medium text-slate-400">
                          — {item.author}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-400">
              Select a pain theme on the left to view evidence and voice-to-mission draft.
            </div>
          )}
        </div>
      </div>

      {/* Google Reviews Sync Modal */}
      <GoogleReviewsSyncModal
        isOpen={showGoogleModal}
        onClose={() => setShowGoogleModal(false)}
        currentCompany={currentCompany}
        onIngestComplete={handleGoogleIngestComplete}
        onLaunchMissionWithPrompt={onLaunchMissionWithPrompt}
      />
    </div>
  );
};
