import React, { useState } from 'react';
import { 
  Settings, 
  Shield, 
  Bell, 
  Key, 
  Plus, 
  Check, 
  Trash2, 
  Building2, 
  Globe, 
  Save, 
  RefreshCw, 
  Sparkles,
  Users,
  Lock,
  ExternalLink,
  ShieldCheck,
  UserCheck
} from 'lucide-react';
import { CompanyProfile, UserProfile } from '../types';

interface SettingsViewProps {
  currentCompany: CompanyProfile;
  onUpdateCompany: (updated: Partial<CompanyProfile>) => void;
  onOpenCompanySelector: () => void;
  currentUser?: UserProfile;
  onOpenLoginModal?: () => void;
  onOpenInviteModal?: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  currentCompany,
  onUpdateCompany,
  onOpenCompanySelector,
  currentUser,
  onOpenLoginModal,
  onOpenInviteModal
}) => {
  const [name, setName] = useState(currentCompany.name);
  const [domain, setDomain] = useState(currentCompany.domain);
  const [vertical, setVertical] = useState(currentCompany.vertical);
  const [score, setScore] = useState(currentCompany.score);
  const [profileSaveSuccess, setProfileSaveSuccess] = useState(false);
  const [competitorsSaveSuccess, setCompetitorsSaveSuccess] = useState(false);

  // Helper to build competitor items from string array
  const buildCompetitorList = (compNames: string[]) => {
    return compNames.map((cName) => {
      const cleanDomain = `${cName.toLowerCase().replace(/[^a-z0-9]/g, '')}.com`;
      return {
        name: cName,
        domain: cleanDomain,
        status: 'Active (Daily Missions)'
      };
    });
  };

  const [competitors, setCompetitors] = useState(() => 
    buildCompetitorList(currentCompany.primaryCompetitors && currentCompany.primaryCompetitors.length > 0
      ? currentCompany.primaryCompetitors 
      : ['Amazon', 'Walmart', 'Home Depot', 'Target'])
  );

  const [newCompetitor, setNewCompetitor] = useState('');
  const [newDomain, setNewDomain] = useState('');

  // Keep local fields in sync if company changed from header or modal
  React.useEffect(() => {
    setName(currentCompany.name);
    setDomain(currentCompany.domain);
    setVertical(currentCompany.vertical);
    setScore(currentCompany.score);
    if (currentCompany.primaryCompetitors && currentCompany.primaryCompetitors.length > 0) {
      setCompetitors(buildCompetitorList(currentCompany.primaryCompetitors));
    }
  }, [currentCompany]);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateCompany({
      name,
      domain,
      vertical,
      score: Number(score)
    });
    setProfileSaveSuccess(true);
    setTimeout(() => setProfileSaveSuccess(false), 2500);
  };

  const handleAddCompetitor = () => {
    if (!newCompetitor.trim()) return;
    const retailerName = newCompetitor.trim();
    const retailerDomain = newDomain.trim() || `${retailerName.toLowerCase().replace(/[^a-z0-9]/g, '')}.com`;
    
    const updated = [
      ...competitors,
      { name: retailerName, domain: retailerDomain, status: 'Active (Daily Missions)' }
    ];
    setCompetitors(updated);
    setNewCompetitor('');
    setNewDomain('');

    // Persist immediately to global company state
    onUpdateCompany({
      primaryCompetitors: updated.map(c => c.name)
    });
    setCompetitorsSaveSuccess(true);
    setTimeout(() => setCompetitorsSaveSuccess(false), 3000);
  };

  const handleDeleteCompetitor = (indexToRemove: number) => {
    const updated = competitors.filter((_, idx) => idx !== indexToRemove);
    setCompetitors(updated);
    
    // Persist immediately to global company state
    onUpdateCompany({
      primaryCompetitors: updated.map(c => c.name)
    });
    setCompetitorsSaveSuccess(true);
    setTimeout(() => setCompetitorsSaveSuccess(false), 3000);
  };

  const handleSaveCompetitorsExplicit = () => {
    onUpdateCompany({
      primaryCompetitors: competitors.map(c => c.name)
    });
    setCompetitorsSaveSuccess(true);
    setTimeout(() => setCompetitorsSaveSuccess(false), 3000);
  };

  return (
    <div id="settings-view-container" className="p-8 max-w-5xl mx-auto space-y-6">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 mb-1 flex items-center gap-2">
            Company Configuration & Platform Settings
          </h2>
          <p className="text-xs text-slate-500">
            Configure your dedicated company workspace, competitor benchmark set, and automated autonomous crawl schedules.
          </p>
        </div>
        <button
          onClick={onOpenCompanySelector}
          className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer shadow-xs whitespace-nowrap self-start sm:self-auto"
        >
          <Building2 className="w-4 h-4 text-indigo-400" />
          <span>Switch Company ({currentCompany.name})</span>
        </button>
      </div>

      {/* 0. User Account Workspace Binding Card & Multi-Company Portals */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-2xl p-6 text-white shadow-md space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-indigo-300 font-bold">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] uppercase tracking-wider font-bold text-emerald-400 bg-emerald-950/80 border border-emerald-800/80 px-2 py-0.5 rounded">
                  Dedicated User Workspace
                </span>
                {currentUser?.isRestrictedToCompany ? (
                  <span className="text-[10px] uppercase font-bold text-amber-300 bg-amber-950/80 border border-amber-800/80 px-2 py-0.5 rounded flex items-center gap-1">
                    <Lock className="w-2.5 h-2.5" />
                    Locked to Brand
                  </span>
                ) : (
                  <span className="text-xs text-slate-400">Master Administrator</span>
                )}
              </div>
              <h3 className="text-sm font-bold text-white mt-0.5">
                Active Workspace: <span className="text-indigo-300">{currentCompany.name}</span>
                {currentUser && (
                  <span className="text-slate-400 font-normal ml-2">
                    (Signed in as <strong className="text-white">{currentUser.name}</strong> · {currentUser.email})
                  </span>
                )}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {onOpenInviteModal && (
              <button
                onClick={onOpenInviteModal}
                className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
              >
                <Users className="w-3.5 h-3.5" />
                <span>Invite Company</span>
              </button>
            )}

            {onOpenLoginModal && (
              <button
                onClick={onOpenLoginModal}
                className="px-3.5 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer border border-white/15"
              >
                <Key className="w-3.5 h-3.5 text-indigo-300" />
                <span>Switch Account / Sign In</span>
              </button>
            )}

            <button
              onClick={onOpenCompanySelector}
              className="px-3.5 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer border border-white/15"
            >
              <RefreshCw className="w-3.5 h-3.5 text-indigo-300" />
              <span>Change Workspace</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div className="p-3 bg-white/5 rounded-xl border border-white/10 space-y-1">
            <span className="text-slate-400 text-[11px] block font-medium">Auto-Persistence</span>
            <p className="text-slate-200 text-xs">
              This company is saved to your user profile and automatically loaded on every session.
            </p>
          </div>
          <div className="p-3 bg-white/5 rounded-xl border border-white/10 space-y-1">
            <span className="text-slate-400 text-[11px] block font-medium">Domain & Baseline</span>
            <p className="text-slate-200 text-xs font-mono">
              {currentCompany.domain} ({currentCompany.score}/100 baseline)
            </p>
          </div>
          <div className="p-3 bg-white/5 rounded-xl border border-white/10 space-y-1">
            <span className="text-slate-400 text-[11px] block font-medium">Competitor Scope</span>
            <p className="text-slate-200 text-xs">
              {(currentCompany.primaryCompetitors || []).slice(0, 3).join(', ')}
            </p>
          </div>
        </div>
      </div>

      {/* 1. Company Profile Card */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-5">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl ${currentCompany.badgeColor || 'bg-indigo-600'} text-white flex items-center justify-center font-bold text-sm shadow-xs`}>
              {name.substring(0, 2).toUpperCase()}
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Your Company Profile</h3>
              <p className="text-xs text-slate-500">Autonomous missions run under this brand's baseline.</p>
            </div>
          </div>

          <button
            onClick={onOpenCompanySelector}
            className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 cursor-pointer flex items-center gap-1"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Select Another Brand</span>
          </button>
        </div>

        <form onSubmit={handleSaveProfile} className="space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Company / Brand Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20"
                placeholder="e.g. Sephora"
                required
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Domain / URL</label>
              <div className="relative">
                <Globe className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={domain}
                  onChange={(e) => setDomain(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 border border-slate-200 rounded-xl bg-slate-50 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 font-mono"
                  placeholder="e.g. sephora.com"
                  required
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Industry Vertical</label>
              <select
                value={vertical}
                onChange={(e) => setVertical(e.target.value)}
                className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20"
              >
                <option value="Home & Hardware">Home & Hardware</option>
                <option value="General Merchandise & Retail">General Merchandise & Retail</option>
                <option value="Consumer Electronics">Consumer Electronics</option>
                <option value="Athletic Footwear & Apparel">Athletic Footwear & Apparel</option>
                <option value="Beauty & Cosmetics">Beauty & Cosmetics</option>
                <option value="Furniture & Home Decor">Furniture & Home Decor</option>
                <option value="Supermarket & Grocery Delivery">Supermarket & Grocery Delivery</option>
                <option value="Luxury Fashion & Department">Luxury Fashion & Department</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Experience Baseline Score (0 - 100)</label>
              <input
                type="number"
                min="30"
                max="100"
                value={score}
                onChange={(e) => setScore(Number(e.target.value))}
                className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
          </div>

          <div className="pt-2 flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-slate-500">
              <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
              <span>Changes reflect dynamically across all views and benchmark calculations.</span>
            </div>

            <div className="flex items-center gap-3">
              {profileSaveSuccess && (
                <span className="text-emerald-600 font-bold flex items-center gap-1 text-xs animate-fadeIn">
                  <Check className="w-4 h-4" />
                  <span>Company settings saved!</span>
                </span>
              )}
              <button
                type="submit"
                className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Save Company Profile</span>
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* 2. Competitors List */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div>
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <span>Monitored Retailer Network for {name}</span>
              <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[11px] font-semibold font-mono">
                {competitors.length} Peers Active
              </span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              These peer retailers will automatically populate across Autonomous Arena lanes, synthetic mission runs, and the Change Radar.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {competitorsSaveSuccess && (
              <span className="text-emerald-600 font-bold flex items-center gap-1 text-xs animate-fadeIn">
                <Check className="w-4 h-4" />
                <span>Competitors synced across platform!</span>
              </span>
            )}
            <button
              onClick={handleSaveCompetitorsExplicit}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-xs whitespace-nowrap"
            >
              <Save className="w-3.5 h-3.5 text-indigo-400" />
              <span>Save Competitor Network</span>
            </button>
          </div>
        </div>

        <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden text-xs">
          {competitors.map((c, idx) => (
            <div key={idx} className="p-3.5 flex items-center justify-between bg-white hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-slate-100 text-slate-700 font-bold text-xs flex items-center justify-center border border-slate-200">
                  {c.name.substring(0, 2).toUpperCase()}
                </div>
                <div>
                  <span className="font-bold text-slate-900 block">{c.name}</span>
                  <span className="text-[11px] text-slate-400 font-mono">{c.domain}</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200/50">
                  {c.status}
                </span>
                <button
                  title="Remove competitor"
                  onClick={() => handleDeleteCompetitor(idx)}
                  className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}

          {competitors.length === 0 && (
            <div className="p-8 text-center bg-slate-50 text-slate-400 text-xs">
              No competitors monitored yet. Add your peers below to compare journeys.
            </div>
          )}
        </div>

        {/* Add Competitor Form */}
        <div className="pt-2">
          <label className="block text-xs font-bold text-slate-700 mb-1.5">Add New Competitor Peer</label>
          <div className="flex flex-col sm:flex-row gap-2.5 text-xs">
            <input
              type="text"
              placeholder="Retailer Name (e.g. Target, Best Buy, Sephora, Lowes)"
              value={newCompetitor}
              onChange={(e) => setNewCompetitor(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAddCompetitor()}
              className="flex-1 p-2.5 border border-slate-200 rounded-xl bg-slate-50 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20"
            />
            <input
              type="text"
              placeholder="Domain (e.g. target.com)"
              value={newDomain}
              onChange={(e) => setNewDomain(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAddCompetitor()}
              className="flex-1 p-2.5 border border-slate-200 rounded-xl bg-slate-50 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 font-mono"
            />
            <button
              onClick={handleAddCompetitor}
              disabled={!newCompetitor.trim()}
              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl font-bold flex items-center justify-center gap-1.5 cursor-pointer shadow-xs whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              <span>Add to Monitored Network</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

