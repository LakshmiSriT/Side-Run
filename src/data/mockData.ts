import {
  Mission,
  CompetitorLane,
  StepLog,
  ExperienceGap,
  ChangeRadarItem,
  CategoryScore,
  PersonaScore,
  AIInsightItem,
  CompanyProfile,
  CustomerPainTheme,
  CustomerFeedbackItem,
  UserProfile,
  CompanyInvite
} from '../types';

export const INITIAL_SCORE = 76;
export const INDUSTRY_BENCHMARK = 81;
export const MISSIONS_RUN = 128;
export const CRITICAL_GAPS_COUNT = 3;

export const CATEGORY_SCORES: CategoryScore[] = [
  { name: 'Search & Discovery', yourScore: 66, industryScore: 80, top10Score: 92, gap: -14 },
  { name: 'Availability', yourScore: 61, industryScore: 78, top10Score: 92, gap: -17 },
  { name: 'Checkout', yourScore: 87, industryScore: 82, top10Score: 91, gap: 5 },
  { name: 'Fulfillment', yourScore: 72, industryScore: 76, top10Score: 89, gap: -4 },
  { name: 'Support & Returns', yourScore: 91, industryScore: 79, top10Score: 89, gap: 12 },
  { name: 'Product Comparison', yourScore: 68, industryScore: 74, top10Score: 88, gap: -6 },
];

export const TOP_EXPERIENCE_GAPS: ExperienceGap[] = [
  {
    id: 'gap-pickup',
    title: 'Pickup Availability',
    category: 'Availability',
    description: 'Find pickup options easily',
    yourScore: 61,
    industryScore: 79,
    gap: -18,
    customerSignalsCount: 128,
    customerSignalsTrend: '↑ 24%',
    painThemeId: 'theme-inv-visibility',
    observation: 'Ulta Beauty & Amazon Luxury surface store pickup availability directly on search results and product grid cards. Sephora requires users to navigate into the PDP, select store location, and await an AJAX inventory check.',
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
        name: 'Ulta Beauty',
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
    yourScore: 66,
    industryScore: 80,
    gap: -14,
    customerSignalsCount: 84,
    customerSignalsTrend: '↑ 11%',
    painThemeId: 'theme-delivery-timing',
    observation: 'Search query autocomplete does not filter by in-stock attributes. 4 out of 6 competitors offer instant faceted search chips on query entry.',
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
        name: 'Ulta Beauty',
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
    yourScore: 68,
    industryScore: 75,
    gap: -7,
    customerSignalsCount: 72,
    customerSignalsTrend: '→ 0%',
    painThemeId: 'theme-search-relevance',
    observation: 'Shoppers must open multiple browser tabs or backtrack to compare active skincare formula ingredients (ceramides, hyaluronic acid, SPF rating). Ulta & Nordstrom offer a side-by-side comparison drawer.',
    hypothesis: 'Side-by-side spec comparison directly from PLP increases confidence for high-value considered purchases.',
    recommendation: 'Deploy a floating active formula comparison drawer on skincare and cosmetic categories.',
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
        name: 'Ulta Beauty',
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
    yourScore: 91,
    industryScore: 79,
    gap: 12,
    customerSignalsCount: 41,
    customerSignalsTrend: '↓ 4%',
    painThemeId: 'theme-returns-info',
    observation: 'Your 1-click in-store return barcode and instant QR code dropoff leads the industry in minimal steps (2 interactions vs 5 on competitors).',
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
    yourScore: 87,
    industryScore: 82,
    gap: 5,
    customerSignalsCount: 34,
    customerSignalsTrend: '→ 0%',
    painThemeId: 'theme-checkout-errors',
    observation: 'Native Apple Pay and Google Pay express buttons enable single-tap completion, outperforming Walmart by 14% on completion speed.',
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
        name: 'Walmart',
        interactions: 4,
        time: '42 sec',
        pdpRequired: 'No',
        storeSelectionFirst: 'No',
      }
    }
  },
];

export const CHANGE_RADAR_ITEMS: ChangeRadarItem[] = [
  {
    id: 'cr-1',
    competitor: 'Amazon',
    logo: 'amazon',
    title: 'Improved pickup filters in search results',
    summary: 'Surfaced "Get It Today" and nearby Hub Locker pickup toggle directly under the search bar on both mobile & desktop.',
    timeAgo: '2h ago',
    type: 'major_improvement',
    previousMetric: '5 steps (PDP required)',
    currentMetric: '3 steps (Instant on PLP)',
    pdpImpact: 'Eliminated mandatory PDP visit for local pickup confirmation',
    category: 'Availability',
    isCompetitorTracked: true
  },
  {
    id: 'cr-2',
    competitor: 'Walmart',
    logo: 'walmart',
    title: 'Reduced checkout steps from 6 to 4',
    summary: 'Consolidated address selection, fulfillment choice, and payment into a unified single-scroll modal.',
    timeAgo: '1d ago',
    type: 'major_improvement',
    previousMetric: '6 interactions (58s)',
    currentMetric: '4 interactions (36s)',
    pdpImpact: 'Checkout completion velocity improved by 38%',
    category: 'Checkout',
    isCompetitorTracked: true
  },
  {
    id: 'cr-3',
    competitor: 'Target',
    logo: 'target',
    title: 'Added product comparison tool on PDP',
    summary: 'Introduced an inline "Compare with similar items" collapsible matrix showing key technical specs.',
    timeAgo: '2d ago',
    type: 'minor_improvement',
    previousMetric: 'Manual tab hopping',
    currentMetric: '1-click spec overlay',
    pdpImpact: 'Comparison friction reduced by 40%',
    category: 'Product Evaluation',
    isCompetitorTracked: true
  },
  {
    id: 'cr-4',
    competitor: 'Best Buy',
    logo: 'bestbuy',
    title: 'Enhanced availability visibility on PLP',
    summary: 'Added real-time "Ready in 1 Hour at Downtown Store" badge with green stock indicator on grid cards.',
    timeAgo: '3d ago',
    type: 'major_improvement',
    previousMetric: '4 steps',
    currentMetric: '2 steps',
    pdpImpact: 'Direct search-to-cart conversion optimized',
    category: 'Availability',
    isCompetitorTracked: true
  },
  {
    id: 'cr-5',
    competitor: 'Home Depot',
    logo: 'homedepot',
    title: 'Added AI assistant for product guidance',
    summary: 'Integrated conversational project scoping assistant helping users select battery compatibility and matching drill bits.',
    timeAgo: '3d ago',
    type: 'new_functionality',
    previousMetric: 'Static search',
    currentMetric: 'Guided tool finder',
    pdpImpact: 'Spec disambiguation assistance for DIY personas',
    category: 'Search & Discovery',
    isCompetitorTracked: true
  },
  {
    id: 'cr-6',
    competitor: 'Lowe\'s',
    logo: 'lowes',
    title: 'Redesigned mobile filter sheet',
    summary: 'Changed multi-select checkboxes to sticky chips at bottom of viewport.',
    timeAgo: '5d ago',
    type: 'ui_change',
    previousMetric: 'Full page filter reload',
    currentMetric: 'Instant client-side filter',
    pdpImpact: 'Smoother mobile filtering experience',
    category: 'Search & Discovery',
    isCompetitorTracked: false
  }
];

export const PERSONA_BENCHMARKS: PersonaScore[] = [
  {
    persona: 'General Customer',
    score: 81,
    industryScore: 82,
    description: 'Standard end-to-end mission completion without extreme constraints.',
    keyFriction: 'Minor delays on secondary filter refinement.'
  },
  {
    persona: 'Expert Customer',
    score: 88,
    industryScore: 84,
    description: 'Attempts direct high-intent search, specific model SKUs, and immediate carting.',
    keyFriction: 'Search SKU lookup is fast; excellent technical specs on PDP.'
  },
  {
    persona: 'New Customer',
    score: 64,
    industryScore: 76,
    description: 'Assumes zero prior knowledge of brand hierarchy, jargon, or navigation menus.',
    keyFriction: 'Confused by tool battery ecosystem terms (e.g., bare tool vs kit vs brushless).'
  },
  {
    persona: 'Urgent-Need Customer',
    score: 59,
    industryScore: 80,
    description: 'Requires same-day or 2-hour local pickup before 5:00 PM.',
    keyFriction: 'Severe friction: must open PDP and manually change store to check stock.'
  },
  {
    persona: 'Budget Shopper',
    score: 77,
    industryScore: 78,
    description: 'Prioritizes total landed price, coupon codes, and bundle promotions.',
    keyFriction: 'Promo code field hidden behind collapsible accordion at payment step.'
  },
  {
    persona: 'Keyboard / Accessibility',
    score: 54,
    industryScore: 71,
    description: 'Relies strictly on keyboard Tab/Enter and ARIA screen reader semantic landmarks.',
    keyFriction: 'Store selector modal traps keyboard focus without clear Escape key binding.'
  }
];

