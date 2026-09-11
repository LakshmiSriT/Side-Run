export type NavigationTab = 
  | 'overview'
  | 'arena'
  | 'benchmarks'
  | 'change_radar'
  | 'journey_library'
  | 'customer_signals'
  | 'mission_lab'
  | 'insights'
  | 'reports'
  | 'ask_market'
  | 'how_it_works'
  | 'missions'
  | 'settings'
  | 'integrations'
  | 'team'
  | 'help';

export type DeviceType = 'desktop' | 'mobile' | 'tablet';

export type PersonaType = 
  | 'general'
  | 'new_customer'
  | 'price_sensitive'
  | 'urgent_need'
  | 'expert'
  | 'accessibility';

export type FeedbackSourceType = 
  | 'google_reviews'
  | 'app_store'
  | 'nps_surveys'
  | 'support_tickets'
  | 'chat_transcripts'
  | 'social'
  | 'csv_upload';

export type TestabilityClassification = 
  | 'digitally_testable'
  | 'partially_testable'
  | 'operational'
  | 'product_quality'
  | 'pricing_policy'
  | 'spam';

export type ReproductionStatus = 
  | 'reproduced'
  | 'partially_reproduced'
  | 'not_reproduced'
  | 'unable_to_validate'
  | 'pending';

export type MissionLabMode = 
  | 'quick_run'
  | 'validate_pain'
  | 'benchmark'
  | 'monitor'
  | 'test_design';

export interface CustomerFeedbackItem {
  id: string;
  themeId: string;
  text: string;
  sentiment: 'negative' | 'neutral' | 'positive';
  rating?: number;
  source: FeedbackSourceType;
  location: string;
  timestamp: string;
  classification: TestabilityClassification;
  author?: string;
}

export interface CustomerPainTheme {
  id: string;
  title: string;
  signalCount: number;
  trendPercentage: number;
  trendDirection: 'up' | 'down' | 'flat';
  locationsAffected: number;
  testability: 'High' | 'Partial' | 'Low' | 'Non-Digital';
  classification: TestabilityClassification;
  painOpportunityScore: number; // 0 - 100
  primaryJourney: string;
  aiSummary: string;
  representativeFeedback: CustomerFeedbackItem[];
  generatedMissionDraft?: {
    goal: string;
    prompt: string;
    successCriteria: string[];
    suggestedMeasurements: string[];
    constraints?: { maxPrice?: number; locationZip?: string };
  };
  reproductionStatus?: ReproductionStatus;
  reproductionConfidence?: number; // e.g. 93
  multiRunResults?: {
    yourSite: { runs: number; successRate: string; medianSteps: number; medianTime: string; deadEnds: string; plpAvailability: string };
    competitorA: { name: string; runs: number; successRate: string; medianSteps: number; medianTime: string; deadEnds: string; plpAvailability: string };
    competitorB?: { name: string; runs: number; successRate: string; medianSteps: number; medianTime: string; deadEnds: string; plpAvailability: string };
    competitorC?: { name: string; runs: number; successRate: string; medianSteps: number; medianTime: string; deadEnds: string; plpAvailability: string };
  };
  observation?: string;
  customerEvidence?: string;
  competitiveEvidence?: string;
  hypothesis?: string;
  recommendedExperiment?: string;
  businessImpact?: string;
}

export interface Mission {
  id: string;
  title: string;
  category: 'Search & Discovery' | 'Availability' | 'Fulfillment' | 'Product Evaluation' | 'Pricing' | 'Cart' | 'Returns' | 'Support';
  prompt: string;
  device: DeviceType;
  persona: PersonaType;
  frequency: 'once' | 'daily' | 'weekly' | 'monthly';
  targetSites: string[];
  lastRun?: string;
  status: 'idle' | 'running' | 'completed' | 'scheduled';
  score?: number;
  isCustom?: boolean;
  triggeredBySignal?: {
    themeId: string;
    themeTitle: string;
    signalsCount: number;
  };
  constraints?: {
    maxPrice?: number;
    fulfillment?: string;
    brand?: string;
    locationZip?: string;
  };
}

