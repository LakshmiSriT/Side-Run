import React, { useState } from 'react';
import { 
  Calendar, 
  Share2, 
  Bell, 
  ChevronDown, 
  Check, 
  Sparkles, 
  Plus, 
  Building2, 
  Globe,
  Radio,
  SlidersHorizontal,
  Clock,
  ArrowRight,
  HelpCircle,
  Lock,
  LogOut,
  Users,
  UserCheck,
  ShieldCheck,
  Key
} from 'lucide-react';
import { CompanyProfile, DateRangeFilter, DateRangePreset, UserProfile } from '../types';
import { DATE_PRESETS } from '../data/dateFilterEngine';

interface HeaderProps {
  title: string;
  onNewMissionClick?: () => void;
  showNewMission?: boolean;
  currentCompany: CompanyProfile;
  onOpenCompanySelector: () => void;
  dateRange: DateRangeFilter;
  onDateRangeChange: (newRange: DateRangeFilter) => void;
  onOpenHowItWorks?: () => void;
  currentUser?: UserProfile;
  onOpenLoginModal?: () => void;
  onOpenInviteModal?: () => void;
  onOpenAddCompanyModal?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  title, 
  onNewMissionClick,
  showNewMission = false,
  currentCompany,
  onOpenCompanySelector,
  dateRange,
  onDateRangeChange,
  onOpenHowItWorks,
  currentUser,
  onOpenLoginModal,
  onOpenInviteModal,
  onOpenAddCompanyModal
}) => {
  const [dateMenuOpen, setDateMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [isCustomMode, setIsCustomMode] = useState(false);
  const [customStart, setCustomStart] = useState(dateRange.startDate || '2026-08-01');
  const [customEnd, setCustomEnd] = useState(dateRange.endDate || '2026-08-22');
  const [shareToast, setShareToast] = useState(false);

  // Compact label for header button to avoid crowding & overlapping
  const getCompactDateLabel = (range: DateRangeFilter) => {
    if (range.isRealTimeLive || range.preset === 'today') return 'Live · Today';
    switch (range.preset) {
      case 'last_7_days':
        return 'Last 7 Days';
      case 'last_30_days':
        return 'Last 30 Days';
      case 'last_90_days':
        return 'Last 90 Days';
      case 'ytd':
        return '2026 YTD';
      case 'aug_10_16_2024':
        return 'Aug 2024 Baseline';
      case 'custom':
        return 'Custom Range';
      default:
        return range.label.split('(')[0].trim() || range.label;
    }
  };

  const handleSelectPreset = (presetId: DateRangePreset) => {
    const found = DATE_PRESETS.find(p => p.id === presetId);
    if (found) {
      onDateRangeChange({
        preset: found.id,
        label: found.label,
        startDate: found.startDate,
        endDate: found.endDate,
        comparisonLabel: found.comparisonLabel,
        daysCount: found.daysCount,
        isRealTimeLive: found.isRealTimeLive
      });
      setIsCustomMode(false);
      setDateMenuOpen(false);
    }
  };

  const handleApplyCustomRange = () => {
    const start = new Date(customStart);
    const end = new Date(customEnd);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;

    const formattedLabel = `${customStart} – ${customEnd}`;
    onDateRangeChange({
      preset: 'custom',
      label: formattedLabel,
      startDate: customStart,
      endDate: customEnd,
      comparisonLabel: `vs prior ${diffDays} days`,
      daysCount: diffDays,
      isRealTimeLive: false
    });
    setDateMenuOpen(false);
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setShareToast(true);
    setTimeout(() => setShareToast(false), 2200);
  };

  return (
    <header
      id="main-app-header"
      className="h-16 px-4 sm:px-6 lg:px-8 bg-white border-b border-slate-200/80 flex items-center justify-between sticky top-0 z-30 select-none shadow-2xs gap-3"
    >
      {/* Title & Active Company Pill & Add Company Action */}
      <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1 mr-2">
        <h1 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight truncate min-w-0">
          {title}
        </h1>

        {/* Company Quick Badge / Selector Button */}
        <button
          id="btn-header-company-switcher"
          onClick={onOpenCompanySelector}
          title="Click to switch or customize your company"
          className="flex items-center gap-1.5 sm:gap-2 px-2 sm:px-2.5 py-1.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs text-slate-700 transition-all cursor-pointer group shadow-2xs hover:border-indigo-300 shrink-0"
        >
          <div className={`w-5 h-5 rounded-md ${currentCompany.badgeColor || 'bg-indigo-600'} text-white flex items-center justify-center font-bold text-[10px] shrink-0`}>
            {currentCompany.name.substring(0, 1).toUpperCase()}
          </div>
          <span className="font-bold text-slate-900 truncate max-w-[100px] sm:max-w-[160px]">{currentCompany.name}</span>
          <span className="text-[10px] font-semibold text-indigo-600 bg-indigo-50 border border-indigo-200/60 px-1.5 py-0.5 rounded ml-0.5 group-hover:bg-indigo-600 group-hover:text-white transition-colors shrink-0">
            Change
          </span>
        </button>

        {/* Dedicated "+ Add Company" Action */}
        <button
          id="btn-header-add-company"
          onClick={onOpenAddCompanyModal || onOpenCompanySelector}
          title="Add a new brand or client to benchmark"
          className="hidden xl:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white hover:bg-indigo-50/70 border border-dashed border-indigo-300 text-xs font-semibold text-indigo-600 hover:text-indigo-800 transition-all cursor-pointer shadow-2xs shrink-0"
        >
          <Plus className="w-3.5 h-3.5 text-indigo-600" />
          <span>Add Company</span>
        </button>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
        {/* Optional Create / Run Mission Button - only shown on mission-relevant tabs */}
        {showNewMission && onNewMissionClick && (
          <button
            id="btn-header-new-mission"
            onClick={onNewMissionClick}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-xs shadow-indigo-600/20 cursor-pointer transition-colors shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">New Mission</span>
            <span className="sm:hidden">New</span>
          </button>
        )}

        {/* Date Range Selector with Real-Time Updates */}
        <div className="relative shrink-0">
          <button
            id="btn-date-range-picker"
            onClick={() => setDateMenuOpen(!dateMenuOpen)}
            className={`flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 rounded-lg border text-xs font-medium transition-all cursor-pointer ${
              dateRange.isRealTimeLive || dateRange.preset === 'today'
                ? 'border-emerald-300 bg-emerald-50/70 text-emerald-950 shadow-2xs'
                : 'border-slate-200 text-slate-700 hover:bg-slate-50 bg-white'
            }`}
          >
            {dateRange.isRealTimeLive || dateRange.preset === 'today' ? (
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
            ) : (
              <Calendar className="w-3.5 h-3.5 text-slate-500 shrink-0" />
            )}
            <span className="font-semibold whitespace-nowrap">{getCompactDateLabel(dateRange)}</span>
            <ChevronDown className="w-3 h-3 text-slate-400 shrink-0" />
          </button>

          {dateMenuOpen && (
            <>
              <div className="fixed inset-0 z-30" onClick={() => setDateMenuOpen(false)} />
              <div className="absolute right-0 mt-1.5 w-80 bg-white border border-slate-200 rounded-2xl shadow-xl p-2.5 z-40 text-xs animate-in fade-in zoom-in-95 duration-100">
                <div className="px-2 py-1.5 border-b border-slate-100 flex items-center justify-between mb-1.5">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  Filter Experience Timeframe
                </span>
                {dateRange.isRealTimeLive && (
                  <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    Live Data
                  </span>
                )}
              </div>

              {/* Presets List */}
              <div className="space-y-1">
                {DATE_PRESETS.map((preset) => {
                  const isSelected = dateRange.preset === preset.id && !isCustomMode;
                  return (
                    <button
                      key={preset.id}
                      onClick={() => handleSelectPreset(preset.id)}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-left cursor-pointer transition-colors ${
                        isSelected
                          ? 'bg-indigo-50 text-indigo-700 font-bold border border-indigo-200/60'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        {preset.isRealTimeLive ? (
                          <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                        ) : (
                          <Clock className="w-3.5 h-3.5 text-slate-400" />
                        )}
                        <span>{preset.label}</span>
                      </div>
                      {isSelected && <Check className="w-3.5 h-3.5 text-indigo-600 shrink-0" />}
                    </button>
                  );
                })}

                {/* Custom Range Option */}
                <button
                  onClick={() => setIsCustomMode(!isCustomMode)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-left cursor-pointer transition-colors ${
                    isCustomMode || dateRange.preset === 'custom'
                      ? 'bg-purple-50 text-purple-700 font-bold border border-purple-200/60'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <SlidersHorizontal className="w-3.5 h-3.5 text-purple-600" />
                    <span>Custom Date Range...</span>
                  </div>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isCustomMode ? 'rotate-180 text-purple-600' : 'text-slate-400'}`} />
                </button>
              </div>

              {/* Custom Date Inputs Drawer */}
              {isCustomMode && (
                <div className="mt-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">
                        Start Date
                      </label>
                      <input
                        type="date"
                        value={customStart}
                        onChange={(e) => setCustomStart(e.target.value)}
                        className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg text-slate-800 font-medium focus:ring-1 focus:ring-indigo-500 focus:outline-hidden"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">
                        End Date
                      </label>
                      <input
                        type="date"
                        value={customEnd}
                        onChange={(e) => setCustomEnd(e.target.value)}
                        className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg text-slate-800 font-medium focus:ring-1 focus:ring-indigo-500 focus:outline-hidden"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => {
                          setCustomStart('2026-08-08');
                          setCustomEnd('2026-08-22');
                        }}
                        className="text-[10px] px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 cursor-pointer"
                      >
                        14 Days
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setCustomStart('2026-07-22');
                          setCustomEnd('2026-08-22');
                        }}
                        className="text-[10px] px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 cursor-pointer"
                      >
                        30 Days
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={handleApplyCustomRange}
                      className="px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs flex items-center gap-1 cursor-pointer transition-colors shadow-2xs"
                    >
                      <span>Apply</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </>
        )}
        </div>

        {/* How It Works Guide Button */}
        {onOpenHowItWorks && (
          <button
            id="btn-header-how-it-works"
            onClick={onOpenHowItWorks}
            className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg border border-indigo-200 bg-indigo-50/70 hover:bg-indigo-100 text-xs font-semibold text-indigo-700 transition-colors cursor-pointer shrink-0"
            title="Learn how SideRun EXI benchmarks your customer experience"
          >
            <HelpCircle className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
            <span className="hidden xl:inline">How It Works</span>
          </button>
        )}

        {/* Share Button */}
        <button
          id="btn-header-share"
          onClick={handleShare}
          className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer bg-white shrink-0"
        >
          <Share2 className="w-3.5 h-3.5 text-slate-500 shrink-0" />
          <span className="hidden lg:inline">Share</span>
        </button>

        {shareToast && (
          <div className="fixed top-20 right-6 bg-slate-900 text-white text-xs px-3.5 py-2 rounded-xl shadow-xl animate-fadeIn flex items-center gap-2 z-60 border border-slate-700">
            <Check className="w-3.5 h-3.5 text-emerald-400" />
            <span>Dashboard link copied to clipboard!</span>
          </div>
        )}

        {/* Notifications Bell */}
        <button
          id="btn-header-notifications"
          className="relative p-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600 cursor-pointer transition-colors bg-white shrink-0"
        >
          <Bell className="w-3.5 h-3.5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white"></span>
        </button>

        {/* Interactive User Account & Company Access Dropdown */}
        <div className="relative pl-1 border-l border-slate-200 shrink-0">
          <button
            id="btn-header-user-profile"
            onClick={() => setUserMenuOpen(!userMenuOpen)}
            className="flex items-center gap-2 p-1 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer group"
          >
            <div className="w-8 h-8 rounded-full overflow-hidden border border-slate-200 ring-2 ring-indigo-50 shrink-0">
              <img
                src={currentUser?.avatarUrl || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"}
                alt={currentUser?.name || "User"}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="text-left hidden 2xl:block">
              <div className="text-xs font-bold text-slate-900 leading-tight flex items-center gap-1">
                <span>{currentUser?.name || "Lakshmi Sri Tummala"}</span>
                {currentUser?.isRestrictedToCompany && (
                  <Lock className="w-2.5 h-2.5 text-amber-600" title="Locked to Company Workspace" />
                )}
              </div>
              <div className="text-[10px] text-slate-500 flex items-center gap-1">
                <span className="font-semibold text-indigo-600">{currentCompany.name}</span>
                <span>•</span>
                <span className="capitalize">{(currentUser?.role || 'super_admin').replace('_', ' ')}</span>
              </div>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-600 transition-colors shrink-0" />
          </button>

          {/* User Account Menu Dropdown */}
          {userMenuOpen && (
            <>
              <div className="fixed inset-0 z-30" onClick={() => setUserMenuOpen(false)} />
              <div className="absolute right-0 mt-2 w-72 bg-white border border-slate-200 rounded-2xl shadow-xl p-2 z-40 text-xs animate-in fade-in zoom-in-95 duration-100 divide-y divide-slate-100">
                {/* Profile Overview */}
              <div className="p-2.5">
                <div className="flex items-center gap-2.5 mb-1.5">
                  <div className="w-9 h-9 rounded-full overflow-hidden border border-slate-200 shrink-0">
                    <img
                      src={currentUser?.avatarUrl || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"}
                      alt={currentUser?.name || "User"}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{currentUser?.name || "Lakshmi Sri Tummala"}</h4>
                    <p className="text-[11px] text-slate-500 truncate">{currentUser?.email || "lakshmisri.tummala9@gmail.com"}</p>
                  </div>
                </div>

                <div className="mt-2 p-2 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between text-[11px]">
                  <div>
                    <span className="text-slate-400 block text-[9px] uppercase font-bold">Active Workspace</span>
                    <span className="font-bold text-slate-800">{currentCompany.name}</span>
                  </div>
                  {currentUser?.isRestrictedToCompany ? (
                    <span className="text-[10px] font-bold text-amber-700 bg-amber-100/80 px-1.5 py-0.5 rounded flex items-center gap-1">
                      <Lock className="w-2.5 h-2.5" />
                      Client Locked
                    </span>
                  ) : (
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100/80 px-1.5 py-0.5 rounded flex items-center gap-1">
                      <ShieldCheck className="w-2.5 h-2.5" />
                      Master Admin
                    </span>
                  )}
                </div>
              </div>

              {/* Company & Multi-Tenant Actions */}
              <div className="py-1 space-y-0.5">
                {onOpenLoginModal && (
                  <button
                    onClick={() => {
                      setUserMenuOpen(false);
                      onOpenLoginModal();
                    }}
                    className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg hover:bg-slate-50 text-slate-700 hover:text-slate-900 text-left cursor-pointer transition-colors"
                  >
                    <Key className="w-4 h-4 text-indigo-600" />
                    <div>
                      <span className="font-bold block text-xs">Switch Account / Company Login</span>
                      <span className="text-[10px] text-slate-400">Sign in with company email or test client logins</span>
                    </div>
                  </button>
                )}

                {onOpenInviteModal && (
                  <button
                    onClick={() => {
                      setUserMenuOpen(false);
                      onOpenInviteModal();
                    }}
                    className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg hover:bg-slate-50 text-slate-700 hover:text-slate-900 text-left cursor-pointer transition-colors"
                  >
                    <Users className="w-4 h-4 text-emerald-600" />
                    <div>
                      <span className="font-bold block text-xs">Invite Company / Client</span>
                      <span className="text-[10px] text-slate-400">Generate secure portal invite link</span>
                    </div>
                  </button>
                )}

                {onOpenAddCompanyModal && (
                  <button
                    onClick={() => {
                      setUserMenuOpen(false);
                      onOpenAddCompanyModal();
                    }}
                    className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg hover:bg-slate-50 text-slate-700 hover:text-slate-900 text-left cursor-pointer transition-colors"
                  >
                    <Building2 className="w-4 h-4 text-indigo-500" />
                    <div>
                      <span className="font-bold block text-xs">+ Add New Company Profile</span>
                      <span className="text-[10px] text-slate-400">Benchmark another brand or competitor set</span>
                    </div>
                  </button>
                )}
              </div>

              {/* Sign Out / Reset Option */}
              <div className="pt-1">
                <button
                  onClick={() => {
                    setUserMenuOpen(false);
                    if (onOpenLoginModal) onOpenLoginModal();
                  }}
                  className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-rose-600 hover:bg-rose-50 text-left font-semibold text-xs cursor-pointer transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Log Out / Switch User</span>
                </button>
              </div>
            </div>
          </>
        )}
        </div>
      </div>
    </header>
  );
};