export const INITIAL_ARENA_LANES: CompetitorLane[] = [
  {
    id: 'lane-yoursite',
    siteName: 'Your Site',
    logo: 'acme',
    isUserSite: true,
    status: 'completed',
    currentStepIndex: 6,
    totalSteps: 7,
    interactionCount: 7,
    elapsedSeconds: 63,
    errorsCount: 1,
    success: true,
    score: 61,
    pdpRequired: true,
    storeSelectionFirst: true,
    steps: [
      {
        timestamp: '00:00',
        stepNumber: 1,
        stepName: 'Homepage Loaded',
        action: 'Navigate to https://acme.retail.com',
        reason: 'Initialize mission from root landing page.',
        confidence: 0.99,
        pageUrl: 'https://acme.retail.com',
        pageTitle: 'Acme Retail - Home & Hardware',
        outcome: 'Page ready, search bar detected.',
        screenshotType: 'home',
        screenDetail: {
          headline: 'Hardware & Tools Spring Sale',
          subtext: 'Shop drills, saws, and cordless power kits.',
          primaryButton: 'Browse Catalog',
          hasPickupBadge: false,
          price: '$129.00'
        }
      },
      {
        timestamp: '00:08',
        stepNumber: 2,
        stepName: 'Keyword Search',
        action: 'Type "cordless drill" and press Enter',
        reason: 'Locate category matching user drill query.',
        confidence: 0.98,
        pageUrl: 'https://acme.retail.com/search?q=cordless+drill',
        pageTitle: 'Search Results: cordless drill',
        outcome: 'Returned 48 results; no pickup filter on first fold.',
        screenshotType: 'search',
        screenDetail: {
          headline: 'Search: "cordless drill"',
          subtext: '48 items found. Filters available in left rail.',
          primaryButton: 'Sort By: Relevance',
          hasPickupBadge: false,
          price: '$99.00 - $249.00'
        }
      },
      {
        timestamp: '00:20',
        stepNumber: 3,
        stepName: 'Price Filter Constraint',
        action: 'Set Max Price to $150.00',
        reason: 'Mission constraint requires price <= $150.',
        confidence: 0.95,
        pageUrl: 'https://acme.retail.com/search?q=cordless+drill&maxPrice=150',
        pageTitle: 'Filtered Drills under $150',
        outcome: 'Results updated to 18 products.',
        screenshotType: 'plp',
        screenDetail: {
          headline: 'DeWalt 20V Max Cordless Drill Kit',
          subtext: 'Model DCD771C2 | 4.7 Stars (1,240 reviews)',
          primaryButton: 'View Details',
          hasPickupBadge: false,
          price: '$129.00'
        }
      },
      {
        timestamp: '00:32',
        stepNumber: 4,
        stepName: 'Product Selected (PDP Open)',
        action: 'Click "DeWalt 20V Max Cordless Drill Kit"',
        reason: 'Cannot determine pickup availability from product list card; must open PDP.',
        confidence: 0.94,
        pageUrl: 'https://acme.retail.com/p/dewalt-20v-drill-dcd771c2',
        pageTitle: 'DeWalt 20V Cordless Drill - Acme Retail',
        outcome: 'PDP opened. Store stock shows "Check Nearby Stores".',
        screenshotType: 'pdp',
        screenDetail: {
          headline: 'DeWalt 20V Max Cordless Drill Kit ($129)',
          subtext: 'Fulfillment: Standard Shipping (3-5 days) or Store Pickup',
          primaryButton: 'Check Nearby Stores',
          hasPickupBadge: false,
          price: '$129.00'
        }
      },
      {
        timestamp: '00:44',
        stepNumber: 5,
        stepName: 'Store Location Modal',
        action: 'Click "Check Nearby Stores" and enter ZIP 94103',
        reason: 'Identify if item is available today at local warehouse.',
        confidence: 0.92,
        pageUrl: 'https://acme.retail.com/stores/modal',
        pageTitle: 'Store Inventory Selector',
        outcome: 'Store list modal opened.',
        screenshotType: 'store_modal',
        screenDetail: {
          headline: 'Select Pickup Location',
          subtext: 'Downtown SF Store (1.2 miles) — 4 in stock today!',
          primaryButton: 'Set as My Store & Pick Up',
          hasPickupBadge: true,
          pickupLocation: 'Downtown SF Store',
          price: '$129.00'
        }
      },
      {
        timestamp: '00:52',
        stepNumber: 6,
        stepName: 'Friction / Error Encountered',
        action: 'Click "Set as My Store & Pick Up"',
        reason: 'Modal backdrop click caused focus loss error before confirming.',
        confidence: 0.81,
        pageUrl: 'https://acme.retail.com/p/dewalt-20v-drill-dcd771c2',
        pageTitle: 'DeWalt 20V Cordless Drill - Acme Retail',
        outcome: 'Retry required. Modal reopened and store confirmed.',
        isError: true,
        screenshotType: 'pdp',
        screenDetail: {
          headline: 'DeWalt 20V Max Drill — Ready for Pickup Today',
          subtext: 'Pickup Ready in 2 Hours at Downtown SF Store',
          primaryButton: 'Add to Cart for Free Pickup',
          hasPickupBadge: true,
          pickupLocation: 'Downtown SF (4 in stock)',
          price: '$129.00'
        }
      },
      {
        timestamp: '01:03',
        stepNumber: 7,
        stepName: 'Mission Accomplished',
        action: 'Click "Add to Cart for Free Pickup"',
        reason: 'Confirmed item satisfies price ($129 < $150) and pickup today criteria.',
        confidence: 0.99,
        pageUrl: 'https://acme.retail.com/cart',
        pageTitle: 'Shopping Cart - 1 Item Ready for Pickup',
        outcome: 'Success! Mission criteria fully verified.',
        screenshotType: 'cart',
        screenDetail: {
          headline: 'Cart: 1 Item (Pickup Today)',
          subtext: 'DeWalt 20V Drill ($129.00) — Ready in 2 Hours',
          primaryButton: 'Proceed to Checkout',
          hasPickupBadge: true,
          price: '$129.00'
        }
      }
    ]
  },
  {
    id: 'lane-amazon',
    siteName: 'Amazon',
    logo: 'amazon',
    isUserSite: false,
    status: 'completed',
    currentStepIndex: 2,
    totalSteps: 3,
    interactionCount: 3,
    elapsedSeconds: 28,
    errorsCount: 0,
    success: true,
    score: 92,
    pdpRequired: false,
    storeSelectionFirst: false,
    steps: [
      {
        timestamp: '00:00',
        stepNumber: 1,
        stepName: 'Homepage Search',
        action: 'Search "cordless drill under $150 pickup today"',
        reason: 'Direct natural intent search on Amazon search engine.',
        confidence: 0.99,
        pageUrl: 'https://amazon.com/s?k=cordless+drill',
        pageTitle: 'Amazon.com: Cordless Drills',
        outcome: 'Search results rendered with instant pickup filter pill.',
        screenshotType: 'search',
        screenDetail: {
          headline: 'Search Results: Cordless Drills',
          subtext: 'Filter applied: Under $150 | Same-Day Pickup',
          primaryButton: 'Prime Pickup Today Filter',
          hasPickupBadge: true,
          price: '$89.00'
        }
      },
      {
        timestamp: '00:14',
        stepNumber: 2,
        stepName: 'Instant Pickup Filter Toggle',
        action: 'Click "Get It Today / Locker Pickup"',
        reason: 'Immediately satisfies fulfillment constraint without visiting PDP.',
        confidence: 0.98,
        pageUrl: 'https://amazon.com/s?k=cordless+drill&pickup=today',
        pageTitle: 'Amazon.com: Today Pickup Drills',
        outcome: 'Grid refreshed with 12 in-stock items with green pickup badges.',
        screenshotType: 'plp',
        screenDetail: {
          headline: 'Craftsman V20 Cordless Drill ($79.99)',
          subtext: 'Pick up today by 4 PM at Whole Foods Market Hub Locker (0.8 mi)',
          primaryButton: 'Add to Cart',
          hasPickupBadge: true,
          pickupLocation: 'Whole Foods Locker (0.8 mi)',
          price: '$79.99'
        }
      },
      {
        timestamp: '00:28',
        stepNumber: 3,
        stepName: '1-Click Add to Cart from Grid',
        action: 'Click "Add to Cart for Today Pickup"',
        reason: 'Accomplished in 3 actions without opening PDP.',
        confidence: 0.99,
        pageUrl: 'https://amazon.com/cart',
        pageTitle: 'Amazon.com Shopping Cart',
        outcome: 'Success! 28s total elapsed time.',
        screenshotType: 'cart',
        screenDetail: {
          headline: 'Added to Cart: Craftsman V20 Drill ($79.99)',
          subtext: 'Pickup Today at Locker — Confirmed',
          primaryButton: 'Proceed to Checkout',
          hasPickupBadge: true,
          price: '$79.99'
        }
      }
    ]
  },
  {
    id: 'lane-walmart',
    siteName: 'Walmart',
    logo: 'walmart',
    isUserSite: false,
    status: 'completed',
    currentStepIndex: 3,
    totalSteps: 4,
    interactionCount: 4,
    elapsedSeconds: 42,
    errorsCount: 0,
    success: true,
    score: 86,
    pdpRequired: false,
    storeSelectionFirst: false,
    steps: [
      {
        timestamp: '00:00',
        stepNumber: 1,
        stepName: 'Search Entry',
        action: 'Search "cordless drill"',
        reason: 'Initialize search.',
        confidence: 0.99,
        pageUrl: 'https://walmart.com/search?q=cordless+drill',
        pageTitle: 'Cordless Drills - Walmart.com',
        outcome: 'Search page with top department filters.',
        screenshotType: 'search',
        screenDetail: {
          headline: 'Cordless Drills in Tools',
          subtext: 'How do you want your item? Pickup | Shipping | Delivery',
          primaryButton: 'Pickup Toggle',
          hasPickupBadge: false,
          price: '$69.00'
        }
      },
      {
        timestamp: '00:15',
        stepNumber: 2,
        stepName: 'Fulfillment Header Toggle',
        action: 'Select "Pickup" in top fulfillment banner',
        reason: 'Filter all store inventory to selected local supercenter.',
        confidence: 0.97,
        pageUrl: 'https://walmart.com/search?q=cordless+drill&fulfillment=pickup',
        pageTitle: 'Pickup Today Drills - Walmart.com',
        outcome: 'Grid updated with local inventory.',
        screenshotType: 'plp',
        screenDetail: {
          headline: 'Hart 20V Cordless 1/2" Drill Driver Kit',
          subtext: 'Free pickup today at San Jose Supercenter (Aisle H14)',
          primaryButton: 'Add to Cart',
          hasPickupBadge: true,
          pickupLocation: 'San Jose Supercenter',
          price: '$69.00'
        }
      },
      {
        timestamp: '00:29',
        stepNumber: 3,
        stepName: 'Price Refine',
        action: 'Select "$50 - $100" filter chip',
        reason: 'Ensure price is below $150.',
        confidence: 0.96,
        pageUrl: 'https://walmart.com/search?q=drill&price=50-100',
        pageTitle: 'Filtered Drills',
        outcome: '9 drills available for pickup.',
        screenshotType: 'plp',
        screenDetail: {
          headline: 'Hart 20V Cordless Drill ($69.00)',
          subtext: 'In stock at San Jose Supercenter — Ready in 2 hours',
          primaryButton: 'Add to Cart',
          hasPickupBadge: true,
          price: '$69.00'
        }
      },
      {
        timestamp: '00:42',
        stepNumber: 4,
        stepName: 'Grid Carting Complete',
        action: 'Click "Add to Cart"',
        reason: 'Mission satisfied in 4 interactions.',
        confidence: 0.99,
        pageUrl: 'https://walmart.com/cart',
        pageTitle: 'Walmart Cart',
        outcome: 'Success in 42 seconds.',
        screenshotType: 'cart',
        screenDetail: {
          headline: 'Cart: Hart 20V Drill ($69.00)',
          subtext: 'Curbside Pickup Today',
          primaryButton: 'Check Out',
          hasPickupBadge: true,
          price: '$69.00'
        }
      }
    ]
  },
  {
    id: 'lane-homedepot',
    siteName: 'Home Depot',
    logo: 'homedepot',
    isUserSite: false,
    status: 'completed',
    currentStepIndex: 4,
    totalSteps: 5,
    interactionCount: 5,
    elapsedSeconds: 51,
    errorsCount: 0,
    success: true,
    score: 84,
    pdpRequired: false,
    storeSelectionFirst: true,
    steps: [
      {
        timestamp: '00:00',
        stepNumber: 1,
        stepName: 'Homepage Loaded',
        action: 'Navigate to HomeDepot.com',
        reason: 'Root initialization.',
        confidence: 0.99,
        pageUrl: 'https://homedepot.com',
        pageTitle: 'The Home Depot',
        outcome: 'Store auto-detected: Colma #0681.',
        screenshotType: 'home',
        screenDetail: {
          headline: 'Store: Colma #0681 (Open until 9 PM)',
          subtext: 'Pro Tools & Hardware Superstore',
          primaryButton: 'Search',
          hasPickupBadge: true,
          pickupLocation: 'Colma #0681',
          price: '$99.00'
        }
      },
      {
        timestamp: '00:12',
        stepNumber: 2,
        stepName: 'Search Drill',
        action: 'Search "cordless drill"',
        reason: 'Execute query.',
        confidence: 0.98,
        pageUrl: 'https://homedepot.com/b/Tools-Drills/N-5yc1vZc252',
        pageTitle: 'Cordless Drills - Power Tools',
        outcome: 'PLP loaded with in-store inventory counts.',
        screenshotType: 'plp',
        screenDetail: {
          headline: 'Ryobi ONE+ 18V Cordless 1/2" Drill/Driver',
          subtext: 'Store SKU #100234 | 14 in stock in Aisle 12, Bay 004',
          primaryButton: 'Pick Up In Store Today',
          hasPickupBadge: true,
          pickupLocation: 'Aisle 12, Bay 004 (14 in stock)',
          price: '$79.00'
        }
      },
      {
        timestamp: '00:26',
        stepNumber: 3,
        stepName: 'Apply "In Stock at Store" Filter',
        action: 'Check "Store In Stock" facet box',
        reason: 'Restrict to items physically in store today.',
        confidence: 0.96,
        pageUrl: 'https://homedepot.com/b/Tools/store-in-stock',
        pageTitle: 'In Store Drills',
        outcome: 'Filtered to 24 in-store models.',
        screenshotType: 'plp',
        screenDetail: {
          headline: 'Ryobi 18V Drill Kit ($79.00)',
          subtext: 'Ready for Store Pickup in 2 Hours or Curbside',
          primaryButton: 'Pick Up in Store Today',
          hasPickupBadge: true,
          price: '$79.00'
        }
      },
      {
        timestamp: '00:39',
        stepNumber: 4,
        stepName: 'Check Price Constraint',
        action: 'Verify price $79 <= $150',
        reason: 'Price constraint validated.',
        confidence: 0.99,
        pageUrl: 'https://homedepot.com/b/Tools/store-in-stock',
        pageTitle: 'In Store Drills',
        outcome: 'Constraint verified.',
        screenshotType: 'plp',
        screenDetail: {
          headline: 'Ryobi 18V Drill Kit ($79.00)',
          subtext: 'Included battery, charger & bag',
          primaryButton: 'Pick Up in Store Today',
          hasPickupBadge: true,
          price: '$79.00'
        }
      },
      {
        timestamp: '00:51',
        stepNumber: 5,
        stepName: 'Fulfillment Order Initiated',
        action: 'Click "Pick Up in Store Today"',
        reason: 'Completed in 5 interactions without opening PDP.',
        confidence: 0.99,
        pageUrl: 'https://homedepot.com/cart',
        pageTitle: 'Cart - Store Pickup',
        outcome: 'Success in 51 seconds.',
        screenshotType: 'cart',
        screenDetail: {
          headline: 'Store Pickup: Colma #0681',
          subtext: 'Ryobi 18V Drill ($79.00) — Ready in 2 Hours',
          primaryButton: 'Proceed to Checkout',
          hasPickupBadge: true,
          price: '$79.00'
        }
      }
    ]
  }
];

