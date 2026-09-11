import { 
  DateRangeFilter, 
  DateRangePreset, 
  CompanyProfile, 
  CategoryScore, 
  ExperienceGap, 
  ChangeRadarItem, 
  AIInsightItem, 
  PersonaScore,
  CustomerPainTheme,
  CustomerFeedbackItem
} from '../types';
import { generateCustomerSignalsForCompany, getCompanyMissionConfig } from './mockData';

export const DATE_PRESETS: { id: DateRangePreset; label: string; startDate: string; endDate: string; comparisonLabel: string; daysCount: number; isRealTimeLive?: boolean }[] = [
  {
    id: 'today',
    label: 'Today · Live Real-Time',
    startDate: '2026-08-22',
    endDate: '2026-08-22',
    comparisonLabel: 'vs yesterday',
    daysCount: 1,
    isRealTimeLive: true
  },
  {
    id: 'last_7_days',
    label: 'Last 7 Days (Aug 16 – Aug 22, 2026)',
    startDate: '2026-08-16',
    endDate: '2026-08-22',
    comparisonLabel: 'vs previous 7 days',
    daysCount: 7,
    isRealTimeLive: false
  },
  {
    id: 'aug_10_16_2024',
    label: 'Aug 10 – Aug 16, 2024 (Baseline)',
    startDate: '2024-08-10',
    endDate: '2024-08-16',
    comparisonLabel: 'vs prior benchmark week',
    daysCount: 7,
    isRealTimeLive: false
  },
  {
    id: 'last_30_days',
    label: 'Last 30 Days (Jul 24 – Aug 22, 2026)',
    startDate: '2026-07-24',
    endDate: '2026-08-22',
    comparisonLabel: 'vs previous 30 days',
    daysCount: 30,
    isRealTimeLive: false
  },
  {
    id: 'last_90_days',
    label: 'Last 90 Days (Q2/Q3 2026)',
    startDate: '2026-05-25',
    endDate: '2026-08-22',
    comparisonLabel: 'vs previous quarter',
    daysCount: 90,
    isRealTimeLive: false
  },
  {
    id: 'ytd',
    label: 'Year to Date (2026 YTD)',
    startDate: '2026-01-01',
    endDate: '2026-08-22',
    comparisonLabel: 'vs prior year',
    daysCount: 234,
    isRealTimeLive: false
  }
];

export interface DateFilterDerivedData {
  kpi: {
    experienceScore: number;
    scoreDelta: string;
    scoreDeltaPositive: boolean;
    industryBenchmark: number;
    missionsRun: number;
    missionsTrend: string;
    customerPainSignals: number;
    customerPainTrend: string;
    criticalThemesCount: number;
    comparisonSubtext: string;
    sparklineData: string;
    sparklinePoints: number[];
  };
  metrics: {
    experienceScore: number;
    scoreDelta: string;
    scoreDeltaPositive: boolean;
    scoreTrendText: string;
    industryBenchmark: number;
    missionsRun: number;
    missionsDelta: string;
    missionsTrend: string;
    criticalGapsCount: number;
    customerPainSignals: number;
    customerPainTrend: string;
    comparisonSubtext: string;
    sparklineData: string;
    timeSaved: string;
  };
  gaps: ExperienceGap[];
  categoryScores: CategoryScore[];
  changeRadarItems: ChangeRadarItem[];
  radarItems: ChangeRadarItem[];
  customerSignals: ReturnType<typeof generateCustomerSignalsForCompany>;
  benchmarkTrends: {
    labels: string[];
    yourScores: number[];
    industryScores: number[];
    top10Scores: number[];
    latencies: number[]; // in seconds
    stepsToCart: number[]; // step count
  };
  personaBenchmarks: PersonaScore[];
  aiInsight: AIInsightItem;
  reports: Array<{
    title: string;
    date: string;
    pages: string;
    summary: string;
    type: string;
    badge: string;
  }>;
}