export interface StepLog {
  timestamp: string;
  stepNumber: number;
  stepName: string;
  action: string;
  reason: string;
  confidence: number;
  pageUrl: string;
  pageTitle: string;
  outcome: string;
  isError?: boolean;
  screenshotType: 'home' | 'search' | 'plp' | 'pdp' | 'cart' | 'store_modal' | 'checkout';
  screenDetail?: {
    headline: string;
    subtext: string;
    primaryButton: string;
    hasPickupBadge: boolean;
    pickupLocation?: string;
    price: string;
  };
}

export interface CompetitorLane {
  id: string;
  siteName: string;
  logo: string;
  isUserSite: boolean;
  status: 'running' | 'completed' | 'error';
  currentStepIndex: number;
  totalSteps: number;
  interactionCount: number;
  elapsedSeconds: number;
  errorsCount: number;
  success: boolean;
  steps: StepLog[];
  pdpRequired: boolean;
  storeSelectionFirst: boolean;
  score: number;
}

export interface ExperienceGap {
  id: string;
  title: string;
  category: string;
  description: string;
  yourScore: number;
  industryScore: number;
  gap: number;
  customerSignalsCount?: number;
  customerSignalsTrend?: string;
  painThemeId?: string;
  observation: string;
  hypothesis: string;
  recommendation: string;
  evidenceConfidence: 'High' | 'Medium' | 'Low';
  businessImpactConfidence: 'High' | 'Medium' | 'Low' | 'Unknown';
  measurements: {
    yourSite: {
      interactions: number;
      time: string;
      pdpRequired: string;
      storeSelectionFirst: string;
    };
    marketLeader: {
      name: string;
      interactions: number;
      time: string;
      pdpRequired: string;
      storeSelectionFirst: string;
    };
  };
}

export interface ChangeRadarItem {
  id: string;
  competitor: string;
  logo: string;
  title: string;
  summary: string;
  timeAgo: string;
  type: 'major_improvement' | 'minor_improvement' | 'regression' | 'ui_change' | 'performance_change' | 'new_functionality' | 'removed_functionality';
  previousMetric: string;
  currentMetric: string;
  pdpImpact: string;
  category: string;
  isSaved?: boolean;
  isCompetitorTracked?: boolean;
}

export interface CategoryScore {
  name: string;
  yourScore: number;
  industryScore: number;
  top10Score: number;
  gap: number;
}

export interface PersonaScore {
  persona: string;
  score: number;
  industryScore: number;
  description: string;
  keyFriction: string;
}

export interface AIInsightItem {
  id: string;
  title: string;
  summary: string;
  recommendedAction: string;
  evidence: string[];
  feedback?: 'up' | 'down' | null;
  isNew?: boolean;
}

export interface CompanyProfile {
  id: string;
  name: string;
  domain: string;
  vertical: string;
  score: number;
  industryBenchmarkScore: number;
  primaryCompetitors: string[];
  description?: string;
  badgeColor?: string;
  isCustom?: boolean;
}

export interface MarketChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  supportingMeasurements?: { metric: string; value: string }[];
  competitorsInvolved?: string[];
  confidence?: number;
  evidenceLinks?: { title: string; site: string }[];
  recommendation?: string;
}

export type DateRangePreset = 
  | 'today'
  | 'aug_10_16_2024'
  | 'last_7_days'
  | 'last_30_days'
  | 'last_90_days'
  | 'ytd'
  | 'custom';

export interface DateRangeFilter {
  preset: DateRangePreset;
  label: string;
  startDate: string;
  endDate: string;
  comparisonLabel: string;
  daysCount: number;
  isRealTimeLive?: boolean;
}

export type UserRole = 
  | 'super_admin' 
  | 'company_admin' 
  | 'product_manager' 
  | 'analyst' 
  | 'executive_viewer';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  companyId: string;
  companyName: string;
  avatarUrl?: string;
  isRestrictedToCompany?: boolean;
  invitedBy?: string;
  joinedDate?: string;
  lastLogin?: string;
}

export interface CompanyInvite {
  id: string;
  companyId: string;
  companyName: string;
  email: string;
  role: UserRole;
  status: 'pending' | 'active';
  inviteToken: string;
  createdAt: string;
  inviteLink: string;
  isRestrictedToCompany: boolean;
}
