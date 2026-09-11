import React from 'react';
import { X, CheckCircle2, ShieldCheck, ArrowRight, Layers, Sparkles } from 'lucide-react';
import { CompetitorLane } from '../types';

interface EvidenceModalProps {
  isOpen: boolean;
  onClose: () => void;
  lanes: CompetitorLane[];
}

export const EvidenceModal: React.FC<EvidenceModalProps> = ({
  isOpen,
  onClose,
  lanes
}) => {
  if (!isOpen) return null;

  const userLane = lanes.find(l => l.isUserSite) || lanes[0];
  const competitorLanes = lanes.filter(l => !l.isUserSite);
  const compLane = competitorLanes[0] || lanes[1] || lanes[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn overflow-y-auto">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/60">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-purple-600 text-white flex items-center justify-center shadow-xs">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">Observable Journey Evidence Trail</h2>
              <span className="text-xs text-slate-500">
                PRD Section 13 & 33 — Auditable Proof Supporting Experience Intelligence Recommendations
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
        <div className="p-6 space-y-6 overflow-y-auto flex-1 text-xs">
          {/* Executive Evidence Summary */}
          <div className="p-4 bg-indigo-50/70 border border-indigo-100 rounded-xl space-y-2">
            <span className="font-bold text-indigo-900 flex items-center gap-1.5 text-xs">
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
              <span>Evidence Finding #EV-4091</span>
            </span>
            <p className="text-slate-700 leading-relaxed">
              Autonomous agent testing confirms that <strong>{compLane?.siteName || 'peer retailers'}</strong> exposed store-level pickup inventory and 1-click fulfillment directly on search results, taking only <strong>{compLane?.interactionCount || 3} steps ({compLane?.elapsedSeconds || 28}s)</strong>. On <strong>{userLane?.siteName || 'Your Site'}</strong>, agents executed <strong>{userLane?.interactionCount || 7} steps ({userLane?.elapsedSeconds || 63}s)</strong> to achieve the same mission goal.
            </p>
          </div>

          {/* Side-by-Side Comparison */}
          <div>
            <h3 className="font-bold text-slate-900 mb-3 text-sm">
              Comparative Journey Step Sequences
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Your Site Steps */}
              <div className="p-4 rounded-xl border border-purple-200 bg-purple-50/20 space-y-3">
                <div className="flex items-center justify-between border-b border-purple-100 pb-2">
                  <span className="font-bold text-slate-900">{userLane?.siteName || 'Your Site'}</span>
                  <span className="font-mono text-purple-700 font-bold bg-purple-100 px-2 py-0.5 rounded">
                    {userLane?.interactionCount || userLane?.steps?.length || 0} Steps ({userLane?.elapsedSeconds || 0}s)
                  </span>
                </div>
                <div className="space-y-2">
                  {userLane?.steps?.map((step, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-slate-700">
                      <span className="w-5 h-5 rounded-full bg-purple-600 text-white font-mono text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                        {step.stepNumber}
                      </span>
                      <div className="min-w-0">
                        <span className="font-semibold block">{step.stepName}</span>
                        <span className="text-[10px] text-slate-500">{step.action}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Competitor / Market Leader Steps */}
              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-3">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                  <span className="font-bold text-slate-900">{compLane?.siteName || 'Competitor'}</span>
                  <span className="font-mono text-emerald-700 font-bold bg-emerald-100 px-2 py-0.5 rounded">
                    {compLane?.interactionCount || compLane?.steps?.length || 0} Steps ({compLane?.elapsedSeconds || 0}s)
                  </span>
                </div>
                <div className="space-y-2">
                  {compLane?.steps?.map((step, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-slate-700">
                      <span className="w-5 h-5 rounded-full bg-slate-800 text-white font-mono text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                        {step.stepNumber}
                      </span>
                      <div className="min-w-0">
                        <span className="font-semibold block">{step.stepName}</span>
                        <span className="text-[10px] text-slate-500">{step.action}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-slate-100 bg-slate-50/50 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl cursor-pointer transition-colors shadow-xs"
          >
            Close Audit Trail
          </button>
        </div>
      </div>
    </div>
  );
};
