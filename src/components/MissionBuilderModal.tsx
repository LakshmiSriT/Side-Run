import React, { useState, useEffect } from 'react';
import { 
  X, 
  Sparkles, 
  Play, 
  Compass, 
  Laptop, 
  Smartphone, 
  Tablet, 
  Check, 
  MapPin, 
  DollarSign, 
  Calendar,
  Layers,
  ArrowRight
} from 'lucide-react';
import { DeviceType, PersonaType, Mission, CompanyProfile } from '../types';
import { getCompanyMissionConfig } from '../data/mockData';

interface MissionBuilderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLaunchMission: (mission: Partial<Mission>) => void;
  currentCompany?: CompanyProfile;
}

export const MissionBuilderModal: React.FC<MissionBuilderModalProps> = ({
  isOpen,
  onClose,
  onLaunchMission,
  currentCompany
}) => {
  const companyConfig = getCompanyMissionConfig(currentCompany);
  
  const [prompt, setPrompt] = useState(companyConfig.defaultPrompt);
  const [title, setTitle] = useState(companyConfig.defaultTitle);
  const [category, setCategory] = useState<Mission['category']>(companyConfig.category);
  
  const userSiteLabel = currentCompany ? `${currentCompany.name} (Your Site)` : 'Your Site';
  const competitorNames = currentCompany?.primaryCompetitors && currentCompany.primaryCompetitors.length > 0
    ? currentCompany.primaryCompetitors
    : ['Amazon', 'Walmart', 'Home Depot', 'Target'];

  const [selectedSites, setSelectedSites] = useState<string[]>([userSiteLabel, ...competitorNames]);
  const [device, setDevice] = useState<DeviceType>('desktop');
  const [persona, setPersona] = useState<PersonaType>('urgent_need');
  const [frequency, setFrequency] = useState<'once' | 'daily' | 'weekly' | 'monthly'>('once');
  const [maxPrice, setMaxPrice] = useState<number>(companyConfig.maxPrice);
  const [zipCode, setZipCode] = useState('94103');
  const [isLaunching, setIsLaunching] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const cfg = getCompanyMissionConfig(currentCompany);
      setSelectedSites([userSiteLabel, ...competitorNames]);
      setPrompt(cfg.defaultPrompt);
      setTitle(cfg.defaultTitle);
      setCategory(cfg.category);
      setMaxPrice(cfg.maxPrice);
    }
  }, [isOpen, currentCompany?.id, currentCompany?.name, currentCompany?.primaryCompetitors]);

  if (!isOpen) return null;

  const siteOptions = [
    { name: userSiteLabel, isDefault: true },
    ...competitorNames.map(c => ({ name: c, isCompetitor: true }))
  ];

  const presetTemplates = companyConfig.presetTemplates;

  const handleToggleSite = (siteName: string) => {
    if (siteName === userSiteLabel || siteName === 'Your Site') return; // Cannot unselect user site
    if (selectedSites.includes(siteName)) {
      setSelectedSites(selectedSites.filter(s => s !== siteName));
    } else {
      setSelectedSites([...selectedSites, siteName]);
    }
  };

  const handlePromptChange = (newPrompt: string) => {
    setPrompt(newPrompt);
    const matchedPreset = presetTemplates.find(p => p.prompt.trim().toLowerCase() === newPrompt.trim().toLowerCase());
    if (matchedPreset) {
      setTitle(matchedPreset.title);
      setCategory(matchedPreset.category);
    } else {
      const cleanExcerpt = newPrompt.trim().length > 45 ? `${newPrompt.trim().slice(0, 42)}...` : newPrompt.trim();
      setTitle(cleanExcerpt ? `Custom: ${cleanExcerpt}` : 'Custom Mission');
    }
  };

  const handleLaunch = () => {
    setIsLaunching(true);
    setTimeout(() => {
      let resolvedTitle = title;
      if (prompt.trim() !== companyConfig.defaultPrompt.trim() && title === companyConfig.defaultTitle) {
        resolvedTitle = `Custom: ${prompt.trim().slice(0, 42)}${prompt.trim().length > 42 ? '...' : ''}`;
      }

      onLaunchMission({
        title: resolvedTitle,
        prompt: prompt.trim(),
        category,
        targetSites: selectedSites,
        device,
        persona,
        frequency,
        constraints: {
          maxPrice,
          locationZip: zipCode,
          fulfillment: 'pickup_today'
        }
      });
      setIsLaunching(false);
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn overflow-y-auto">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-xs">
              <Compass className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">Mission Builder</h2>
              <p className="text-xs text-slate-500">
                Deploy autonomous synthetic customers with natural language objectives.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5 overflow-y-auto flex-1 text-xs">
          {/* Quick Presets */}
          <div>
            <span className="font-semibold text-slate-700 block mb-2">
              Standardized Mission Presets (PRD Recommended):
            </span>
            <div className="flex flex-wrap gap-1.5">
              {presetTemplates.map((tmpl, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setTitle(tmpl.title);
                    setPrompt(tmpl.prompt);
                    setCategory(tmpl.category);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-indigo-50 hover:text-indigo-700 font-medium text-slate-700 transition-colors cursor-pointer text-left"
                >
                  {tmpl.title}
                </button>
              ))}
            </div>
          </div>

          {/* Natural Language Prompt */}
          <div>
            <label className="font-bold text-slate-800 block mb-1.5 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
              <span>Customer Mission Prompt (Natural Language)</span>
            </label>
            <textarea
              value={prompt}
              onChange={(e) => handlePromptChange(e.target.value)}
              rows={3}
              placeholder={companyConfig.placeholder}
              className="w-full p-3 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-slate-50/50 leading-relaxed font-normal"
            />
          </div>

          {/* Target Websites (Own site + Max 3 competitors) */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="font-bold text-slate-800">
                Target Websites (Own Site + Competitors)
              </label>
              <span className="text-[11px] text-slate-400">
                {selectedSites.length} selected
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {siteOptions.map((site) => {
                const isSelected = selectedSites.includes(site.name);
                return (
                  <button
                    key={site.name}
                    type="button"
                    onClick={() => handleToggleSite(site.name)}
                    className={`flex items-center justify-between p-2.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                      isSelected
                        ? 'border-indigo-600 bg-indigo-50/60 text-indigo-900 shadow-2xs'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <span>{site.name}</span>
                    {isSelected && <Check className="w-3.5 h-3.5 text-indigo-600" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Device & Persona */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Device */}
            <div>
              <label className="font-bold text-slate-800 block mb-1.5">Device Viewport</label>
              <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl">
                <button
                  type="button"
                  onClick={() => setDevice('desktop')}
                  className={`flex-1 py-1.5 rounded-lg flex items-center justify-center gap-1.5 font-semibold cursor-pointer transition-colors ${
                    device === 'desktop' ? 'bg-white text-indigo-600 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Laptop className="w-3.5 h-3.5" />
                  <span>Desktop</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDevice('mobile')}
                  className={`flex-1 py-1.5 rounded-lg flex items-center justify-center gap-1.5 font-semibold cursor-pointer transition-colors ${
                    device === 'mobile' ? 'bg-white text-indigo-600 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>Mobile</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDevice('tablet')}
                  className={`flex-1 py-1.5 rounded-lg flex items-center justify-center gap-1.5 font-semibold cursor-pointer transition-colors ${
                    device === 'tablet' ? 'bg-white text-indigo-600 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Tablet className="w-3.5 h-3.5" />
                  <span>Tablet</span>
                </button>
              </div>
            </div>

            {/* Persona */}
            <div>
              <label className="font-bold text-slate-800 block mb-1.5">AI Persona Constraints</label>
              <select
                value={persona}
                onChange={(e) => setPersona(e.target.value as PersonaType)}
                className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50/50 text-slate-800 font-medium focus:ring-2 focus:ring-indigo-500 focus:outline-none cursor-pointer"
              >
                <option value="urgent_need">Urgent-Need Customer (Pickup Today)</option>
                <option value="general">General Customer (Standard Search)</option>
                <option value="price_sensitive">Price-Sensitive Shopper (Deals First)</option>
                <option value="new_customer">New Customer (Zero Domain Jargon)</option>
                <option value="expert">Expert Customer (Fast SKU Navigation)</option>
                <option value="accessibility">Accessibility / Keyboard-Only</option>
              </select>
            </div>
          </div>

          {/* Constraints & Frequency */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200/70">
            <div>
              <label className="font-semibold text-slate-700 block mb-1">Max Price ($)</label>
              <input
                type="number"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full p-2 border border-slate-200 rounded-lg bg-white font-mono"
              />
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1">Store ZIP Code</label>
              <input
                type="text"
                value={zipCode}
                onChange={(e) => setZipCode(e.target.value)}
                className="w-full p-2 border border-slate-200 rounded-lg bg-white font-mono"
              />
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1">Execution Schedule</label>
              <select
                value={frequency}
                onChange={(e) => setFrequency(e.target.value as any)}
                className="w-full p-2 border border-slate-200 rounded-lg bg-white"
              >
                <option value="once">Run Now (Once)</option>
                <option value="daily">Daily Continuous</option>
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
              </select>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-200/70 transition-colors cursor-pointer"
          >
            Cancel
          </button>

          <button
            id="btn-confirm-launch-mission"
            onClick={handleLaunch}
            disabled={!prompt.trim() || isLaunching}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white text-xs font-bold shadow-md shadow-indigo-600/30 cursor-pointer transition-all disabled:opacity-50"
          >
            <Play className="w-3.5 h-3.5 fill-white" />
            <span>{isLaunching ? 'Deploying Synthetic Agents...' : 'Launch Live Mission'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
