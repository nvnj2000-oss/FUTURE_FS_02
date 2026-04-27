export type LeadSource = 'Website' | 'Instagram' | 'LinkedIn' | 'Referral' | 'Other';

export type LeadStatus = 'New' | 'Contacted' | 'Converted';

export interface Lead {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  company: string;
  source: LeadSource;
  status: LeadStatus;
  notes: string;
  date: string;
}

export const leadSources: LeadSource[] = ['Website', 'Instagram', 'LinkedIn', 'Referral', 'Other'];

export const leadStatuses: LeadStatus[] = ['New', 'Contacted', 'Converted'];