export const STANDARDIZED_MISSIONS: Mission[] = [
  {
    id: 'm-1',
    title: 'Find a specific product',
    category: 'Search & Discovery',
    prompt: 'Locate DeWalt 20V Max 1/2-Inch Cordless Drill model DCD771C2 and verify exact SKU match.',
    device: 'desktop',
    persona: 'general',
    frequency: 'daily',
    targetSites: ['Your Site', 'Amazon', 'Walmart', 'Home Depot'],
    lastRun: 'Today, 11:30 AM',
    status: 'completed',
    score: 84
  },
  {
    id: 'm-2',
    title: 'Find something available for pickup today',
    category: 'Availability',
    prompt: 'Find a cordless drill under $150 that is available for pickup today at the nearest local store.',
    device: 'desktop',
    persona: 'urgent_need',
    frequency: 'daily',
    targetSites: ['Your Site', 'Amazon', 'Walmart', 'Home Depot'],
    lastRun: 'Live (Aug 16)',
    status: 'completed',
    score: 61,
    constraints: {
      maxPrice: 150,
      fulfillment: 'pickup_today',
      locationZip: '94103'
    }
  },
  {
    id: 'm-3',
    title: 'Find the lowest-priced suitable product',
    category: 'Pricing',
    prompt: 'Find the cheapest 20V cordless power drill satisfying basic DIY drilling requirements with battery included.',
    device: 'mobile',
    persona: 'price_sensitive',
    frequency: 'weekly',
    targetSites: ['Your Site', 'Amazon', 'Walmart', 'Target'],
    lastRun: 'Yesterday',
    status: 'completed',
    score: 77,
    constraints: {
      fulfillment: 'any'
    }
  },
  {
    id: 'm-4',
    title: 'Compare two products',
    category: 'Product Evaluation',
    prompt: 'Compare specifications (battery voltage, torque, warranty, weight) between Milwaukee M18 and DeWalt 20V drills.',
    device: 'desktop',
    persona: 'expert',
    frequency: 'weekly',
    targetSites: ['Your Site', 'Amazon', 'Home Depot', 'Target'],
    lastRun: '2 days ago',
    status: 'completed',
    score: 68
  },
  {
    id: 'm-5',
    title: 'Determine fastest fulfillment option',
    category: 'Fulfillment',
    prompt: 'Determine the earliest guaranteed delivery date vs pickup hour for a replacement drill battery.',
    device: 'mobile',
    persona: 'urgent_need',
    frequency: 'weekly',
    targetSites: ['Your Site', 'Amazon', 'Walmart', 'Best Buy'],
    lastRun: '3 days ago',
    status: 'completed',
    score: 72
  },
  {
    id: 'm-6',
    title: 'Determine return eligibility and window',
    category: 'Returns',
    prompt: 'Find whether an open-box power tool purchased online can be returned to a local store within 30 days.',
    device: 'desktop',
    persona: 'new_customer',
    frequency: 'monthly',
    targetSites: ['Your Site', 'Amazon', 'Walmart', 'Home Depot'],
    lastRun: '4 days ago',
    status: 'completed',
    score: 91
  },
  {
    id: 'm-7',
    title: 'Verify warranty & replacement parts support',
    category: 'Support',
    prompt: 'Find manufacturer 3-year warranty policy and replacement chuck parts manual for cordless tools.',
    device: 'desktop',
    persona: 'general',
    frequency: 'monthly',
    targetSites: ['Your Site', 'Home Depot', 'Amazon'],
    lastRun: '5 days ago',
    status: 'completed',
    score: 83
  }
];

export const AI_INSIGHT: AIInsightItem = {
  id: 'insight-1',
  title: 'Pickup Availability Visibility Gap',
  summary: 'Competitors are making pickup availability more visible earlier in the journey. 4 out of 6 peer retailers moved local stock status directly onto search results and catalog cards.',
  recommendedAction: 'Consider showing store-level availability directly on search results and product cards to eliminate 4 unnecessary navigation steps.',
  evidence: [
    'Amazon: Instant "Get It Today" Locker filter on PLP (3 steps total)',
    'Walmart: Top fulfillment banner sets local store context on first query (4 steps)',
    'Home Depot: Shows "Aisle 12, Bay 4 (14 in stock)" directly on card (5 steps)',
    'Your Site: Requires PDP visit + Store selector modal + AJAX reload (7 steps)'
  ],
  feedback: null,
  isNew: true
};

export const INSIGHTS_LIST: AIInsightItem[] = [
  AI_INSIGHT,
  {
    id: 'insight-2',
    title: 'Checkout Friction Compression Opportunity',
    summary: 'Walmart reduced total checkout steps by 38% through a single-scroll consolidated sheet. Your site currently has 5 steps.',
    recommendedAction: 'Prototype express 1-tap Apple Pay/Google Pay drawer directly from the shopping cart.',
    evidence: [
      'Walmart: 4 interactions (36s total duration)',
      'Your Site: 5 interactions (48s total duration)'
    ],
    feedback: null,
    isNew: true
  },
  {
    id: 'insight-3',
    title: 'Tool Ecosystem Compatibility Disambiguation',
    summary: 'Home Depot added a live AI tool compatibility guide which increased DIY buyer task completion rate by 22%.',
    recommendedAction: 'Add battery & tool kit compatibility indicators to product comparison cards.',
    evidence: [
      'Home Depot: AI assistant scoped battery platform compatibility',
      'Your Site: Customer must read manual PDF for voltage match'
    ],
    feedback: null,
    isNew: false
  }
];

// Preset Company Profiles for Company Selector
export const PRESET_COMPANIES: CompanyProfile[] = [
  {
    id: 'tractor-supply',
    name: 'Tractor Supply Co.',
    domain: 'tractorsupply.com',
    vertical: 'Farm, Ranch & Rural Lifestyle Retail',
    score: 78,
    industryBenchmarkScore: 80,
    primaryCompetitors: ['Rural King', 'Lowe\'s', 'Home Depot', 'Walmart'],
    description: 'Farm, ranch, livestock, pet, workwear, and outdoor living products with local store pickup.',
    badgeColor: 'bg-emerald-700'
  },
  {
    id: 'sephora',
    name: 'Sephora',
    domain: 'sephora.com',
    vertical: 'Beauty & Cosmetics',
    score: 86,
    industryBenchmarkScore: 83,
    primaryCompetitors: ['Ulta Beauty', 'Nordstrom', 'Amazon Luxury', 'Target Beauty'],
    description: 'Prestige cosmetics, skincare, fragrance, and Beauty Insider program.',
    badgeColor: 'bg-pink-600'
  },
  {
    id: 'acme-retail',
    name: 'Acme Retail',
    domain: 'acmeretail.com',
    vertical: 'Home & Hardware',
    score: 76,
    industryBenchmarkScore: 81,
    primaryCompetitors: ['Amazon', 'Walmart', 'Home Depot', 'Lowe\'s'],
    description: 'Specialty home improvement and hardware omnichannel retailer.',
    badgeColor: 'bg-indigo-600'
  },
  {
    id: 'target',
    name: 'Target',
    domain: 'target.com',
    vertical: 'General Merchandise & Retail',
    score: 81,
    industryBenchmarkScore: 81,
    primaryCompetitors: ['Walmart', 'Amazon', 'Costco', 'Kohl\'s'],
    description: 'Mass market general retail with drive-up & same-day fulfillment focus.',
    badgeColor: 'bg-rose-600'
  },
  {
    id: 'best-buy',
    name: 'Best Buy',
    domain: 'bestbuy.com',
    vertical: 'Consumer Electronics',
    score: 74,
    industryBenchmarkScore: 80,
    primaryCompetitors: ['Amazon', 'Walmart', 'B&H Photo', 'Newegg'],
    description: 'Consumer tech, electronics, geek squad services, and appliance retail.',
    badgeColor: 'bg-blue-600'
  },
  {
    id: 'nike',
    name: 'Nike',
    domain: 'nike.com',
    vertical: 'Athletic Footwear & Apparel',
    score: 84,
    industryBenchmarkScore: 82,
    primaryCompetitors: ['Adidas', 'Lululemon', 'Under Armour', 'On Running'],
    description: 'Direct-to-consumer athletic footwear, apparel, and member experiences.',
    badgeColor: 'bg-slate-900'
  },
  {
    id: 'wayfair',
    name: 'Wayfair',
    domain: 'wayfair.com',
    vertical: 'Furniture & Home Decor',
    score: 73,
    industryBenchmarkScore: 79,
    primaryCompetitors: ['IKEA', 'Pottery Barn', 'Target Home', 'Overstock'],
    description: 'Online destination for furniture, decor, and 3D room visualization.',
    badgeColor: 'bg-purple-600'
  },
  {
    id: 'kroger',
    name: 'Kroger',
    domain: 'kroger.com',
    vertical: 'Supermarket & Grocery Delivery',
    score: 77,
    industryBenchmarkScore: 79,
    primaryCompetitors: ['Walmart Grocery', 'Instacart', 'Target', 'Whole Foods'],
    description: 'Supermarket chain with digital coupons, boost delivery, and in-store pickup.',
    badgeColor: 'bg-cyan-600'
  },
  {
    id: 'nordstrom',
    name: 'Nordstrom',
    domain: 'nordstrom.com',
    vertical: 'Luxury Fashion & Department',
    score: 82,
    industryBenchmarkScore: 81,
    primaryCompetitors: ['Bloomingdale\'s', 'Saks Fifth Avenue', 'Macy\'s', 'Neiman Marcus'],
    description: 'High-end department store offering luxury apparel and personal styling.',
    badgeColor: 'bg-amber-700'
  }
];

