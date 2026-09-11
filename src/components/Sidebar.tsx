import React, { useState } from 'react';
import {
  LayoutDashboard,
  Compass,
  Radio,
  BarChart3,
  Radar,
  BookOpen,
  Sparkles,
  FileText,
  Settings,
  Boxes,
  Users,
  HelpCircle,
  Building2,
  ChevronDown,
  Check,
  Bot,
  Plus,
  MessageSquareWarning,
  Flame,
  Zap
} from 'lucide-react';
import { NavigationTab, CompanyProfile } from '../types';

interface SidebarProps {
  currentTab: NavigationTab;
  onSelectTab: (tab: NavigationTab) => void;
  currentCompany: CompanyProfile;
  companies: CompanyProfile[];
  onSelectCompany: (company: CompanyProfile) => void;
  onOpenCompanySelector: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentTab,
  onSelectTab,
  currentCompany,
  companies,
  onSelectCompany,
  onOpenCompanySelector
}) => {
  const [workspaceMenuOpen, setWorkspaceMenuOpen] = useState(false);

  const mainNavItems: { id: NavigationTab; label: string; icon: any; badge?: string; badgeColor?: string }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'arena', label: 'Arena', icon: Radio, badge: 'Live', badgeColor: 'bg-emerald-950 text-emerald-300 border-emerald-700/50' },
    { id: 'customer_signals', label: 'Customer Signals', icon: MessageSquareWarning, badge: 'New', badgeColor: 'bg-rose-950 text-rose-300 border-rose-700/50' },
    { id: 'journey_library', label: 'Journey Library', icon: BookOpen },
    { id: 'benchmarks', label: 'Benchmarks', icon: BarChart3 },
    { id: 'change_radar', label: 'Change Radar', icon: Radar },
    { id: 'insights', label: 'Insights', icon: Sparkles },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'ask_market', label: 'Ask the Market', icon: Bot },
    { id: 'how_it_works', label: 'How It Works', icon: HelpCircle, badge: 'Guide', badgeColor: 'bg-indigo-950 text-indigo-300 border-indigo-700/50' },
  ];

  const secondaryNavItems: { id: NavigationTab; label: string; icon: any }[] = [
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'integrations', label: 'Integrations', icon: Boxes },
    { id: 'team', label: 'Team', icon: Users },
    { id: 'how_it_works', label: 'Documentation & Guide', icon: HelpCircle },
  ];

  return (
    <aside
      id="main-sidebar"
      className="w-64 bg-[#111322] text-slate-300 flex flex-col justify-between shrink-0 h-screen sticky top-0 select-none z-20 border-r border-slate-800/80"
    >
      {/* Brand Header */}
      <div>
        <div className="p-4 flex items-center gap-3 border-b border-slate-800/60">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-rose-500 flex items-center justify-center text-white font-extrabold text-xs tracking-wider shadow-md shadow-indigo-900/40 shrink-0">
            SR
          </div>
          <div className="flex flex-col min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-white text-sm tracking-tight">
                SideRun
              </span>
              <span className="text-[9px] font-bold px-1.5 py-0.2 bg-indigo-500/20 text-indigo-300 rounded border border-indigo-500/30 uppercase">
                EXI
              </span>
            </div>
            <span className="text-[11px] font-medium text-slate-400 truncate">
              Autonomous Intelligence
            </span>
          </div>
        </div>

        {/* Primary Navigation */}
        <nav className="p-3 space-y-1">
          {mainNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-item-${item.id}`}
                onClick={() => onSelectTab(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all cursor-pointer group ${
                  isActive
                    ? 'bg-gradient-to-r from-indigo-600/90 to-purple-600/90 text-white font-semibold shadow-sm shadow-indigo-900/50'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`w-4 h-4 transition-colors ${
                      isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'
                    }`}
                  />
                  <span>{item.label}</span>
                </div>

                {item.badge && (
                  <span
                    className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md border ${
                      isActive
                        ? 'bg-white/20 text-white border-white/30'
                        : item.badgeColor || 'bg-indigo-950 text-indigo-300 border-indigo-700/50'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Secondary Nav & Workspace Switcher */}
      <div className="p-3 border-t border-slate-800/60 space-y-3">
        <nav className="space-y-1">
          {secondaryNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-item-${item.id}`}
                onClick={() => onSelectTab(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-slate-800 text-white font-semibold'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
                }`}
              >
                <Icon className="w-4 h-4 text-slate-400" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Company / Workspace Dropdown */}
        <div className="relative">
          <button
            id="btn-workspace-switcher"
            onClick={() => setWorkspaceMenuOpen(!workspaceMenuOpen)}
            className="w-full flex items-center justify-between p-2.5 rounded-xl bg-slate-800/70 hover:bg-slate-800 text-slate-200 border border-slate-700/50 text-xs font-medium cursor-pointer transition-colors"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className={`w-7 h-7 rounded-lg ${currentCompany.badgeColor || 'bg-indigo-600'} text-white font-bold flex items-center justify-center shrink-0 text-xs`}>
                {currentCompany.name.substring(0, 2).toUpperCase()}
              </div>
              <div className="text-left truncate">
                <div className="font-semibold text-white truncate">{currentCompany.name}</div>
                <div className="text-[10px] text-slate-400 truncate">{currentCompany.vertical}</div>
              </div>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          </button>

          {/* Menu popup */}
          {workspaceMenuOpen && (
            <>
              <div className="fixed inset-0 z-25" onClick={() => setWorkspaceMenuOpen(false)} />
              <div className="absolute bottom-full left-0 w-full mb-2 bg-[#1b1e36] border border-slate-700 rounded-xl shadow-xl p-1.5 z-30 space-y-1 max-h-80 overflow-y-auto">
                <div className="px-2.5 py-1 text-[10px] uppercase font-bold text-slate-400 tracking-wider flex items-center justify-between">
                  <span>Select Company</span>
                  <span className="text-indigo-400 cursor-pointer" onClick={() => { setWorkspaceMenuOpen(false); onOpenCompanySelector(); }}>Browse all</span>
                </div>
                {companies.slice(0, 5).map((w) => (
                  <button
                    key={w.id}
                    onClick={() => {
                      onSelectCompany(w);
                      setWorkspaceMenuOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs text-left cursor-pointer transition-colors ${
                      currentCompany.id === w.id
                        ? 'bg-indigo-600/30 text-indigo-300 font-semibold'
                        : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                    }`}
                  >
                    <div className="truncate">
                      <div className="font-medium text-white truncate">{w.name}</div>
                      <div className="text-[10px] text-slate-400 truncate">{w.vertical}</div>
                    </div>
                    {currentCompany.id === w.id && <Check className="w-3.5 h-3.5 text-indigo-400 shrink-0" />}
                  </button>
                ))}

                <div className="pt-1 border-t border-slate-700/60">
                  <button
                    onClick={() => {
                      setWorkspaceMenuOpen(false);
                      onOpenCompanySelector();
                    }}
                    className="w-full flex items-center justify-center gap-1.5 p-2 rounded-lg bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 text-xs font-semibold cursor-pointer transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Change / Add Company</span>
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </aside>
  );
};
