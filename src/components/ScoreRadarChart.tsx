import React from 'react';
import { CategoryScore } from '../types';

interface ScoreRadarChartProps {
  categories: CategoryScore[];
  onViewDetails?: () => void;
}

export const ScoreRadarChart: React.FC<ScoreRadarChartProps> = ({ categories, onViewDetails }) => {
  // SVG center and radius - contained within viewBox
  const vbWidth = 360;
  const vbHeight = 300;
  const centerX = vbWidth / 2;
  const centerY = vbHeight / 2;
  const radius = 82;
  const total = categories.length;

  // Convert polar coordinates to cartesian (x, y)
  const getCoordinates = (index: number, value: number, max: number = 100) => {
    const angle = (Math.PI * 2 / total) * index - Math.PI / 2;
    const r = (value / max) * radius;
    const x = centerX + r * Math.cos(angle);
    const y = centerY + r * Math.sin(angle);
    return { x, y };
  };

  // Generate web concentric rings (20, 40, 60, 80, 100)
  const levels = [20, 40, 60, 80, 100];

  const yourScorePoints = categories.map((c, i) => {
    const { x, y } = getCoordinates(i, c.yourScore);
    return `${x},${y}`;
  }).join(' ');

  const industryScorePoints = categories.map((c, i) => {
    const { x, y } = getCoordinates(i, c.industryScore);
    return `${x},${y}`;
  }).join(' ');

  return (
    <div id="radar-chart-card" className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-xs flex flex-col justify-between h-full overflow-hidden">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-base font-semibold text-slate-900">Score by Category</h3>
        <button
          id="btn-view-radar-details"
          onClick={onViewDetails}
          className="text-xs font-medium text-indigo-600 hover:text-indigo-700 hover:underline cursor-pointer transition-colors"
        >
          View details
        </button>
      </div>

      <div className="relative flex items-center justify-center my-auto py-1 w-full min-h-[260px]">
        <svg viewBox={`0 0 ${vbWidth} ${vbHeight}`} className="w-full h-auto max-w-[310px] select-none">
          {/* Background web polygons */}
          {levels.map((level, lvlIdx) => {
            const points = categories.map((_, i) => {
              const { x, y } = getCoordinates(i, level);
              return `${x},${y}`;
            }).join(' ');
            return (
              <polygon
                key={`web-${lvlIdx}`}
                points={points}
                fill={lvlIdx === levels.length - 1 ? '#f8fafc' : 'transparent'}
                stroke="#e2e8f0"
                strokeWidth={lvlIdx === levels.length - 1 ? '1.5' : '1'}
                strokeDasharray={lvlIdx < levels.length - 1 ? '2 2' : undefined}
              />
            );
          })}

          {/* Radial Axis lines */}
          {categories.map((_, i) => {
            const { x, y } = getCoordinates(i, 100);
            return (
              <line
                key={`axis-${i}`}
                x1={centerX}
                y1={centerY}
                x2={x}
                y2={y}
                stroke="#e2e8f0"
                strokeWidth="1"
              />
            );
          })}

          {/* Industry Benchmark Polygon (Blue) */}
          <polygon
            points={industryScorePoints}
            fill="rgba(56, 189, 248, 0.18)"
            stroke="#0284c7"
            strokeWidth="2"
            strokeLinejoin="round"
          />

          {/* Your Score Polygon (Purple) */}
          <polygon
            points={yourScorePoints}
            fill="rgba(124, 58, 237, 0.22)"
            stroke="#7c3aed"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />

          {/* Interactive points for Your Score */}
          {categories.map((cat, i) => {
            const { x, y } = getCoordinates(i, cat.yourScore);
            return (
              <g key={`point-your-${i}`} className="group cursor-pointer">
                <circle
                  cx={x}
                  cy={y}
                  r="4.5"
                  fill="#7c3aed"
                  stroke="#ffffff"
                  strokeWidth="2"
                  className="transition-all duration-200 group-hover:r-6"
                />
                {/* Tooltip on hover */}
                <title>{`${cat.name}: Your Score ${cat.yourScore}, Industry ${cat.industryScore}`}</title>
              </g>
            );
          })}

          {/* Labels */}
          {categories.map((cat, i) => {
            const angle = (Math.PI * 2 / total) * i - Math.PI / 2;
            const labelR = radius + 22;
            const x = centerX + labelR * Math.cos(angle);
            const y = centerY + labelR * Math.sin(angle);

            let textAnchor: 'start' | 'middle' | 'end' = 'middle';
            if (Math.cos(angle) > 0.25) textAnchor = 'start';
            else if (Math.cos(angle) < -0.25) textAnchor = 'end';

            return (
              <text
                key={`label-${i}`}
                x={x}
                y={y + 4}
                textAnchor={textAnchor}
                className="text-[11px] font-semibold fill-slate-700 select-none"
              >
                {cat.name}
              </text>
            );
          })}
        </svg>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-6 pt-3 border-t border-slate-100 mt-2 text-xs">
        <div className="flex items-center gap-2">
          <span className="w-3.5 h-1 bg-purple-600 rounded-full inline-block"></span>
          <span className="font-medium text-slate-700">Your Score</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3.5 h-1 bg-sky-500 rounded-full inline-block"></span>
          <span className="font-medium text-slate-700">Industry Benchmark</span>
        </div>
      </div>
    </div>
  );
};