// Aliases for seamless imports
export const DEFAULT_COMPANY = PRESET_COMPANIES[0];
export const mockCategoryScores = CATEGORY_SCORES;
export const mockExperienceGaps = TOP_EXPERIENCE_GAPS;
export const mockChangeRadarItems = CHANGE_RADAR_ITEMS;
export const mockCompetitorLanes = INITIAL_ARENA_LANES;
export const mockPersonaBenchmarks = PERSONA_BENCHMARKS;
export const mockMissions = STANDARDIZED_MISSIONS;
export const mockAIInsight = AI_INSIGHT;
export const mockInsightsList = INSIGHTS_LIST;
export const mockPresetCompanies = PRESET_COMPANIES;

/**
 * Dynamically generates multi-lane CompetitorLane arrays tailored to a specific CompanyProfile
 * and its primary competitors, keeping the Autonomous Arena, Mission runs, and Change Radar in sync.
 */
export function generateLanesForCompany(company: CompanyProfile): CompetitorLane[] {
  const config = getCompanyMissionConfig(company);
  const compName = company.name || 'Sephora';
  const actualPrice = config.productPrice || config.maxPrice;
  const priceFormatted = `$${actualPrice.toFixed(2)}`;
  const productTitle = config.defaultTitle.replace(/^Store Pickup:\s*/i, '');
  const promptQuery = config.defaultPrompt;

  const userLane: CompetitorLane = {
    id: 'lane-yoursite',
    siteName: `${compName} (Your Site)`,
    logo: company.id || 'sephora',
    isUserSite: true,
    status: 'completed',
    currentStepIndex: 6,
    totalSteps: 7,
    interactionCount: 7,
    elapsedSeconds: 63,
    errorsCount: 1,
    success: true,
    score: company.score || 76,
    pdpRequired: true,
    storeSelectionFirst: true,
    steps: [
      {
        timestamp: '00:00',
        stepNumber: 1,
        stepName: 'Homepage Loaded',
        action: `Navigate to https://${company.domain}`,
        reason: 'Initialize mission from root landing page.',
        confidence: 0.99,
        pageUrl: `https://${company.domain}`,
        pageTitle: `${compName} - ${company.vertical}`,
        outcome: 'Page ready, search bar detected.',
        screenshotType: 'home',
        screenDetail: {
          headline: `${compName} Official Store`,
          subtext: `Browse catalog and explore ${company.vertical.toLowerCase()} deals.`,
          primaryButton: 'Browse Catalog',
          hasPickupBadge: false,
          price: priceFormatted
        }
      },
      {
        timestamp: '00:08',
        stepNumber: 2,
        stepName: 'Keyword Search',
        action: `Type "${promptQuery}" and press Enter`,
        reason: `Locate items matching user requirement: ${promptQuery}.`,
        confidence: 0.98,
        pageUrl: `https://${company.domain}/search?q=${encodeURIComponent(productTitle)}`,
        pageTitle: `Search Results: ${productTitle}`,
        outcome: 'Returned matching catalog results; no pickup filter on first fold.',
        screenshotType: 'search',
        screenDetail: {
          headline: `Search: "${productTitle}"`,
          subtext: 'Catalog items found. Availability filter requires PDP.',
          primaryButton: 'Sort By: Relevance',
          hasPickupBadge: false,
          price: priceFormatted
        }
      },
      {
        timestamp: '00:20',
        stepNumber: 3,
        stepName: 'Price Filter Constraint',
        action: `Set Max Price to $${config.maxPrice.toFixed(2)}`,
        reason: `Mission constraint requires price <= $${config.maxPrice.toFixed(2)}.`,
        confidence: 0.95,
        pageUrl: `https://${company.domain}/search?q=${encodeURIComponent(productTitle)}&maxPrice=${config.maxPrice}`,
        pageTitle: `Filtered Results under $${config.maxPrice}`,
        outcome: 'Results updated to candidate products.',
        screenshotType: 'plp',
        screenDetail: {
          headline: productTitle,
          subtext: 'Best Match | 4.8 Stars (2,400 reviews)',
          primaryButton: 'View Details',
          hasPickupBadge: false,
          price: priceFormatted
        }
      },
      {
        timestamp: '00:32',
        stepNumber: 4,
        stepName: 'Product Selected (PDP Open)',
        action: `Click "${productTitle}"`,
        reason: 'Cannot determine pickup availability from product list card; must open PDP.',
        confidence: 0.94,
        pageUrl: `https://${company.domain}/p/${encodeURIComponent(productTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-'))}`,
        pageTitle: `${productTitle} - ${compName}`,
        outcome: 'PDP opened. Store stock shows "Check Nearby Stores".',
        screenshotType: 'pdp',
        screenDetail: {
          headline: `${productTitle} (${priceFormatted})`,
          subtext: 'Fulfillment: Standard Shipping (3-5 days) or Store Pickup',
          primaryButton: 'Check Nearby Stores',
          hasPickupBadge: false,
          price: priceFormatted
        }
      },
      {
        timestamp: '00:44',
        stepNumber: 5,
        stepName: 'Store Location Modal',
        action: 'Click "Check Nearby Stores" and enter ZIP 94103',
        reason: 'Identify if item is available today at local branch.',
        confidence: 0.92,
        pageUrl: `https://${company.domain}/stores/modal`,
        pageTitle: 'Store Inventory Selector',
        outcome: 'Store list modal opened.',
        screenshotType: 'store_modal',
        screenDetail: {
          headline: 'Select Pickup Location',
          subtext: 'Downtown Store (0.9 miles) — In Stock Today (4 units)',
          primaryButton: 'Set as My Store & Pick Up',
          hasPickupBadge: true,
          pickupLocation: 'Downtown Store',
          price: priceFormatted
        }
      },
      {
        timestamp: '00:52',
        stepNumber: 6,
        stepName: 'Friction / Error Encountered',
        action: 'Click "Set as My Store & Pick Up"',
        reason: 'Modal backdrop click caused focus loss error before confirming.',
        confidence: 0.81,
        pageUrl: `https://${company.domain}/p/${encodeURIComponent(productTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-'))}`,
        pageTitle: `${productTitle} - ${compName}`,
        outcome: 'Retry required. Modal reopened and store confirmed.',
        isError: true,
        screenshotType: 'pdp',
        screenDetail: {
          headline: `${productTitle} — Ready for Pickup Today`,
          subtext: 'Pickup Ready in 2 Hours at Downtown Store',
          primaryButton: 'Add to Cart for Free Pickup',
          hasPickupBadge: true,
          pickupLocation: 'Downtown Store (4 in stock)',
          price: priceFormatted
        }
      },
      {
        timestamp: '01:03',
        stepNumber: 7,
        stepName: 'Mission Accomplished',
        action: 'Click "Add to Cart for Free Pickup"',
        reason: `Confirmed item satisfies price (${priceFormatted} <= $${config.maxPrice}) and pickup today criteria.`,
        confidence: 0.99,
        pageUrl: `https://${company.domain}/cart`,
        pageTitle: 'Shopping Cart - 1 Item Ready for Pickup',
        outcome: 'Success! Mission criteria fully verified.',
        screenshotType: 'cart',
        screenDetail: {
          headline: `Cart: ${productTitle} (${priceFormatted})`,
          subtext: 'Store Pickup: Downtown Store — Ready Today',
          primaryButton: 'Proceed to Checkout',
          hasPickupBadge: true,
          price: priceFormatted
        }
      }
    ]
  };

  const competitors = (company.primaryCompetitors && company.primaryCompetitors.length > 0)
    ? company.primaryCompetitors
    : ['Amazon', 'Walmart', 'Home Depot', 'Target'];

  const isHardwareVertical = /hardware|tool|home improvement/i.test(company.vertical || '');

  const competitorLanes: CompetitorLane[] = competitors.map((compName, index) => {
    const cleanId = `lane-${compName.toLowerCase().replace(/[^a-z0-9]/g, '')}-${index}`;
    const cleanDomain = `${compName.toLowerCase().replace(/[^a-z0-9]/g, '')}.com`;
    
    // Only reuse INITIAL_ARENA_LANES presets if the company vertical is specifically hardware
    if (isHardwareVertical) {
      if (compName.toLowerCase() === 'amazon' && INITIAL_ARENA_LANES[1]) {
        return INITIAL_ARENA_LANES[1];
      }
      if (compName.toLowerCase() === 'walmart' && INITIAL_ARENA_LANES[2]) {
        return INITIAL_ARENA_LANES[2];
      }
      if (compName.toLowerCase() === 'home depot' && INITIAL_ARENA_LANES[3]) {
        return INITIAL_ARENA_LANES[3];
      }
    }

    const baseScore = Math.min(95, 83 + (index % 4) * 3);
    const interactions = 3 + (index % 3);
    const elapsed = 30 + index * 7;

    const laneSteps: StepLog[] = [
      {
        timestamp: '00:00',
        stepNumber: 1,
        stepName: 'Homepage & Search Entry',
        action: `Navigate to https://${cleanDomain} and query "${promptQuery}"`,
        reason: 'Initialize mission with target parameters.',
        confidence: 0.99,
        pageUrl: `https://${cleanDomain}`,
        pageTitle: `${compName} Official Store`,
        outcome: 'Search results displayed with immediate fulfillment facet.',
        screenshotType: 'home',
        screenDetail: {
          headline: `${compName} Catalog`,
          subtext: `Real-time store inventory and instant fulfillment.`,
          primaryButton: 'Instant Pickup Filter',
          hasPickupBadge: true,
          price: priceFormatted
        }
      },
      {
        timestamp: `00:${String(Math.floor(elapsed / 3)).padStart(2, '0')}`,
        stepNumber: 2,
        stepName: 'Apply Pickup Filter',
        action: 'Toggle "Ready Today / In-Store Pickup"',
        reason: 'Fulfill urgency constraint directly in listing view.',
        confidence: 0.97,
        pageUrl: `https://${cleanDomain}/search?pickup=today`,
        pageTitle: `${compName} - In-Store Pickup`,
        outcome: 'Grid updated showing instant in-store stock availability.',
        screenshotType: 'plp',
        screenDetail: {
          headline: `${productTitle}`,
          subtext: `Ready for pickup today at nearest ${compName} store (0.9 miles)`,
          primaryButton: 'Add to Cart for Pickup',
          hasPickupBadge: true,
          pickupLocation: `Nearest ${compName} Location`,
          price: priceFormatted
        }
      }
    ];

    if (interactions >= 4) {
      laneSteps.push({
        timestamp: `00:${String(Math.floor((elapsed * 2) / 3)).padStart(2, '0')}`,
        stepNumber: 3,
        stepName: 'Inventory & Option Verification',
        action: 'Verify store quantity & fulfillment readiness',
        reason: 'Confirm in-stock status without cart lock issues.',
        confidence: 0.96,
        pageUrl: `https://${cleanDomain}/product/quickview`,
        pageTitle: `${compName} - Quick Stock Verification`,
        outcome: 'Instant availability verified; ready for single-click carting.',
        screenshotType: 'pdp',
        screenDetail: {
          headline: `${productTitle}`,
          subtext: `Confirmed available for pickup today.`,
          primaryButton: 'Quick Cart',
          hasPickupBadge: true,
          pickupLocation: `Local ${compName} Store`,
          price: priceFormatted
        }
      });
    }

    if (interactions >= 5) {
      laneSteps.push({
        timestamp: `00:${String(Math.floor((elapsed * 4) / 5)).padStart(2, '0')}`,
        stepNumber: 4,
        stepName: 'Fulfillment Confirmation',
        action: 'Select preferred pickup time slot',
        reason: 'Lock in earliest available pickup window.',
        confidence: 0.98,
        pageUrl: `https://${cleanDomain}/fulfillment/slot`,
        pageTitle: `${compName} - Pickup Schedule`,
        outcome: 'Pickup window locked.',
        screenshotType: 'store_modal',
        screenDetail: {
          headline: `${productTitle}`,
          subtext: `Pickup window: Ready within 2 hours.`,
          primaryButton: 'Confirm & Cart',
          hasPickupBadge: true,
          price: priceFormatted
        }
      });
    }

    laneSteps.push({
      timestamp: `00:${String(elapsed).padStart(2, '0')}`,
      stepNumber: laneSteps.length + 1,
      stepName: 'Fulfillment Carting',
      action: 'Click "Add to Cart for Free Pickup"',
      reason: 'Fast 1-click carting from grid without mandatory PDP detour.',
      confidence: 0.99,
      pageUrl: `https://${cleanDomain}/cart`,
      pageTitle: `${compName} Cart`,
      outcome: `Success in ${elapsed}s!`,
      screenshotType: 'cart',
      screenDetail: {
        headline: `Cart: ${productTitle}`,
        subtext: `Confirmed available today at nearest ${compName} store.`,
        primaryButton: 'Checkout Now',
        hasPickupBadge: true,
        price: priceFormatted
      }
    });

    return {
      id: cleanId,
      siteName: compName,
      logo: compName.toLowerCase().replace(/[^a-z0-9]/g, ''),
      isUserSite: false,
      status: 'completed',
      currentStepIndex: laneSteps.length - 1,
      totalSteps: laneSteps.length,
      interactionCount: laneSteps.length,
      elapsedSeconds: elapsed,
      errorsCount: 0,
      success: true,
      score: baseScore,
      pdpRequired: false,
      storeSelectionFirst: index % 2 === 0,
      steps: laneSteps
    };
  });

  return [userLane, ...competitorLanes];
}

