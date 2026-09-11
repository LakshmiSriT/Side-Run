import React, { useState } from 'react';
import { 
  X, 
  Building2, 
  Check, 
  Search, 
  Plus, 
  Globe, 
  ArrowRight, 
  Sparkles, 
  TrendingUp, 
  ShieldCheck,
  Edit3,
  Lock,
  Users,
  UserCheck,
  ExternalLink
} from 'lucide-react';
import { CompanyProfile, UserProfile } from '../types';

interface CompanySelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentCompany: CompanyProfile;
  companies: CompanyProfile[];
  onSelectCompany: (company: CompanyProfile) => void;
  onAddCustomCompany: (company: CompanyProfile) => void;
  currentUser?: UserProfile;
  onOpenLoginModal?: () => void;
  onOpenInviteModal?: () => void;
}

export const CompanySelectorModal: React.FC<CompanySelectorModalProps> = ({
  isOpen,
  onClose,
  currentCompany,
  companies,
  onSelectCompany,
  onAddCustomCompany,
  currentUser,
  onOpenLoginModal,
  onOpenInviteModal
}) => {
  const [activeTab, setActiveTab] = useState<'presets' | 'custom'>('presets');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVertical, setSelectedVertical] = useState<string>('All');
  const [lockedNotice, setLockedNotice] = useState<string | null>(null);

  // Custom company form state
  const [customName, setCustomName] = useState('');
  const [customDomain, setCustomDomain] = useState('');
  const [customVertical, setCustomVertical] = useState('Beauty & Cosmetics');
  const [customCompetitors, setCustomCompetitors] = useState('Ulta, Nordstrom, Amazon');
  const [customScore, setCustomScore] = useState(78);
  const [customDesc, setCustomDesc] = useState('');

  if (!isOpen) return null;

  const isRestricted = currentUser?.isRestrictedToCompany;

  const verticals = ['All', 'Beauty & Cosmetics', 'Home & Hardware', 'General Merchandise', 'Consumer Tech', 'Fashion', 'Grocery'];

  const filteredCompanies = companies.filter(c => {
    const q = (searchQuery || '').toLowerCase();
    const cName = (c.name || '').toLowerCase();
    const cVert = (c.vertical || '').toLowerCase();
    const cDom = (c.domain || '').toLowerCase();
    const matchesSearch = cName.includes(q) || cVert.includes(q) || cDom.includes(q);
    const matchesVertical = selectedVertical === 'All' || cVert.includes((selectedVertical || '').toLowerCase().split(' ')[0]);
    return matchesSearch && matchesVertical;
  });

  const handleSelect = (comp: CompanyProfile) => {
    if (isRestricted && comp.id !== currentUser?.companyId) {
      setLockedNotice(`Your current session is strictly locked to ${currentUser?.companyName}. Switch to an Admin account to access ${comp.name}.`);
      return;
    }
    setLockedNotice(null);
    onSelectCompany(comp);
    onClose();
  };

  const handleCreateCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customName.trim()) return;

    const competitorsList = customCompetitors
      .split(',')
      .map(c => c.trim())
      .filter(Boolean);

    const newCompany: CompanyProfile = {
      id: `custom-${Date.now()}`,
      name: customName.trim(),
      domain: customDomain.trim() || `${customName.toLowerCase().replace(/[^a-z0-9]/g, '')}.com`,
      vertical: customVertical,
      score: customScore,
      industryBenchmarkScore: 81,
      primaryCompetitors: competitorsList.length > 0 ? competitorsList : ['Amazon', 'Walmart', 'Target'],
      description: customDesc.trim() || `Custom benchmarking setup for ${customName.trim()}`,
      badgeColor: 'bg-indigo-600',
      isCustom: true
    };

    onAddCustomCompany(newCompany);
    onSelectCompany(newCompany);
    onClose();
  };

  return (
    <div 
      id="company-selector-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn"
    >
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-3xl w-full overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-md shadow-indigo-600/20">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 tracking-tight flex items-center gap-2">
                Set Your Company Workspace
                <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/60 px-2 py-0.5 rounded-full">
                  Dedicated User Lock
                </span>
              </h2>
              <p className="text-xs text-slate-500">
                Choose your brand or enter your website URL. The app will permanently bind this company to your account.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="px-6 pt-4 border-b border-slate-100 flex items-center justify-between bg-white">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('presets')}
              className={`pb-3 text-xs font-semibold border-b-2 cursor-pointer transition-colors ${
                activeTab === 'presets'
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              All Workspaces ({companies.length})
            </button>
            <button
              onClick={() => setActiveTab('custom')}
              className={`pb-3 text-xs font-semibold border-b-2 cursor-pointer transition-colors flex items-center gap-1.5 ${
                activeTab === 'custom'
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              <Plus className="w-3.5 h-3.5 text-indigo-600" />
              <span>+ Add New Company</span>
            </button>
          </div>

          <div className="flex items-center gap-2 text-xs">
            {onOpenInviteModal && (
              <button
                onClick={() => {
                  onClose();
                  onOpenInviteModal();
                }}
                className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 cursor-pointer"
              >
                <Users className="w-3.5 h-3.5" />
                <span>Invite Client</span>
              </button>
            )}

            {onOpenLoginModal && (
              <button
                onClick={() => {
                  onClose();
                  onOpenLoginModal();
                }}
                className="text-xs font-semibold text-slate-600 hover:text-slate-900 flex items-center gap-1 cursor-pointer ml-2 border-l border-slate-200 pl-2"
              >
                <Lock className="w-3.5 h-3.5 text-slate-400" />
                <span>Company Sign In</span>
              </button>
            )}
          </div>
        </div>

        {/* Lock Warning Notice if applicable */}
        {lockedNotice && (
          <div className="mx-6 mt-4 p-3 bg-amber-50 border border-amber-200 rounded-xl flex items-center justify-between text-xs text-amber-900 animate-fadeIn">
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4 text-amber-600 shrink-0" />
              <span>{lockedNotice}</span>
            </div>
            {onOpenLoginModal && (
              <button
                onClick={() => {
                  onClose();
                  onOpenLoginModal();
                }}
                className="font-bold underline text-amber-950 hover:text-amber-800 ml-3 cursor-pointer shrink-0"
              >
                Switch Account
              </button>
            )}
          </div>
        )}

        {/* Tab Content */}
        <div className="p-6 overflow-y-auto flex-1">
          {activeTab === 'presets' ? (
            <div className="space-y-4">
              {/* Search, Filter & Quick Add Action */}
              <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
                <div className="relative w-full sm:w-64">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search brand or vertical..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-xs border border-slate-200 rounded-xl bg-slate-50 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20"
                  />
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end">
                  <div className="flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0">
                    {verticals.slice(0, 4).map((v) => (
                      <button
                        key={v}
                        onClick={() => setSelectedVertical(v)}
                        className={`px-2 py-1 rounded-lg text-[11px] font-medium whitespace-nowrap cursor-pointer transition-colors ${
                          selectedVertical === v
                            ? 'bg-slate-900 text-white'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {v}
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={() => setActiveTab('custom')}
                    className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold transition-colors cursor-pointer flex items-center gap-1 shadow-2xs shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>+ Add Company</span>
                  </button>
                </div>
              </div>

              {/* Grid of Company Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                {filteredCompanies.map((comp) => {
                  const isSelected = currentCompany.id === comp.id || currentCompany.name === comp.name;
                  return (
                    <div
                      key={comp.id}
                      onClick={() => handleSelect(comp)}
                      className={`p-4 rounded-xl border transition-all cursor-pointer text-left relative group ${
                        isSelected
                          ? 'border-indigo-600 bg-indigo-50/40 ring-2 ring-indigo-600/20 shadow-xs'
                          : 'border-slate-200/80 bg-white hover:border-indigo-300 hover:shadow-md'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <div className="flex items-center gap-2.5">
                          <div className={`w-9 h-9 rounded-xl ${comp.badgeColor || 'bg-indigo-600'} text-white flex items-center justify-center font-bold text-xs shadow-xs`}>
                            {comp.name.substring(0, 2).toUpperCase()}
                          </div>
                          <div>
                            <div className="flex items-center gap-1.5">
                              <h3 className="font-bold text-slate-900 text-sm">{comp.name}</h3>
                              {comp.id === 'sephora' && (
                                <span className="text-[9px] font-bold text-pink-700 bg-pink-50 border border-pink-200 px-1.5 py-0.5 rounded">Default</span>
                              )}
                              {comp.isCustom && (
                                <span className="text-[9px] font-bold text-indigo-700 bg-indigo-100 px-1.5 py-0.2 rounded">Custom</span>
                              )}
                            </div>
                            <div className="flex items-center gap-1 text-[11px] text-slate-500 font-mono">
                              <Globe className="w-3 h-3 text-slate-400" />
                              <span>{comp.domain}</span>
                            </div>
                          </div>
                        </div>

                        {isSelected ? (
                          <div className="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center shadow-xs">
                            <Check className="w-3.5 h-3.5" />
                          </div>
                        ) : (
                          <button className="opacity-0 group-hover:opacity-100 text-xs font-semibold text-indigo-600 flex items-center gap-1 transition-opacity">
                            <span>Select</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        )}
                      </div>

                      <div className="text-xs text-slate-600 line-clamp-1 mb-3">
                        {comp.description || comp.vertical}
                      </div>

                      {/* Benchmarks & Competitors footer */}
                      <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px]">
                        <div className="flex items-center gap-1.5">
                          <span className="text-slate-400">Score:</span>
                          <span className="font-bold text-slate-900">{comp.score}/100</span>
                          <span className={`text-[10px] font-semibold ${comp.score >= comp.industryBenchmarkScore ? 'text-emerald-600' : 'text-amber-600'}`}>
                            ({comp.score >= comp.industryBenchmarkScore ? '+' : ''}{comp.score - comp.industryBenchmarkScore} vs peers)
                          </span>
                        </div>

                        <div className="text-slate-400 truncate max-w-[150px]">
                          vs {comp.primaryCompetitors.slice(0, 2).join(', ')}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {filteredCompanies.length === 0 && (
                <div className="text-center py-10 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                  <p className="text-xs text-slate-500 mb-2">No companies matching "{searchQuery}"</p>
                  <button
                    onClick={() => setActiveTab('custom')}
                    className="text-xs font-bold text-indigo-600 hover:text-indigo-800"
                  >
                    + Add "{searchQuery}" as a custom company
                  </button>
                </div>
              )}
            </div>
          ) : (
            <form onSubmit={handleCreateCustom} className="space-y-4 max-w-xl mx-auto">
              <div className="p-4 bg-indigo-50/60 rounded-xl border border-indigo-100 text-xs text-indigo-900 flex items-start gap-2.5">
                <Sparkles className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block mb-0.5">Custom Company Onboarding</span>
                  Enter your company brand and domain. EXI will dynamically adapt the synthetic benchmarks, competitor lanes, and gap analyses to your company profile.
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Company / Brand Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sephora, Nordstrom, Ulta"
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  className="w-full p-2.5 border border-slate-200 rounded-xl text-xs bg-slate-50 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Website Domain / URL *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. sephora.com"
                    value={customDomain}
                    onChange={(e) => setCustomDomain(e.target.value)}
                    className="w-full p-2.5 border border-slate-200 rounded-xl text-xs bg-slate-50 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Industry Vertical</label>
                  <select
                    value={customVertical}
                    onChange={(e) => setCustomVertical(e.target.value)}
                    className="w-full p-2.5 border border-slate-200 rounded-xl text-xs bg-slate-50 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20"
                  >
                    <option value="Retail & Ecommerce">Retail & Ecommerce</option>
                    <option value="Home & Hardware">Home & Hardware</option>
                    <option value="Consumer Electronics">Consumer Electronics</option>
                    <option value="Fashion & Apparel">Fashion & Apparel</option>
                    <option value="Beauty & Cosmetics">Beauty & Cosmetics</option>
                    <option value="Furniture & Home Goods">Furniture & Home Goods</option>
                    <option value="Supermarket & Grocery">Supermarket & Grocery</option>
                    <option value="B2B & Industrial">B2B & Industrial</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Primary Competitors to Monitor (Comma separated)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Amazon, Walmart, Target, Home Depot"
                  value={customCompetitors}
                  onChange={(e) => setCustomCompetitors(e.target.value)}
                  className="w-full p-2.5 border border-slate-200 rounded-xl text-xs bg-slate-50 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20"
                />
                <span className="text-[10px] text-slate-400 mt-1 block">
                  Autonomous agents will execute synchronous journeys against these peers.
                </span>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Company Description / Notes (Optional)</label>
                <textarea
                  rows={2}
                  placeholder="Brief description of brand positioning or target customer segments..."
                  value={customDesc}
                  onChange={(e) => setCustomDesc(e.target.value)}
                  className="w-full p-2.5 border border-slate-200 rounded-xl text-xs bg-slate-50 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 resize-none"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setActiveTab('presets')}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-xs cursor-pointer flex items-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Set as Active Company</span>
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Multi-tenant workspace isolation active</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg font-semibold text-xs cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
