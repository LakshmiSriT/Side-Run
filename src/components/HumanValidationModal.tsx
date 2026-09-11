import React, { useState } from 'react';
import { X, Users, CheckCircle2, Loader2, Sparkles, ArrowRight, Video, BarChart2 } from 'lucide-react';

interface HumanValidationModalProps {
  isOpen: boolean;
  onClose: () => void;
  missionTitle?: string;
}

export const HumanValidationModal: React.FC<HumanValidationModalProps> = ({
  isOpen,
  onClose,
  missionTitle = 'Find a cordless drill under $150 available for pickup today'
}) => {
  const [sampleSize, setSampleSize] = useState<number>(50);
  const [targetAudience, setTargetAudience] = useState('Frequent online retail shoppers (US)');
  const [status, setStatus] = useState<'idle' | 'dispatching' | 'completed'>('idle');

  if (!isOpen) return null;

  const handleDispatch = () => {
    setStatus('dispatching');
    setTimeout(() => {
      setStatus('completed');
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn overflow-y-auto">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/60">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-slate-900 text-white flex items-center justify-center shadow-xs">
              <Users className="w-4 h-4 text-indigo-400" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">Validate With Real Humans</h2>
              <span className="text-xs text-slate-500">
                PRD Section 22 & 32 — Dispatch standardized mission to unmoderated human panel
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5 overflow-y-auto flex-1 text-xs">
          {status === 'completed' ? (
            <div className="space-y-4 animate-fadeIn">
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                <div>
                  <span className="font-bold text-emerald-900 text-sm block">
                    Human Panel Validation Complete (N=50)
                  </span>
                  <span className="text-emerald-700 text-xs">
                    94% correlation with autonomous AI synthetic measurements.
                  </span>
                </div>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-center">
                  <span className="text-[10px] text-slate-400 font-semibold uppercase block">
                    Task Success Rate
                  </span>
                  <span className="text-lg font-bold text-emerald-600 font-mono">68%</span>
                  <span className="text-[10px] text-slate-500 block mt-0.5">vs 98% on Amazon</span>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-center">
                  <span className="text-[10px] text-slate-400 font-semibold uppercase block">
                    Median Duration
                  </span>
                  <span className="text-lg font-bold text-slate-900 font-mono">61.4s</span>
                  <span className="text-[10px] text-slate-500 block mt-0.5">AI measured 63s</span>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-center">
                  <span className="text-[10px] text-slate-400 font-semibold uppercase block">
                    Perceived Friction (SUS)
                  </span>
                  <span className="text-lg font-bold text-amber-600 font-mono">58/100</span>
                  <span className="text-[10px] text-slate-500 block mt-0.5">Below peer average</span>
                </div>
              </div>

              {/* Qualitative Quotes */}
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80 space-y-2">
                <span className="font-bold text-slate-800 block text-xs">
                  User Verbatim Highlights:
                </span>
                <p className="text-slate-600 italic">
                  "I had to click into 3 different drill pages before I found one that actually had same-day pickup at my local store. Amazon showed me right on the search page."
                </p>
                <span className="text-[10px] text-slate-400 font-semibold block">
                  — Participant #18 (Austin, TX)
                </span>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/70 space-y-1">
                <span className="font-semibold text-slate-700 block">Mission Prompt for Panel:</span>
                <p className="font-medium text-slate-900 text-xs bg-white p-2.5 rounded-lg border border-slate-200">
                  "{missionTitle}"
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">
                    Panel Sample Size (N)
                  </label>
                  <select
                    value={sampleSize}
                    onChange={(e) => setSampleSize(Number(e.target.value))}
                    className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50/50"
                  >
                    <option value={25}>25 Verified Testers (Quick Check)</option>
                    <option value={50}>50 Verified Testers (Standard Benchmark)</option>
                    <option value={100}>100 Verified Testers (High Precision)</option>
                  </select>
                </div>

                <div>
                  <label className="font-semibold text-slate-700 block mb-1">
                    Audience Demographics
                  </label>
                  <input
                    type="text"
                    value={targetAudience}
                    onChange={(e) => setTargetAudience(e.target.value)}
                    className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50/50"
                  />
                </div>
              </div>

              <div className="p-3 bg-indigo-50/60 rounded-xl border border-indigo-100 text-indigo-900 text-xs flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-600 shrink-0" />
                <span>
                  The EXI platform auto-transcribes video sessions and synchronizes user click paths with synthetic trace data.
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-200/70 transition-colors cursor-pointer"
          >
            {status === 'completed' ? 'Close' : 'Cancel'}
          </button>

          {status !== 'completed' && (
            <button
              onClick={handleDispatch}
              disabled={status === 'dispatching'}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-md cursor-pointer transition-all disabled:opacity-50"
            >
              {status === 'dispatching' ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Dispatching to Human Panel...</span>
                </>
              ) : (
                <>
                  <Users className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Dispatch Human Study ({sampleSize} users)</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