export interface CompanyMissionConfig {
  defaultTitle: string;
  defaultPrompt: string;
  placeholder: string;
  category: Mission['category'];
  maxPrice: number;
  productPrice?: number;
  presetTemplates: Array<{
    title: string;
    category: Mission['category'];
    prompt: string;
  }>;
  sampleQuestions: string[];
}

export function getCompanyMissionConfig(company?: CompanyProfile): CompanyMissionConfig {
  const compName = company?.name || 'Sephora';
  const vertical = company?.vertical || 'Beauty & Cosmetics';
  const combined = `${compName} ${vertical}`.toLowerCase();

  const isBeauty = /beauty|cosmetic|skincare|makeup|sephora|ulta/i.test(combined);
  const isApparel = /apparel|fashion|shoe|footwear|nike|adidas|clothing|athletic/i.test(combined);
  const isTech = /electronics|tech|best buy|b&h|gadget|computer|phone|camera/i.test(combined);
  const isHome = /home|furniture|decor|wayfair|ikea|pottery/i.test(combined);
  const isGrocery = /grocery|food|kroger|supermarket|whole foods|market/i.test(combined);
  const isLuxury = /luxury|department|nordstrom|saks|bloomingdale/i.test(combined);
  const isMass = /general merchandise|target|walmart|costco|mass/i.test(combined);

  if (/tractor supply|farm, ranch|rural lifestyle/i.test(combined)) {
    return {
      defaultTitle: 'Same-Day Pickup: 50 lb Layer Pellets Under $25',
      defaultPrompt: 'Find a 50 lb layer chicken feed under $25 available for same-day pickup at the nearest Tractor Supply store.',
      placeholder: `e.g. Find layer feed, fencing supplies, animal health products, or a portable generator for local pickup at ${compName}`,
      category: 'Availability',
      maxPrice: 25,
      productPrice: 19.99,
      presetTemplates: [
        { title: 'Find a specific product', category: 'Search & Discovery', prompt: 'Locate a 50 lb bag of layer chicken feed and confirm protein content, available sizes, and product details.' },
        { title: 'Find something available for pickup today', category: 'Availability', prompt: 'Find a 50 lb layer chicken feed under $25 available for same-day pickup at the nearest store.' },
        { title: 'Find lowest-priced suitable product', category: 'Pricing', prompt: 'Compare cost per pound for layer feed options and identify the best value including current offers.' },
        { title: 'Compare two products', category: 'Product Evaluation', prompt: 'Compare two 50 lb layer feed products on protein, ingredients, price, and customer ratings.' },
        { title: 'Determine fastest fulfillment option', category: 'Fulfillment', prompt: 'Compare same-day store pickup and delivery timing for a portable generator in stock nearby.' },
        { title: 'Check local inventory', category: 'Availability', prompt: 'Find fencing supplies for a small livestock enclosure and verify local store stock and pickup readiness.' }
      ],
      sampleQuestions: [
        'How easy is it to confirm local inventory for bulky feed and fencing products?',
        'How do Rural King and Tractor Supply compare on same-day pickup?',
        'Where does product information help customers choose animal health supplies?',
        'How clearly are delivery limits and pickup options shown for large equipment?'
      ]
    };
  }
  if (isBeauty) {
    return {
      defaultTitle: 'Store Pickup: The Ordinary Hyaluronic Acid 2% + B5 ($9.90)',
      defaultPrompt: 'Find a hyaluronic acid hydrating serum under $45 available for same-day store pickup at nearest store.',
      placeholder: `e.g. Find The Ordinary Hyaluronic Acid 2% + B5 ($9.90) or COSRX Vitamin C 23 with in-store pickup today on ${compName}`,
      category: 'Availability',
      maxPrice: 45,
      productPrice: 9.90,
      presetTemplates: [
        {
          title: 'Find ceramide night cream',
          category: 'Search & Discovery',
          prompt: 'Find a ceramide night cream under $30 with in-store pickup available today.'
        },
        {
          title: 'Find a specific product',
          category: 'Search & Discovery',
          prompt: 'Locate CeraVe Skin Renewing Night Cream (1.7 oz) or Dr. Jart+ Ceramidin Cream and verify in-store stock.'
        },
        {
          title: 'Find something available for pickup today',
          category: 'Availability',
          prompt: 'Find a hydrating hyaluronic acid serum under $45 available for same-day store pickup at nearest store.'
        },
        {
          title: 'Find lowest-priced suitable product',
          category: 'Pricing',
          prompt: 'Find the lowest cost-per-ounce peptide anti-aging night cream with free 2-day delivery.'
        },
        {
          title: 'Compare two products',
          category: 'Product Evaluation',
          prompt: 'Compare The Ordinary Vitamin C Suspension 23% vs COSRX The Vitamin C 23 Serum on formula, price, and texture.'
        },
        {
          title: 'Determine fastest fulfillment option',
          category: 'Fulfillment',
          prompt: 'Determine earliest in-store pickup window vs 2-day standard delivery for retinol night treatment.'
        }
      ],
      sampleQuestions: [
        `Why is pickup slower than Ulta Beauty on skincare?`,
        `How do competitors handle foundation shade matching?`,
        `What is our conversion drop-off on beauty carts?`,
        `Which beauty retailers offer 1-click sample selection?`
      ]
    };
  }

  if (isApparel) {
    return {
      defaultTitle: 'Store Pickup: Running Shoes Under $140',
      defaultPrompt: `Find breathable road running shoes under $140 available for pickup today in size Men's 10.5 at ${compName}.`,
      placeholder: `e.g. Locate Nike Pegasus 40 running shoes in size Men's 10.5 under $140 available for store pickup today`,
      category: 'Availability',
      maxPrice: 140,
      presetTemplates: [
        {
          title: 'Find a specific product',
          category: 'Search & Discovery',
          prompt: 'Locate Dri-FIT Full-Zip Fleece Training Hoodie in Heather Grey and verify size availability.'
        },
        {
          title: 'Find something available for pickup today',
          category: 'Availability',
          prompt: `Find breathable road running shoes under $140 available for pickup today in size Men's 10.5.`
        },
        {
          title: 'Find lowest-priced suitable product',
          category: 'Pricing',
          prompt: 'Find the lowest-priced cushioned cross-training shoe with member discount applied.'
        },
        {
          title: 'Compare two products',
          category: 'Product Evaluation',
          prompt: 'Compare Pegasus Trail 4 vs React Infinity 3 on grip specs, heel drop, and customer reviews.'
        },
        {
          title: 'Determine fastest fulfillment option',
          category: 'Fulfillment',
          prompt: 'Check express store pickup vs next-day member delivery for fleece sweatpants.'
        }
      ],
      sampleQuestions: [
        `Why do competitors beat us on size availability filtering?`,
        `How does Adidas handle member-only product drops?`,
        `Where is the biggest friction in our footwear checkout?`,
        `What fulfillment options are trending in athletic apparel?`
      ]
    };
  }

  if (isTech) {
    return {
      defaultTitle: 'Store Pickup: 55-inch 4K OLED TV Under $1,200',
      defaultPrompt: `Find a 55-inch 4K OLED Smart TV under $1,200 available for same-day store pickup at ${compName}.`,
      placeholder: `e.g. Find Sony WH-1000XM5 wireless noise-cancelling headphones in Black with 1-hour store pickup`,
      category: 'Availability',
      maxPrice: 1200,
      presetTemplates: [
        {
          title: 'Find a specific product',
          category: 'Search & Discovery',
          prompt: 'Locate Apple MacBook Air M3 15-inch 512GB in Midnight and verify open-box stock.'
        },
        {
          title: 'Find something available for pickup today',
          category: 'Availability',
          prompt: 'Find a 55-inch 4K OLED Smart TV under $1,200 available for same-day store pickup.'
        },
        {
          title: 'Find lowest-priced suitable product',
          category: 'Pricing',
          prompt: 'Find lowest-priced RTX 4070 gaming laptop with price match guarantee.'
        },
        {
          title: 'Compare two products',
          category: 'Product Evaluation',
          prompt: 'Compare Sony WH-1000XM5 vs Bose QuietComfort Ultra on ANC, battery life, and microphone quality.'
        },
        {
          title: 'Determine fastest fulfillment option',
          category: 'Fulfillment',
          prompt: 'Check 1-hour store pickup vs scheduled Geek Squad home delivery for refrigerator.'
        }
      ],
      sampleQuestions: [
        `How fast is 1-hour pickup checkout on Amazon vs Best Buy?`,
        `Why are customers bouncing on electronics warranty add-ons?`,
        `How do competitor spec comparison tables perform on mobile?`,
        `What are our biggest friction points on high-ticket tech items?`
      ]
    };
  }

  if (isMass) {
    return {
      defaultTitle: 'Drive-Up Pickup: Wireless Headphones Under $100',
      defaultPrompt: `Find noise-cancelling wireless headphones under $100 available for 2-hour Drive Up pickup at ${compName}.`,
      placeholder: `e.g. Find noise-cancelling wireless headphones under $100 available for 2-hour Drive Up pickup at ${compName}`,
      category: 'Availability',
      maxPrice: 100,
      presetTemplates: [
        {
          title: 'Find a specific product',
          category: 'Search & Discovery',
          prompt: 'Locate Keurig K-Mini Single-Serve Coffee Maker in Matte Black and check local store stock.'
        },
        {
          title: 'Find something available for pickup today',
          category: 'Availability',
          prompt: 'Find noise-cancelling wireless headphones under $100 available for 2-hour Drive Up pickup.'
        },
        {
          title: 'Find lowest-priced suitable product',
          category: 'Pricing',
          prompt: 'Find best value bulk paper towels with RedCard 5% discount and circle coupons applied.'
        },
        {
          title: 'Compare two products',
          category: 'Product Evaluation',
          prompt: 'Compare Ninja Air Fryer 4-Quart vs Instant Vortex 6-in-1 on basket capacity and wattage.'
        },
        {
          title: 'Determine fastest fulfillment option',
          category: 'Fulfillment',
          prompt: 'Determine same-day delivery via Shipt vs Drive Up pickup availability for grocery essentials.'
        }
      ],
      sampleQuestions: [
        `Why is Walmart's grocery pickup flow faster than ours?`,
        `How many steps does Drive Up carting take compared to Amazon?`,
        `Where do shoppers encounter out-of-stock dead ends?`,
        `What promotion patterns convert best for mass retail?`
      ]
    };
  }

  if (isHome) {
    return {
      defaultTitle: 'Express Delivery: Mid-Century Accent Chair Under $350',
      defaultPrompt: `Find a velvet mid-century accent armchair under $350 with fast 2-day express shipping on ${compName}.`,
      placeholder: `e.g. Find solid wood 6-drawer dresser in Walnut finish with free room-of-choice delivery on ${compName}`,
      category: 'Availability',
      maxPrice: 350,
      presetTemplates: [
        {
          title: 'Find a specific product',
          category: 'Search & Discovery',
          prompt: 'Locate solid pine 6-drawer bedroom dresser in Walnut finish with assembly specifications.'
        },
        {
          title: 'Find something available for pickup today',
          category: 'Availability',
          prompt: 'Find a velvet mid-century accent armchair under $350 with fast 2-day express shipping.'
        },
        {
          title: 'Find lowest-priced suitable product',
          category: 'Pricing',
          prompt: 'Find lowest priced 8x10 washable area rug with non-slip backing.'
        },
        {
          title: 'Compare two products',
          category: 'Product Evaluation',
          prompt: 'Compare modular L-shape sectional sofas on fabric durability rub-count and cushion firmness.'
        },
        {
          title: 'Determine fastest fulfillment option',
          category: 'Fulfillment',
          prompt: 'Determine curbside vs inside entryway delivery timelines for dining room table.'
        }
      ],
      sampleQuestions: [
        `How do competitors present furniture dimensions and 3D room preview?`,
        `Why do customers abandon bulky freight checkout carts?`,
        `How does IKEA's in-store pickup compare to our delivery speed?`,
        `What return friction exists for oversized furniture items?`
      ]
    };
  }

  if (isGrocery) {
    return {
      defaultTitle: 'Boost Pickup: Organic Honeycrisp Apples & Milk',
      defaultPrompt: `Find organic honeycrisp apples and almond milk with digital coupons applied for 1-hour pickup at ${compName}.`,
      placeholder: `e.g. Find gluten-free sandwich bread and organic pasture eggs available for Boost pickup today on ${compName}`,
      category: 'Availability',
      maxPrice: 50,
      presetTemplates: [
        {
          title: 'Find a specific product',
          category: 'Search & Discovery',
          prompt: 'Locate Kerrygold Pure Irish Butter (8 oz) and check aisle location at nearest store.'
        },
        {
          title: 'Find something available for pickup today',
          category: 'Availability',
          prompt: 'Find organic honeycrisp apples and organic whole milk ready for 1-hour store pickup.'
        },
        {
          title: 'Find lowest-priced suitable product',
          category: 'Pricing',
          prompt: 'Find best cost-per-ounce family pack chicken breasts with digital coupon discount.'
        },
        {
          title: 'Compare two products',
          category: 'Product Evaluation',
          prompt: 'Compare Oatly Barista Oat Milk vs Califia Farms Extra Creamy on ingredients, sugar, and price.'
        },
        {
          title: 'Determine fastest fulfillment option',
          category: 'Fulfillment',
          prompt: 'Determine earliest Boost 2-hour delivery window vs free curbside pickup timeslot.'
        }
      ],
      sampleQuestions: [
        `Why do customers bounce when selecting substitute items?`,
        `How does Instacart's digital coupon application beat our cart flow?`,
        `What is the average time to reserve a grocery pickup slot?`,
        `Where is friction highest in weekly pantry re-orders?`
      ]
    };
  }

  if (isLuxury) {
    return {
      defaultTitle: 'Curbside Pickup: Cashmere Crewneck Sweater Under $250',
      defaultPrompt: `Find designer cashmere crewneck sweater under $250 with curbside pickup today at ${compName}.`,
      placeholder: `e.g. Find Tory Burch Fleming convertible shoulder bag with same-day curbside pickup at ${compName}`,
      category: 'Availability',
      maxPrice: 250,
      presetTemplates: [
        {
          title: 'Find a specific product',
          category: 'Search & Discovery',
          prompt: 'Locate On Cloud 5 Running Shoes in All Black size 9 and verify local store inventory.'
        },
        {
          title: 'Find something available for pickup today',
          category: 'Availability',
          prompt: 'Find designer cashmere crewneck sweater under $250 with curbside pickup today.'
        },
        {
          title: 'Find lowest-priced suitable product',
          category: 'Pricing',
          prompt: 'Find Anniversary Sale discounted designer denim with free alteration support.'
        },
        {
          title: 'Compare two products',
          category: 'Product Evaluation',
          prompt: 'Compare Barbour Beaufort Waxed Jacket vs Belstaff Trialmaster on water resistance and fit.'
        },
        {
          title: 'Determine fastest fulfillment option',
          category: 'Fulfillment',
          prompt: 'Check same-day store pickup vs 2-day standard shipping for cocktail dress.'
        }
      ],
      sampleQuestions: [
        `How do luxury shoppers evaluate personal styling and alteration services?`,
        `Why do shoppers abandon high-ticket designer carts?`,
        `How does Saks Fifth Avenue present luxury packaging options?`,
        `What is our speed vs Bloomingdale's for luxury curbside pickup?`
      ]
    };
  }

  // Default / Hardware / Tools
  return {
    defaultTitle: 'Cordless Drill Pickup Journey',
    defaultPrompt: 'Find a cordless drill under $150 available for pickup today',
    placeholder: `e.g. Find a DeWalt 20V cordless drill under $150 available for store pickup today at ${compName}`,
    category: 'Availability',
    maxPrice: 150,
    presetTemplates: [
      {
        title: 'Find a specific product',
        category: 'Search & Discovery',
        prompt: 'Locate DeWalt 20V Max 1/2-Inch Cordless Drill model DCD771C2 and verify exact SKU match.'
      },
      {
        title: 'Find something available for pickup today',
        category: 'Availability',
        prompt: 'Find a cordless drill under $150 that is available for pickup today at the nearest local store.'
      },
      {
        title: 'Find lowest-priced suitable product',
        category: 'Pricing',
        prompt: 'Find the cheapest 20V cordless power drill with battery included and warranty.'
      },
      {
        title: 'Compare two products',
        category: 'Product Evaluation',
        prompt: 'Compare specifications (voltage, torque, weight) between Milwaukee M18 and DeWalt 20V drills.'
      },
      {
        title: 'Determine fastest fulfillment option',
        category: 'Fulfillment',
        prompt: 'Determine the earliest delivery date vs store pickup window for replacement battery pack.'
      }
    ],
    sampleQuestions: [
      'Why are we behind on pickup availability?',
      'What changed this week in hardware retail?',
      'Where are we winning against Home Depot and Lowe\'s?',
      'What are competitors investing in for DIY personas?'
    ]
  };
}

