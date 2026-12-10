import React, { useState, useMemo } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { OverviewView } from './components/OverviewView';
import { ExperienceArenaView } from './components/ExperienceArenaView';
import { ExperienceGapView } from './components/ExperienceGapView';
import { BenchmarksView } from './components/BenchmarksView';
import { ChangeRadarView } from './components/ChangeRadarView';
import { JourneyLibraryView } from './components/JourneyLibraryView';
import { InsightsView } from './components/InsightsView';
import { ReportsView } from './components/ReportsView';
import { AskTheMarketView } from './components/AskTheMarketView';
import { SettingsView } from './components/SettingsView';
import { CustomerSignalsView } from './components/CustomerSignalsView';
import { HowItWorksView } from './components/HowItWorksView';

// Modals
import { MissionBuilderModal } from './components/MissionBuilderModal';
import { EvidenceModal } from './components/EvidenceModal';
import { HumanValidationModal } from './components/HumanValidationModal';
import { ExperimentModal } from './components/ExperimentModal';
import { CompanySelectorModal } from './components/CompanySelectorModal';
import { MissionLabModal } from './components/MissionLabModal';
import { CompanyLoginModal } from './components/CompanyLoginModal';
import { CompanyInviteModal } from './components/CompanyInviteModal';

// Mock Data & Types & Filter Engine & Auth Data
import { 
  mockCategoryScores,
  mockCompetitorLanes,
  mockExperienceGaps,
  mockChangeRadarItems,
  mockAIInsight,
  mockPersonaBenchmarks,
  mockMissions,
  mockInsightsList,
  mockPresetCompanies,
  generateLanesForCompany,
  generateMissionsForCompany,
  generateCustomerSignalsForCompany
} from './data/mockData';
import { DEFAULT_USERS, SAMPLE_INVITES } from './data/companyAuthData';
import { DATE_PRESETS, calculateDateFilteredData } from './data/dateFilterEngine';
import { NavigationTab, ExperienceGap, ChangeRadarItem, CompetitorLane, Mission, CompanyProfile, AIInsightItem, CustomerPainTheme, DateRangeFilter, UserProfile, CompanyInvite } from './types';
import { resolveProductDetails } from './data/productCatalog';

