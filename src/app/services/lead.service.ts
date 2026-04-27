import { Injectable, computed, signal } from '@angular/core';
import { Lead, LeadSource, LeadStatus } from '../models/lead.model';

const STORAGE_KEY = 'task2-crm-leads';

const demoLeads: Lead[] = [
  {
    id: 'lead-1',
    fullName: 'Aarav Mehta',
    email: 'aarav.mehta@novacart.io',
    phone: '+91 98765 12034',
    company: 'NovaCart',
    source: 'Website',
    status: 'New',
    notes: 'Requested CRM demo and pricing for a 12-member sales team.',
    date: '2026-04-21'
  },
  {
    id: 'lead-2',
    fullName: 'Priya Shah',
    email: 'priya.shah@finpulse.co',
    phone: '+91 91234 99881',
    company: 'FinPulse',
    source: 'LinkedIn',
    status: 'Contacted',
    notes: 'Follow up next Tuesday. Interested in automated lead assignment.',
    date: '2026-04-18'
  },
  {
    id: 'lead-3',
    fullName: 'Rohan Kapoor',
    email: 'rohan@marketnest.in',
    phone: '+91 99887 77665',
    company: 'MarketNest',
    source: 'Referral',
    status: 'Converted',
    notes: 'Converted after product walkthrough. Send onboarding checklist.',
    date: '2026-04-16'
  },
  {
    id: 'lead-4',
    fullName: 'Sneha Iyer',
    email: 'sneha.iyer@pixelbay.studio',
    phone: '+91 90000 44123',
    company: 'PixelBay Studio',
    source: 'Instagram',
    status: 'New',
    notes: 'Asked about startup plan and monthly billing.',
    date: '2026-04-12'
  },
  {
    id: 'lead-5',
    fullName: 'Kabir Sethi',
    email: 'kabir@cloudlane.dev',
    phone: '+91 88991 34567',
    company: 'CloudLane',
    source: 'Other',
    status: 'Contacted',
    notes: 'Needs integration with existing support workflow.',
    date: '2026-04-08'
  }
];

@Injectable({ providedIn: 'root' })
export class LeadService {
  private readonly leadsState = signal<Lead[]>(this.loadLeads());

  readonly leads = this.leadsState.asReadonly();
  readonly totalLeads = computed(() => this.leadsState().length);
  readonly newLeads = computed(() => this.countByStatus('New'));
  readonly contactedLeads = computed(() => this.countByStatus('Contacted'));
  readonly convertedLeads = computed(() => this.countByStatus('Converted'));
  readonly conversions = computed(() => this.convertedLeads());

  getLead(id: string): Lead | undefined {
    return this.leadsState().find((lead) => lead.id === id);
  }

  addLead(lead: Omit<Lead, 'id' | 'date'>): void {
    const nextLead: Lead = {
      ...lead,
      id: this.createId(),
      date: new Date().toISOString().slice(0, 10)
    };

    this.setLeads([nextLead, ...this.leadsState()]);
  }

  updateLead(id: string, updates: Omit<Lead, 'id' | 'date'>): void {
    this.setLeads(
      this.leadsState().map((lead) => (lead.id === id ? { ...lead, ...updates } : lead))
    );
  }

  deleteLead(id: string): void {
    this.setLeads(this.leadsState().filter((lead) => lead.id !== id));
  }

  byStatus(): Record<LeadStatus, number> {
    return {
      New: this.countByStatus('New'),
      Contacted: this.countByStatus('Contacted'),
      Converted: this.countByStatus('Converted')
    };
  }

  bySource(): Record<LeadSource, number> {
    return this.leadsState().reduce(
      (summary, lead) => ({ ...summary, [lead.source]: summary[lead.source] + 1 }),
      { Website: 0, Instagram: 0, LinkedIn: 0, Referral: 0, Other: 0 }
    );
  }

  exportCsv(): string {
    const headers = ['Name', 'Email', 'Phone', 'Company', 'Source', 'Status', 'Date', 'Notes'];
    const rows = this.leadsState().map((lead) => [
      lead.fullName,
      lead.email,
      lead.phone,
      lead.company,
      lead.source,
      lead.status,
      lead.date,
      lead.notes
    ]);

    return [headers, ...rows]
      .map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(','))
      .join('\n');
  }

  downloadCsv(): void {
    if (!this.isBrowser()) {
      return;
    }

    const blob = new Blob([this.exportCsv()], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `crm-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    anchor.click();
    URL.revokeObjectURL(url);
  }

  private countByStatus(status: LeadStatus): number {
    return this.leadsState().filter((lead) => lead.status === status).length;
  }

  private setLeads(leads: Lead[]): void {
    this.leadsState.set(leads);

    if (this.isBrowser()) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
    }
  }

  private loadLeads(): Lead[] {
    if (!this.isBrowser()) {
      return demoLeads;
    }

    const savedLeads = localStorage.getItem(STORAGE_KEY);

    if (!savedLeads) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(demoLeads));
      return demoLeads;
    }

    try {
      return JSON.parse(savedLeads) as Lead[];
    } catch {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(demoLeads));
      return demoLeads;
    }
  }

  private createId(): string {
    if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
      return crypto.randomUUID();
    }

    return `lead-${Date.now()}-${Math.round(Math.random() * 10000)}`;
  }

  private isBrowser(): boolean {
    return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
  }
}