export interface CompanySignalsDataset {
  summary: {
    totalFeedbackItems: number;
    negativeSignalsCount: number;
    negativeTrendPercentage: number;
    majorThemesCount: number;
    missionsGeneratedCount: number;
    digitallyTestablePercentage: number;
    partiallyTestablePercentage: number;
    operationalPercentage: number;
    productQualityPercentage: number;
  };
  locations: string[];
  themes: CustomerPainTheme[];
  recentFeedback: CustomerFeedbackItem[];
}

export function generateCustomerSignalsForCompany(company: CompanyProfile): CompanySignalsDataset {
  const compName = company.name;
  const vertical = (company.vertical || '').toLowerCase();
  const competitors = company.primaryCompetitors || ['Amazon', 'Walmart', 'Target'];
  const compA = competitors[0] || 'Amazon';
  const compB = competitors[1] || 'Walmart';
  const compC = competitors[2] || 'Target';

  const defaultLocations = [
    'All Locations',
    'Brentwood, TN (#4412)',
    'Austin, TX (#1209)',
    'Chicago, IL (#3340)',
    'New York, NY (#0812)',
    'San Francisco, CA (#1044)',
    'Miami, FL (#2291)',
    'Seattle, WA (#1902)'
  ];

  // 1. Beauty & Cosmetics (Sephora / Ulta / Skincare)
  if (/beauty|cosmetic|skincare|sephora|ulta/i.test(vertical + ' ' + compName)) {
    const themes: CustomerPainTheme[] = [
      {
        id: 'theme-inv-visibility',
        title: 'In-Store Pickup Availability for Skincare & Ceramide Creams',
        signalCount: 142,
        trendPercentage: 28,
        trendDirection: 'up',
        locationsAffected: 34,
        testability: 'High',
        classification: 'digitally_testable',
        painOpportunityScore: 94,
        primaryJourney: 'Product discovery / store pickup',
        aiSummary: `Customers searching for popular skincare items like ceramide night creams and barrier repair serums struggle to see local store stock without opening each PDP and changing store location manually.`,
        reproductionStatus: 'reproduced',
        reproductionConfidence: 94,
        generatedMissionDraft: {
          goal: `Find a ceramide night cream under $30 available for store pickup today at downtown store`,
          prompt: `Find a ceramide night cream under $30 available for pickup today`,
          successCriteria: [
            'Target product type (ceramide night cream) identified',
            'Product price within budget constraint (≤ $30.00)',
            'Preferred pickup store selected',
            'Store pickup availability verified on or before PDP',
            'Estimated pickup turnaround time clearly displayed'
          ],
          suggestedMeasurements: [
            'Interactions to determine pickup availability',
            'Time to find in-stock eligible item',
            'Store selection friction',
            'Search results filter efficiency'
          ],
          constraints: { maxPrice: 30, locationZip: '94103' }
        },
        multiRunResults: {
          yourSite: { runs: 5, successRate: '100%', medianSteps: 7, medianTime: '59s', deadEnds: '2', plpAvailability: 'No' },
          competitorA: { name: compA, runs: 5, successRate: '100%', medianSteps: 3, medianTime: '24s', deadEnds: '0', plpAvailability: 'Yes' },
          competitorB: { name: compB, runs: 5, successRate: '100%', medianSteps: 4, medianTime: '31s', deadEnds: '0', plpAvailability: 'Yes' },
          competitorC: { name: compC, runs: 5, successRate: '80%', medianSteps: 4, medianTime: '36s', deadEnds: '1', plpAvailability: 'Partial' }
        },
        observation: `Pickup availability became visible only after 7 user interactions on ${compName}, compared to 3 on ${compA}.`,
        customerEvidence: `142 negative customer feedback signals related to in-store skincare pickup appeared over the past 30 days (+28% increase).`,
        competitiveEvidence: `3 out of 3 benchmark competitors exposed same-day in-store stock directly on search grid cards.`,
        hypothesis: `Surfacing store-level inventory chips on skincare PLP cards will reduce time-to-fulfillment by 50% and decrease out-of-stock PDP bounces.`,
        recommendedExperiment: `Test store-level inventory badges and 'Pickup Today' filter toggle directly on search result product cards.`,
        businessImpact: `Estimated 8.4% lift in same-day BOPIS conversion and reduced store customer service inquiries.`,
        representativeFeedback: [
          {
            id: 'fb-1',
            themeId: 'theme-inv-visibility',
            text: `Looked up a ceramide night cream on the app. Said in stock in search, but after clicking all the way into the page and selecting my local store, it was out of stock. Total waste of time.`,
            sentiment: 'negative',
            rating: 1,
            source: 'app_store',
            location: 'Austin, TX (#1209)',
            timestamp: '2 hours ago',
            classification: 'digitally_testable',
            author: 'Jessica M.'
          },
          {
            id: 'fb-2',
            themeId: 'theme-inv-visibility',
            text: `Why do I have to open every single moisturizer product page just to see if my downtown store has it ready for pickup today? Ulta lets me filter by in-store right away.`,
            sentiment: 'negative',
            rating: 2,
            source: 'google_reviews',
            location: 'Brentwood, TN (#4412)',
            timestamp: 'Yesterday',
            classification: 'digitally_testable',
            author: 'Amanda R.'
          },
          {
            id: 'fb-3',
            themeId: 'theme-inv-visibility',
            text: `Drove over after placing an order for Paula's Choice only to get a cancellation email 45 mins later because inventory wasn't synchronized.`,
            sentiment: 'negative',
            rating: 1,
            source: 'nps_surveys',
            location: 'Chicago, IL (#3340)',
            timestamp: '3 days ago',
            classification: 'digitally_testable',
            author: 'Sarah K.'
          }
        ]
      },
      {
        id: 'theme-shade-finder',
        title: 'Shade Finder & Ingredient Filter Accuracy',
        signalCount: 96,
        trendPercentage: 14,
        trendDirection: 'up',
        locationsAffected: 22,
        testability: 'High',
        classification: 'digitally_testable',
        painOpportunityScore: 82,
        primaryJourney: 'Product evaluation',
        aiSummary: `Shoppers filtering by 'fragrance-free' or 'non-comedogenic' encounter mixed results where products containing essential oils are incorrectly returned.`,
        reproductionStatus: 'partially_reproduced',
        reproductionConfidence: 81,
        generatedMissionDraft: {
          goal: `Filter facial cleansers by fragrance-free and sensitive skin formulas under $25`,
          prompt: `Find a fragrance-free gentle cleanser for sensitive skin under $25`,
          successCriteria: [
            'Active filter applied for fragrance-free attribute',
            'Results exclude scented formulas and drying alcohols',
            'Full ingredient list accessible before checkout'
          ],
          suggestedMeasurements: [
            'Filter accuracy rate',
            'Steps to view INCI ingredient list',
            'Customer hesitation time'
          ]
        },
        representativeFeedback: [
          {
            id: 'fb-4',
            themeId: 'theme-shade-finder',
            text: `I filtered for fragrance-free night creams and the first result had lavender oil. That causes severe contact dermatitis for me! Please fix your ingredient tags.`,
            sentiment: 'negative',
            rating: 2,
            source: 'support_tickets',
            location: 'San Francisco, CA (#1044)',
            timestamp: '4 days ago',
            classification: 'digitally_testable',
            author: 'Elena T.'
          }
        ]
      },
      {
        id: 'theme-sample-selection',
        title: 'Cart Sample Selection & Loyalty Point Redemption',
        signalCount: 64,
        trendPercentage: -3,
        trendDirection: 'down',
        locationsAffected: 18,
        testability: 'High',
        classification: 'digitally_testable',
        painOpportunityScore: 68,
        primaryJourney: 'Cart & checkout',
        aiSummary: `Reward point redemption requires multiple modal clicks in cart and frequently deselects deluxe mini samples.`,
        reproductionStatus: 'reproduced',
        reproductionConfidence: 88,
        representativeFeedback: [
          {
            id: 'fb-5',
            themeId: 'theme-sample-selection',
            text: `Every time I apply my 500 reward points discount, the checkout page removes my free samples and I have to re-add them.`,
            sentiment: 'negative',
            rating: 2,
            source: 'app_store',
            location: 'New York, NY (#0812)',
            timestamp: '5 days ago',
            classification: 'digitally_testable',
            author: 'Chloe D.'
          }
        ]
      },
      {
        id: 'theme-broken-cosmetics',
        title: 'Damaged Cosmetic Packaging & Dropper Leaks in Transit',
        signalCount: 38,
        trendPercentage: 2,
        trendDirection: 'flat',
        locationsAffected: 9,
        testability: 'Non-Digital',
        classification: 'product_quality',
        painOpportunityScore: 31,
        primaryJourney: 'Post-purchase delivery',
        aiSummary: `Glass dropper bottles and powder blush palettes arriving cracked due to insufficient bubble packaging in warehouse fulfillment centers.`,
        reproductionStatus: 'unable_to_validate',
        reproductionConfidence: 0,
        representativeFeedback: [
          {
            id: 'fb-6',
            themeId: 'theme-broken-cosmetics',
            text: `My serum arrived shattered in the padded envelope. Glass was everywhere. Physical packaging needs sturdier boxes.`,
            sentiment: 'negative',
            rating: 1,
            source: 'google_reviews',
            location: 'Seattle, WA (#1902)',
            timestamp: '1 week ago',
            classification: 'product_quality',
            author: 'Brittany W.'
          }
        ]
      }
    ];

    return {
      summary: {
        totalFeedbackItems: 2840,
        negativeSignalsCount: 742,
        negativeTrendPercentage: 14,
        majorThemesCount: 12,
        missionsGeneratedCount: 8,
        digitallyTestablePercentage: 66,
        partiallyTestablePercentage: 16,
        operationalPercentage: 12,
        productQualityPercentage: 6
      },
      locations: defaultLocations,
      themes,
      recentFeedback: themes.flatMap(t => t.representativeFeedback)
    };
  }

  // 2. Default / Hardware & Home Improvement (Acme Retail / Home Depot / Lowe's)
  const defaultThemes: CustomerPainTheme[] = [
    {
      id: 'theme-inv-visibility',
      title: 'Inventory Visibility & Store-Level Stock',
      signalCount: 128,
      trendPercentage: 24,
      trendDirection: 'up',
      locationsAffected: 27,
      testability: 'High',
      classification: 'digitally_testable',
      painOpportunityScore: 92,
      primaryJourney: 'Product discovery / fulfillment',
      aiSummary: `Customers frequently report difficulty determining whether an item like a cordless drill or plumbing fitting is in stock at their selected local store without navigating deep into PDPs.`,
      reproductionStatus: 'reproduced',
      reproductionConfidence: 93,
      generatedMissionDraft: {
        goal: `Find a cordless drill under $150 available for pickup today at Brentwood, TN`,
        prompt: `Find a cordless drill under $150 available for pickup today`,
        successCriteria: [
          'Cordless drill found under $150',
          'Store selected (Brentwood, TN)',
          'Pickup availability confirmed on or before PDP',
          'Pickup timing identified (< 2 hours)'
        ],
        suggestedMeasurements: [
          'Steps to determine availability',
          'Time to find in-stock item',
          'Store selection effort',
          'Search attempts required'
        ],
        constraints: { maxPrice: 150, locationZip: '37027' }
      },
      multiRunResults: {
        yourSite: { runs: 5, successRate: '100%', medianSteps: 7, medianTime: '64s', deadEnds: '2', plpAvailability: 'No' },
        competitorA: { name: compA, runs: 5, successRate: '100%', medianSteps: 3, medianTime: '28s', deadEnds: '0', plpAvailability: 'Yes' },
        competitorB: { name: compB, runs: 5, successRate: '100%', medianSteps: 3, medianTime: '24s', deadEnds: '0', plpAvailability: 'Yes' },
        competitorC: { name: compC, runs: 5, successRate: '80%', medianSteps: 4, medianTime: '34s', deadEnds: '1', plpAvailability: 'Partial' }
      },
      observation: `Pickup availability became visible only after 7 user interactions on ${compName}, compared to 3 on ${compA} and ${compB}.`,
      customerEvidence: `128 customer signals related to inventory visibility appeared during the selected period (+24% vs previous 30 days).`,
      competitiveEvidence: `3 of 4 benchmark experiences exposed store availability directly on product listing search cards.`,
      hypothesis: `Earlier inventory visibility will reduce customer effort and drop-off during urgent DIY purchase journeys.`,
      recommendedExperiment: `Test store-level inventory chips on search-result cards (EXP-INV-CHIPS-01).`,
      businessImpact: `Projected 12.5% increase in store pickup completion rate for urgent DIY searches.`,
      representativeFeedback: [
        {
          id: 'fb-hw-1',
          themeId: 'theme-inv-visibility',
          text: `Searched for a 20V drill on the app. Clicked into 4 different models before finding one actually in stock at the Brentwood store. Why can't I just see what's on the shelf from search?`,
          sentiment: 'negative',
          rating: 1,
          source: 'google_reviews',
          location: 'Brentwood, TN (#4412)',
          timestamp: '3 hours ago',
          classification: 'digitally_testable',
          author: 'Marcus K.'
        },
        {
          id: 'fb-hw-2',
          themeId: 'theme-inv-visibility',
          text: `Home Depot app shows me exactly which aisle and bay has the tool in stock right from the search page. Your website makes me guess and click into each product page.`,
          sentiment: 'negative',
          rating: 2,
          source: 'app_store',
          location: 'Austin, TX (#1209)',
          timestamp: 'Yesterday',
          classification: 'digitally_testable',
          author: 'David P.'
        },
        {
          id: 'fb-hw-3',
          themeId: 'theme-inv-visibility',
          text: `Had to call the customer desk because website said 'limited stock' with no store pickup option enabled.`,
          sentiment: 'negative',
          rating: 2,
          source: 'support_tickets',
          location: 'Chicago, IL (#3340)',
          timestamp: '2 days ago',
          classification: 'digitally_testable',
          author: 'Robert L.'
        }
      ]
    },
    {
      id: 'theme-delivery-timing',
      title: 'Delivery Timing & Pro Slot Scheduling',
      signalCount: 84,
      trendPercentage: 11,
      trendDirection: 'up',
      locationsAffected: 19,
      testability: 'High',
      classification: 'digitally_testable',
      painOpportunityScore: 78,
      primaryJourney: 'Checkout / delivery estimation',
      aiSummary: `Contractors and DIY customers report that delivery time slots are only revealed after entering full payment credentials, resulting in abandoned carts when dates conflict with job schedules.`,
      reproductionStatus: 'reproduced',
      reproductionConfidence: 91,
      generatedMissionDraft: {
        goal: `Determine fastest delivery window for heavy tool package before entering checkout`,
        prompt: `Determine earliest delivery date vs store pickup window for replacement battery pack`,
        successCriteria: [
          'Delivery date estimator visible in cart',
          'Pro delivery window selectable without payment step',
          'Freight charges transparently calculated'
        ],
        suggestedMeasurements: [
          'Steps to view delivery date',
          'Cart abandonment rate at shipping step',
          'Time to checkout completion'
        ]
      },
      representativeFeedback: [
        {
          id: 'fb-hw-4',
          themeId: 'theme-delivery-timing',
          text: `I had to fill out all my credit card info just to find out delivery wouldn't arrive until next Tuesday. I needed it tomorrow morning for a job.`,
          sentiment: 'negative',
          rating: 1,
          source: 'nps_surveys',
          location: 'New York, NY (#0812)',
          timestamp: '3 days ago',
          classification: 'digitally_testable',
          author: 'Frank B.'
        }
      ]
    },
    {
      id: 'theme-search-relevance',
      title: 'Search Relevance & Spec Comparison Friction',
      signalCount: 72,
      trendPercentage: 0,
      trendDirection: 'flat',
      locationsAffected: 31,
      testability: 'High',
      classification: 'digitally_testable',
      painOpportunityScore: 74,
      primaryJourney: 'Search & discovery',
      aiSummary: `Filtering power tools by torque, chuck size, and battery platform frequently clears previous filters or returns mismatched accessory kits.`,
      reproductionStatus: 'partially_reproduced',
      reproductionConfidence: 76,
      representativeFeedback: [
        {
          id: 'fb-hw-5',
          themeId: 'theme-search-relevance',
          text: `I selected 'Brushless' filter and it showed me 3 brushed drills in the top row. The filter system is broken.`,
          sentiment: 'negative',
          rating: 2,
          source: 'support_tickets',
          location: 'San Francisco, CA (#1044)',
          timestamp: '5 days ago',
          classification: 'digitally_testable',
          author: 'Greg N.'
        }
      ]
    },
    {
      id: 'theme-returns-info',
      title: 'Returns Information & QR Drop-off Clarity',
      signalCount: 41,
      trendPercentage: -4,
      trendDirection: 'down',
      locationsAffected: 12,
      testability: 'Partial',
      classification: 'partially_testable',
      painOpportunityScore: 39,
      primaryJourney: 'Returns & post-purchase',
      aiSummary: `Customers return defective power tools easily via barcode but have questions about restocking fees on opened battery sets.`,
      reproductionStatus: 'not_reproduced',
      reproductionConfidence: 45,
      representativeFeedback: [
        {
          id: 'fb-hw-6',
          themeId: 'theme-returns-info',
          text: `Return process was fast with the QR code, but nowhere on the site did it explain if battery packs could be returned after opening the plastic blister pack.`,
          sentiment: 'neutral',
          rating: 3,
          source: 'google_reviews',
          location: 'Miami, FL (#2291)',
          timestamp: '1 week ago',
          classification: 'partially_testable',
          author: 'Carlos S.'
        }
      ]
    },
    {
      id: 'theme-store-staff',
      title: 'In-Store Physical Aisle Guidance & Staff Availability',
      signalCount: 58,
      trendPercentage: -2,
      trendDirection: 'down',
      locationsAffected: 14,
      testability: 'Non-Digital',
      classification: 'operational',
      painOpportunityScore: 42,
      primaryJourney: 'In-store physical operations',
      aiSummary: `Customers unable to locate associates in the lumber and electrical aisles during weekend rush hours.`,
      reproductionStatus: 'unable_to_validate',
      reproductionConfidence: 0,
      representativeFeedback: [
        {
          id: 'fb-hw-7',
          themeId: 'theme-store-staff',
          text: `Waited 25 minutes at the key cutting desk and nobody showed up. The digital app is fine, but physical store staffing was terrible today.`,
          sentiment: 'negative',
          rating: 1,
          source: 'google_reviews',
          location: 'Brentwood, TN (#4412)',
          timestamp: '4 days ago',
          classification: 'operational',
          author: 'Danielle W.'
        }
      ]
    }
  ];

  return {
    summary: {
      totalFeedbackItems: 2482,
      negativeSignalsCount: 742,
      negativeTrendPercentage: 14,
      majorThemesCount: 14,
      missionsGeneratedCount: 8,
      digitallyTestablePercentage: 62,
      partiallyTestablePercentage: 18,
      operationalPercentage: 12,
      productQualityPercentage: 8
    },
    locations: defaultLocations,
    themes: defaultThemes,
    recentFeedback: defaultThemes.flatMap(t => t.representativeFeedback)
  };
}

