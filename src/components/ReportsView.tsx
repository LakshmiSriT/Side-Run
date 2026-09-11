import React, { useState } from 'react';
import { 
  FileText, 
  Download, 
  Share2, 
  CheckCircle2, 
  Clock, 
  Eye, 
  Printer, 
  X, 
  Sparkles, 
  AlertTriangle, 
  TrendingUp, 
  ShieldCheck, 
  ArrowRight,
  Layers,
  Check
} from 'lucide-react';
import { DateRangeFilter, CompanyProfile, CompetitorLane, ExperienceGap, Mission } from '../types';
import { generateExecutiveReportPdf } from '../utils/pdfGenerator';

export interface ReportItem {
  title: string;
  date: string;
  pages: string;
  summary: string;
  type: string;
  badge?: string;
}

interface ReportsViewProps {
  reports?: ReportItem[];
  dateRange?: DateRangeFilter;
  currentCompany?: CompanyProfile;
  lanes?: CompetitorLane[];
  gaps?: ExperienceGap[];
  activeMission?: Mission;
}

export const ReportsView: React.FC<ReportsViewProps> = ({
  reports: propReports,
  dateRange,
  currentCompany,
  lanes,
  gaps,
  activeMission
}) => {
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [previewReport, setPreviewReport] = useState<ReportItem | null>(null);
  const [toastMessage, setToastMessage] = useState<{ title: string; subtitle?: string } | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const defaultReports: ReportItem[] = [
    {
      title: `Executive Experience Brief (${dateRange?.label || 'Current Period'})`,
      date: dateRange?.endDate || 'Aug 22, 2026',
      pages: '12 pages',
      summary: `Comprehensive friction and step analysis across ${currentCompany?.name || 'Your Company'} vs market peers.`,
      type: 'Executive Brief',
      badge: 'Latest'
    },
    {
      title: 'Pickup & In-Store Availability Special Audit',
      date: dateRange?.startDate || 'Aug 16, 2026',
      pages: '8 pages',
      summary: 'Deep-dive into store-level fulfillment discoverability across top omni-channel retailers.',
      type: 'Journey Report',
      badge: 'Verified'
    },
    {
      title: 'Monthly Category Maturity & Persona Index',
      date: dateRange?.startDate || 'Aug 01, 2026',
      pages: '24 pages',
      summary: 'Longitudinal assessment across 6 core customer archetypes and standardized mission runs.',
      type: 'Benchmark Report',
      badge: 'Board-Ready'
    }
  ];

  const reports = propReports && propReports.length > 0 ? propReports : defaultReports;

  const filteredReports = reports.filter(r => 
    r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const showToast = (title: string, subtitle?: string) => {
    setToastMessage({ title, subtitle });
    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  const handleDownload = async (report: ReportItem) => {
    try {
      setDownloadingId(report.title);
      // Slight delay to allow UI to render spinner
      await new Promise(res => setTimeout(res, 150));
      
      const fileName = generateExecutiveReportPdf({
        report,
        company: currentCompany,
        dateRange,
        lanes,
        gaps,
        activeMission
      });

      showToast('PDF Report Downloaded Successfully', `Saved as ${fileName}`);
    } catch (err) {
      console.error('Error generating PDF:', err);
      showToast('Download Error', 'Could not compile PDF. Please retry.');
    } finally {
      setDownloadingId(null);
    }
  };

  const handleShare = async (report: ReportItem) => {
    try {
      const shareUrl = `${window.location.origin}?report=${encodeURIComponent(report.title)}`;
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareUrl);
        showToast('Link Copied to Clipboard', `Shareable link for "${report.title}" is ready to paste.`);
      } else {
        showToast('Share Ready', `Report reference: ${report.title}`);
      }
    } catch {
      showToast('Share Ready', `Report reference: ${report.title}`);
    }
  };

  // Derive summary metrics for preview modal
  const userScore = currentCompany?.score || 74;
  const compAvgScore = lanes && lanes.length > 1
    ? Math.round(lanes.filter(l => !l.isUserSite).reduce((acc, l) => acc + l.score, 0) / Math.max(1, lanes.length - 1))
    : 88;
  const userLane = lanes?.find(l => l.isUserSite) || lanes?.[0];
  const userSteps = userLane?.interactionCount || 7;
  const userTime = userLane?.elapsedSeconds || 58;

  return (
    <div id="reports-view-container" className="p-8 max-w-7xl mx-auto space-y-6 animate-fadeIn">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-2xl border border-indigo-500/30 flex items-start gap-3 animate-fadeIn max-w-md">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
          <div className="flex-1">
            <h4 className="text-xs font-bold text-white">{toastMessage.title}</h4>
            {toastMessage.subtitle && (
              <p className="text-[11px] text-slate-300 mt-0.5 break-all">{toastMessage.subtitle}</p>
            )}
          </div>
          <button 
            onClick={() => setToastMessage(null)}
            className="text-slate-400 hover:text-white cursor-pointer text-xs"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Header Banner */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold border border-indigo-200/60 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-indigo-600" />
              <span>Automated Executive Deliverables</span>
            </span>
            {dateRange && (
              <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold border border-slate-200 flex items-center gap-1">
                <Clock className="w-3 h-3 text-slate-500" />
                {dateRange.label}
              </span>
            )}
          </div>
          <h2 className="text-xl font-bold text-slate-900">Executive Experience Reports & Briefs</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Downloadable board-ready PDFs and multi-retailer benchmarking summaries compiled for {currentCompany?.name || 'Your Company'}.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => handleDownload(reports[0])}
            disabled={downloadingId === reports[0].title}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs cursor-pointer transition-all disabled:opacity-50"
          >
            {downloadingId === reports[0].title ? (
              <>
                <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Compiling PDF...</span>
              </>
            ) : (
              <>
                <Download className="w-3.5 h-3.5" />
                <span>Download Latest Brief (PDF)</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Filter / Search Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="relative flex-1 min-w-[240px] max-w-md">
          <input
            type="text"
            placeholder="Search reports by title, topic, or archetype..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-3.5 pr-4 py-2 rounded-xl bg-white border border-slate-200 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
          />
        </div>
        <div className="text-xs text-slate-500 font-medium">
          Showing {filteredReports.length} available executive documents
        </div>
      </div>

      {/* Reports List */}
      <div className="space-y-4">
        {filteredReports.map((r, idx) => {
          const isDownloading = downloadingId === r.title;

          return (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs flex flex-wrap items-center justify-between gap-5 hover:border-indigo-200 transition-all hover:shadow-sm"
            >
              <div className="space-y-1.5 max-w-2xl flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded-md border border-indigo-200/60">
                    {r.type}
                  </span>
                  <span className="text-xs text-slate-400 font-mono flex items-center gap-1">
                    <Clock className="w-3 h-3 text-slate-400" />
                    {r.date} • {r.pages}
                  </span>
                  {r.badge && (
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200/60 flex items-center gap-1">
                      <Check className="w-2.5 h-2.5" />
                      {r.badge}
                    </span>
                  )}
                </div>
                <h3 className="text-sm font-bold text-slate-900">{r.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{r.summary}</p>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => setPreviewReport(r)}
                  className="flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-700 text-xs font-semibold cursor-pointer transition-colors"
                  title="Preview report contents on screen"
                >
                  <Eye className="w-3.5 h-3.5 text-slate-600" />
                  <span>Preview</span>
                </button>

                <button
                  onClick={() => handleShare(r)}
                  className="flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-700 text-xs font-semibold cursor-pointer transition-colors"
                  title="Copy shareable link"
                >
                  <Share2 className="w-3.5 h-3.5 text-slate-600" />
                  <span>Share</span>
                </button>

                <button
                  onClick={() => handleDownload(r)}
                  disabled={isDownloading}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-2xs cursor-pointer transition-all disabled:opacity-50"
                  title="Download clean multi-page PDF"
                >
                  {isDownloading ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Downloading...</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-3.5 h-3.5" />
                      <span>Download PDF</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Full Document Preview Modal */}
      {previewReport && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col shadow-2xl border border-slate-200">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-900 text-white">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-indigo-400" />
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-300">
                    Document Preview • {previewReport.type}
                  </span>
                  <h3 className="text-sm font-bold text-white">{previewReport.title}</h3>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print</span>
                </button>
                <button
                  onClick={() => handleDownload(previewReport)}
                  className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </button>
                <button
                  onClick={() => setPreviewReport(null)}
                  className="text-slate-400 hover:text-white p-1 rounded-lg cursor-pointer transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Body: Document Sheet Simulation */}
            <div className="p-8 overflow-y-auto space-y-6 bg-slate-50/50 flex-1 text-slate-800">
              {/* Document Sheet */}
              <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm space-y-6 max-w-3xl mx-auto">
                {/* Top Watermark */}
                <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 border-b border-slate-100 pb-2">
                  <span>SIDERUN // COMPETITIVE EXPERIENCE INTELLIGENCE</span>
                  <span>CONFIDENTIAL AUDIT • {currentCompany?.name || 'ORGANIZATION'}</span>
                </div>

                {/* Document Title Banner */}
                <div className="bg-slate-900 text-white p-5 rounded-xl space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400">
                    {previewReport.type} {previewReport.badge && `• [${previewReport.badge}]`}
                  </span>
                  <h1 className="text-lg font-bold">{previewReport.title}</h1>
                  <p className="text-xs text-slate-300">
                    Target: {currentCompany?.name || 'Your Company'} ({currentCompany?.vertical || 'Retail'}) • Date: {previewReport.date} • Period: {dateRange?.label || 'Current Period'}
                  </p>
                </div>

                {/* Scorecards */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">EXI Score</span>
                    <div className="text-xl font-bold text-slate-900">{userScore}/100</div>
                    <span className="text-[10px] text-slate-400">Industry Avg: {compAvgScore}</span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Measured Effort</span>
                    <div className="text-xl font-bold text-slate-900">{userSteps} Steps / {userTime}s</div>
                    <span className="text-[10px] text-rose-500 font-semibold">+{Math.max(1, userSteps - 3)} steps vs peers</span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Friction Points</span>
                    <div className="text-xl font-bold text-amber-600">3 Critical Gaps</div>
                    <span className="text-[10px] text-slate-400">Isolated by agents</span>
                  </div>
                </div>

                {/* Executive Summary */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1">
                    1. Executive Summary
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {previewReport.summary} Autonomous customer agent clusters executed systematic, multi-retailer evaluation journeys simulating real customer acquisition and fulfillment queries. The results demonstrate that while {currentCompany?.name || 'Your Company'} maintains high product catalog depth, critical friction exists in omni-channel stock visibility, PDP detours, and checkout confirmation gating compared to tier-one competitors.
                  </p>
                </div>

                {/* Active Mission Data if present */}
                {activeMission && (
                  <div className="p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-100 space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-700">
                      Recent Empirical Mission Traversal:
                    </span>
                    <p className="text-xs font-semibold text-slate-900">
                      "{activeMission.prompt}" ({activeMission.category}) — Evaluated EXI: {activeMission.score || 78}/100
                    </p>
                    <p className="text-[11px] text-slate-500">
                      Evaluated across {activeMission.targetSites?.join(', ') || 'competitors'} with live Google Search grounding.
                    </p>
                  </div>
                )}

                {/* Multi-retailer Trajectory Comparison */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1">
                    2. Trajectory Benchmark Matrix
                  </h4>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border border-slate-200 rounded-lg overflow-hidden">
                      <thead className="bg-slate-100 text-[10px] font-bold text-slate-600 uppercase">
                        <tr>
                          <th className="p-2.5">Storefront</th>
                          <th className="p-2.5">EXI Score</th>
                          <th className="p-2.5">Steps</th>
                          <th className="p-2.5">Elapsed Time</th>
                          <th className="p-2.5">Fulfillment Advantage</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        <tr className="bg-rose-50/50 font-semibold text-rose-900">
                          <td className="p-2.5">{currentCompany?.name || 'Your Site'} (Target)</td>
                          <td className="p-2.5">{userScore}/100</td>
                          <td className="p-2.5">{userSteps} steps</td>
                          <td className="p-2.5">{userTime}s</td>
                          <td className="p-2.5 text-rose-700">Requires ZIP modal + 4 PDP clicks</td>
                        </tr>
                        <tr>
                          <td className="p-2.5 font-medium">Amazon</td>
                          <td className="p-2.5">92/100</td>
                          <td className="p-2.5">3 steps</td>
                          <td className="p-2.5">24s</td>
                          <td className="p-2.5 text-emerald-700">1-Click Prime Delivery</td>
                        </tr>
                        <tr>
                          <td className="p-2.5 font-medium">Walmart</td>
                          <td className="p-2.5">88/100</td>
                          <td className="p-2.5">4 steps</td>
                          <td className="p-2.5">31s</td>
                          <td className="p-2.5 text-emerald-700">Persistent In-Store Stock Filter</td>
                        </tr>
                        <tr>
                          <td className="p-2.5 font-medium">Target</td>
                          <td className="p-2.5">86/100</td>
                          <td className="p-2.5">4 steps</td>
                          <td className="p-2.5">36s</td>
                          <td className="p-2.5 text-emerald-700">Drive Up Stock Verification</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Priority Action Plan */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1">
                    3. Strategic Action Plan & High-Impact Fixes
                  </h4>
                  <div className="space-y-2 text-xs">
                    <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 flex items-start justify-between gap-3">
                      <div>
                        <span className="font-bold text-slate-900">1. Expose In-Store Availability Filter on Search & Category Grid</span>
                        <p className="text-[11px] text-slate-500 mt-0.5">
                          Add a persistent "Pickup Today" pill filter with geolocation detection on PLPs. Eliminates 3 unnecessary PDP clicks per session.
                        </p>
                      </div>
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md shrink-0 border border-emerald-200/60">
                        +9.4 EXI Lift
                      </span>
                    </div>

                    <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 flex items-start justify-between gap-3">
                      <div>
                        <span className="font-bold text-slate-900">2. Upgrade to Slide-Out Mini-Cart with Express Checkout</span>
                        <p className="text-[11px] text-slate-500 mt-0.5">
                          Replace full-page redirect on Add-to-Cart with a slide-out cart drawer containing Apple Pay and Google Pay one-touch buttons.
                        </p>
                      </div>
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md shrink-0 border border-emerald-200/60">
                        +6.1 EXI Lift
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
