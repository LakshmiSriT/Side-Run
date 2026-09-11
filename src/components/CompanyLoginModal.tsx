import React, { useState } from 'react';
import { 
  X, 
  Building2, 
  Lock, 
  Mail, 
  Key, 
  ShieldCheck, 
  UserCheck, 
  Sparkles, 
  ArrowRight, 
  Check, 
  ShieldAlert, 
  ExternalLink,
  ChevronRight,
  User,
  Users
} from 'lucide-react';
import { CompanyProfile, UserProfile, UserRole } from '../types';

interface CompanyLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: UserProfile;
  companies: CompanyProfile[];
  onLogin: (user: UserProfile, targetCompany: CompanyProfile) => void;
  onOpenInviteModal?: () => void;
  onOpenAddCompanyModal?: () => void;
}

export const CompanyLoginModal: React.FC<CompanyLoginModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  companies,
  onLogin,
  onOpenInviteModal,
  onOpenAddCompanyModal
}) => {
  const [activeTab, setActiveTab] = useState<'quick' | 'email'>('quick');
  const [emailInput, setEmailInput] = useState('');
  const [nameInput, setNameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [selectedRole, setSelectedRole] = useState<UserRole>('company_admin');
  const [lockToCompany, setLockToCompany] = useState(true);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  if (!isOpen) return null;

  // Preset accounts for seamless switching/demoing
  const demoAccounts: {
    user: UserProfile;
    badge: string;
    description: string;
  }[] = [
    {
      user: {
        id: 'usr-master-lakshmi',
        name: 'Lakshmi Sri Tummala',
        email: 'lakshmisri.tummala9@gmail.com',
        role: 'super_admin',
        companyId: 'sephora',
        companyName: 'Sephora',
        avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
        isRestrictedToCompany: false,
        joinedDate: 'Platform Owner'
      },
      badge: 'Super Admin • Unrestricted',
      description: 'Full master access. Switch between all companies, invite clients, and run missions.'
    },
    {
      user: {
        id: 'usr-sephora-lead',
        name: 'Chloe Moreau',
        email: 'chloe.moreau@sephora.com',
        role: 'company_admin',
        companyId: 'sephora',
        companyName: 'Sephora',
        avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&auto=format&fit=crop&q=80',
        isRestrictedToCompany: true,
        joinedDate: 'Aug 2026'
      },
      badge: 'Client Portal • Sephora Locked',
      description: 'Dedicated client account strictly locked to Sephora benchmarks and missions.'
    },
    {
      user: {
        id: 'usr-nordstrom-pm',
        name: 'Marcus Vance',
        email: 'm.vance@nordstrom.com',
        role: 'product_manager',
        companyId: 'nordstrom',
        companyName: 'Nordstrom',
        avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
        isRestrictedToCompany: true,
        joinedDate: 'Jul 2026'
      },
      badge: 'Client Portal • Nordstrom Locked',
      description: 'Logged in as Nordstrom product team. Dedicated dashboard & competitor radar.'
    },
    {
      user: {
        id: 'usr-wayfair-analyst',
        name: 'Sarah Jenkins',
        email: 'sjenkins@wayfair.com',
        role: 'analyst',
        companyId: 'wayfair',
        companyName: 'Wayfair',
        avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop&q=80',
        isRestrictedToCompany: true,
        joinedDate: 'Aug 2026'
      },
      badge: 'Client Portal • Wayfair Locked',
      description: 'Locked to Wayfair Home & Furniture competitor benchmark arena.'
    }
  ];

  const handleSelectQuickAccount = (acc: typeof demoAccounts[0]) => {
    const targetComp = companies.find(c => c.id === acc.user.companyId) || companies[0];
    onLogin(acc.user, targetComp);
    onClose();
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim()) return;

    const email = emailInput.trim().toLowerCase();
    const domain = email.includes('@') ? email.split('@')[1] : '';
    const cleanDomainName = domain.split('.')[0] || 'company';

    // Check if domain matches an existing company
    let targetComp = companies.find(c => {
      const cDomain = (c.domain || '').toLowerCase();
      const cName = (c.name || '').toLowerCase();
      return (domain && cDomain.includes(domain)) || cName.includes(cleanDomainName);
    });

    if (!targetComp) {
      // Auto-provision or select first
      targetComp = {
        id: `comp-${cleanDomainName}-${Date.now().toString().slice(-4)}`,
        name: cleanDomainName.charAt(0).toUpperCase() + cleanDomainName.slice(1),
        domain: domain || `${cleanDomainName}.com`,
        vertical: 'Retail & Ecommerce',
        score: 79,
        industryBenchmarkScore: 82,
        primaryCompetitors: ['Amazon', 'Walmart', 'Target'],
        description: `Dedicated client workspace for ${cleanDomainName}.`,
        badgeColor: 'bg-indigo-600',
        isCustom: true
      };
    }

    const newUser: UserProfile = {
      id: `usr-${Date.now()}`,
      name: nameInput.trim() || email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
      email: email,
      role: selectedRole,
      companyId: targetComp.id,
      companyName: targetComp.name,
      avatarUrl: `https://ui-avatars.com/api/?name=${encodeURIComponent(nameInput || email)}&background=4f46e5&color=fff`,
      isRestrictedToCompany: lockToCompany,
      joinedDate: 'Just now'
    };

    onLogin(newUser, targetComp);
    onClose();
  };

  return (
    <div 
      id="company-login-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn"
    >
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-xl w-full overflow-hidden flex flex-col max-h-[92vh]">
        {/* Modal Header */}
        <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center shadow-md shadow-slate-900/20">
              <Lock className="w-5 h-5 text-indigo-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-slate-900 tracking-tight">
                  Company Workspace Sign In
                </h2>
                <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 border border-indigo-200/80 px-2 py-0.5 rounded-full">
                  Multi-Tenant Access
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Sign in with your corporate email or test client company accounts.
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

        {/* Current Active User Status Ribbon */}
        <div className="px-6 py-3 bg-indigo-50/60 border-b border-indigo-100/80 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full overflow-hidden border border-indigo-200 shrink-0">
              <img 
                src={currentUser.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'} 
                alt={currentUser.name} 
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-slate-600">Currently logged in as:</span>
            <span className="font-bold text-slate-900">{currentUser.name}</span>
            <span className="text-indigo-700 font-semibold bg-indigo-100/70 px-2 py-0.5 rounded text-[11px]">
              {currentUser.companyName} ({currentUser.role.replace('_', ' ')})
            </span>
          </div>

          {currentUser.isRestrictedToCompany && (
            <span className="flex items-center gap-1 text-[11px] font-semibold text-amber-700 bg-amber-100/70 px-2 py-0.5 rounded">
              <Lock className="w-3 h-3" />
              Locked to {currentUser.companyName}
            </span>
          )}
        </div>

        {/* Tabs */}
        <div className="px-6 pt-3 border-b border-slate-100 flex items-center gap-4 bg-white">
          <button
            onClick={() => setActiveTab('quick')}
            className={`pb-3 text-xs font-bold border-b-2 cursor-pointer transition-all flex items-center gap-1.5 ${
              activeTab === 'quick'
                ? 'border-indigo-600 text-indigo-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>Select Team / Client Profile</span>
          </button>
          <button
            onClick={() => setActiveTab('email')}
            className={`pb-3 text-xs font-bold border-b-2 cursor-pointer transition-all flex items-center gap-1.5 ${
              activeTab === 'email'
                ? 'border-indigo-600 text-indigo-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Sign In with Work Email</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-4 max-h-[60vh]">
          {activeTab === 'quick' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Test Company Client Accounts
                </span>
                <span className="text-[11px] text-slate-400">
                  Instant switch with permissions
                </span>
              </div>

              <div className="space-y-2.5">
                {demoAccounts.map((item) => {
                  const isCurrent = currentUser.id === item.user.id;
                  return (
                    <div
                      key={item.user.id}
                      onClick={() => handleSelectQuickAccount(item)}
                      className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between group ${
                        isCurrent
                          ? 'border-indigo-300 bg-indigo-50/40 shadow-xs'
                          : 'border-slate-200 hover:border-indigo-200 hover:bg-slate-50/80'
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <div className="w-10 h-10 rounded-full overflow-hidden border border-slate-200 shrink-0">
                          <img 
                            src={item.user.avatarUrl} 
                            alt={item.user.name} 
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                              {item.user.name}
                            </h4>
                            <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200">
                              {item.badge}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 mt-0.5">
                            <span className="text-xs text-slate-500">{item.user.email}</span>
                            <span className="text-slate-300">•</span>
                            <span className="text-xs font-semibold text-indigo-600">{item.user.companyName}</span>
                          </div>
                          <p className="text-[11px] text-slate-400 mt-1">
                            {item.description}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {isCurrent ? (
                          <span className="flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg border border-emerald-200">
                            <Check className="w-3.5 h-3.5" />
                            Active
                          </span>
                        ) : (
                          <button className="text-xs font-semibold text-indigo-600 group-hover:translate-x-0.5 transition-transform flex items-center gap-1">
                            <span>Sign in</span>
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Extra action triggers */}
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    if (onOpenInviteModal) onOpenInviteModal();
                  }}
                  className="text-indigo-600 hover:text-indigo-800 font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  <Users className="w-3.5 h-3.5" />
                  <span>Invite a New Company or Client</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    if (onOpenAddCompanyModal) onOpenAddCompanyModal();
                  }}
                  className="text-slate-600 hover:text-slate-900 font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  <Building2 className="w-3.5 h-3.5 text-slate-400" />
                  <span>+ Add New Brand Profile</span>
                </button>
              </div>
            </div>
          )}

          {activeTab === 'email' && (
            <form onSubmit={handleEmailSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Corporate Work Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="email"
                    required
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="e.g. alex@sephora.com or team@nike.com"
                    className="w-full pl-9 pr-3 py-2.5 border border-slate-200 rounded-xl text-xs bg-slate-50 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20"
                  />
                </div>
                <p className="text-[11px] text-slate-400 mt-1">
                  Our system automatically detects your company domain and binds your workspace.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Your Full Name
                  </label>
                  <input
                    type="text"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    placeholder="e.g. Alex Turner"
                    className="w-full p-2.5 border border-slate-200 rounded-xl text-xs bg-slate-50 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Password / Invite Token
                  </label>
                  <div className="relative">
                    <Key className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="password"
                      value={passwordInput}
                      onChange={(e) => setPasswordInput(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full pl-9 pr-3 py-2.5 border border-slate-200 rounded-xl text-xs bg-slate-50 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 font-mono"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Workspace Access Role
                </label>
                <select
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value as UserRole)}
                  className="w-full p-2.5 border border-slate-200 rounded-xl text-xs bg-slate-50 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 cursor-pointer"
                >
                  <option value="company_admin">Company Admin (Full control of company missions & radar)</option>
                  <option value="product_manager">Product Manager (Create journeys & A/B experiment drafts)</option>
                  <option value="analyst">Analyst (View gap evidence & download reports)</option>
                  <option value="executive_viewer">Executive Viewer (High-level benchmark scorecards)</option>
                  <option value="super_admin">Super Admin (Unrestricted platform access)</option>
                </select>
              </div>

              {/* Security Lock Checkbox */}
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-2.5">
                <input
                  type="checkbox"
                  id="lock-company-checkbox"
                  checked={lockToCompany}
                  onChange={(e) => setLockToCompany(e.target.checked)}
                  className="mt-0.5 rounded text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                />
                <label htmlFor="lock-company-checkbox" className="text-xs text-slate-700 cursor-pointer">
                  <span className="font-bold text-slate-900 block">Strict Company Isolation Lock</span>
                  Lock this account strictly to its own brand workspace. The user cannot access or switch to other competitor workspaces.
                </label>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer shadow-md shadow-indigo-600/20 flex items-center justify-center gap-2"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>Authenticate & Launch Workspace</span>
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Enterprise Multi-Tenant Security Guaranteed</span>
          </div>
          <button
            onClick={onClose}
            className="text-slate-600 hover:text-slate-900 font-semibold cursor-pointer"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};