export function generateMissionsForCompany(company: CompanyProfile): Mission[] {
  const compName = company.name;
  const config = getCompanyMissionConfig(company);

  const targets = [
    `${compName} (Your Site)`,
    ...(company.primaryCompetitors || ['Amazon', 'Walmart', 'Target'])
  ];

  return config.presetTemplates.map((template, idx) => ({
    id: `msn-${company.id || 'comp'}-${idx + 1}`,
    title: template.title === 'Find something available for pickup today' ? config.defaultTitle : template.title,
    category: template.category,
    prompt: template.prompt,
    device: idx % 2 === 0 ? 'desktop' : 'mobile',
    persona: idx === 0 ? 'expert' : idx === 1 ? 'urgent_need' : idx === 2 ? 'price_sensitive' : 'general',
    frequency: idx < 2 ? 'daily' : 'weekly',
    targetSites: targets,
    lastRun: idx === 0 ? 'Live' : `${idx + 1} days ago`,
    status: 'completed',
    score: idx === 0 ? (company.score || 78) : Math.min(95, Math.max(60, (company.score || 78) + (idx % 2 === 0 ? 4 : -5))),
    constraints: template.category === 'Availability' ? { maxPrice: config.maxPrice, fulfillment: 'pickup_today', locationZip: '94103' } : undefined
  }));
}

