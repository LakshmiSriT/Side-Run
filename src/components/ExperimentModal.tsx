import React, { useState } from 'react';
import { X, Beaker, Copy, Check, Sparkles, Layers, ArrowRight, Share2 } from 'lucide-react';
import { ExperienceGap } from '../types';

interface ExperimentModalProps {
  isOpen: boolean;
  onClose: () => void;
  gap?: ExperienceGap;
}

export const ExperimentModal: React.FC<ExperimentModalProps> = ({
  isOpen,
  onClose,
  gap
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const specContent = `### Experiment Specification: EXP-2024-PICKUP-01
**Title:** Search Results & PLP Store Inventory Badges
**Target Opportunity:** ${gap?.title || 'Cordless Drill Pickup Journey Friction'}
**Observation:** Competitors require 3 steps vs 7 on our site by surfacing store-level pickup inventory directly in catalog and search cards.

#### 1. Hypothesis
Surfacing store inventory ("In Stock at Mission Bay - Ready in 2h") directly on product listing cards will reduce total user friction, eliminating 4 unnecessary PDP hops and increasing pickup order completion by +18%.

#### 2. Variants
- **Control (A):** Standard card (Image, Title, Price, Star Rating). Availability revealed only on PDP.
- **Variant B:** Add dynamic geolocation store availability chip + 1-Click "Pickup Today" drawer.

#### 3. Success Metrics
- **Primary Metric:** Pickup order conversion rate (Target: +15-22%)
- **Secondary Metric:** Search-to-cart elapsed time (Target: -30s reduction)
- **Guardrail Metric:** Total revenue per visit (Neutral or positive)`;

  const handleCopy = () => {
    navigator.clipboard?.writeText(specContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn overflow-y-auto">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/60">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-xs">
              <Beaker className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">A/B Experiment Blueprint</h2>
              <span className="text-xs text-slate-500">
                PRD Section 14 — Direct Conversion of Measured Friction into Product Tests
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

        {/* Content */}
        <div className="p-6 space-y-5 overflow-y-auto flex-1 text-xs">
          <div className="grid grid-cols-2 gap-4">
            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                Generated Experiment ID
              </span>
              <div className="font-mono font-bold text-sm text-indigo-700">EXP-2024-PICKUP-01</div>
            </div>

            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                Target Metric Delta
              </span>
              <div className="font-mono font-bold text-sm text-emerald-600">+18% Pickup Conversion</div>
            </div>
          </div>

          {/* Spec Preview Codeblock */}
          <div className="relative rounded-xl border border-slate-800 bg-slate-900 text-slate-200 p-4 font-mono text-[11px] leading-relaxed overflow-x-auto">
            <button
              onClick={handleCopy}
              className="absolute right-3 top-3 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-[10px] font-sans font-semibold flex items-center gap-1 cursor-pointer transition-colors border border-slate-700"
            >
              {copied ? (
                <>
                  <Check className="w-3 h-3 text-emerald-400" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3 text-slate-400" />
                  <span>Copy Markdown</span>
                </>
              )}
            </button>
            <pre className="whitespace-pre-wrap">{specContent}</pre>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-200/70 transition-colors cursor-pointer"
          >
            Close
          </button>

          <button
            onClick={handleCopy}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-md cursor-pointer transition-all"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Export to Linear / Jira</span>
          </button>
        </div>
      </div>
    </div>
  );
};
