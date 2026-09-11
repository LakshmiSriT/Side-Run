import React, { useState } from 'react';
import { 
  BarChart3, 
  Users, 
  TrendingUp, 
  History, 
  ShieldCheck, 
  Globe, 
  ArrowUpRight,
  Sparkles,
  LineChart,
  Clock,
  Zap,
  Activity,
  Layers
} from 'lucide-react';
import { CategoryScore, PersonaScore, DateRangeFilter, CompanyProfile } from '../types';

interface BenchmarksViewProps {
  categoryScores: CategoryScore[];
  personaBenchmarks: PersonaScore[];
  benchmarkTrends?: {
    labels: string[];
    yourScores: number[];
    industryScores: number[];
    top10Scores: number[];
    latencies: number[];
    stepsToCart: number[];
  };
  dateRange?: DateRangeFilter;
  currentCompany?: CompanyProfile;
}

export const BenchmarksView: React.FC<BenchmarksViewProps> = ({
  categoryScores,
  personaBenchmarks,
  benchmarkTrends = {
    labels: ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Day 7'],
    yourScores: [71, 73, 74, 73, 75, 77, 76],
    industryScores: [80, 80, 81, 81, 81, 81, 81],
    top10Scores: [90, 91, 91, 92, 92, 92, 92],
    latencies: [72, 70, 68, 66, 64, 63, 62],
    stepsToCart: [7.5, 7.4, 7.2, 7.0, 7.0, 6.9, 6.8]
  },
  dateRange,
  currentCompany
}) => {
  const [activeMetricTab, setActiveMetricTab] = useState<'score' | 'speed' | 'steps'>('score');
  const [showCohorts, setShowCohorts] = useState(true);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  // Normalized datasets according to activeMetricTab
  const labels = benchmarkTrends?.labels?.length 
    ? benchmarkTrends.labels 
    : ['Aug 16', 'Aug 17', 'Aug 18', 'Aug 19', 'Aug 20', 'Aug 21', 'Aug 22'];
  
  let currentDataset: number[] = [];
  let medianDataset: number[] = [];
  let top10Dataset: number[] = [];
  let metricUnit = 'pts';
  let metricName = 'Experience Score';
  let isLowerBetter = false;

  if (activeMetricTab === 'score') {
    currentDataset = benchmarkTrends?.yourScores || [71, 73, 74, 73, 75, 77, 76];
    medianDataset = benchmarkTrends?.industryScores || [80, 80, 81, 81, 81, 81, 81];
    top10Dataset = benchmarkTrends?.top10Scores || [90, 91, 91, 92, 92, 92, 92];
    metricUnit = 'pts';
    metricName = 'Experience Score (EXI)';
    isLowerBetter = false;
  } else if (activeMetricTab === 'speed') {
    currentDataset = benchmarkTrends?.latencies || [72, 70, 68, 66, 64, 63, 62];
    medianDataset = [48, 48, 47, 47, 46, 45, 45];
    top10Dataset = [30, 29, 29, 28, 28, 28, 28];
    metricUnit = 's';
    metricName = 'Speed & Latency';
    isLowerBetter = true;
  } else {
    currentDataset = benchmarkTrends?.stepsToCart || [7.5, 7.4, 7.2, 7.0, 7.0, 6.9, 6.8];
    medianDataset = [4.8, 4.7, 4.6, 4.5, 4.5, 4.4, 4.4];
    top10Dataset = [3.2, 3.2, 3.1, 3.0, 3.0, 3.0, 3.0];
    metricUnit = 'steps';
    metricName = 'Steps to Cart';
    isLowerBetter = true;
  }

  const latestVal = currentDataset[currentDataset.length - 1] ?? 0;
  const initialVal = currentDataset[0] ?? 0;
  const netDelta = Number((latestVal - initialVal).toFixed(1));
  const isPositiveTrend = isLowerBetter ? netDelta < 0 : netDelta > 0;
  const latestMedian = medianDataset[medianDataset.length - 1] ?? 0;
  const latestTop10 = top10Dataset[top10Dataset.length - 1] ?? 0;
  const gapToMedian = Number((latestVal - latestMedian).toFixed(1));

  // Range calculation with comfortable breathing room
  const allValues = [...currentDataset, ...(showCohorts ? [...medianDataset, ...top10Dataset] : [])];
  const rawMin = Math.min(...allValues);
  const rawMax = Math.max(...allValues);
  const valRange = rawMax - rawMin || 10;
  const chartMin = Math.max(0, Math.floor(rawMin - valRange * 0.15));
  const chartMax = Math.ceil(rawMax + valRange * 0.15);

  // SVG coordinate geometry
  const svgWidth = 840;
  const svgHeight = 175;
  const padLeft = 46;
  const padRight = 32;
  const padTop = 24;
  const padBottom = 28;
  const plotWidth = svgWidth - padLeft - padRight;
  const plotHeight = svgHeight - padTop - padBottom;

  const getCoordinates = (dataset: number[]) => {
    return dataset.map((val, idx) => {
      const x = padLeft + (idx / Math.max(1, dataset.length - 1)) * plotWidth;
      const normalizedY = (val - chartMin) / Math.max(1, chartMax - chartMin);
      const y = padTop + (1 - normalizedY) * plotHeight;
      return { x, y, val };
    });
  };

  const currentCoords = getCoordinates(currentDataset);
  const medianCoords = getCoordinates(medianDataset);
  const top10Coords = getCoordinates(top10Dataset);

  // Smooth Catmull-Rom to Cubic Bézier spline
  const createSmoothCurve = (points: Array<{ x: number; y: number }>) => {
    if (!points || points.length === 0) return '';
    if (points.length === 1) return `M ${points[0].x},${points[0].y}`;

    let path = `M ${points[0].x.toFixed(1)},${points[0].y.toFixed(1)}`;
    for (let i = 0; i < points.length - 1; i++) {
      const p0 = points[Math.max(0, i - 1)];
      const p1 = points[i];
      const p2 = points[i + 1];
      const p3 = points[Math.min(points.length - 1, i + 2)];

      const cp1x = p1.x + (p2.x - p0.x) / 6;
      const cp1y = p1.y + (p2.y - p0.y) / 6;
      const cp2x = p2.x - (p3.x - p1.x) / 6;
      const cp2y = p2.y - (p3.y - p1.y) / 6;

      path += ` C ${cp1x.toFixed(1)},${cp1y.toFixed(1)} ${cp2x.toFixed(1)},${cp2y.toFixed(1)} ${p2.x.toFixed(1)},${p2.y.toFixed(1)}`;
    }
    return path;
  };

  const currentPath = createSmoothCurve(currentCoords);
  const medianPath = createSmoothCurve(medianCoords);
  const top10Path = createSmoothCurve(top10Coords);

  const groundY = padTop + plotHeight;
  const currentAreaPath = currentCoords.length > 0 
    ? `${currentPath} L ${currentCoords[currentCoords.length - 1].x.toFixed(1)},${groundY} L ${currentCoords[0].x.toFixed(1)},${groundY} Z`
    : '';

  // 4 clean horizontal guide lines
  const yTicks = [
    { val: chartMax, y: padTop },
    { val: Math.round(chartMin + (chartMax - chartMin) * 0.66), y: padTop + plotHeight * 0.34 },
    { val: Math.round(chartMin + (chartMax - chartMin) * 0.33), y: padTop + plotHeight * 0.67 },
    { val: chartMin, y: groundY }
  ];

  const activeHover = hoveredIdx !== null && hoveredIdx >= 0 && hoveredIdx < labels.length ? {
    label: labels[hoveredIdx],
    current: currentDataset[hoveredIdx],
    median: medianDataset[hoveredIdx],
    top10: top10Dataset[hoveredIdx],
    coord: currentCoords[hoveredIdx]
  } : null;

  return (
    <div id="benchmarks-view-container" className="p-8 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full bg-sky-50 text-sky-700 text-xs font-bold border border-sky-200/60">
              PRD Section 17 & 19 — Standardized Benchmarks
            </span>
            {dateRange && (
              <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold border border-indigo-200/60 flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {dateRange.label}
              </span>
            )}
          </div>
          <h2 className="text-xl font-bold text-slate-900">Experience Benchmarks & Market Memory</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Peer comparisons and longitudinal experience curves across categories and personas.
          </p>
        </div>
      </div>

      {/* 0. Clean Longitudinal Metric Trajectory (No Cluttered Dots) */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Activity className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-slate-900">
                  Experience Metric Trajectory
                </h3>
                <span className="text-[11px] font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                  {dateRange?.label || 'Selected Period'}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Clean continuous trajectory curve monitoring {currentCompany?.name || 'Your Company'} vs market cohorts.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Metric Tabs */}
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-xs font-semibold">
              <button
                onClick={() => setActiveMetricTab('score')}
                className={`px-3 py-1.5 rounded-lg cursor-pointer transition-all ${
                  activeMetricTab === 'score' ? 'bg-white text-indigo-600 shadow-2xs font-bold' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Overall Score
              </button>
              <button
                onClick={() => setActiveMetricTab('speed')}
                className={`px-3 py-1.5 rounded-lg cursor-pointer transition-all ${
                  activeMetricTab === 'speed' ? 'bg-white text-indigo-600 shadow-2xs font-bold' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Speed & Latency
              </button>
              <button
                onClick={() => setActiveMetricTab('steps')}
                className={`px-3 py-1.5 rounded-lg cursor-pointer transition-all ${
                  activeMetricTab === 'steps' ? 'bg-white text-indigo-600 shadow-2xs font-bold' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Steps to Cart
              </button>
            </div>

            {/* Cohorts Toggle */}
            <button
              onClick={() => setShowCohorts(prev => !prev)}
              className={`px-3 py-1.5 rounded-xl border text-xs font-semibold cursor-pointer transition-colors ${
                showCohorts 
                  ? 'bg-slate-50 border-slate-300 text-slate-700' 
                  : 'bg-white border-slate-200 text-slate-500 hover:text-slate-800'
              }`}
            >
              {showCohorts ? 'Comparison: On' : 'Comparison: Off'}
            </button>
          </div>
        </div>

        {/* High-Contrast Trajectory Stat Scorecards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Card 1: Your Score / Latency */}
          <div className="p-3.5 rounded-xl bg-slate-50/80 border border-slate-200/70 space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                {currentCompany?.name || 'Your Brand'} Current
              </span>
              <span className={`text-[11px] font-bold px-2 py-0.5 rounded-md flex items-center gap-0.5 ${
                isPositiveTrend ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/60' : 'bg-rose-50 text-rose-700 border border-rose-200/60'
              }`}>
                <TrendingUp className="w-3 h-3" />
                {netDelta > 0 ? `+${netDelta}` : netDelta} {metricUnit}
              </span>
            </div>
            <div className="text-xl font-bold text-slate-900">
              {latestVal} <span className="text-xs font-normal text-slate-500">{metricUnit}</span>
            </div>
            <p className="text-[11px] text-slate-400">
              Measured at {labels[labels.length - 1]}
            </p>
          </div>

          {/* Card 2: Industry Median */}
          <div className="p-3.5 rounded-xl bg-slate-50/80 border border-slate-200/70 space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Industry Median
              </span>
              <span className="text-[11px] font-semibold text-slate-600 bg-slate-200/60 px-2 py-0.5 rounded-md">
                {gapToMedian > 0 ? `+${gapToMedian}` : gapToMedian} {metricUnit} gap
              </span>
            </div>
            <div className="text-xl font-bold text-slate-700">
              {latestMedian} <span className="text-xs font-normal text-slate-500">{metricUnit}</span>
            </div>
            <p className="text-[11px] text-slate-400">
              Sector median benchmark
            </p>
          </div>

          {/* Card 3: Top 10% Leaders */}
          <div className="p-3.5 rounded-xl bg-slate-50/80 border border-slate-200/70 space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Top 10% Leaders
              </span>
              <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200/60">
                Best in Class
              </span>
            </div>
            <div className="text-xl font-bold text-emerald-700">
              {latestTop10} <span className="text-xs font-normal text-slate-500">{metricUnit}</span>
            </div>
            <p className="text-[11px] text-slate-400">
              High-efficiency market frontier
            </p>
          </div>
        </div>

        {/* Pristine Trajectory Chart Canvas */}
        <div className="p-5 bg-white border border-slate-200/80 rounded-xl space-y-3 shadow-2xs">
          {/* Legend */}
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500 pb-2 border-b border-slate-100">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 font-medium">
                <span className="w-3.5 h-1 rounded-full bg-indigo-600"></span>
                <span className="text-slate-900 font-bold">{currentCompany?.name || 'Your Score'}</span>
              </div>
              {showCohorts && (
                <>
                  <div className="flex items-center gap-2">
                    <span className="w-3.5 h-0.5 border-t border-dashed border-slate-400"></span>
                    <span>Industry Median</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-3.5 h-0.5 border-t border-dotted border-emerald-500"></span>
                    <span>Top 10% Leaders</span>
                  </div>
                </>
              )}
            </div>

            <div className="text-[11px] text-slate-400 font-mono">
              Hover across days to inspect exact points
            </div>
          </div>

          {/* SVG Canvas with Clean Smooth Curve & Area Fill */}
          <div className="relative w-full overflow-hidden select-none">
            <svg 
              className="w-full h-44 overflow-visible"
              viewBox={`0 0 ${svgWidth} ${svgHeight}`}
              preserveAspectRatio="xMidYMid meet"
              onMouseLeave={() => setHoveredIdx(null)}
            >
              <defs>
                <linearGradient id="indigoTrajectoryGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.14" />
                  <stop offset="85%" stopColor="#4f46e5" stopOpacity="0.01" />
                  <stop offset="100%" stopColor="#4f46e5" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Clean Horizontal Grid Guides */}
              {yTicks.map((tick, idx) => (
                <g key={idx}>
                  <line
                    x1={padLeft}
                    y1={tick.y}
                    x2={padLeft + plotWidth}
                    y2={tick.y}
                    stroke="#f1f5f9"
                    strokeWidth="1"
                  />
                  <text
                    x={padLeft - 8}
                    y={tick.y + 3.5}
                    textAnchor="end"
                    className="text-[10px] fill-slate-400 font-mono"
                  >
                    {tick.val}
                  </text>
                </g>
              ))}

              {/* Area fill under primary curve */}
              {currentAreaPath && (
                <path
                  d={currentAreaPath}
                  fill="url(#indigoTrajectoryGradient)"
                />
              )}

              {/* Top 10 Leaders Line (Smooth subtle dotted) */}
              {showCohorts && top10Path && (
                <path
                  d={top10Path}
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="1.5"
                  strokeDasharray="2 3"
                  opacity="0.8"
                />
              )}

              {/* Industry Median Line (Smooth clean dashed) */}
              {showCohorts && medianPath && (
                <path
                  d={medianPath}
                  fill="none"
                  stroke="#94a3b8"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                  opacity="0.85"
                />
              )}

              {/* Primary Trajectory Curve (Smooth clean solid line - NO scattered dots) */}
              {currentPath && (
                <path
                  d={currentPath}
                  fill="none"
                  stroke="#4f46e5"
                  strokeWidth="2.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}

              {/* Single clean indicator dot on the final/current day */}
              {currentCoords.length > 0 && hoveredIdx === null && (
                <g>
                  <circle
                    cx={currentCoords[currentCoords.length - 1].x}
                    cy={currentCoords[currentCoords.length - 1].y}
                    r="4"
                    fill="#4f46e5"
                    stroke="#ffffff"
                    strokeWidth="2"
                  />
                </g>
              )}

              {/* Hover guide & active point indicator */}
              {activeHover && (
                <g>
                  <line
                    x1={activeHover.coord.x}
                    y1={padTop}
                    x2={activeHover.coord.x}
                    y2={groundY}
                    stroke="#cbd5e1"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                  />
                  <circle
                    cx={activeHover.coord.x}
                    cy={activeHover.coord.y}
                    r="4.5"
                    fill="#4f46e5"
                    stroke="#ffffff"
                    strokeWidth="2"
                  />
                </g>
              )}

              {/* Interactive invisible hover hitboxes for seamless scrubbing */}
              {currentCoords.map((coord, idx) => {
                const colWidth = plotWidth / currentCoords.length;
                const hitX = coord.x - colWidth / 2;
                return (
                  <rect
                    key={idx}
                    x={Math.max(padLeft, hitX)}
                    y={padTop}
                    width={colWidth}
                    height={plotHeight}
                    fill="transparent"
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredIdx(idx)}
                  />
                );
              })}
            </svg>

            {/* Floating Tooltip Card when hovering */}
            {activeHover && (
              <div 
                className="absolute top-2 z-20 bg-slate-900 text-white px-3 py-2 rounded-xl shadow-lg border border-slate-700/60 pointer-events-none text-xs flex items-center gap-3 animate-fadeIn"
                style={{
                  left: `${Math.min(Math.max(activeHover.coord.x - 60, 40), svgWidth - 220)}px`,
                  transform: 'translateY(0)'
                }}
              >
                <div className="font-semibold text-slate-300">
                  {activeHover.label}
                </div>
                <div className="h-3 w-px bg-slate-700"></div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-indigo-400"></span>
                  <span className="font-bold text-white">{activeHover.current} {metricUnit}</span>
                </div>
                {showCohorts && (
                  <>
                    <div className="h-3 w-px bg-slate-700"></div>
                    <div className="text-[11px] text-slate-400">
                      Median: <span className="text-slate-200">{activeHover.median} {metricUnit}</span>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Clean X-Axis Date Labels */}
          <div className="flex justify-between text-xs text-slate-500 font-mono pt-1 px-8 border-t border-slate-100">
            {labels.map((lbl, idx) => (
              <button
                key={idx}
                onClick={() => setHoveredIdx(idx)}
                className={`transition-colors cursor-pointer ${
                  hoveredIdx === idx ? 'text-indigo-600 font-bold' : 'hover:text-slate-900'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 1. Category Benchmarks Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <BarChart3 className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">Standardized Category Benchmark Scores</h3>
              <p className="text-xs text-slate-500">
                Calculated across objective synthetic test runs during {dateRange?.label || 'selected period'}.
              </p>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-200">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-100 text-slate-600 font-semibold uppercase text-[10px] tracking-wider">
              <tr>
                <th className="p-3.5">Category Dimension</th>
                <th className="p-3.5 bg-purple-50 text-purple-900 font-bold">Your Score</th>
                <th className="p-3.5 bg-sky-50 text-sky-900">Industry Median</th>
                <th className="p-3.5 bg-emerald-50 text-emerald-900">Top 10% Leaders</th>
                <th className="p-3.5 text-right">Competitive Gap</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white font-medium">
              {categoryScores.map((cat, idx) => (
                <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                  <td className="p-3.5 font-bold text-slate-900">{cat.name}</td>
                  <td className="p-3.5 font-mono font-bold text-purple-700 bg-purple-50/20 text-sm">
                    {cat.yourScore}
                  </td>
                  <td className="p-3.5 font-mono text-sky-800 bg-sky-50/20">
                    {cat.industryScore}
                  </td>
                  <td className="p-3.5 font-mono text-emerald-800 bg-emerald-50/20 font-semibold">
                    {cat.top10Score}
                  </td>
                  <td className="p-3.5 text-right font-mono">
                    <span
                      className={`px-2 py-0.5 rounded-md font-bold ${
                        cat.gap < 0
                          ? 'bg-rose-50 text-rose-600'
                          : 'bg-emerald-50 text-emerald-600'
                      }`}
                    >
                      {cat.gap > 0 ? `+${cat.gap}` : cat.gap} pts
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 2. Persona Benchmarking Grid (PRD #19) */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">AI Persona Performance Benchmarks</h3>
              <p className="text-xs text-slate-500">
                Simulated under distinct customer constraints, intent profiles, and accessibility barriers.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {personaBenchmarks.map((p, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl border border-slate-200/80 bg-slate-50/40 hover:bg-white hover:border-indigo-200 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-slate-900">{p.persona}</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-lg font-extrabold text-slate-900 font-mono">{p.score}</span>
                    <span className="text-[10px] text-slate-400 font-semibold">/100</span>
                  </div>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed mb-3">
                  {p.description}
                </p>
              </div>

              <div className="pt-2 border-t border-slate-200/70 text-[11px]">
                <span className="font-semibold text-slate-700 block mb-0.5">Key Friction Point:</span>
                <span className="text-slate-500">{p.keyFriction}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Market Memory & Longitudinal Trajectory (PRD #24) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <History className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">Market Memory: Pickup Journey Evolution</h3>
              <span className="text-xs text-slate-500">Historical trajectory across monitored competitors</span>
            </div>
          </div>

          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/70 space-y-3 text-xs">
            <div className="flex items-center justify-between text-slate-700 font-semibold">
              <span>Competitor Market Adoption:</span>
              <span className="text-indigo-600">4 of 6 competitors improved the pickup journey</span>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center py-2 bg-white rounded-lg border border-slate-200">
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-semibold">Previous Baseline</span>
                <div className="text-sm font-bold text-slate-700">6 Median Steps</div>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-semibold">Mid-Period</span>
                <div className="text-sm font-bold text-slate-700">5 Median Steps</div>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-semibold">Active Window</span>
                <div className="text-sm font-bold text-emerald-600">3 Median Steps</div>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed italic">
              "Pickup discoverability has become a competitive baseline expectation across top retail leaders in {dateRange?.label || 'this period'}."
            </p>
          </div>
        </div>

        {/* Public Experience Index (PRD #25) */}
        <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white rounded-2xl p-6 shadow-md space-y-3 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Globe className="w-4 h-4 text-indigo-400" />
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-300">
                Proprietary Dataset
              </span>
            </div>
            <h3 className="text-base font-bold text-white">Digital Experience Index (DEI)</h3>
            <p className="text-xs text-slate-300 leading-relaxed mt-1">
              Global longitudinal index tracking customer friction over 10M+ standardized synthetic runs.
            </p>
          </div>

          <div className="space-y-1.5 text-xs text-slate-300">
            <div className="flex justify-between py-1 border-b border-white/10">
              <span>Customer Effort Index</span>
              <span className="font-mono text-emerald-400 font-semibold">78.2 / 100</span>
            </div>
            <div className="flex justify-between py-1 border-b border-white/10">
              <span>Agent Readiness Index</span>
              <span className="font-mono text-sky-400 font-semibold">84.0 / 100</span>
            </div>
            <div className="flex justify-between py-1">
              <span>Fulfillment Friction Index</span>
              <span className="font-mono text-amber-400 font-semibold">69.5 / 100</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