export const DEFAULT_USERS: UserProfile[] = [
  {
    id: 'usr-master-lakshmi',
    name: 'Lakshmi Sri Tummala',
    email: 'lakshmisri.tummala9@gmail.com',
    role: 'super_admin',
    companyId: 'sephora',
    companyName: 'Sephora',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
    isRestrictedToCompany: false,
    joinedDate: 'Owner'
  },
  {
    id: 'usr-sephora-lead',
    name: 'Chloe Moreau',
    email: 'chloe.moreau@sephora.com',
    role: 'company_admin',
    companyId: 'sephora',
    companyName: 'Sephora',
    avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&auto=format&fit=crop&q=80',
    isRestrictedToCompany: true,
    invitedBy: 'Lakshmi Sri Tummala',
    joinedDate: 'Aug 2026'
  },
  {
    id: 'usr-nordstrom-pm',
    name: 'Marcus Vance',
    email: 'm.vance@nordstrom.com',
    role: 'product_manager',
    companyId: 'nordstrom',
    companyName: 'Nordstrom',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
    isRestrictedToCompany: true,
    invitedBy: 'Lakshmi Sri Tummala',
    joinedDate: 'Jul 2026'
  },
  {
    id: 'usr-wayfair-analyst',
    name: 'Sarah Jenkins',
    email: 'sjenkins@wayfair.com',
    role: 'analyst',
    companyId: 'wayfair',
    companyName: 'Wayfair',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop&q=80',
    isRestrictedToCompany: true,
    invitedBy: 'Lakshmi Sri Tummala',
    joinedDate: 'Aug 2026'
  },
  {
    id: 'usr-exec-viewer',
    name: 'David Sterling',
    email: 'david@beautygroup.com',
    role: 'executive_viewer',
    companyId: 'sephora',
    companyName: 'Sephora',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80',
    isRestrictedToCompany: true,
    invitedBy: 'Chloe Moreau',
    joinedDate: 'Sep 2026'
  }
];

export const DEFAULT_COMPANY_INVITES: CompanyInvite[] = [
  {
    id: 'inv-ulta-01',
    companyId: 'ulta',
    companyName: 'Ulta Beauty',
    email: 'alex.turner@ulta.com',
    role: 'company_admin',
    status: 'pending',
    inviteToken: 'inv_ulta_491a',
    createdAt: '2 days ago',
    inviteLink: 'https://siderun.ai/login?invite=inv_ulta_491a',
    isRestrictedToCompany: true
  },
  {
    id: 'inv-nike-02',
    companyId: 'nike',
    companyName: 'Nike',
    email: 'digital.experience@nike.com',
    role: 'product_manager',
    status: 'active',
    inviteToken: 'inv_nike_882c',
    createdAt: '5 days ago',
    inviteLink: 'https://siderun.ai/login?invite=inv_nike_882c',
    isRestrictedToCompany: true
  }
];


