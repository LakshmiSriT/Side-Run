import React, { useState } from 'react';
import { 
  X, 
  Users, 
  Building2, 
  Mail, 
  Link, 
  Copy, 
  Check, 
  ShieldCheck, 
  Lock, 
  Sparkles, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  Trash2,
  Send,
  ExternalLink
} from 'lucide-react';
import { CompanyProfile, CompanyInvite, UserRole, UserProfile } from '../types';

interface CompanyInviteModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentCompany: CompanyProfile;
  companies: CompanyProfile[];
  invites: CompanyInvite[];
  onAddInvite: (invite: CompanyInvite) => void;
  onRevokeInvite: (inviteId: string) => void;
  onAcceptInviteSimulate?: (invite: CompanyInvite) => void;
  onAddNewCompanyClick?: () => void;
}

export const CompanyInviteModal: React.FC<CompanyInviteModalProps> = ({
  isOpen,
  onClose,
  currentCompany,
  companies,
  invites,
  onAddInvite,
  onRevokeInvite,
  onAcceptInviteSimulate,
  onAddNewCompanyClick
}) => {
  const [selectedCompanyId, setSelectedCompanyId] = useState<string>(currentCompany.id);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState<UserRole>('company_admin');
  const [restrictToCompany, setRestrictToCompany] = useState(true);
  const [copiedToken, setCopiedToken] = useState<string | null>(null);
  const [latestCreatedInvite, setLatestCreatedInvite] = useState<CompanyInvite | null>(null);

  if (!isOpen) return null;

  const targetCompany = companies.find(c => c.id === selectedCompanyId) || currentCompany;

  const handleGenerateInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail.trim()) return;

    const token = `inv_${targetCompany.id.replace(/[^a-z0-9]/g, '')}_${Math.random().toString(36).substring(2, 8)}`;
    const inviteLink = `${window.location.origin}/login?invite=${token}&company=${encodeURIComponent(targetCompany.name)}`;

    const newInvite: CompanyInvite = {
      id: `inv-${Date.now()}`,
      companyId: targetCompany.id,
      companyName: targetCompany.name,
      email: inviteEmail.trim().toLowerCase(),
      role: inviteRole,
      status: 'pending',
      inviteToken: token,
      createdAt: 'Just now',
      inviteLink: inviteLink,
      isRestrictedToCompany: restrictToCompany
    };

    onAddInvite(newInvite);
    setLatestCreatedInvite(newInvite);
    setInviteEmail('');
  };

  const handleCopyLink = (text: string, id: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedToken(id);
    setTimeout(() => setCopiedToken(null), 2500);
  };

  return (
    <div 
      id="company-invite-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn"
    >
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-2xl w-full overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-md shadow-indigo-600/20">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-slate-900 tracking-tight">
                  Invite Company to SideRun
                </h2>
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-2 py-0.5 rounded-full">
                  Multi-Company Portals
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Grant external client companies, partners, or team members dedicated workspace access.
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

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 max-h-[68vh]">
          {/* Invite Generator Form */}
          <form onSubmit={handleGenerateInvite} className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Create Brand Access Invitation
              </span>
              <span className="text-[11px] text-slate-500">
                Secured single-tenant sandbox
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Select Target Company */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Company Workspace
                </label>
                <div className="relative">
                  <select
                    value={selectedCompanyId}
                    onChange={(e) => setSelectedCompanyId(e.target.value)}
                    className="w-full p-2.5 border border-slate-200 rounded-xl text-xs bg-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 cursor-pointer font-medium"
                  >
                    {companies.map((comp) => (
                      <option key={comp.id} value={comp.id}>
                        {comp.name} ({comp.vertical})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Client Work Email */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Client / Member Work Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="email"
                    required
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                    placeholder="e.g. director@sephora.com or lead@nike.com"
                    className="w-full pl-9 pr-3 py-2.5 border border-slate-200 rounded-xl text-xs bg-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Role Selection */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Assigned Permission Role
                </label>
                <select
                  value={inviteRole}
                  onChange={(e) => setInviteRole(e.target.value as UserRole)}
                  className="w-full p-2.5 border border-slate-200 rounded-xl text-xs bg-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 cursor-pointer font-medium"
                >
                  <option value="company_admin">Company Admin (Full control of company workspace)</option>
                  <option value="product_manager">Product Manager (Create journeys & A/B drafts)</option>
                  <option value="analyst">Analyst (Explore customer signals & gap evidence)</option>
                  <option value="executive_viewer">Executive Viewer (High-level benchmark scorecard)</option>
                </select>
              </div>

              {/* Company Lock Option */}
              <div className="flex items-center pt-5">
                <label className="flex items-start gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={restrictToCompany}
                    onChange={(e) => setRestrictToCompany(e.target.checked)}
                    className="mt-0.5 rounded text-indigo-600 focus:ring-indigo-500"
                  />
                  <span className="text-xs text-slate-700">
                    <strong className="block text-slate-900 font-semibold">Strict Company Lock</strong>
                    Invited company cannot see or switch to other client brands.
                  </span>
                </label>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              {onAddNewCompanyClick && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onAddNewCompanyClick();
                  }}
                  className="text-xs text-indigo-600 hover:text-indigo-800 font-semibold flex items-center gap-1 cursor-pointer"
                >
                  <Building2 className="w-3.5 h-3.5" />
                  <span>+ Need to add a new company first?</span>
                </button>
              )}

              <button
                type="submit"
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold cursor-pointer transition-colors shadow-xs flex items-center gap-1.5 ml-auto"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Generate Invitation Link</span>
              </button>
            </div>
          </form>

          {/* Latest Created Invite Toast / Banner */}
          {latestCreatedInvite && (
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 space-y-2 animate-fadeIn">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span className="text-xs font-bold text-emerald-900">
                    Invitation Created for {latestCreatedInvite.companyName}
                  </span>
                </div>
                <span className="text-[11px] font-mono text-emerald-700 bg-emerald-100/70 px-2 py-0.5 rounded">
                  Token: {latestCreatedInvite.inviteToken}
                </span>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="text"
                  readOnly
                  value={latestCreatedInvite.inviteLink}
                  className="w-full p-2 bg-white border border-emerald-200 rounded-lg text-xs font-mono text-slate-700 select-all"
                />
                <button
                  onClick={() => handleCopyLink(latestCreatedInvite.inviteLink, latestCreatedInvite.id)}
                  className="px-3 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 shrink-0"
                >
                  {copiedToken === latestCreatedInvite.id ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Link</span>
                    </>
                  )}
                </button>
              </div>

              {onAcceptInviteSimulate && (
                <div className="pt-1 flex items-center justify-between text-[11px] text-emerald-800">
                  <span>Send this link to the company. Or test logging in as them now:</span>
                  <button
                    onClick={() => {
                      onAcceptInviteSimulate(latestCreatedInvite);
                      onClose();
                    }}
                    className="font-bold underline hover:text-emerald-950 cursor-pointer flex items-center gap-1"
                  >
                    <span>Test Client Sign In as {latestCreatedInvite.email}</span>
                    <ExternalLink className="w-3 h-3" />
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Active & Pending Company Invites Table */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Active & Sent Company Invites ({invites.length})
              </h4>
              <span className="text-[11px] text-slate-400">
                Click copy link or test access
              </span>
            </div>

            {invites.length === 0 ? (
              <div className="p-6 text-center border border-dashed border-slate-200 rounded-xl text-xs text-slate-400">
                No company invitations generated yet. Create an invitation above.
              </div>
            ) : (
              <div className="border border-slate-200 rounded-xl overflow-hidden divide-y divide-slate-100">
                {invites.map((inv) => (
                  <div key={inv.id} className="p-3.5 bg-white hover:bg-slate-50 flex items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 font-bold shrink-0">
                        {inv.companyName.charAt(0)}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900">{inv.companyName}</span>
                          <span className="text-[10px] font-semibold text-indigo-700 bg-indigo-50 px-1.5 py-0.5 rounded border border-indigo-200/60">
                            {inv.role.replace('_', ' ')}
                          </span>
                          {inv.isRestrictedToCompany && (
                            <span className="text-[10px] text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200/60 flex items-center gap-0.5">
                              <Lock className="w-2.5 h-2.5" />
                              Locked
                            </span>
                          )}
                        </div>
                        <div className="text-slate-500 flex items-center gap-2 mt-0.5 text-[11px]">
                          <span>{inv.email}</span>
                          <span>•</span>
                          <span className="text-slate-400">Created {inv.createdAt}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => handleCopyLink(inv.inviteLink, inv.id)}
                        className="p-1.5 hover:bg-slate-100 rounded-md text-slate-500 hover:text-slate-800 transition-colors cursor-pointer border border-slate-200"
                        title="Copy Invitation Link"
                      >
                        {copiedToken === inv.id ? (
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>

                      {onAcceptInviteSimulate && (
                        <button
                          onClick={() => {
                            onAcceptInviteSimulate(inv);
                            onClose();
                          }}
                          className="px-2.5 py-1 bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-600 rounded-md text-[11px] font-bold transition-colors cursor-pointer border border-slate-200 hover:border-indigo-200"
                        >
                          Sign In
                        </button>
                      )}

                      <button
                        onClick={() => onRevokeInvite(inv.id)}
                        className="p-1.5 hover:bg-rose-50 rounded-md text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
                        title="Revoke Invite"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-indigo-600" />
            <span>Each invited company is strictly sandboxed to their own data</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-lg text-xs font-bold cursor-pointer transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