export function calculateDateFilteredData(
  company: CompanyProfile,
  dateRange: DateRangeFilter
): DateFilterDerivedData {
  const days = Math.max(1, dateRange.daysCount || 7);
  const isToday = dateRange.preset === 'today' || days === 1;
  const is7d = days <= 7;
  const is30d = days > 7 && days <= 30;
  const is90d = days > 30 && days <= 90;
  const isYtd = days > 90;

  // Base score variance based on date range
  const baseCompScore = company.score || 76;
  const baseIndustry = company.industryBenchmarkScore || 81;

  let experienceScore = baseCompScore;
  let scoreDelta = '+3 pts';
  let scoreDeltaPositive = true;
  let missionsRun = 128;
  let missionsTrend = '↑ 12%';
  let customerPainSignals = 184;
  let customerPainTrend = '↑ 18%';
  let criticalThemesCount = 3;
  let sparklineD = 'M0,15 Q25,8 50,14 T100,5';
  let sparklinePoints = [72, 74, 73, 75, 76, 78, 76];

  if (isToday) {
    experienceScore = Math.min(96, Math.max(50, baseCompScore - 1));
    scoreDelta = '+1.4 pts';
    missionsRun = 28;
    missionsTrend = '↑ 8% today';
    customerPainSignals = 38;
    customerPainTrend = '↑ 6% today';
    criticalThemesCount = 2;
    sparklineD = 'M0,16 Q30,12 60,8 T100,4';
    sparklinePoints = [74, 74, 75, 75, 76, 75, 75];
  } else if (is7d) {
    experienceScore = baseCompScore;
    scoreDelta = '+3 pts';
    missionsRun = Math.round(18 * days);
    missionsTrend = '↑ 14%';
    customerPainSignals = Math.round(26 * days);
    customerPainTrend = '↑ 18%';
    criticalThemesCount = 3;
    sparklineD = 'M0,15 Q25,8 50,14 T100,5';
    sparklinePoints = [71, 73, 74, 73, 75, 77, 76];
  } else if (is30d) {
    experienceScore = Math.min(96, Math.max(50, baseCompScore - 2));
    scoreDelta = '+4.2 pts';
    missionsRun = Math.round(19.5 * days);
    missionsTrend = '↑ 22%';
    customerPainSignals = Math.round(24.7 * days);
    customerPainTrend = '↑ 14%';
    criticalThemesCount = 4;
    sparklineD = 'M0,18 Q30,10 60,12 T100,6';
    sparklinePoints = [69, 71, 72, 74, 74, 75, 74];
  } else if (is90d) {
    experienceScore = Math.min(96, Math.max(50, baseCompScore - 4));
    scoreDelta = '+5.8 pts';
    missionsRun = Math.round(19.3 * days);
    missionsTrend = '↑ 31%';
    customerPainSignals = Math.round(24.3 * days);
    customerPainTrend = '↑ 22%';
    criticalThemesCount = 6;
    sparklineD = 'M0,19 Q35,14 70,8 T100,4';
    sparklinePoints = [66, 68, 70, 71, 73, 73, 72];
  } else {
    // YTD
    experienceScore = Math.min(96, Math.max(50, baseCompScore - 6));
    scoreDelta = '+7.5 pts';
    missionsRun = Math.round(21 * days);
    missionsTrend = '↑ 44%';
    customerPainSignals = Math.round(27.4 * days);
    customerPainTrend = '↑ 9%';
    criticalThemesCount = 8;
    sparklineD = 'M0,20 Q40,15 80,6 T100,3';
    sparklinePoints = [64, 66, 68, 70, 71, 73, 70];
  }

  // Calculate dynamic Category Scores
  const catScoreFactor = experienceScore / 76;
  const categoryScores: CategoryScore[] = [
    { 
      name: 'Search & Discovery', 
      yourScore: Math.round(66 * catScoreFactor), 
      industryScore: Math.round(80 + (isToday ? -1 : 0)), 
      top10Score: 92, 
      gap: Math.round(66 * catScoreFactor - 80) 
    },
    { 
      name: 'Availability', 
      yourScore: Math.round((is7d ? 61 : isToday ? 59 : 64) * catScoreFactor), 
      industryScore: 78, 
      top10Score: 92, 
      gap: Math.round((is7d ? 61 : isToday ? 59 : 64) * catScoreFactor - 78) 
    },
    { 
      name: 'Checkout', 
      yourScore: Math.round((isToday ? 89 : 87) * catScoreFactor), 
      industryScore: 82, 
      top10Score: 91, 
      gap: Math.round((isToday ? 89 : 87) * catScoreFactor - 82) 
    },
    { 
      name: 'Fulfillment', 
      yourScore: Math.round(72 * catScoreFactor), 
      industryScore: 76, 
      top10Score: 89, 
      gap: Math.round(72 * catScoreFactor - 76) 
    },
    { 
      name: 'Support & Returns', 
      yourScore: Math.round(91 * catScoreFactor), 
      industryScore: 79, 
      top10Score: 89, 
      gap: Math.round(91 * catScoreFactor - 79) 
    },
    { 
      name: 'Product Comparison', 
      yourScore: Math.round(68 * catScoreFactor), 
      industryScore: 74, 
      top10Score: 88, 
      gap: Math.round(68 * catScoreFactor - 74) 
    },
  ];

  // Dynamic Top Experience Gaps scaled to timeframe
  const signalScale = isToday ? 0.05 : is7d ? 0.25 : is30d ? 1.0 : is90d ? 2.95 : 8.65;
  const gaps: ExperienceGap[] = [
    {
      id: 'gap-pickup',
      title: 'Pickup Availability',
      category: 'Availability',
      description: 'Find pickup options easily',
      yourScore: Math.round(61 * catScoreFactor),
      industryScore: 79,
      gap: Math.round(61 * catScoreFactor - 79),
      customerSignalsCount: Math.max(3, Math.round(128 * signalScale)),
      customerSignalsTrend: isToday ? '↑ 3 today' : is7d ? '↑ 24%' : is30d ? '↑ 18%' : '↑ 29%',
      painThemeId: 'theme-inv-visibility',
      observation: `${company.name} surfaces store pickup availability only after PDP entry and manual location selection (7 steps vs 3 on ${company.primaryCompetitors?.[0] || 'Amazon'}).`,
      hypothesis: 'Earlier inventory visibility reduces cognitive friction for urgent-need customers and eliminates dead-end navigations to out-of-stock stores.',
      recommendation: 'Prototype store-level availability badge directly on search results and PLP product cards; run an A/B experiment against the control PDP gate.',
      evidenceConfidence: 'High',
      businessImpactConfidence: 'High',
      measurements: {
        yourSite: {
          interactions: 7,
          time: '63 sec',
          pdpRequired: 'Yes',
          storeSelectionFirst: 'Yes',
        },
        marketLeader: {
          name: company.primaryCompetitors?.[0] || 'Amazon',
          interactions: 3,
          time: '28 sec',
          pdpRequired: 'No',
          storeSelectionFirst: 'No',
        }
      }
    },
    {
      id: 'gap-discovery',
      title: 'Product Discovery',
      category: 'Search & Discovery',
      description: 'Find the right products quickly',
      yourScore: Math.round(66 * catScoreFactor),
      industryScore: 80,
      gap: Math.round(66 * catScoreFactor - 80),
      customerSignalsCount: Math.max(2, Math.round(84 * signalScale)),
      customerSignalsTrend: isToday ? '↑ 2 today' : is7d ? '↑ 11%' : '↑ 14%',
      painThemeId: 'theme-search-relevance',
      observation: 'Search query autocomplete does not filter by in-stock attributes. Competitors offer instant faceted search chips on query entry.',
      hypothesis: 'Instant facet suggestions reduce search bounce and shorten navigation depth by 2.4 steps.',
      recommendation: 'Implement instant category & in-stock predictive search chips in the global search overlay.',
      evidenceConfidence: 'High',
      businessImpactConfidence: 'High',
      measurements: {
        yourSite: {
          interactions: 6,
          time: '54 sec',
          pdpRequired: 'No',
          storeSelectionFirst: 'Yes',
        },
        marketLeader: {
          name: company.primaryCompetitors?.[1] || 'Walmart',
          interactions: 3,
          time: '24 sec',
          pdpRequired: 'No',
          storeSelectionFirst: 'No',
        }
      }
    },
    {
      id: 'gap-comparison',
      title: 'Product Comparison',
      category: 'Product Evaluation',
      description: 'Compare options easily',
      yourScore: Math.round(68 * catScoreFactor),
      industryScore: 75,
      gap: Math.round(68 * catScoreFactor - 75),
      customerSignalsCount: Math.max(2, Math.round(72 * signalScale)),
      customerSignalsTrend: isToday ? '→ 0' : '→ 0%',
      painThemeId: 'theme-comparison-friction',
      observation: `Customers forced to switch multiple tabs to compare product specs. ${company.primaryCompetitors?.[2] || 'Target'} offers a sticky bottom comparison drawer.`,
      hypothesis: 'Side-by-side spec comparison directly from PLP increases confidence for high-value considered purchases.',
      recommendation: 'Deploy a floating 3-item quick spec comparison drawer on core categories.',
      evidenceConfidence: 'Medium',
      businessImpactConfidence: 'Medium',
      measurements: {
        yourSite: {
          interactions: 9,
          time: '82 sec',
          pdpRequired: 'Yes',
          storeSelectionFirst: 'No',
        },
        marketLeader: {
          name: company.primaryCompetitors?.[2] || 'Target',
          interactions: 4,
          time: '34 sec',
          pdpRequired: 'No',
          storeSelectionFirst: 'No',
        }
      }
    },
    {
      id: 'gap-returns',
      title: 'Returns Experience',
      category: 'Support & Returns',
      description: 'Easy returns & refunds',
      yourScore: Math.round(91 * catScoreFactor),
      industryScore: 79,
      gap: Math.round(91 * catScoreFactor - 79),
      customerSignalsCount: Math.max(1, Math.round(41 * signalScale)),
      customerSignalsTrend: '↓ 4%',
      painThemeId: 'theme-returns-info',
      observation: '1-click in-store return barcode and instant QR code dropoff leads the industry in minimal steps (2 interactions vs 5 on competitors).',
      hypothesis: 'Frictionless return portal is a primary driver of high repeat customer trust and retention.',
      recommendation: 'Highlight generous 90-day instant return guarantee on PDP product hero badges.',
      evidenceConfidence: 'High',
      businessImpactConfidence: 'High',
      measurements: {
        yourSite: {
          interactions: 2,
          time: '18 sec',
          pdpRequired: 'No',
          storeSelectionFirst: 'No',
        },
        marketLeader: {
          name: 'Industry Median',
          interactions: 5,
          time: '52 sec',
          pdpRequired: 'Yes',
          storeSelectionFirst: 'Yes',
        }
      }
    },
    {
      id: 'gap-checkout',
      title: 'Checkout Experience',
      category: 'Checkout',
      description: 'Smooth & secure checkout',
      yourScore: Math.round(87 * catScoreFactor),
      industryScore: 82,
      gap: Math.round(87 * catScoreFactor - 82),
      customerSignalsCount: Math.max(1, Math.round(34 * signalScale)),
      customerSignalsTrend: '→ 0%',
      painThemeId: 'theme-checkout-errors',
      observation: 'Native Apple Pay and Google Pay express buttons enable single-tap completion, outperforming competitors by 14% on completion speed.',
      hypothesis: 'Express wallet adoption on cart page preserves high conversion rates.',
      recommendation: 'Maintain wallet prioritization and evaluate guest 1-click address autofill.',
      evidenceConfidence: 'High',
      businessImpactConfidence: 'Medium',
      measurements: {
        yourSite: {
          interactions: 3,
          time: '31 sec',
          pdpRequired: 'No',
          storeSelectionFirst: 'No',
        },
        marketLeader: {
          name: company.primaryCompetitors?.[1] || 'Walmart',
          interactions: 4,
          time: '42 sec',
          pdpRequired: 'No',
          storeSelectionFirst: 'No',
        }
      }
    }
  ];

  // Dynamic Change Radar items with timestamps tailored to the date filter
  const competitors = company.primaryCompetitors || ['Amazon', 'Walmart', 'Target', 'Best Buy'];
  const getTimeAgoString = (idx: number) => {
    if (isToday) {
      const mins = [14, 45, 120, 240, 360][idx % 5];
      return mins < 60 ? `${mins}m ago` : `${Math.floor(mins / 60)}h ago`;
    }
    if (is7d) {
      return ['2h ago', '1d ago', '2d ago', '4d ago', '6d ago'][idx % 5];
    }
    if (is30d) {
      return ['2d ago', '5d ago', '11d ago', '18d ago', '26d ago'][idx % 5];
    }
    if (is90d) {
      return ['1w ago', '3w ago', '5w ago', '8w ago', '11w ago'][idx % 5];
    }
    return ['Jan 18', 'Mar 04', 'May 12', 'Jun 28', 'Aug 02'][idx % 5];
  };

  const changeRadarItems: ChangeRadarItem[] = [
    {
      id: 'cr-1',
      competitor: competitors[0] || 'Amazon',
      logo: (competitors[0] || 'amazon').toLowerCase().replace(/[^a-z0-9]/g, ''),
      title: 'Improved pickup filters in search results',
      summary: 'Surfaced "Get It Today" and nearby Hub Locker pickup toggle directly under the search bar on both mobile & desktop.',
      timeAgo: getTimeAgoString(0),
      type: 'major_improvement',
      previousMetric: '5 steps (PDP required)',
      currentMetric: '3 steps (Instant on PLP)',
      pdpImpact: 'Eliminated mandatory PDP visit for local pickup confirmation',
      category: 'Availability',
      isCompetitorTracked: true
    },
    {
      id: 'cr-2',
      competitor: competitors[1] || 'Walmart',
      logo: (competitors[1] || 'walmart').toLowerCase().replace(/[^a-z0-9]/g, ''),
      title: 'Reduced checkout steps from 6 to 4',
      summary: 'Consolidated address selection, fulfillment choice, and payment into a unified single-scroll modal.',
      timeAgo: getTimeAgoString(1),
      type: 'major_improvement',
      previousMetric: '6 interactions (58s)',
      currentMetric: '4 interactions (36s)',
      pdpImpact: 'Checkout completion velocity improved by 38%',
      category: 'Checkout',
      isCompetitorTracked: true
    },
    {
      id: 'cr-3',
      competitor: competitors[2] || 'Target',
      logo: (competitors[2] || 'target').toLowerCase().replace(/[^a-z0-9]/g, ''),
      title: 'Added product comparison tool on PDP',
      summary: 'Introduced an inline "Compare with similar items" collapsible matrix showing key technical specs.',
      timeAgo: getTimeAgoString(2),
      type: 'minor_improvement',
      previousMetric: 'Manual tab hopping',
      currentMetric: '1-click spec overlay',
      pdpImpact: 'Comparison friction reduced by 40%',
      category: 'Product Evaluation',
      isCompetitorTracked: true
    },
    {
      id: 'cr-4',
      competitor: competitors[3] || 'Best Buy',
      logo: (competitors[3] || 'bestbuy').toLowerCase().replace(/[^a-z0-9]/g, ''),
      title: 'Enhanced availability visibility on PLP',
      summary: 'Added real-time "Ready in 1 Hour at Downtown Store" badge with green stock indicator on grid cards.',
      timeAgo: getTimeAgoString(3),
      type: 'major_improvement',
      previousMetric: '4 steps',
      currentMetric: '2 steps',
      pdpImpact: 'Direct search-to-cart conversion optimized',
      category: 'Availability',
      isCompetitorTracked: true
    }
  ];

  // Dynamic Customer Signals Dataset for Date Range
  const rawSignals = generateCustomerSignalsForCompany(company);
  const scaledThemes: CustomerPainTheme[] = rawSignals.themes.map((theme, i) => {
    const themeScale = isToday ? 0.05 : is7d ? 0.25 : is30d ? 1.0 : is90d ? 2.9 : 8.5;
    const scaledCount = Math.max(1, Math.round(theme.signalCount * themeScale));
    
    // Adjust feedback item timestamps
    const representativeFeedback = theme.representativeFeedback.map((fb, fIdx) => {
      let ts = fb.timestamp;
      if (isToday) {
        ts = [`${15 + fIdx * 20}m ago`, `${2 + fIdx}h ago`, 'Today, 9:15 AM'][fIdx % 3];
      } else if (is7d) {
        ts = [`${1 + fIdx}d ago`, `${2 + fIdx * 2}d ago`, 'Yesterday'][fIdx % 3];
      } else if (is30d) {
        ts = [`${3 + fIdx * 4}d ago`, `${1 + fIdx}w ago`, '2 weeks ago'][fIdx % 3];
      } else if (is90d) {
        ts = [`${2 + fIdx}w ago`, `${1 + fIdx}mo ago`, '6 weeks ago'][fIdx % 3];
      } else {
        ts = [`${1 + fIdx}mo ago`, `${3 + fIdx}mo ago`, 'Jan 2026'][fIdx % 3];
      }
      return { ...fb, timestamp: ts };
    });

    return {
      ...theme,
      signalCount: scaledCount,
      trendPercentage: isToday ? Math.round(theme.trendPercentage * 0.4) : theme.trendPercentage,
      representativeFeedback
    };
  });

  const customerSignals = {
    summary: {
      totalFeedbackItems: Math.max(12, Math.round(rawSignals.summary.totalFeedbackItems * signalScale)),
      negativeSignalsCount: customerPainSignals,
      negativeTrendPercentage: isToday ? 8 : is7d ? 18 : is30d ? 14 : is90d ? 22 : 9,
      majorThemesCount: criticalThemesCount + 4,
      missionsGeneratedCount: Math.max(2, Math.round(rawSignals.summary.missionsGeneratedCount * (isToday ? 0.4 : 1))),
      digitallyTestablePercentage: rawSignals.summary.digitallyTestablePercentage,
      partiallyTestablePercentage: rawSignals.summary.partiallyTestablePercentage,
      operationalPercentage: rawSignals.summary.operationalPercentage,
      productQualityPercentage: rawSignals.summary.productQualityPercentage,
    },
    locations: rawSignals.locations,
    themes: scaledThemes,
    recentFeedback: scaledThemes.flatMap(t => t.representativeFeedback)
  };

  // Benchmark longitudinal curves matching granularity
  let trendLabels: string[] = [];
  let yourScores: number[] = [];
  let industryScores: number[] = [];
  let top10Scores: number[] = [];
  let latencies: number[] = [];
  let stepsToCart: number[] = [];

  if (isToday) {
    trendLabels = ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', 'Live'];
    yourScores = [74, 74, 75, 75, 76, 75, experienceScore];
    industryScores = [80, 80, 81, 81, 81, 81, baseIndustry];
    top10Scores = [91, 91, 92, 92, 92, 92, 92];
    latencies = [68, 66, 64, 62, 65, 63, 61];
    stepsToCart = [7.2, 7.1, 7.0, 6.9, 7.0, 6.8, 6.8];
  } else if (is7d) {
    trendLabels = ['Aug 16', 'Aug 17', 'Aug 18', 'Aug 19', 'Aug 20', 'Aug 21', 'Aug 22'];
    yourScores = [71, 73, 74, 73, 75, 77, experienceScore];
    industryScores = [80, 80, 81, 81, 81, 81, baseIndustry];
    top10Scores = [90, 91, 91, 92, 92, 92, 92];
    latencies = [72, 70, 68, 66, 64, 63, 62];
    stepsToCart = [7.5, 7.4, 7.2, 7.0, 7.0, 6.9, 6.8];
  } else if (is30d) {
    trendLabels = ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Current'];
    yourScores = [69, 71, 73, 75, experienceScore];
    industryScores = [79, 80, 80, 81, baseIndustry];
    top10Scores = [89, 90, 91, 92, 92];
    latencies = [78, 74, 70, 66, 62];
    stepsToCart = [7.9, 7.6, 7.3, 7.0, 6.8];
  } else if (is90d) {
    trendLabels = ['Month 1 (Jun)', 'Month 2 (Jul)', 'Month 3 (Aug)'];
    yourScores = [67, 71, experienceScore];
    industryScores = [78, 80, baseIndustry];
    top10Scores = [88, 90, 92];
    latencies = [84, 76, 62];
    stepsToCart = [8.4, 7.6, 6.8];
  } else {
    trendLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'];
    yourScores = [62, 64, 67, 69, 71, 73, 75, experienceScore];
    industryScores = [77, 78, 78, 79, 80, 80, 81, baseIndustry];
    top10Scores = [86, 87, 88, 89, 90, 91, 92, 92];
    latencies = [92, 88, 84, 78, 74, 70, 66, 62];
    stepsToCart = [8.9, 8.6, 8.2, 7.8, 7.5, 7.2, 7.0, 6.8];
  }

  const benchmarkTrends = {
    labels: trendLabels,
    yourScores,
    industryScores,
    top10Scores,
    latencies,
    stepsToCart
  };

  const personaBenchmarks: PersonaScore[] = [
    { 
      persona: 'Urgent Need (Same Day)', 
      score: Math.round(58 * catScoreFactor), 
      industryScore: 78, 
      description: 'Needs item within 2 hours; tests store stock filter clarity and curbside instructions.',
      keyFriction: 'Store inventory hidden behind PDP; requires 5+ clicks.'
    },
    { 
      persona: 'Price-Sensitive / Bargain', 
      score: Math.round(79 * catScoreFactor), 
      industryScore: 82, 
      description: 'Evaluates coupon redemption, shipping thresholds, and unit pricing transparency.',
      keyFriction: 'Coupon field buried below payment method step.'
    },
    { 
      persona: 'Expert / Professional', 
      score: Math.round(73 * catScoreFactor), 
      industryScore: 77, 
      description: 'Searches by exact SKU and technical specifications.',
      keyFriction: 'Facet filters reset upon pagination; search disambiguation errors.'
    },
    { 
      persona: 'First-Time Mobile Visitor', 
      score: Math.round(65 * catScoreFactor), 
      industryScore: 76, 
      description: 'Navigates with no existing session, cookie data, or saved addresses.',
      keyFriction: 'Aggressive email gate modal obstructs viewport.'
    },
    { 
      persona: 'Accessibility / Assistive', 
      score: Math.round(84 * catScoreFactor), 
      industryScore: 80, 
      description: 'Navigates via screen reader and keyboard tab sequences.',
      keyFriction: 'Missing ARIA labels on dynamic quantity steppers in cart.'
    },
  ];

  // Dynamic AI Insight tailored to the timeframe
  const aiInsight: AIInsightItem = {
    id: `insight-dynamic-${dateRange.preset}`,
    title: `Pickup Availability Friction (${dateRange.label})`,
    summary: `During ${dateRange.label.toLowerCase()}, autonomous monitoring across ${missionsRun} simulated missions and ${customerPainSignals} customer feedback signals showed ${company.name} requires 7 interactions to verify store pickup stock compared to 3 on ${company.primaryCompetitors?.[0] || 'Amazon'}.`,
    recommendedAction: 'Surface store inventory badges directly on search-result cards before requiring PDP navigation to recapture high-intent shoppers.',
    evidence: [
      `${company.name}: 7 steps · 63s median completion time`,
      `${company.primaryCompetitors?.[0] || 'Amazon'}: 3 steps · 28s median completion time (Direct PLP badge)`,
      `${customerPainSignals} customer signals confirmed this pain point (+${customerPainTrend} in ${dateRange.label})`
    ],
    isNew: isToday || is7d
  };

  // Dynamic Reports List
  const reports = [
    {
      title: `Executive Experience Brief (${dateRange.label})`,
      date: dateRange.endDate,
      pages: is30d || is90d || isYtd ? '18 pages' : '8 pages',
      summary: `Comprehensive friction and step analysis across ${company.name} vs ${competitors.join(', ')} for ${dateRange.label}.`,
      type: 'Executive Brief',
      badge: 'Latest'
    },
    {
      title: `Store Pickup & Fulfillment Friction Audit`,
      date: dateRange.startDate,
      pages: '10 pages',
      summary: `Deep-dive into store-level fulfillment discoverability with ${customerPainSignals} ingested customer signals.`,
      type: 'Fulfillment Audit',
      badge: 'Verified'
    },
    {
      title: `Longitudinal Persona & Category Benchmark Index`,
      date: dateRange.startDate,
      pages: '24 pages',
      summary: `Longitudinal assessment across 5 core customer archetypes across ${missionsRun} mission runs.`,
      type: 'Benchmark Report',
      badge: 'Board-Ready'
    }
  ];

  const kpiData = {
    experienceScore,
    scoreDelta,
    scoreDeltaPositive,
    industryBenchmark: baseIndustry,
    missionsRun,
    missionsTrend,
    customerPainSignals,
    customerPainTrend,
    criticalThemesCount,
    comparisonSubtext: dateRange.comparisonLabel,
    sparklineData: sparklineD,
    sparklinePoints
  };

  const metricsData = {
    experienceScore,
    scoreDelta,
    scoreDeltaPositive,
    scoreTrendText: dateRange.comparisonLabel || 'vs previous period',
    industryBenchmark: baseIndustry,
    missionsRun,
    missionsDelta: missionsTrend,
    missionsTrend,
    criticalGapsCount: gaps.length,
    customerPainSignals,
    customerPainTrend,
    comparisonSubtext: dateRange.comparisonLabel,
    sparklineData: sparklineD,
    timeSaved: isToday ? '14 hrs' : is7d ? '96 hrs' : is30d ? '410 hrs' : '1,280 hrs'
  };

  return {
    kpi: kpiData,
    metrics: metricsData,
    gaps,
    categoryScores,
    changeRadarItems,
    radarItems: changeRadarItems,
    customerSignals,
    benchmarkTrends,
    personaBenchmarks,
    aiInsight,
    reports
  };
}
