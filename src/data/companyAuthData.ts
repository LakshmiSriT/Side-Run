import { UserProfile, CompanyInvite } from '../types';

export const DEFAULT_USERS: UserProfile[] = [
  {
    id: 'usr_sephora_lead',
    name: 'Sarah Chen',
    email: 'sarah.chen@sephora.com',
    role: 'company_admin',
    companyId: 'sephora',
    companyName: 'Sephora',
    isRestrictedToCompany: false,
    joinedDate: 'Jan 15, 2024'
  },
  {
    id: 'usr_target_director',
    name: 'Marcus Vance',
    email: 'marcus.vance@target.com',
    role: 'company_admin',
    companyId: 'target',
    companyName: 'Target',
    isRestrictedToCompany: true,
    joinedDate: 'Mar 10, 2024'
  },
  {
    id: 'usr_ulta_manager',
    name: 'Elena Rostova',
    email: 'elena.r@ultabeauty.com',
    role: 'product_manager',
    companyId: 'ulta',
    companyName: 'Ulta Beauty',
    isRestrictedToCompany: true,
    joinedDate: 'Apr 02, 2024'
  },
  {
    id: 'usr_nike_analyst',
    name: 'David Kim',
    email: 'david.kim@nike.com',
    role: 'analyst',
    companyId: 'nike',
    companyName: 'Nike',
    isRestrictedToCompany: true,
    joinedDate: 'May 18, 2024'
  },
  {
    id: 'usr_platform_admin',
    name: 'Alex Rivera',
    email: 'alex.rivera@siderun.ai',
    role: 'super_admin',
    companyId: 'sephora',
    companyName: 'SideRun Master Admin',
    isRestrictedToCompany: false,
    joinedDate: 'Dec 01, 2023'
  }
];

export const SAMPLE_INVITES: CompanyInvite[] = [
  {
    id: 'inv_001',
    companyId: 'sephora',
    companyName: 'Sephora',
    email: 'digital.director@sephora.com',
    role: 'company_admin',
    status: 'pending',
    inviteToken: 'tk_sephora_d8f7a9',
    createdAt: 'Yesterday',
    inviteLink: 'https://exi.siderun.ai/invite?token=tk_sephora_d8f7a9&company=sephora',
    isRestrictedToCompany: true
  },
  {
    id: 'inv_002',
    companyId: 'target',
    companyName: 'Target',
    email: 'commerce.lead@target.com',
    role: 'product_manager',
    status: 'pending',
    inviteToken: 'tk_target_9a2b1c',
    createdAt: '3 days ago',
    inviteLink: 'https://exi.siderun.ai/invite?token=tk_target_9a2b1c&company=target',
    isRestrictedToCompany: true
  },
  {
    id: 'inv_003',
    companyId: 'ulta',
    companyName: 'Ulta Beauty',
    email: 'omnichannel@ultabeauty.com',
    role: 'analyst',
    status: 'pending',
    inviteToken: 'tk_ulta_33c8ef',
    createdAt: '1 week ago',
    inviteLink: 'https://exi.siderun.ai/invite?token=tk_ulta_33c8ef&company=ulta',
    isRestrictedToCompany: true
  }
];