export default function App() {
  const [currentTab, setCurrentTab] = useState<NavigationTab>('overview');
  
  // Default company is Tractor Supply Co.
  const tractorSupplyDefault = mockPresetCompanies.find(c => c.id === 'tractor-supply') || mockPresetCompanies[0];

  const [companiesList, setCompaniesList] = useState<CompanyProfile[]>(() => {
    try {
      const savedList = localStorage.getItem('siderun_user_custom_companies');
      if (savedList) {
        const parsed = JSON.parse(savedList);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const otherSaved = parsed.filter(c => c.id !== tractorSupplyDefault.id && c.id !== 'acme-retail');
          return [
            tractorSupplyDefault,
            ...otherSaved,
            ...mockPresetCompanies.filter(p => p.id !== tractorSupplyDefault.id && !otherSaved.some(c => c.id === p.id))
          ];
        }
      }
    } catch {
      // ignore
    }
    return mockPresetCompanies;
  });

  const [currentCompany, setCurrentCompany] = useState<CompanyProfile>(() => {
    try {
      const savedCompany = localStorage.getItem('siderun_user_default_company');
      if (savedCompany) {
        const parsed = JSON.parse(savedCompany);
        // Keep an existing company preference, including legacy saved profiles.
        if (parsed && parsed.name) {
          return parsed;
        }
      }
      localStorage.setItem('siderun_user_default_company', JSON.stringify(tractorSupplyDefault));
    } catch {
      // ignore
    }
    return tractorSupplyDefault;
  });
  
  // Date range filter state (defaults to Last 7 Days)
  const [dateRange, setDateRange] = useState<DateRangeFilter>(DATE_PRESETS[1]);

  // Modal states
  const [isMissionModalOpen, setIsMissionModalOpen] = useState(false);
  const [isEvidenceModalOpen, setIsEvidenceModalOpen] = useState(false);
  const [isHumanModalOpen, setIsHumanModalOpen] = useState(false);
  const [isExperimentModalOpen, setIsExperimentModalOpen] = useState(false);
  const [isCompanyModalOpen, setIsCompanyModalOpen] = useState(false);
  const [isMissionLabOpen, setIsMissionLabOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [authBannerNotice, setAuthBannerNotice] = useState<string | null>(null);

  // Authenticated User Profile (default to Sephora Admin)
  const [currentUser, setCurrentUser] = useState<UserProfile>(() => {
    try {
      const savedUser = localStorage.getItem('siderun_active_user');
      if (savedUser) {
        const parsed = JSON.parse(savedUser);
        if (parsed && parsed.email) return parsed;
      }
    } catch {
      // ignore
    }
    return DEFAULT_USERS[0];
  });

  // Company Invites State
  const [invitesList, setInvitesList] = useState<CompanyInvite[]>(() => {
    try {
      const savedInvites = localStorage.getItem('siderun_company_invites');
      if (savedInvites) {
        const parsed = JSON.parse(savedInvites);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore
    }
    return SAMPLE_INVITES;
  });

  // Check URL query parameters for invite tokens on load
  React.useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const inviteToken = params.get('invite');
      if (inviteToken) {
        setIsLoginModalOpen(true);
      }
    } catch {
      // ignore
    }
  }, []);

  const [selectedPainTheme, setSelectedPainTheme] = useState<CustomerPainTheme | null>(() => {
    const dataset = generateCustomerSignalsForCompany(tractorSupplyDefault);
    return dataset.themes[0] || null;
  });
  
  // Selected items & dynamic mission data
  const [missionsList, setMissionsList] = useState<Mission[]>(() => generateMissionsForCompany(tractorSupplyDefault));
  const [activeMission, setActiveMission] = useState<Mission>(() => generateMissionsForCompany(tractorSupplyDefault)[0]);
  const [selectedGap, setSelectedGap] = useState<ExperienceGap>(mockExperienceGaps[0]);
  const [gapsData, setGapsData] = useState<ExperienceGap[]>(mockExperienceGaps);
  const [lanesData, setLanesData] = useState<CompetitorLane[]>(() => generateLanesForCompany(tractorSupplyDefault));
  const [selectedLane, setSelectedLane] = useState<CompetitorLane>(() => lanesData[0]);
  const [aiInsightData, setAiInsightData] = useState<AIInsightItem>(mockAIInsight);
  const [comparisonDetails, setComparisonDetails] = useState<any>(null);

  // Dynamic real-time date-filtered data
  const dateFilteredData = useMemo(() => {
    return calculateDateFilteredData(currentCompany, dateRange);
  }, [currentCompany, dateRange]);

  const [radarItemsData, setRadarItemsData] = useState<ChangeRadarItem[]>(() => dateFilteredData.radarItems);

  // Dynamic Category Scores computed from live mission lanes and current company score
  const dynamicCategoryScores = useMemo(() => {
    const baseScores = dateFilteredData.categoryScores;
    const userLane = lanesData.find(l => l.isUserSite) || lanesData[0];
    const compLanes = lanesData.filter(l => !l.isUserSite);
    
    if (!userLane) return baseScores;
    
    const compAvgScore = compLanes.length > 0 
      ? Math.round(compLanes.reduce((acc, l) => acc + (l.score || 85), 0) / compLanes.length)
      : 86;
    
    const userScore = currentCompany.score || userLane.score || 74;

    return (baseScores || []).map(cat => {
      const catName = (cat.name || '').toLowerCase();
      if (catName.includes('avail')) {
        const availScore = userLane.pdpRequired ? Math.max(55, userScore - 6) : Math.min(95, userScore + 5);
        return { ...cat, yourScore: availScore, industryScore: Math.max(86, compAvgScore), gap: availScore - Math.max(86, compAvgScore) };
      }
      if (catName.includes('frict') || catName.includes('check')) {
        const frictScore = userLane.totalSteps >= 7 ? Math.max(58, userScore - 8) : Math.min(92, userScore + 4);
        return { ...cat, yourScore: frictScore, industryScore: Math.max(88, compAvgScore + 2), gap: frictScore - Math.max(88, compAvgScore + 2) };
      }
      if (catName.includes('speed') || catName.includes('latenc')) {
        const speedScore = userLane.elapsedSeconds > 50 ? Math.max(62, userScore - 4) : Math.min(94, userScore + 6);
        return { ...cat, yourScore: speedScore, industryScore: Math.max(89, compAvgScore + 3), gap: speedScore - Math.max(89, compAvgScore + 3) };
      }
      return { ...cat, yourScore: userScore, industryScore: compAvgScore, gap: userScore - compAvgScore };
    });
  }, [dateFilteredData.categoryScores, lanesData, currentCompany.score]);

  // Dynamic Metrics for KPI row
  const dynamicMetrics = useMemo(() => {
    const base = dateFilteredData.metrics;
    const userLane = lanesData.find(l => l.isUserSite) || lanesData[0];
    const userScore = currentCompany.score || userLane?.score || base.experienceScore;
    const criticalCount = gapsData.filter(g => (g.gap || 0) <= -10).length || base.criticalGapsCount;
    
    return {
      ...base,
      experienceScore: userScore,
      criticalGapsCount: criticalCount,
      missionsRun: missionsList.filter(m => m.status === 'completed').length || base.missionsRun
    };
  }, [dateFilteredData.metrics, lanesData, currentCompany.score, gapsData, missionsList]);

  // Dynamic Insights List incorporating newly generated mission AI findings
  const dynamicInsightsList = useMemo(() => {
    if (aiInsightData) {
      const alreadyExists = mockInsightsList.some(i => i.id === aiInsightData.id || i.title === aiInsightData.title);
      if (!alreadyExists) {
        return [{ ...aiInsightData, isNew: true }, ...mockInsightsList];
      }
    }
    return mockInsightsList;
  }, [aiInsightData]);

  // Dynamic Reports incorporating newly executed mission brief
  const dynamicReports = useMemo(() => {
    const baseReports = dateFilteredData.reports || [];
    if (activeMission && activeMission.status === 'completed') {
      const missionReport = {
        title: `Mission Brief: ${activeMission.title}`,
        date: activeMission.lastRun || 'Today',
        pages: '6 pages',
        summary: `Empirical multi-agent test summary for "${activeMission.prompt}". Evaluated across ${activeMission.targetSites?.join(', ') || 'competitors'}. Composite EXI: ${activeMission.score || 78}/100.`,
        type: 'Simulated Journey Audit',
        badge: 'New Mission Run'
      };
      return [missionReport, ...baseReports.filter(r => !r.title.includes(activeMission.title))];
    }
    return baseReports;
  }, [dateFilteredData.reports, activeMission]);

  // Simulation status states
  const [isMissionSimulating, setIsMissionSimulating] = useState(false);
  const [simulatingMessage, setSimulatingMessage] = useState('');

  // Company Switching Handler
  const handleSelectCompany = (company: CompanyProfile) => {
    setCurrentCompany(company);
    try {
      localStorage.setItem('siderun_user_default_company', JSON.stringify(company));
    } catch {
      // ignore
    }
    const newLanes = generateLanesForCompany(company);
    const newMissions = generateMissionsForCompany(company);
    setLanesData(newLanes);
    setMissionsList(newMissions);
    if (newMissions.length > 0) {
      setActiveMission(newMissions[0]);
    }
    if (newLanes.length > 0) {
      setSelectedLane(newLanes[0]);
    }
  };

  const handleAddCustomCompany = (newComp: CompanyProfile) => {
    const updatedList = [newComp, ...companiesList.filter(c => c.id !== newComp.id)];
    setCompaniesList(updatedList);
    try {
      localStorage.setItem('siderun_user_custom_companies', JSON.stringify(updatedList));
      localStorage.setItem('siderun_user_default_company', JSON.stringify(newComp));
    } catch {
      // ignore
    }
    handleSelectCompany(newComp);
  };

  const handleUpdateCompany = (updated: Partial<CompanyProfile>) => {
    const updatedCompany = { ...currentCompany, ...updated };
    setCurrentCompany(updatedCompany);
    const updatedList = companiesList.map(c => c.id === updatedCompany.id ? updatedCompany : c);
    setCompaniesList(updatedList);
    try {
      localStorage.setItem('siderun_user_default_company', JSON.stringify(updatedCompany));
      localStorage.setItem('siderun_user_custom_companies', JSON.stringify(updatedList));
    } catch {
      // ignore
    }
    const newLanes = generateLanesForCompany(updatedCompany);
    const newMissions = generateMissionsForCompany(updatedCompany);
    setLanesData(newLanes);
    setMissionsList(newMissions);
    if (newMissions.length > 0) {
      setActiveMission(newMissions[0]);
    }
    if (newLanes.length > 0) {
      setSelectedLane(newLanes[0]);
    }
  };

  // Auth & Client Invite Handlers
  const handleUserLogin = (user: UserProfile) => {
    setCurrentUser(user);
    try {
      localStorage.setItem('siderun_active_user', JSON.stringify(user));
    } catch {
      // ignore
    }

    // If this user is bound to a specific company, automatically switch to it!
    if (user.companyId) {
      const targetComp = companiesList.find(c => c.id === user.companyId || c.name.toLowerCase() === user.companyName.toLowerCase());
      if (targetComp) {
        handleSelectCompany(targetComp);
      }
    }

    setAuthBannerNotice(`Signed in as ${user.name} (${user.companyName} - ${user.role.replace('_', ' ')})`);
    setTimeout(() => setAuthBannerNotice(null), 4000);
  };

  const handleUserLogout = () => {
    const defaultAdmin = DEFAULT_USERS[0];
    setCurrentUser(defaultAdmin);
    try {
      localStorage.setItem('siderun_active_user', JSON.stringify(defaultAdmin));
    } catch {
      // ignore
    }
    setAuthBannerNotice('Signed out. Switched to Master Administrator mode.');
    setTimeout(() => setAuthBannerNotice(null), 3500);
  };

  const handleAddInvite = (newInvite: CompanyInvite) => {
    const updated = [newInvite, ...invitesList.filter(i => i.id !== newInvite.id)];
    setInvitesList(updated);
    try {
      localStorage.setItem('siderun_company_invites', JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  const handleRevokeInvite = (inviteId: string) => {
    const updated = invitesList.filter(i => i.id !== inviteId);
    setInvitesList(updated);
    try {
      localStorage.setItem('siderun_company_invites', JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  const handleSimulateInviteLogin = (invite: CompanyInvite) => {
    const targetComp = companiesList.find(c => c.id === invite.companyId) || currentCompany;
    const clientUser: UserProfile = {
      id: `usr_${Date.now()}`,
      name: invite.email.split('@')[0].replace('.', ' ').replace(/\b\w/g, l => l.toUpperCase()),
      email: invite.email,
      companyId: targetComp.id,
      companyName: targetComp.name,
      role: invite.role,
      isRestrictedToCompany: invite.isRestrictedToCompany ?? true,
      lastLogin: 'Just now'
    };

    handleUserLogin(clientUser);
    handleSelectCompany(targetComp);
  };

  // Run Mission with AI & dynamic trajectory generation
  const executeMissionSimulation = async (missionToRun: Mission) => {
    setIsMissionSimulating(true);
    setSimulatingMessage(`Deploying autonomous customer agents across ${missionToRun.targetSites.length} retailers (${missionToRun.targetSites.join(', ')})...`);
    setCurrentTab('arena');

    // Unified Product & Price Resolution from Central Catalog
    const resolvedProduct = resolveProductDetails(missionToRun.prompt, currentCompany.name);
    const estimatedPriceNum = resolvedProduct.basePrice;
    const estimatedPrice = resolvedProduct.formattedPrice;

    // Create immediate placeholder lanes for the target sites
    if (missionToRun.targetSites && missionToRun.targetSites.length > 0) {
      const initialLanes: CompetitorLane[] = missionToRun.targetSites.map((site, i) => {
        const isUser = site.includes('Your Site') || i === 0;
        const totalSteps = isUser ? 7 : (3 + (i % 3));
        const channelPricing = resolvedProduct.getChannelPricing(site, isUser);

        const retailerBadge = isUser ? undefined : channelPricing.fulfillmentBadge;
        const retailerButton = isUser ? 'Evaluating Path...' : channelPricing.cartButtonText;
        const sitePriceStr = channelPricing.formattedPrice;
        return {
          id: `sim-lane-${i}-${Date.now()}`,
          siteName: site,
          logo: i === 0 ? 'brand' : site.toLowerCase().replace(/[^a-z]/g, ''),
          isUserSite: isUser,
          status: 'running',
          currentStepIndex: 0,
          totalSteps: totalSteps,
          interactionCount: 1,
          elapsedSeconds: 0,
          errorsCount: 0,
          success: false,
          score: isUser ? 72 : Math.min(94, 82 + (i % 3) * 4),
          pdpRequired: isUser,
          storeSelectionFirst: false,
          steps: [
            {
              stepNumber: 1,
              stepName: 'Loading Catalog & Searching',
              pageTitle: `${site} - Storefront`,
              pageUrl: `https://${site.toLowerCase().replace(/[^a-z0-9]/g, '')}.com`,
              action: `Navigate to storefront and search for "${missionToRun.prompt}"`,
              reason: `Execute target query: "${missionToRun.prompt}"`,
              outcome: 'Autonomous agent initializing checkout simulation...',
              confidence: 0.98,
              timestamp: '00:02',
              screenshotType: 'search',
              screenDetail: {
                headline: `${site} Live Search`,
                subtext: `Evaluating inventory for "${missionToRun.prompt}"`,
                price: sitePriceStr,
                hasPickupBadge: !isUser,
                pickupLocation: retailerBadge,
                primaryButton: retailerButton
              }
            }
          ]
        };
      });
      setLanesData(initialLanes);
    }

    const startTime = Date.now();
    const stageTimer1 = setTimeout(() => {
      setSimulatingMessage(`Autonomous agents testing catalog search & DOM latency across ${missionToRun.targetSites?.slice(0, 3).join(', ') || 'competitors'}...`);
    }, 1500);

    const stageTimer2 = setTimeout(() => {
      setSimulatingMessage('Auditing live in-store stock, pickup badges & checkout gates via Google Grounding...');
    }, 3200);

    try {
      const response = await fetch('/api/gemini/run-mission', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          company: currentCompany,
          mission: missionToRun
        })
      });

      if (response.ok) {
        const data = await response.json();
        
        if (data.lanes && data.lanes.length > 0) {
          setLanesData(data.lanes);
          setSelectedLane(data.lanes[0]);

          // Update Change Radar with live competitor friction advantages confirmed by agent test
          const topComp = data.lanes.find((l: CompetitorLane) => !l.isUserSite && (l.elapsedSeconds < 45 || l.interactionCount <= 4));
          if (topComp) {
            const newRadarItem: ChangeRadarItem = {
              id: `radar-agent-${Date.now()}`,
              competitor: topComp.siteName,
              logo: topComp.logo || 'brand',
              title: `${topComp.siteName} Rapid Stock Verification (${missionToRun.title})`,
              summary: `Autonomous agent verified ${topComp.siteName} completes "${missionToRun.prompt}" in ${topComp.elapsedSeconds}s (${topComp.interactionCount} steps) with zero PDP detour.`,
              timeAgo: 'Just now',
              type: 'major_improvement',
              previousMetric: `${(topComp.interactionCount || 3) + 2} steps`,
              currentMetric: `${topComp.interactionCount || 3} steps (${topComp.elapsedSeconds}s)`,
              pdpImpact: 'Bypassed PDP',
              category: 'Availability',
              isCompetitorTracked: true
            };
            setRadarItemsData(prev => [newRadarItem, ...prev.filter(r => r.id !== newRadarItem.id)]);
          }
        }
        if (data.comparisonDetails) {
          setComparisonDetails(data.comparisonDetails);
        } else if (/compare| vs /i.test(missionToRun.prompt)) {
          // Infer comparison details if Ordinary vs COSRX
          if (/ordinary/i.test(missionToRun.prompt) && /cosrx/i.test(missionToRun.prompt)) {
            setComparisonDetails({
              isComparison: true,
              title: 'The Ordinary Vitamin C Suspension 23% vs. COSRX The Vitamin C 23 Serum',
              itemA: {
                name: 'The Ordinary Vitamin C Suspension 23% + HA Spheres 2% (30ml)',
                brand: 'The Ordinary',
                price: 8.00,
                formattedPrice: '$8.00',
                concentration: '23% Pure L-Ascorbic Acid Powder',
                format: 'Water-free cream suspension',
                keyBenefit: 'Ultra-potent brightening at high affordability ($8.00 vs $25.00)'
              },
              itemB: {
                name: 'COSRX The Vitamin C 23 Serum with Hyaluronic Acid (20g)',
                brand: 'COSRX',
                price: 25.00,
                formattedPrice: '$25.00',
                concentration: '23% Stabilized Pure Vitamin C',
                format: 'Lightweight antioxidant oil-serum',
                keyBenefit: 'Gentle hydration with Tocopherol (Vitamin E) & Allantoin'
              },
              verdict: 'The Ordinary offers ultra-potent pure L-Ascorbic acid at $8.00 ($0.27/ml), while COSRX delivers a cosmetically elegant serum with Vitamin E and soothing agents at $25.00 ($1.25/g).'
            });
          } else {
            setComparisonDetails(null);
          }
        } else {
          setComparisonDetails(null);
        }
        if (data.gaps && data.gaps.length > 0) {
          setGapsData(data.gaps);
          setSelectedGap(data.gaps[0]);
        }
        if (data.aiInsight) {
          setAiInsightData(data.aiInsight);
        }
        if (data.score) {
          const updatedCompany = { ...currentCompany, score: data.score };
          setCurrentCompany(updatedCompany);
        }

        const completedMission: Mission = {
          ...missionToRun,
          lastRun: 'Just now',
          status: 'completed',
          score: data.score || missionToRun.score || 78,
          isCustom: missionToRun.isCustom ?? true
        };
        setActiveMission(completedMission);
        setMissionsList(prev => [
          completedMission,
          ...prev.filter(m => m.id !== missionToRun.id)
        ]);
        setIsMissionSimulating(false);
        return;
      }
    } catch (err) {
      console.error('Failed to simulate mission via API:', err);
      const fallbackCompleted: Mission = {
        ...missionToRun,
        lastRun: 'Just now',
        status: 'completed',
        score: missionToRun.score || 76,
        isCustom: missionToRun.isCustom ?? true
      };
      setActiveMission(fallbackCompleted);
      setMissionsList(prev => [
        fallbackCompleted,
        ...prev.filter(m => m.id !== missionToRun.id)
      ]);
    } finally {
      clearTimeout(stageTimer1);
      clearTimeout(stageTimer2);
      setIsMissionSimulating(false);
      setSimulatingMessage('');
    }
  };

  // Handlers
  const handleLaunchMission = (missionData: Partial<Mission>) => {
    const defaultSites = [
      `${currentCompany.name} (Your Site)`, 
      ...(currentCompany.primaryCompetitors || ['Amazon', 'Walmart', 'Target'])
    ];

    const rawPrompt = missionData.prompt?.trim() || `Find a ${currentCompany.vertical} item matching customer criteria`;
    
    let resolvedTitle = missionData.title?.trim();
    // If title is missing or contains outdated preset title from a different product
    if (
      !resolvedTitle ||
      (resolvedTitle.toLowerCase().includes('ordinary') && !/ordinary|hyaluronic/i.test(rawPrompt)) ||
      (resolvedTitle.toLowerCase().includes('running shoe') && !/running|shoe/i.test(rawPrompt)) ||
      (resolvedTitle.toLowerCase().includes('oled tv') && !/tv|oled/i.test(rawPrompt))
    ) {
      resolvedTitle = `Custom: ${rawPrompt.slice(0, 42)}${rawPrompt.length > 42 ? '...' : ''}`;
    }

    const newMission: Mission = {
      id: `msn-${Date.now()}`,
      title: resolvedTitle,
      prompt: rawPrompt,
      category: missionData.category || 'Availability',
      device: missionData.device || 'desktop',
      persona: missionData.persona || 'urgent_need',
      targetSites: missionData.targetSites && missionData.targetSites.length > 0 ? missionData.targetSites : defaultSites,
      lastRun: 'Running...',
      status: 'running',
      score: 75,
      frequency: missionData.frequency || 'once',
      constraints: missionData.constraints,
      isCustom: true
    };

    setActiveMission(newMission);
    setMissionsList(prev => [
      newMission,
      ...prev.filter(m => m.id !== newMission.id)
    ]);
    executeMissionSimulation(newMission);
  };

  const handleSelectGap = (gap: ExperienceGap) => {
    setSelectedGap(gap);
    setCurrentTab('benchmarks');
  };

  const handleSelectRadarItem = (item: ChangeRadarItem) => {
    setCurrentTab('change_radar');
  };

  const handleSelectLane = (lane: CompetitorLane) => {
    setSelectedLane(lane);
    setCurrentTab('arena');
  };

  const handleRunMissionFromLibrary = (mission: Mission) => {
    setActiveMission(mission);
    executeMissionSimulation(mission);
  };

  const getPageTitle = () => {
    switch (currentTab) {
      case 'overview':
        return 'Overview';
      case 'missions':
        return 'Missions';
      case 'arena':
        return 'Experience Arena';
      case 'benchmarks':
        return 'Experience Benchmarks';
      case 'change_radar':
        return 'Change Radar';
      case 'journey_library':
        return 'Journey Library';
      case 'how_it_works':
        return 'How It Works · Platform Guide';
      case 'customer_signals':
        return 'Customer Signals · Voice-to-Mission';
      case 'mission_lab':
        return 'Mission Validation Lab';
      case 'insights':
        return 'Experience Insights';
      case 'reports':
        return 'Executive Reports';
      case 'ask_market':
        return 'Ask the Market';
      case 'settings':
        return 'Settings';
      case 'integrations':
        return 'Integrations & Webhooks';
      case 'team':
        return 'Team & Roles';
      case 'help':
        return 'Help & Documentation';
      default:
        return 'Experience Intelligence';
    }
  };

  return (
    <div id="exi-platform-root" className="min-h-screen bg-[#f8fafc] text-slate-900 flex font-sans antialiased">
      {/* 1. Left Dark Navigation Sidebar */}
      <Sidebar
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        currentCompany={currentCompany}
        companies={companiesList}
        onSelectCompany={handleSelectCompany}
        onOpenCompanySelector={() => setIsCompanyModalOpen(true)}
      />

      {/* 2. Main Content Canvas */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen">
        {/* Top Header */}
        <Header
          title={getPageTitle()}
          showNewMission={currentTab === 'arena' || currentTab === 'journey_library' || currentTab === 'missions'}
          onNewMissionClick={() => setIsMissionModalOpen(true)}
          currentCompany={currentCompany}
          onOpenCompanySelector={() => setIsCompanyModalOpen(true)}
          dateRange={dateRange}
          onDateRangeChange={setDateRange}
          onOpenHowItWorks={() => setCurrentTab('how_it_works')}
          currentUser={currentUser}
          onOpenLoginModal={() => setIsLoginModalOpen(true)}
          onOpenInviteModal={() => setIsInviteModalOpen(true)}
          onOpenAddCompanyModal={() => setIsCompanyModalOpen(true)}
        />

        {/* Global Notification Banner for Auth State */}
        {authBannerNotice && (
          <div className="bg-indigo-600 text-white text-xs px-6 py-2 flex items-center justify-between shadow-xs animate-fadeIn">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="font-semibold">{authBannerNotice}</span>
            </div>
            <button 
              onClick={() => setAuthBannerNotice(null)}
              className="text-white/80 hover:text-white text-[11px] font-bold cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Client Restricted Workspace Notice */}
        {currentUser.isRestrictedToCompany && !authBannerNotice && (
          <div className="bg-amber-50 border-b border-amber-200/80 px-6 py-2 flex items-center justify-between text-xs text-amber-900">
            <div className="flex items-center gap-2">
              <span className="text-amber-600 font-bold">🔒 Client Portal Mode:</span>
              <span>
                You are currently viewing <strong>{currentUser.companyName}</strong>'s private single-tenant workspace as <em>{currentUser.name}</em> ({currentUser.email}).
              </span>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsInviteModalOpen(true)}
                className="text-amber-800 hover:text-amber-950 font-bold underline cursor-pointer"
              >
                Invite Teammates
              </button>
              <button
                onClick={() => setIsLoginModalOpen(true)}
                className="text-amber-800 hover:text-amber-950 font-bold underline cursor-pointer"
              >
                Switch Account / Sign In
              </button>
            </div>
          </div>
        )}

        {/* Scrollable View Router */}
        <main className="flex-1 overflow-y-auto pb-12">
          {currentTab === 'overview' && (
            <OverviewView
              experienceScore={dynamicMetrics.experienceScore}
              scoreDelta={dynamicMetrics.scoreDelta}
              scoreDeltaPositive={dynamicMetrics.scoreDeltaPositive}
              industryBenchmark={dynamicMetrics.industryBenchmark}
              missionsRun={dynamicMetrics.missionsRun}
              missionsTrend={dynamicMetrics.missionsTrend}
              criticalGapsCount={dynamicMetrics.criticalGapsCount}
              customerPainSignals={dynamicMetrics.customerPainSignals}
              customerPainTrend={dynamicMetrics.customerPainTrend}
              comparisonSubtext={dynamicMetrics.comparisonSubtext}
              sparklineData={dynamicMetrics.sparklineData}
              isRealTimeLive={dateRange.isRealTimeLive}
              gaps={gapsData.length > 0 ? gapsData : dateFilteredData.gaps}
              categoryScores={dynamicCategoryScores}
              changeRadarItems={radarItemsData}
              arenaLanes={lanesData}
              aiInsight={aiInsightData || dateFilteredData.aiInsight}
              onNavigate={setCurrentTab}
              onSelectGap={handleSelectGap}
              onSelectRadarItem={handleSelectRadarItem}
              onSelectLane={handleSelectLane}
              onViewEvidence={() => setIsEvidenceModalOpen(true)}
              onOpenMissionBrief={() => setIsMissionModalOpen(true)}
              activeMission={activeMission}
              currentCompany={currentCompany}
            />
          )}

          {currentTab === 'arena' && (
            <ExperienceArenaView
              lanes={lanesData}
              onOpenNewMission={() => setIsMissionModalOpen(true)}
              onValidateHumans={() => setIsHumanModalOpen(true)}
              onGenerateExperiment={(lane) => setIsExperimentModalOpen(true)}
              activeMission={activeMission}
              isSimulating={isMissionSimulating}
              simulatingMessage={simulatingMessage}
              currentCompany={currentCompany}
              onReRunMission={executeMissionSimulation}
              comparisonDetails={comparisonDetails}
              missionsList={missionsList}
              onSelectMission={handleRunMissionFromLibrary}
              onLaunchCustomPrompt={(prompt, category) => handleLaunchMission({ prompt, title: `Custom: ${prompt.slice(0, 36)}...`, category: category || 'Availability' })}
              onOpenMissionLab={(theme) => {
                setSelectedPainTheme(theme || null);
                setIsMissionLabOpen(true);
              }}
            />
          )}

          {currentTab === 'benchmarks' && (
            <BenchmarksView
              categoryScores={dynamicCategoryScores}
              personaBenchmarks={mockPersonaBenchmarks}
              benchmarkTrends={dateFilteredData.benchmarkTrends}
              dateRange={dateRange}
              currentCompany={currentCompany}
            />
          )}

          {(currentTab === 'journey_library' || currentTab === 'missions') && (
            <JourneyLibraryView
              missions={missionsList}
              onRunMission={handleRunMissionFromLibrary}
              onOpenMissionBuilder={() => setIsMissionModalOpen(true)}
            />
          )}

          {currentTab === 'how_it_works' && (
            <HowItWorksView
              currentCompany={currentCompany}
              onNavigate={setCurrentTab}
              onOpenMissionBuilder={() => setIsMissionModalOpen(true)}
              onRunMission={handleRunMissionFromLibrary}
            />
          )}

          {currentTab === 'change_radar' && (
            <ChangeRadarView
              items={radarItemsData}
              onSelectItem={handleSelectRadarItem}
              currentCompany={currentCompany}
              dateRange={dateRange}
            />
          )}

          {(currentTab === 'customer_signals' || currentTab === 'mission_lab') && (
            <CustomerSignalsView
              currentCompany={currentCompany}
              dateRange={dateRange}
              dataset={dateFilteredData.customerSignals}
              onOpenMissionLab={(theme) => {
                setSelectedPainTheme(theme);
                setIsMissionLabOpen(true);
              }}
              onOpenExperiment={() => setIsExperimentModalOpen(true)}
              onLaunchMissionWithPrompt={(prompt, title, category) => {
                handleLaunchMission({
                  title,
                  category: category || 'Availability',
                  prompt,
                  device: 'desktop',
                  persona: 'urgent_need',
                  targetSites: [
                    `${currentCompany.name} (Your Site)`,
                    ...(currentCompany.primaryCompetitors || ['Amazon', 'Walmart', 'Target'])
                  ],
                  frequency: 'daily'
                });
              }}
            />
          )}

          {currentTab === 'insights' && (
            <InsightsView
              insights={dynamicInsightsList}
              onViewEvidence={() => setIsEvidenceModalOpen(true)}
              onGenerateExperiment={() => setIsExperimentModalOpen(true)}
            />
          )}

          {currentTab === 'reports' && (
            <ReportsView 
              reports={dynamicReports}
              dateRange={dateRange}
              currentCompany={currentCompany}
              lanes={lanesData}
              gaps={gapsData}
              activeMission={activeMission}
            />
          )}

          {currentTab === 'ask_market' && (
            <AskTheMarketView
              onOpenEvidenceModal={() => setIsEvidenceModalOpen(true)}
              currentCompany={currentCompany}
            />
          )}

          {(currentTab === 'settings' || currentTab === 'integrations' || currentTab === 'team' || currentTab === 'help') && (
            <SettingsView
              currentCompany={currentCompany}
              onUpdateCompany={handleUpdateCompany}
              onOpenCompanySelector={() => setIsCompanyModalOpen(true)}
              currentUser={currentUser}
              onOpenLoginModal={() => setIsLoginModalOpen(true)}
              onOpenInviteModal={() => setIsInviteModalOpen(true)}
            />
          )}
        </main>
      </div>

      {/* 3. Global Interactive Modals */}
      <CompanySelectorModal
        isOpen={isCompanyModalOpen}
        onClose={() => setIsCompanyModalOpen(false)}
        currentCompany={currentCompany}
        companies={companiesList}
        onSelectCompany={handleSelectCompany}
        onAddCustomCompany={handleAddCustomCompany}
        currentUser={currentUser}
        onOpenLoginModal={() => setIsLoginModalOpen(true)}
        onOpenInviteModal={() => setIsInviteModalOpen(true)}
      />

      <CompanyLoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        companies={companiesList}
        currentCompany={currentCompany}
        onLogin={handleUserLogin}
        onOpenInviteModal={() => {
          setIsLoginModalOpen(false);
          setIsInviteModalOpen(true);
        }}
        invites={invitesList}
        onAddNewCompanyClick={() => {
          setIsLoginModalOpen(false);
          setIsCompanyModalOpen(true);
        }}
      />

      <CompanyInviteModal
        isOpen={isInviteModalOpen}
        onClose={() => setIsInviteModalOpen(false)}
        currentCompany={currentCompany}
        companies={companiesList}
        invites={invitesList}
        onAddInvite={handleAddInvite}
        onRevokeInvite={handleRevokeInvite}
        onAcceptInviteSimulate={handleSimulateInviteLogin}
        onAddNewCompanyClick={() => {
          setIsInviteModalOpen(false);
          setIsCompanyModalOpen(true);
        }}
      />

      <MissionBuilderModal
        isOpen={isMissionModalOpen}
        onClose={() => setIsMissionModalOpen(false)}
        onLaunchMission={handleLaunchMission}
        currentCompany={currentCompany}
      />

      <EvidenceModal
        isOpen={isEvidenceModalOpen}
        onClose={() => setIsEvidenceModalOpen(false)}
        lanes={lanesData}
      />

      <HumanValidationModal
        isOpen={isHumanModalOpen}
        onClose={() => setIsHumanModalOpen(false)}
        missionTitle={activeMission?.prompt || activeMission?.title || 'Customer Mission'}
      />

      <ExperimentModal
        isOpen={isExperimentModalOpen}
        onClose={() => setIsExperimentModalOpen(false)}
        gap={selectedGap}
      />

      <MissionLabModal
        isOpen={isMissionLabOpen}
        onClose={() => setIsMissionLabOpen(false)}
        theme={selectedPainTheme}
        currentCompany={currentCompany}
        onLaunchExperimentModal={(theme) => {
          setIsMissionLabOpen(false);
          setIsExperimentModalOpen(true);
        }}
      />
    </div>
  );
}
