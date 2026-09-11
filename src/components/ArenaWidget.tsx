import React, { useState, useEffect } from 'react';
import { 
  Pause, 
  Play, 
  ArrowRight, 
  Footprints, 
  Clock, 
  AlertTriangle, 
  CheckCircle2, 
  MoreVertical,
  Layers,
  Sparkles
} from 'lucide-react';
import { CompetitorLane, Mission } from '../types';

interface ArenaWidgetProps {
  lanes: CompetitorLane[];
  onOpenFullArena: () => void;
  onOpenMissionBrief: () => void;
  onSelectLane: (lane: CompetitorLane) => void;
  activeMission?: Mission;
}

export const ArenaWidget: React.FC<ArenaWidgetProps> = ({
  lanes,
  onOpenFullArena,
  onOpenMissionBrief,
  onSelectLane,
  activeMission
}) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [selectedMetric, setSelectedMetric] = useState<'steps' | 'time' | 'errors' | 'success'>('steps');
  const [animStep, setAnimStep] = useState(4);

  // Gentle pulse animation for live state
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setAnimStep((prev) => (prev >= 6 ? 1 : prev + 1));
    }, 2400);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const getMetricDisplay = (lane: CompetitorLane) => {
    switch (selectedMetric) {
      case 'steps':
        return {
          primary: lane.interactionCount.toString(),
          secondary: `00:${lane.elapsedSeconds.toString().padStart(2, '0')}`,
          label: 'interactions'
        };
      case 'time':
        return {
          primary: `00:${lane.elapsedSeconds.toString().padStart(2, '0')}`,
          secondary: `${lane.interactionCount} steps`,
          label: 'elapsed'
        };
      case 'errors':
        return {
          primary: lane.errorsCount.toString(),
          secondary: lane.errorsCount === 0 ? 'Flawless run' : 'Modal focus error',
          label: 'errors'
        };
      case 'success':
        return {
          primary: '100%',
          secondary: lane.score ? `Score: ${lane.score}` : 'Completed',
          label: 'success'
        };
    }
  };

  const getLaneDotColor = (lane: CompetitorLane, isFilled: boolean, isActive: boolean) => {
    if (lane.isUserSite) {
      if (isActive) return 'bg-purple-600 ring-4 ring-purple-100 scale-125';
      return isFilled ? 'bg-purple-600' : 'bg-slate-200';
    }
    if (lane.siteName === 'Amazon') {
      return isFilled ? 'bg-slate-800' : 'bg-slate-200';
    }
    if (lane.siteName === 'Walmart') {
      return isFilled ? 'bg-sky-500' : 'bg-slate-200';
    }
    if (lane.siteName === 'Home Depot') {
      return isFilled ? 'bg-orange-500' : 'bg-slate-200';
    }
    return isFilled ? 'bg-indigo-600' : 'bg-slate-200';
  };

  return (
    <div id="experience-arena-widget" className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-xs">
      {/* Customer Signal Origin Banner */}
      <div className="mb-3 px-3 py-1.5 rounded-lg bg-rose-50/90 border border-rose-200/80 flex items-center justify-between text-xs">
        <div className="flex items-center gap-2 text-rose-800">
          <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping"></span>
          <span className="font-semibold">Triggered by 128 customer complaints</span>
          <span className="text-rose-400">·</span>
          <span className="font-medium text-rose-700">Inventory Visibility & Store Pickup</span>
        </div>
        <button
          onClick={onOpenFullArena}
          className="text-[11px] font-semibold text-rose-700 hover:text-rose-900 underline flex items-center gap-1 cursor-pointer"
        >
          <span>Inspect Validation Run</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>

      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <h3 className="text-base font-semibold text-slate-900">Experience Arena</h3>
          <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-200/60">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Live Mission</span>
          </div>
          <span className="text-xs text-slate-600 font-medium hidden md:inline truncate max-w-md">
            <span className="font-semibold text-slate-900">Mission:</span> {activeMission?.prompt || 'Autonomous customer experience evaluation'}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            id="btn-view-mission-brief"
            onClick={onOpenMissionBrief}
            className="text-xs font-medium text-indigo-600 hover:text-indigo-700 hover:underline cursor-pointer transition-colors"
          >
            View mission brief
          </button>

          <button
            id="btn-toggle-play-arena"
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5 text-slate-500" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 text-indigo-600 fill-indigo-600" />
                <span>Resume</span>
              </>
            )}
          </button>

          <button className="text-slate-400 hover:text-slate-600 p-1 rounded-md cursor-pointer">
            <MoreVertical className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Metric Switcher Bar & Real-Time Agent Status */}
      <div className="flex flex-wrap items-center justify-between gap-3 py-3 border-b border-slate-100">
        <div className="flex items-center gap-1 bg-slate-100/90 p-1 rounded-xl text-xs font-semibold">
          <button
            id="btn-metric-steps"
            onClick={() => setSelectedMetric('steps')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs transition-all cursor-pointer ${
              selectedMetric === 'steps'
                ? 'bg-white text-indigo-700 font-bold shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Footprints className="w-3.5 h-3.5 shrink-0" />
            <span>Steps</span>
          </button>

          <button
            id="btn-metric-time"
            onClick={() => setSelectedMetric('time')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs transition-all cursor-pointer ${
              selectedMetric === 'time'
                ? 'bg-white text-indigo-700 font-bold shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Clock className="w-3.5 h-3.5 shrink-0" />
            <span>Time</span>
          </button>

          <button
            id="btn-metric-errors"
            onClick={() => setSelectedMetric('errors')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs transition-all cursor-pointer ${
              selectedMetric === 'errors'
                ? 'bg-white text-indigo-700 font-bold shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
            <span>Errors</span>
          </button>

          <button
            id="btn-metric-success"
            onClick={() => setSelectedMetric('success')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs transition-all cursor-pointer ${
              selectedMetric === 'success'
                ? 'bg-white text-indigo-700 font-bold shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
            <span>Success</span>
          </button>
        </div>

        <div className="text-[11px] text-slate-500 font-mono flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>4 concurrent agent traversals</span>
        </div>
      </div>

      {/* 4 Lanes Grid with Full Breathing Room */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 py-4">
        {lanes.map((lane) => {
          const metric = getMetricDisplay(lane);
          return (
            <div
              key={lane.id}
              id={`arena-lane-${lane.id}`}
              onClick={() => onSelectLane(lane)}
              className={`rounded-xl border p-3.5 transition-all cursor-pointer flex flex-col justify-between group hover:shadow-md ${
                lane.isUserSite
                  ? 'border-purple-200 bg-purple-50/30 ring-1 ring-purple-100'
                  : 'border-slate-200/80 bg-slate-50/50 hover:bg-white'
              }`}
            >
              {/* Lane Header */}
              <div className="flex items-center justify-between mb-2.5">
                <div className="flex items-center gap-2 min-w-0">
                  {lane.siteName === 'Amazon' && (
                    <span className="font-bold text-xs bg-black text-amber-400 px-1.5 py-0.5 rounded shrink-0">a</span>
                  )}
                  {lane.siteName === 'Walmart' && (
                    <span className="font-bold text-xs bg-amber-500 text-white px-1.5 py-0.5 rounded shrink-0">*</span>
                  )}
                  {lane.siteName === 'Home Depot' && (
                    <span className="font-extrabold text-[10px] bg-orange-600 text-white px-1 py-0.5 rounded shrink-0">THD</span>
                  )}
                  {lane.siteName.toLowerCase().includes('ulta') && (
                    <span className="font-bold text-[10px] bg-orange-500 text-white px-1.5 py-0.5 rounded shrink-0">U</span>
                  )}
                  {lane.siteName.toLowerCase().includes('sephora') && (
                    <span className="font-bold text-[10px] bg-slate-900 text-white px-1.5 py-0.5 rounded shrink-0">S</span>
                  )}
                  {lane.siteName.toLowerCase().includes('target') && (
                    <span className="font-bold text-[10px] bg-rose-600 text-white px-1.5 py-0.5 rounded shrink-0">◎</span>
                  )}
                  {lane.isUserSite && (
                    <div className="w-4 h-4 rounded bg-purple-600 text-white text-[10px] flex items-center justify-center font-bold shrink-0">
                      ★
                    </div>
                  )}
                  <span className="text-xs font-bold text-slate-900 truncate" title={lane.siteName}>{lane.siteName}</span>
                </div>

                {lane.isUserSite && (
                  <span className="text-[10px] font-semibold bg-purple-600 text-white px-2 py-0.5 rounded-full shrink-0">
                    You
                  </span>
                )}
              </div>

                {/* Simulated Screen Thumbnail Preview */}
                {(() => {
                  const currentStep = lane.steps[lane.currentStepIndex] || lane.steps[lane.steps.length - 1];
                  const fallbackHeadline = lane.isUserSite ? 'Product Detail' : `${lane.siteName} Catalog Item`;
                  const fallbackPrice = lane.isUserSite ? '$9.90' : '$14.00';

                  return (
                    <div className="relative min-h-[142px] bg-white rounded-lg border border-slate-200 shadow-2xs overflow-hidden p-2.5 flex flex-col justify-between my-2 group-hover:border-indigo-300 transition-colors">
                      {/* Browser Bar */}
                      <div className="flex items-center justify-between border-b border-slate-100 pb-1 mb-1">
                        <div className="flex items-center gap-1">
                          <div className="w-1.5 h-1.5 rounded-full bg-slate-300"></div>
                          <div className="w-1.5 h-1.5 rounded-full bg-slate-300"></div>
                          <div className="w-1.5 h-1.5 rounded-full bg-slate-300"></div>
                        </div>
                        <span className="text-[9px] text-slate-400 font-mono truncate max-w-[90px]">
                          {currentStep?.pageTitle || `${lane.siteName} Store`}
                        </span>
                      </div>

                      {/* Wireframe UI Content */}
                      <div className="flex-1 flex flex-col items-center justify-center text-center p-1 my-0.5">
                        <div className="w-7 h-7 rounded-md bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-600 mb-1">
                          <Layers className="w-3.5 h-3.5 text-slate-500" />
                        </div>
                        <span className="text-[10px] font-bold text-slate-800 line-clamp-1" title={currentStep?.screenDetail?.headline || fallbackHeadline}>
                          {currentStep?.screenDetail?.headline || fallbackHeadline}
                        </span>
                        <span className="text-[9px] text-slate-500 font-mono">
                          {currentStep?.screenDetail?.price || fallbackPrice}
                        </span>

                        {currentStep?.screenDetail?.hasPickupBadge && (
                          <span className="mt-1 text-[8px] font-semibold bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded">
                            ✓ Ready in Store
                          </span>
                        )}
                      </div>

                      {/* Step Action Pill */}
                      <div className="bg-slate-900/90 backdrop-blur-xs text-white text-[9px] py-1 px-1.5 rounded font-mono truncate flex items-center justify-between mt-1">
                        <span className="truncate">Step {currentStep?.stepNumber || lane.currentStepIndex + 1}: {currentStep?.stepName || 'Fulfillment Verified'}</span>
                        <Sparkles className="w-2.5 h-2.5 text-amber-300 shrink-0 ml-1" />
                      </div>
                    </div>
                  );
                })()}

                {/* Score & Step stats */}
                <div className="text-center mt-2">
                  <div className="text-xl font-bold text-slate-900 leading-tight">
                    {metric.primary}
                  </div>
                  <div className="text-[11px] font-medium text-slate-500 font-mono">
                    {metric.secondary}
                  </div>
                </div>

                {/* Step Progression Dots */}
                <div className="flex items-center justify-center gap-1.5 mt-3 pt-2 border-t border-slate-100/80">
                  {lane.steps.map((step, idx) => {
                    const isFilled = idx <= lane.currentStepIndex;
                    const isActive = lane.isUserSite && isPlaying && idx === (animStep % lane.steps.length);
                    return (
                      <div
                        key={`step-dot-${idx}`}
                        className={`w-2 h-2 rounded-full transition-all duration-300 ${getLaneDotColor(
                          lane,
                          isFilled,
                          isActive
                        )}`}
                        title={`Step ${step.stepNumber}: ${step.stepName}`}
                      />
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

      {/* Footer Link */}
      <div className="pt-3 border-t border-slate-100 flex items-center justify-center">
        <button
          id="btn-view-full-arena"
          onClick={onOpenFullArena}
          className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1.5 cursor-pointer py-1 group"
        >
          <span>View full arena</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>
    </div>
  );
};
