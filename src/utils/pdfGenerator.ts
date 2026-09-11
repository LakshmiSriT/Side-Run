import { jsPDF } from 'jspdf';
import { CompanyProfile, CompetitorLane, ExperienceGap, Mission, DateRangeFilter } from '../types';

export interface ReportData {
  title: string;
  date: string;
  pages: string;
  summary: string;
  type: string;
  badge?: string;
}

export interface GeneratePdfOptions {
  report: ReportData;
  company?: CompanyProfile;
  dateRange?: DateRangeFilter;
  lanes?: CompetitorLane[];
  gaps?: ExperienceGap[];
  activeMission?: Mission;
}

export function generateExecutiveReportPdf({
  report,
  company,
  dateRange,
  lanes,
  gaps,
  activeMission
}: GeneratePdfOptions): string {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 16;
  const contentWidth = pageWidth - margin * 2;
  let y = margin;

  const checkPageBreak = (spaceNeeded: number) => {
    if (y + spaceNeeded > pageHeight - 20) {
      doc.addPage();
      y = margin;
      drawHeaderWatermark();
    }
  };

  const drawHeaderWatermark = () => {
    doc.setFontSize(8);
    doc.setTextColor(148, 163, 184); // slate-400
    doc.setFont('helvetica', 'normal');
    doc.text('SIDERUN // COMPETITIVE EXPERIENCE INTELLIGENCE', margin, 10);
    doc.text(`CONFIDENTIAL // ${company?.name || 'ORGANIZATION'}`, pageWidth - margin, 10, { align: 'right' });
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.3);
    doc.line(margin, 12, pageWidth - margin, 12);
  };

  // --- PAGE 1: COVER & EXECUTIVE SUMMARY ---
  drawHeaderWatermark();
  y = 20;

  // Header Banner
  doc.setFillColor(15, 23, 42); // slate-900
  doc.roundedRect(margin, y, contentWidth, 34, 3, 3, 'F');

  doc.setFontSize(9);
  doc.setTextColor(129, 140, 248); // indigo-400
  doc.setFont('helvetica', 'bold');
  doc.text(report.type.toUpperCase() + (report.badge ? ` • [${report.badge.toUpperCase()}]` : ''), margin + 6, y + 8);

  doc.setFontSize(15);
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  const splitTitle = doc.splitTextToSize(report.title, contentWidth - 12);
  doc.text(splitTitle, margin + 6, y + 17);

  doc.setFontSize(8.5);
  doc.setTextColor(203, 213, 225); // slate-300
  doc.setFont('helvetica', 'normal');
  const orgSubtitle = `Target: ${company?.name || 'Your Company'} (${company?.vertical || 'Retail & E-commerce'})  |  Audit Period: ${dateRange?.label || 'Current Period'}  |  Date: ${report.date}`;
  doc.text(orgSubtitle, margin + 6, y + 29);

  y += 40;

  // Key Metric Scorecards Grid
  const userScore = company?.score || 74;
  const compAvgScore = lanes && lanes.length > 1
    ? Math.round(lanes.filter(l => !l.isUserSite).reduce((acc, l) => acc + l.score, 0) / Math.max(1, lanes.length - 1))
    : 88;
  const userLane = lanes?.find(l => l.isUserSite) || lanes?.[0];
  const userSteps = userLane?.interactionCount || 7;
  const userTime = userLane?.elapsedSeconds || 58;

  const cardWidth = (contentWidth - 6) / 3;
  const cardHeight = 22;

  // Card 1: EXI Score
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(margin, y, cardWidth, cardHeight, 2, 2, 'FD');
  doc.setFontSize(8);
  doc.setTextColor(100, 116, 139);
  doc.setFont('helvetica', 'bold');
  doc.text('EXPERIENCE INDEX (EXI)', margin + 4, y + 6);
  doc.setFontSize(16);
  doc.setTextColor(userScore < 80 ? 220 : 15, userScore < 80 ? 38 : 23, userScore < 80 ? 38 : 42);
  doc.text(`${userScore}/100`, margin + 4, y + 15);
  doc.setFontSize(7.5);
  doc.setTextColor(148, 163, 184);
  doc.setFont('helvetica', 'normal');
  doc.text(`Industry Peer Avg: ${compAvgScore}`, margin + 4, y + 19);

  // Card 2: Checkout / Journey Friction
  doc.setFillColor(248, 250, 252);
  doc.roundedRect(margin + cardWidth + 3, y, cardWidth, cardHeight, 2, 2, 'FD');
  doc.setFontSize(8);
  doc.setTextColor(100, 116, 139);
  doc.setFont('helvetica', 'bold');
  doc.text('MEASURED EFFORT', margin + cardWidth + 7, y + 6);
  doc.setFontSize(14);
  doc.setTextColor(15, 23, 42);
  doc.text(`${userSteps} Steps / ${userTime}s`, margin + cardWidth + 7, y + 15);
  doc.setFontSize(7.5);
  doc.setTextColor(220, 38, 38);
  doc.text(`+${Math.max(1, userSteps - 3)} steps vs Amazon/Target`, margin + cardWidth + 7, y + 19);

  // Card 3: Critical Gaps Count
  const critCount = gaps?.filter(g => (g.gap || 0) <= -10).length || 3;
  doc.setFillColor(248, 250, 252);
  doc.roundedRect(margin + (cardWidth + 3) * 2, y, cardWidth, cardHeight, 2, 2, 'FD');
  doc.setFontSize(8);
  doc.setTextColor(100, 116, 139);
  doc.setFont('helvetica', 'bold');
  doc.text('ISOLATED FRICTION GAPS', margin + (cardWidth + 3) * 2 + 4, y + 6);
  doc.setFontSize(14);
  doc.setTextColor(217, 119, 6);
  doc.text(`${critCount} Critical Points`, margin + (cardWidth + 3) * 2 + 4, y + 15);
  doc.setFontSize(7.5);
  doc.setTextColor(148, 163, 184);
  doc.text('High drop-off probability', margin + (cardWidth + 3) * 2 + 4, y + 19);

  y += 28;

  // Section 1: Executive Summary
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.text('1. EXECUTIVE SUMMARY', margin, y);
  y += 4;
  doc.setDrawColor(203, 213, 225);
  doc.line(margin, y, margin + contentWidth, y);
  y += 6;

  doc.setFontSize(9);
  doc.setTextColor(51, 65, 85);
  doc.setFont('helvetica', 'normal');
  const summaryParagraph = `${report.summary} Siderun's autonomous customer agent cluster executed systematic, multi-retailer evaluation journeys simulating real customer acquisition and fulfillment queries. The results demonstrate that while ${company?.name || 'Your Company'} maintains high product catalog depth, critical friction exists in omni-channel stock visibility, PDP detours, and checkout confirmation gating compared to tier-one competitors.`;
  const splitSummary = doc.splitTextToSize(summaryParagraph, contentWidth);
  doc.text(splitSummary, margin, y);
  y += splitSummary.length * 4.5 + 4;

  // Active Mission Brief block if available
  if (activeMission) {
    checkPageBreak(30);
    doc.setFillColor(241, 245, 249);
    doc.roundedRect(margin, y, contentWidth, 20, 2, 2, 'F');
    doc.setFontSize(8);
    doc.setTextColor(79, 70, 229); // indigo-600
    doc.setFont('helvetica', 'bold');
    doc.text('LATEST AUDIT MISSION EXECUTED BY AGENTS:', margin + 4, y + 5);
    doc.setFontSize(8.5);
    doc.setTextColor(15, 23, 42);
    doc.setFont('helvetica', 'normal');
    const promptText = `"${activeMission.prompt}" (${activeMission.category}) — Score: ${activeMission.score || 78}/100`;
    doc.text(doc.splitTextToSize(promptText, contentWidth - 8), margin + 4, y + 11);
    doc.setFontSize(7.5);
    doc.setTextColor(100, 116, 139);
    doc.text(`Tested across: ${activeMission.targetSites?.join(' vs. ') || 'Multi-retailer market'}`, margin + 4, y + 16);
    y += 26;
  }

  // Section 2: Competitive Benchmark Matrix
  checkPageBreak(45);
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.text('2. COMPETITIVE EXPERIENCE BENCHMARK MATRIX', margin, y);
  y += 4;
  doc.setDrawColor(203, 213, 225);
  doc.line(margin, y, margin + contentWidth, y);
  y += 6;

  // Table Header
  const colWidths = [50, 24, 26, 32, contentWidth - 132];
  doc.setFillColor(241, 245, 249);
  doc.rect(margin, y, contentWidth, 7, 'F');
  doc.setFontSize(7.5);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(71, 85, 105);
  doc.text('STOREFRONT / PEER', margin + 2, y + 4.5);
  doc.text('EXI SCORE', margin + colWidths[0] + 2, y + 4.5);
  doc.text('STEPS', margin + colWidths[0] + colWidths[1] + 2, y + 4.5);
  doc.text('ELAPSED TIME', margin + colWidths[0] + colWidths[1] + colWidths[2] + 2, y + 4.5);
  doc.text('OBSERVED STATUS & ADVANTAGE', margin + colWidths[0] + colWidths[1] + colWidths[2] + colWidths[3] + 2, y + 4.5);
  y += 7;

  // Table Rows
  const benchmarkLanes: Array<{
    siteName: string;
    isUserSite: boolean;
    score: number;
    interactionCount: number;
    elapsedSeconds: number;
  }> = lanes && lanes.length > 0 ? lanes : [
    {
      siteName: `${company?.name || 'Your Site'} (Target)`,
      isUserSite: true,
      score: userScore,
      interactionCount: userSteps,
      elapsedSeconds: userTime
    },
    {
      siteName: 'Amazon',
      isUserSite: false,
      score: 92,
      interactionCount: 3,
      elapsedSeconds: 24
    },
    {
      siteName: 'Walmart',
      isUserSite: false,
      score: 88,
      interactionCount: 4,
      elapsedSeconds: 31
    },
    {
      siteName: 'Target',
      isUserSite: false,
      score: 86,
      interactionCount: 4,
      elapsedSeconds: 36
    }
  ];

  benchmarkLanes.forEach((lane, idx) => {
    checkPageBreak(12);
    if (lane.isUserSite) {
      doc.setFillColor(254, 242, 242); // light red/orange
    } else if (idx % 2 === 1) {
      doc.setFillColor(250, 250, 250);
    } else {
      doc.setFillColor(255, 255, 255);
    }
    doc.rect(margin, y, contentWidth, 7, 'F');
    doc.setDrawColor(241, 245, 249);
    doc.line(margin, y + 7, margin + contentWidth, y + 7);

    doc.setFontSize(8);
    doc.setFont('helvetica', lane.isUserSite ? 'bold' : 'normal');
    doc.setTextColor(lane.isUserSite ? 185 : 51, lane.isUserSite ? 28 : 65, lane.isUserSite ? 28 : 85);
    doc.text(lane.siteName.slice(0, 26), margin + 2, y + 4.8);

    doc.text(`${lane.score}/100`, margin + colWidths[0] + 2, y + 4.8);
    doc.text(`${lane.interactionCount} steps`, margin + colWidths[0] + colWidths[1] + 2, y + 4.8);
    doc.text(`${lane.elapsedSeconds}s`, margin + colWidths[0] + colWidths[1] + colWidths[2] + 2, y + 4.8);

    const note = lane.isUserSite
      ? 'Requires ZIP modal + 4 PDP clicks'
      : (lane.interactionCount <= 3 ? '1-Click Store Stock Filter on PLP' : 'Instant In-Store Pickup Badge');
    doc.text(note, margin + colWidths[0] + colWidths[1] + colWidths[2] + colWidths[3] + 2, y + 4.8);

    y += 7;
  });

  y += 6;

  // Section 3: Priority Experience Gaps
  checkPageBreak(50);
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.text('3. CRITICAL EXPERIENCE GAPS IDENTIFIED', margin, y);
  y += 4;
  doc.setDrawColor(203, 213, 225);
  doc.line(margin, y, margin + contentWidth, y);
  y += 6;

  const identifiedGaps = gaps && gaps.length > 0 ? gaps.slice(0, 3) : [
    {
      id: 'gap-1',
      title: 'Store-Level Pickup Filtering Gated Behind PDP Interaction',
      stage: 'Product Discovery',
      metric: 'Steps to Availability',
      yourSiteValue: '4 clicks + zip input',
      bestCompetitorValue: '1-click PLP pill',
      gap: -14,
      severity: 'critical' as const,
      evidenceSnippet: 'Customers cannot determine if a nearby location has inventory without visiting the full PDP and executing a manual postal lookup.'
    },
    {
      id: 'gap-2',
      title: 'Missing Add-to-Cart Confirmation Drawer with Instant Checkout',
      stage: 'Cart & Checkout',
      metric: 'Cart Progression Latency',
      yourSiteValue: 'Full page redirect (2.4s)',
      bestCompetitorValue: 'Slide-out mini cart (0.3s)',
      gap: -11,
      severity: 'critical' as const,
      evidenceSnippet: 'Competitors display a seamless slide-out drawer offering instant Apple Pay/Express Checkout while maintaining browsing continuity.'
    }
  ];

  identifiedGaps.forEach((gap, idx) => {
    checkPageBreak(24);
    doc.setFillColor(248, 250, 252);
    doc.setDrawColor(226, 232, 240);
    doc.roundedRect(margin, y, contentWidth, 19, 2, 2, 'FD');

    doc.setFontSize(8.5);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(15, 23, 42);
    doc.text(`${idx + 1}. ${gap.title}`, margin + 4, y + 5);

    doc.setFontSize(7.5);
    doc.setTextColor(220, 38, 38);
    doc.text(`[GAP: ${gap.gap} pts // ${gap.severity?.toUpperCase() || 'HIGH'}]`, margin + contentWidth - 4, y + 5, { align: 'right' });

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(100, 116, 139);
    doc.text(`Stage: ${gap.stage || 'Discovery'}  |  Metric: ${gap.metric || 'Friction'}  |  Your Site: ${gap.yourSiteValue} vs Peer: ${gap.bestCompetitorValue}`, margin + 4, y + 10);

    doc.setFontSize(7.5);
    doc.setTextColor(71, 85, 105);
    const snippet = doc.splitTextToSize(gap.evidenceSnippet || 'High friction detected during agent automated test traversal.', contentWidth - 8);
    doc.text(snippet, margin + 4, y + 14);

    y += 22;
  });

  // Section 4: Prescriptive Action Plan & Recommendations
  checkPageBreak(40);
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.text('4. STRATEGIC RECOMMENDATIONS & PROJECTED IMPACT', margin, y);
  y += 4;
  doc.setDrawColor(203, 213, 225);
  doc.line(margin, y, margin + contentWidth, y);
  y += 6;

  const recommendations = [
    {
      title: 'Expose In-Store Availability Filter on Search & Category Grid',
      desc: 'Add a persistent "Pickup Today" pill filter with geolocation detection on PLPs. Eliminates 3 unnecessary PDP clicks per session.',
      impact: '+9.4 EXI Points  |  Est. +3.2% Conversion Lift'
    },
    {
      title: 'Upgrade to Slide-Out Mini-Cart with Express Checkout',
      desc: 'Replace full-page redirect on Add-to-Cart with a slide-out cart drawer containing Apple Pay and Google Pay one-touch buttons.',
      impact: '+6.1 EXI Points  |  Est. -28% Cart Abandonment'
    },
    {
      title: 'Surface Real-Time Inventory Count Badge on PDP',
      desc: 'Display "In stock at [Store Name] - 4 left" directly above the primary Add-to-Bag CTA to eliminate purchase hesitation.',
      impact: '+4.8 EXI Points  |  Est. +1.8% Same-Day Pickup Volume'
    }
  ];

  recommendations.forEach((rec, idx) => {
    checkPageBreak(18);
    doc.setFontSize(8.5);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(30, 41, 59);
    doc.text(`• Rec ${idx + 1}: ${rec.title}`, margin + 2, y + 4);

    doc.setFontSize(8);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(71, 85, 105);
    const splitDesc = doc.splitTextToSize(rec.desc, contentWidth - 6);
    doc.text(splitDesc, margin + 5, y + 8);

    doc.setFontSize(7.5);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(5, 150, 105); // emerald-600
    doc.text(`Projected Outcome: ${rec.impact}`, margin + 5, y + 8 + splitDesc.length * 3.8);

    y += 11 + splitDesc.length * 3.8;
  });

  // Footer on all pages
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFontSize(7.5);
    doc.setTextColor(148, 163, 184);
    doc.setFont('helvetica', 'normal');
    doc.line(margin, pageHeight - 14, pageWidth - margin, pageHeight - 14);
    doc.text('Siderun Experience Intelligence Platform • PRD Deliverable Section 26 & 35', margin, pageHeight - 9);
    doc.text(`Page ${i} of ${totalPages}`, pageWidth - margin, pageHeight - 9, { align: 'right' });
  }

  // Format clean filename
  const cleanTitle = (report.title || 'Executive_Report')
    .replace(/[^a-zA-Z0-9_-]/g, '_')
    .slice(0, 36);
  const fileName = `Siderun_${cleanTitle}_${Date.now().toString().slice(-4)}.pdf`;

  // Trigger download via Blob & synthetic link
  try {
    const blob = doc.output('blob');
    const blobUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = fileName;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(blobUrl), 15000);
  } catch {
    // Fallback directly to doc.save
    doc.save(fileName);
  }

  return fileName;
}
